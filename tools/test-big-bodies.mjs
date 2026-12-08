/* Tests for signedInFirst (api/security.js) as server.js installs it: the payment-receipt upload (up to 5 MB) and the
   question-bank import (up to 2 MB) are read only when the request carries a valid sign-in. A broken body shows
   whether the server read it: "Malformed request" (400) or "too large" (413) means it was read, 401 means it was not. */
import assert from "node:assert/strict";
import crypto from "node:crypto";
import { spawn } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const SECRET = "test-big-bodies-secret-1234567890";
const port = 39000 + Math.floor(Math.random() * 900);
const env = { ...process.env, PORT: String(port), SESSION_SECRET: SECRET };
delete env.MONGODB_URI;
delete env.WEBSITE_SITE_NAME;

/* tokens signed the way api/accounts.js and api/adminAuth.js sign them */
const b64 = (o) => Buffer.from(JSON.stringify(o)).toString("base64url");
const userPayload = b64({ id: "64b000000000000000000001", v: 0, j: "test", expiresAt: Date.now() + 60000 });
const userKey = crypto.createHmac("sha256", SECRET).update("forlab/user-session/v1").digest();
const USER = `u1.${userPayload}.${crypto.createHmac("sha256", userKey).update(userPayload).digest("base64url")}`;
const adminPayload = b64({ username: "owner", expiresAt: Date.now() + 60000 });
const ADMIN = `${adminPayload}.${crypto.createHmac("sha256", SECRET).update(adminPayload).digest("base64url")}`;

const child = spawn(process.execPath, ["server.js"], { cwd: root, env, stdio: ["ignore", "pipe", "pipe"] });
try {
  await new Promise((resolve, reject) => {
    const t = setTimeout(() => reject(new Error("server.js did not start")), 10000);
    child.stdout.on("data", (d) => { if (/listening/i.test(String(d))) { clearTimeout(t); resolve(); } });
    child.on("exit", (code) => reject(new Error("server.js exited " + code)));
  });
  const base = `http://127.0.0.1:${port}`;
  const send = (url, body, token) => fetch(base + url, { method: "POST", headers: { "Content-Type": "application/json", ...(token ? { Authorization: "Bearer " + token } : {}) }, body }).then((r) => r.status);
  const broken = "{" + "x".repeat(1024 * 1024);
  const huge = JSON.stringify({ image: "x".repeat(6 * 1024 * 1024) });
  const PROOF = "/api/payments/orders/64b000000000000000000002/proof", IMPORT = "/api/admin/exams/questions/import";

  /* without a sign-in, or with a forged one, nothing is read */
  for (const token of [null, "u1.forged.token", USER.slice(0, -2) + "xx"]) {
    assert.equal(await send(PROOF, broken, token), 401, "a receipt upload without a valid sign-in is refused before it is read");
    assert.equal(await send(PROOF, huge, token), 401);
  }
  assert.equal(await send(IMPORT, broken, null), 401, "a question import without the admin's sign-in is refused before it is read");
  assert.equal(await send(IMPORT, broken, USER), 401, "a student's token is not an admin token");

  /* with a valid sign-in the body is read as before (and the routes check the account itself) */
  assert.equal(await send(PROOF, broken, USER), 400, "a signed-in upload is read");
  assert.equal(await send(PROOF, huge, USER), 413, "and the 5 MB limit still applies");
  assert.equal(await send(IMPORT, broken, ADMIN), 400, "an admin's import is read");

  /* the browser's CORS check before an upload still gets its answer */
  const pre = await fetch(base + PROOF, { method: "OPTIONS", headers: { Origin: "https://forlab.me", "Access-Control-Request-Method": "POST" } });
  assert.equal(pre.status, 204);
  assert.equal(pre.headers.get("access-control-allow-origin"), "https://forlab.me");
} finally {
  child.kill();
}

console.log("Large-body tests passed: uploads and imports are read only for a valid sign-in.");
