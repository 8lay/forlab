/* The admin page's video downloader (the Downloads tab): a YouTube, Facebook or Instagram link in, the video file
   out, in the best quality the site offers. yt-dlp does the downloading and ffmpeg joins the best video and audio
   streams into one file. Both are fetched for Linux by the deploy workflow (into bin/, checked against their
   published checksums); YTDLP_PATH and FFMPEG_DIR can point elsewhere, and on a computer with yt-dlp installed it
   is found on the PATH.

   A download can take longer than Azure lets a request wait (about four minutes), so it runs as a job:
     POST   /api/admin/downloads            { url, quality: "best" | "mp4" }  starts one, answers its id
     GET    /api/admin/downloads            every job: its state, progress, title and size
     GET    /api/admin/downloads/:id/file   ?key=…  the finished file (a plain link, so the browser saves it itself;
                                            the key is the job's own random secret, given only to the admin page)
     DELETE /api/admin/downloads/:id        stops a job and deletes its file
   Jobs live in memory and their files in the temporary folder; a file is deleted an hour after it is finished.

   Optional app settings:
     YTDLP_COOKIES   cookies in Netscape format, for videos that need a signed-in account (Instagram often does,
                     and YouTube sometimes asks servers to prove they are not a robot)
     YTDLP_MAX_SIZE  the largest file to download (yt-dlp's format, default 4G) */
import { spawn } from "node:child_process";
import crypto from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

/* the sites it accepts, by host name (and their subdomains, such as m.youtube.com) */
const SITES = [
  ["YouTube", ["youtube.com", "youtu.be", "youtube-nocookie.com"]],
  ["Facebook", ["facebook.com", "fb.watch", "fb.com"]],
  ["Instagram", ["instagram.com"]]
];
export function siteOf(raw) {
  let url;
  try { url = new URL(String(raw).trim()); } catch { return null; }
  if (url.protocol !== "https:" && url.protocol !== "http:") return null;
  if (url.username || url.password) return null;
  const host = url.hostname.toLowerCase();
  for (const [name, hosts] of SITES) if (hosts.some((h) => host === h || host.endsWith("." + h))) return { name, url: url.href };
  return null;
}

/* the formats: the best of everything (often WebM or MKV, up to 4K and beyond), or the best that is MP4 throughout */
const QUALITY = {
  best: ["-f", "bv*+ba/b"],
  mp4: ["-f", "bv*[ext=mp4]+ba[ext=m4a]/b[ext=mp4]/bv*+ba/b", "-S", "vcodec:h264,res,acodec:m4a", "--merge-output-format", "mp4"]
};
const KEEP_MS = 60 * 60 * 1000, RUN_MS = 45 * 60 * 1000, MAX_RUNNING = 2, MAX_JOBS = 20, UPDATE_MS = 24 * 60 * 60 * 1000;

export function registerVideoRoutes(app, { requireAdmin, binDir, workDir = path.join(os.tmpdir(), "forlab-downloads"), env = process.env, run = spawn }) {
  const jobs = new Map();
  let tools = null, lastUpdate = 0;

  /* the programs: copied out of the app folder into the temporary folder, where they can be made runnable (the app
     folder on Azure is a network share that does not keep a file's "runnable" permission) */
  function locate() {
    if (tools) return tools;
    if (env.YTDLP_PATH) return (tools = { ytdlp: env.YTDLP_PATH, ffmpeg: env.FFMPEG_DIR || null });
    const src = path.join(binDir, "yt-dlp");
    if (binDir && fs.existsSync(src)) {
      const dir = path.join(os.tmpdir(), "forlab-bin");
      fs.mkdirSync(dir, { recursive: true });
      for (const name of ["yt-dlp", "ffmpeg", "ffprobe"]) {
        const from = path.join(binDir, name), to = path.join(dir, name);
        if (!fs.existsSync(from)) continue;
        if (!fs.existsSync(to) || fs.statSync(to).size !== fs.statSync(from).size) fs.copyFileSync(from, to);
        fs.chmodSync(to, 0o755);
      }
      return (tools = { ytdlp: path.join(dir, "yt-dlp"), ffmpeg: fs.existsSync(path.join(dir, "ffmpeg")) ? dir : null, own: true });
    }
    return (tools = { ytdlp: "yt-dlp", ffmpeg: env.FFMPEG_DIR || null });
  }

  /* the sites change often and an old yt-dlp stops working, so the server's own copy updates itself once a day */
  function freshen(t) {
    if (!t.own || Date.now() - lastUpdate < UPDATE_MS) return Promise.resolve();
    lastUpdate = Date.now();
    return new Promise((resolve) => {
      let child;
      try { child = run(t.ytdlp, ["--update-to", "stable"], { stdio: "ignore" }); } catch { return resolve(); }
      const stop = setTimeout(() => { try { child.kill("SIGKILL"); } catch { /* gone */ } resolve(); }, 60 * 1000);
      child.on("error", () => { clearTimeout(stop); resolve(); });
      child.on("close", () => { clearTimeout(stop); resolve(); });
    });
  }

  /* the cookies setting, written once to a private file */
  let cookieFile = null;
  function cookies() {
    if (!env.YTDLP_COOKIES) return [];
    if (!cookieFile) {
      cookieFile = path.join(os.tmpdir(), "forlab-ytdlp-cookies.txt");
      fs.writeFileSync(cookieFile, env.YTDLP_COOKIES.replace(/\\n/g, "\n"), { mode: 0o600 });
    }
    return ["--cookies", cookieFile];
  }

  const view = (j) => ({ id: j.id, key: j.key, site: j.site, url: j.url, quality: j.quality, state: j.state, percent: j.percent, speed: j.speed, eta: j.eta,
    title: j.title, file: j.file ? path.basename(j.file) : null, size: j.size, error: j.error, detail: j.detail || null, by: j.by, started: j.started, finished: j.finished });

  function remove(j) {
    clearTimeout(j.expire);
    if (j.child && j.state === "working") { j.cancelled = true; try { j.child.kill("SIGKILL"); } catch { /* gone */ } }
    fs.rm(j.dir, { recursive: true, force: true }, () => {});
    jobs.delete(j.id);
  }
  /* an error from yt-dlp, in a sentence for the admin page */
  /* yt-dlp's own last error line, shown under the explanation so the cause is never hidden */
  function lastError(text) { return (String(text).split("\n").map((l) => l.trim()).filter((l) => /^ERROR:/.test(l)).pop() || "").replace(/^ERROR:\s*/, "").slice(0, 400); }
  function explain(text) {
    const line = "ERROR: " + lastError(text);
    if (/Sign in to confirm|not a bot/i.test(line)) return "YouTube asked the server to prove it is not a robot. Add YouTube cookies to the YTDLP_COOKIES setting, then try again.";
    if (/login|log in|cookies|private|rate-limit/i.test(line) && /instagram/i.test(line)) return "Instagram wants a signed-in account for this video. Add Instagram cookies to the YTDLP_COOKIES setting, then try again.";
    if (/larger than max-filesize|File is larger/i.test(line)) return "The video is larger than the size limit (YTDLP_MAX_SIZE).";
    if (/Unsupported URL/i.test(line)) return "There is no video at that link.";
    if (/Requested format is not available|Only images are available/i.test(line)) return "YouTube did not offer this video's formats to the server. It is often blocking the server: add YouTube cookies to the YTDLP_COOKIES setting, then try again.";
    if (/content isn.t available|try again later/i.test(line)) return "YouTube is refusing the server for now (it limits cloud servers). Add YouTube cookies to the YTDLP_COOKIES setting, or try again later.";
    if (/Video unavailable|removed|private video/i.test(line)) return "That video is not available (it may be private, removed or limited to some countries).";
    return line.length > 7 ? line.slice(7, 307) : "The download failed.";
  }

  function start(j) {
    let t;
    try { t = locate(); } catch (error) { j.state = "failed"; j.error = "The downloader could not be prepared on the server."; console.error("yt-dlp setup failed", error); return; }
    j.state = "working";
    freshen(t).then(() => {
      if (j.cancelled) return;
      const args = ["--ignore-config", "--no-playlist", "--no-mtime", "--restrict-filenames", "--newline", "--progress",
        "--progress-template", "download:PROG %(progress._percent_str)s|%(progress._speed_str)s|%(progress._eta_str)s",
        "--print", "before_dl:TITLE %(title)s", "--print", "after_move:FILE %(filepath)s",
        "--max-filesize", env.YTDLP_MAX_SIZE || "4G", "--socket-timeout", "30", "--retries", "5",
        "-P", j.dir, "-o", "%(title).90B [%(id)s].%(ext)s",
        /* YouTube's formats can only be read with a JavaScript runtime: the Node.js this API runs on */
        "--js-runtimes", "node:" + process.execPath,
        ...(t.ffmpeg ? ["--ffmpeg-location", t.ffmpeg] : []), ...cookies(), ...QUALITY[j.quality], "--", j.url];
      let child;
      try { child = run(t.ytdlp, args, { cwd: j.dir, stdio: ["ignore", "pipe", "pipe"] }); } catch (error) { finish(j, 1, String(error.message)); return; }
      j.child = child;
      /* progress can come on either stream (yt-dlp writes it to the error stream when it is quiet), so both are read */
      let errText = "";
      const reader = () => {
        let carry = "";
        return (chunk) => {
          const lines = (carry + chunk).split(/\r?\n|\r/);
          carry = lines.pop();
          for (const line of lines) {
            if (line.startsWith("PROG ")) {
              const [p, s, e] = line.slice(5).split("|").map((x) => x.trim());
              const n = parseFloat(p);
              if (!Number.isNaN(n)) j.percent = Math.max(j.percent || 0, Math.min(100, n));
              j.speed = s && !/N\/A|Unknown/i.test(s) ? s : null;
              j.eta = e && !/N\/A|Unknown/i.test(e) ? e : null;
            } else if (line.startsWith("TITLE ")) j.title = line.slice(6).slice(0, 200);
            else if (line.startsWith("FILE ")) j.file = line.slice(5);
          }
        };
      };
      child.stdout.on("data", reader());
      const fromErr = reader();
      child.stderr.on("data", (chunk) => { errText = (errText + chunk).slice(-8000); fromErr(chunk); });
      const stop = setTimeout(() => { j.timedOut = true; try { child.kill("SIGKILL"); } catch { /* gone */ } }, RUN_MS);
      child.on("error", (error) => { clearTimeout(stop); finish(j, 1, error.code === "ENOENT" ? "ERROR: The downloader is not installed on the server." : String(error.message)); });
      child.on("close", (code) => { clearTimeout(stop); finish(j, code, errText); });
    });
  }
  function finish(j, code, errText) {
    if (j.state !== "working") return;
    j.child = null;
    j.finished = Date.now();
    /* the finished file: the one yt-dlp named, or else the only file in the job's folder */
    let file = j.file && j.file.startsWith(j.dir + path.sep) && fs.existsSync(j.file) ? j.file : null;
    if (!file && code === 0) {
      const found = fs.readdirSync(j.dir).filter((f) => !/\.(part|ytdl|temp)$/i.test(f) && !/\.f\d+\./.test(f));
      if (found.length === 1) file = path.join(j.dir, found[0]);
    }
    if (j.cancelled) { j.state = "failed"; j.error = "Stopped."; }
    else if (code === 0 && file) { j.state = "done"; j.file = file; j.size = fs.statSync(file).size; j.percent = 100; j.speed = j.eta = null; }
    else {
      j.state = "failed";
      j.error = j.timedOut ? "It took longer than 45 minutes, so it was stopped." : code === 0 ? "yt-dlp finished without a file (the video may be larger than the size limit)." : explain(errText);
      j.detail = code !== 0 && !j.timedOut ? lastError(errText) || null : null;
      if (code !== 0 && !j.timedOut) console.warn("Video download failed:", j.detail || "no error line");
    }
    if (j.state !== "done") fs.rm(j.dir, { recursive: true, force: true }, () => {});
    j.expire = setTimeout(() => remove(j), KEEP_MS);
    next();
  }
  /* the next waiting job, when fewer than MAX_RUNNING are working */
  function next() {
    const working = [...jobs.values()].filter((j) => j.state === "working").length;
    const waiting = [...jobs.values()].filter((j) => j.state === "queued").sort((a, b) => a.started - b.started);
    for (let i = 0; i < MAX_RUNNING - working && i < waiting.length; i++) start(waiting[i]);
  }

  app.post("/api/admin/downloads", requireAdmin, (req, res) => {
    const site = siteOf(req.body && req.body.url);
    if (!site) return res.status(400).json({ error: "Paste a link to a YouTube, Facebook or Instagram video." });
    const quality = req.body.quality === "mp4" ? "mp4" : "best";
    if (jobs.size >= MAX_JOBS) {
      const old = [...jobs.values()].filter((j) => j.state === "done" || j.state === "failed").sort((a, b) => a.started - b.started)[0];
      if (!old) return res.status(429).json({ error: "Too many downloads at once. Wait for some to finish." });
      remove(old);
    }
    const id = crypto.randomBytes(9).toString("base64url"), dir = path.join(workDir, id);
    try { fs.mkdirSync(dir, { recursive: true }); } catch (error) { console.error("Download folder", error); return res.status(500).json({ error: "The server has no room for downloads right now." }); }
    const j = { id, key: crypto.randomBytes(24).toString("base64url"), site: site.name, url: site.url, quality, state: "queued", percent: 0, dir, started: Date.now(), by: (req.admin && req.admin.username) || "owner" };
    jobs.set(id, j);
    next();
    return res.status(201).json(view(j));
  });

  app.get("/api/admin/downloads", requireAdmin, (_req, res) => {
    res.json({ jobs: [...jobs.values()].sort((a, b) => b.started - a.started).map(view) });
  });

  app.delete("/api/admin/downloads/:id", requireAdmin, (req, res) => {
    const j = jobs.get(req.params.id);
    if (!j) return res.status(404).json({ error: "That download is gone." });
    remove(j);
    return res.json({ ok: true });
  });

  /* the file itself: a plain link that the browser downloads, so it carries the job's key instead of the admin token */
  app.get("/api/admin/downloads/:id/file", (req, res) => {
    const j = jobs.get(req.params.id), key = String(req.query.key || "");
    const same = j && key.length === j.key.length && crypto.timingSafeEqual(Buffer.from(key), Buffer.from(j.key));
    if (!same || j.state !== "done" || !j.file || !fs.existsSync(j.file)) return res.status(404).json({ error: "That file is gone. Download the video again." });
    const name = path.basename(j.file), plain = name.replace(/[^\x20-\x7e]|["\\]/g, "_");
    res.setHeader("Content-Type", "application/octet-stream");
    res.setHeader("Content-Length", j.size);
    res.setHeader("Content-Disposition", `attachment; filename="${plain}"; filename*=UTF-8''${encodeURIComponent(name)}`);
    const stream = fs.createReadStream(j.file);
    stream.on("error", () => res.destroy());
    stream.pipe(res);
  });

  return { jobs };
}
