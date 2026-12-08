/* Tests for the cross-site request check (api/security.js refuseCrossSiteWrites): another website must not be able to
   change anything for a reader who is signed in by the cookie. */
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";
import express from "express";
import { ObjectId } from "mongodb";
import { AUTH_COOKIE, registerAccountRoutes } from "../api/accounts.js";
import { hasCookie, refuseCrossSiteWrites } from "../api/security.js";

function memoryCollection() {
  const docs = [];
  const matches = (doc, q) => Object.entries(q).every(([k, v]) => (v instanceof ObjectId ? String(doc[k]) === String(v) : v === null ? doc[k] == null : doc[k] === v));
  return {
    async createIndex() {},
    async findOne(q) { return docs.find((d) => matches(d, q)) || null; },
    async insertOne(doc) { const id = new ObjectId(); docs.push({ ...doc, _id: id }); return { insertedId: id }; },
    async updateOne(q, upd) { const d = docs.find((x) => matches(x, q)); if (!d) return { matchedCount: 0 }; Object.assign(d, upd.$set || {}); return { matchedCount: 1 }; },
    find(q = {}) { const list = docs.filter((d) => matches(d, q)); return { async toArray() { return list; } }; }
  };
}

assert.equal(hasCookie("a=1; forlab_auth=x", "forlab_auth"), true);
assert.equal(hasCookie("forlab_auth_old=x", "forlab_auth"), false);
assert.equal(hasCookie(undefined, "forlab_auth"), false);

/* 1. The check on the account routes, the way server.js installs it */
const app = express();
app.use(express.json());
app.use("/api", refuseCrossSiteWrites({ cookieName: AUTH_COOKIE }));
const users = memoryCollection();
registerAccountRoutes(app, { getUsers: async () => users, getSecret: () => "test-csrf-secret-1234567890", ipKeyOf: () => "ip-1" });
const server = await new Promise((res) => { const s = app.listen(0, "127.0.0.1", () => res(s)); });
const base = `http://127.0.0.1:${server.address().port}`;

try {
  const reg = await fetch(`${base}/api/account/register`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ username: "victim", password: "password123" }) });
  assert.equal(reg.status, 201);
  const cookie = (reg.headers.get("set-cookie") || "").split(";")[0];
  const { token } = await reg.json();

  /* what another website can send: a form (urlencoded), text/plain, or no body at all, with the cookie */
  for (const type of ["application/x-www-form-urlencoded", "text/plain", "multipart/form-data; boundary=x", null]) {
    const headers = { Cookie: cookie, ...(type ? { "Content-Type": type } : {}) };
    const r = await fetch(`${base}/api/account/notices/read`, { method: "POST", headers, body: type ? "kind=devtools" : undefined });
    assert.equal(r.status, 415, `a cookie request sent as ${type} must be refused`);
  }
  const del = await fetch(`${base}/api/account`, { method: "DELETE", headers: { Cookie: cookie, "Content-Type": "text/plain" }, body: "{}" });
  assert.equal(del.status, 415, "DELETE is checked too");

  /* what the pages send (theme.js): JSON with the cookie, which only Forlab's own sites may send */
  const ok = await fetch(`${base}/api/account/notices/read`, { method: "POST", headers: { Cookie: cookie, "Content-Type": "application/json; charset=utf-8" } });
  assert.equal(ok.status, 200);
  /* a Bearer token (admin pages, exam app) passes whatever the body */
  const bearer = await fetch(`${base}/api/account/notices/read`, { method: "POST", headers: { Authorization: "Bearer " + token } });
  assert.equal(bearer.status, 200);
  /* reads are never refused, and a request with no cookie is left to the route */
  assert.equal((await fetch(`${base}/api/account`, { headers: { Cookie: cookie } })).status, 200);
  assert.equal((await fetch(`${base}/api/account/logout`, { method: "POST", headers: { "Content-Type": "text/plain" } })).status, 200);
} finally {
  server.close();
}

/* 2. server.js itself installs the check in front of every route (no database needed: the check answers first) */
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const port = 39000 + Math.floor(Math.random() * 900);
const env = { ...process.env, PORT: String(port) };
delete env.MONGODB_URI;
const child = spawn(process.execPath, ["server.js"], { cwd: root, env, stdio: ["ignore", "pipe", "pipe"] });
try {
  await new Promise((resolve, reject) => {
    const t = setTimeout(() => reject(new Error("server.js did not start")), 10000);
    child.stdout.on("data", (d) => { if (/listening/i.test(String(d))) { clearTimeout(t); resolve(); } });
    child.on("exit", (code) => reject(new Error("server.js exited " + code)));
  });
  const forged = await fetch(`http://127.0.0.1:${port}/api/guard/strike`, { method: "POST", headers: { Cookie: `${AUTH_COOKIE}=u1.a.b` } });
  assert.equal(forged.status, 415, "server.js refuses a forged strike sent with the cookie");
  const forgedForm = await fetch(`http://127.0.0.1:${port}/api/payments/orders`, { method: "POST", headers: { Cookie: `${AUTH_COOKIE}=u1.a.b`, "Content-Type": "application/x-www-form-urlencoded" }, body: "subjectId=1904102" });
  assert.equal(forgedForm.status, 415);
  const preflight = await fetch(`http://127.0.0.1:${port}/api/guard/strike`, { method: "OPTIONS", headers: { Origin: "https://evil.example", Cookie: `${AUTH_COOKIE}=u1.a.b` } });
  assert.equal(preflight.status, 204);
  assert.equal(preflight.headers.get("access-control-allow-origin"), null, "another site is not allowed by CORS");
} finally {
  child.kill();
}

console.log("CSRF tests passed: cookie writes from other sites are refused; the pages, Bearer tokens and reads still work.");
