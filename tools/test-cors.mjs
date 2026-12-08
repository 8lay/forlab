/* Tests for the API's CORS list in server.js: Forlab's own sites may call the API; local pages (port 3000) only a copy
   of the API running on the same computer, never the live one on Azure; any other site never. */
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");

async function withServer(extraEnv, check) {
  const port = 39000 + Math.floor(Math.random() * 900);
  const env = { ...process.env, PORT: String(port), ...extraEnv };
  delete env.MONGODB_URI;
  if (!extraEnv.WEBSITE_SITE_NAME) delete env.WEBSITE_SITE_NAME;
  const child = spawn(process.execPath, ["server.js"], { cwd: root, env, stdio: ["ignore", "pipe", "pipe"] });
  try {
    await new Promise((resolve, reject) => {
      const t = setTimeout(() => reject(new Error("server.js did not start")), 10000);
      child.stdout.on("data", (d) => { if (/listening/i.test(String(d))) { clearTimeout(t); resolve(); } });
      child.on("exit", (code) => reject(new Error("server.js exited " + code)));
    });
    const allowed = async (origin) => {
      const r = await fetch(`http://127.0.0.1:${port}/api/guard/status`, { method: "OPTIONS", headers: { Origin: origin } });
      return r.headers.get("access-control-allow-origin") === origin;
    };
    await check(allowed);
  } finally {
    child.kill();
  }
}

/* the live API on Azure */
await withServer({ WEBSITE_SITE_NAME: "forlab-api-test" }, async (allowed) => {
  for (const site of ["https://forlab.me", "https://www.forlab.me", "https://interactive.forlab.me"]) assert.equal(await allowed(site), true, site);
  assert.equal(await allowed("http://localhost:3000"), false, "a local page can't use the live API");
  assert.equal(await allowed("http://127.0.0.1:3000"), false);
  assert.equal(await allowed("https://evil.example"), false);
});
/* a copy running on a developer's computer */
await withServer({}, async (allowed) => {
  assert.equal(await allowed("http://localhost:3000"), true, "local pages can use a local copy");
  assert.equal(await allowed("https://forlab.me"), true);
  assert.equal(await allowed("https://evil.example"), false);
});

console.log("CORS tests passed: the live API answers only Forlab's own sites; local pages only a local copy.");
