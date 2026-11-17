/* Lecture content, served only to signed-in readers (and to the owner's admin token, for the trace tool).
   The files live in content/<subject>/lecture-<n>-<m>.js, outside the public website; each sets window.LECTURE.
   They are read once at start-up. */
import fs from "node:fs";
import path from "node:path";
import { limiter } from "./security.js";

export function loadLectures(dir) {
  const out = new Map();
  if (!fs.existsSync(dir)) return out;
  for (const subject of fs.readdirSync(dir)) {
    const sub = path.join(dir, subject);
    if (!/^\d{4,10}$/.test(subject) || !fs.statSync(sub).isDirectory()) continue;
    for (const file of fs.readdirSync(sub)) {
      const m = file.match(/^lecture-(\d+)-(\d+)\.js$/);
      if (m) out.set(`${subject}/${m[1]}.${m[2]}`, fs.readFileSync(path.join(sub, file), "utf8"));
    }
  }
  return out;
}

export function registerLectureRoutes(app, { dir, userFromRequest, isAdmin, limits = {} }) {
  const lectures = loadLectures(dir);
  const perAddress = limiter({ windowMs: 60 * 1000, limit: limits.perMinute ?? 120, message: "Too many requests. Please wait a moment." });

  app.get("/api/lectures/:subject/:code", perAddress, async (req, res) => {
    try {
      const source = lectures.get(`${req.params.subject}/${req.params.code}`);
      if (!source) return res.status(404).json({ error: "No such lecture." });
      if (!isAdmin(req) && !(await userFromRequest(req))) return res.status(401).json({ error: "Please sign in to read this lecture." });
      return res.json({ source });
    } catch (error) {
      console.error("Lecture request failed", error);
      return res.status(500).json({ error: "Something went wrong." });
    }
  });

  return { count: lectures.size };
}
