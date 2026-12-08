/* Tests for signing out (POST /api/account/logout): it ends that session on the server, so a copy of its token
   stops working, while the reader's other devices stay signed in. Before, signing out only removed the cookie and
   the token kept working for up to 30 days. */
import assert from "node:assert/strict";
import { fakeCollection, makeApp } from "../docs/session/dev/fake-api.mjs";

const usersCol = fakeCollection();
const app = makeApp(usersCol, "test-signout-secret-1234567890");
const server = await new Promise((resolve) => { const s = app.listen(0, "127.0.0.1", () => resolve(s)); });
const base = `http://127.0.0.1:${server.address().port}`;

const call = (method, path, { token, cookie, body } = {}) => fetch(base + path, {
  method,
  headers: { "Content-Type": "application/json", "X-Forwarded-For": "10.0.5.1", ...(token ? { Authorization: "Bearer " + token } : {}), ...(cookie ? { Cookie: cookie } : {}) },
  body: body === undefined ? undefined : JSON.stringify(body)
}).then(async (r) => ({ status: r.status, json: await r.json().catch(() => ({})), cookie: (r.headers.get("set-cookie") || "").split(";")[0] }));
const login = () => call("POST", "/api/account/login", { body: { username: "reader1", password: "password123" } });

try {
  assert.equal((await call("POST", "/api/account/register", { body: { username: "reader1", password: "password123" } })).status, 201);
  const laptop = await login(), phone = await login(), tablet = await login();
  assert.notEqual(laptop.json.token, phone.json.token, "each sign-in gets its own session");

  /* 1. signing out on the laptop: its token (or a copy of it) no longer works */
  assert.equal((await call("GET", "/api/account", { token: laptop.json.token })).status, 200);
  assert.equal((await call("POST", "/api/account/logout", { token: laptop.json.token })).status, 200);
  assert.equal((await call("GET", "/api/account", { token: laptop.json.token })).status, 401, "a copied token is refused after sign-out");
  assert.equal((await call("POST", "/api/account/ping", { token: laptop.json.token, body: { tab: "tab123456" } })).status, 401);

  /* 2. the phone is still signed in */
  assert.equal((await call("GET", "/api/account", { token: phone.json.token })).status, 200, "other devices stay signed in");

  /* 3. signing out with the cookie alone works the same way */
  assert.ok(tablet.cookie.startsWith("forlab_auth="));
  assert.equal((await call("GET", "/api/account", { cookie: tablet.cookie })).status, 200);
  assert.equal((await call("POST", "/api/account/logout", { cookie: tablet.cookie })).status, 200);
  assert.equal((await call("GET", "/api/account", { cookie: tablet.cookie })).status, 401);

  /* 4. signing out without a session, or twice, is still fine */
  assert.equal((await call("POST", "/api/account/logout")).status, 200);
  assert.equal((await call("POST", "/api/account/logout", { token: laptop.json.token })).status, 200);
  assert.equal((await call("POST", "/api/account/logout", { token: "u1.bad.token" })).status, 200);

  /* 5. the account keeps only sessions that have not expired yet, and no more than 100 */
  const doc = usersCol.docs.find((d) => d.username === "reader1");
  assert.equal(doc.endedSessions.length, 2);
  doc.endedSessions.unshift({ j: "old", until: Date.now() - 1000 });
  const next = await login();
  await call("POST", "/api/account/logout", { token: next.json.token });
  assert.ok(!doc.endedSessions.some((e) => e.j === "old"), "expired entries are dropped");
  assert.equal(doc.endedSessions.length, 3);

  /* 6. signing in again works */
  const again = await login();
  assert.equal((await call("GET", "/api/account", { token: again.json.token })).status, 200);
} finally {
  server.close();
}

console.log("Sign-out tests passed: signing out ends that session on the server; other devices stay signed in.");
