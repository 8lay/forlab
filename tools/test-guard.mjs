/* Tests for the guard (api/guard.js): a reader who is not signed in can never get a whole network blocked, however
   many reports come from it (one prank on a university's Wi-Fi used to lock every student on it out of Forlab).
   Signed-in readers' attempts still count on their own account, and a block the owner places still works. */
import assert from "node:assert/strict";
import express from "express";
import { registerAccountRoutes } from "../api/accounts.js";
import { ipKey, registerGuardRoutes } from "../api/guard.js";
import { fakeCollection } from "../docs/session/dev/fake-api.mjs";

const SECRET = "test-guard-secret-1234567890";
const users = fakeCollection(), guardDocs = fakeCollection();
const app = express();
app.set("trust proxy", true);
app.use(express.json());
let accounts = null;
const logged = [];
const guard = registerGuardRoutes(app, {
  getCollection: async () => guardDocs,
  getSecret: () => SECRET,
  userFromRequest: (req) => accounts.userFromRequest(req),
  accountStrike: async (req, kind) => { const u = await accounts.userFromRequest(req); return u ? accounts.shortcutStrike(u, kind) : null; },
  onStrike: (entry) => logged.push(entry),
  limits: { strike: 1000 }
});
/* as in server.js: a blocked network is refused by the other routes */
app.use(guard.refuseBanned({ skip: (req) => req.path.startsWith("/api/guard") }));
accounts = registerAccountRoutes(app, { getUsers: async () => users, getSecret: () => SECRET, ipKeyOf: (req) => ipKey(SECRET, req.ip), limits: { login: 1000, register: 1000 } });

const server = await new Promise((res) => { const s = app.listen(0, "127.0.0.1", () => res(s)); });
const base = `http://127.0.0.1:${server.address().port}`;
const CAMPUS = "10.20.30.40";
const call = (method, path, { body, token, from = CAMPUS } = {}) => fetch(base + path, {
  method, headers: { "Content-Type": "application/json", "X-Forwarded-For": from, ...(token ? { Authorization: "Bearer " + token } : {}) },
  body: body === undefined ? undefined : JSON.stringify(body)
}).then(async (r) => ({ status: r.status, json: await r.json().catch(() => ({})) }));

try {
  const student = await call("POST", "/api/account/register", { body: { username: "student1", password: "password123" } });
  assert.equal(student.status, 201);

  /* 1. a prank from the campus network, not signed in: Print Screen (all three strikes at once in the old rules)
        and many more reports. The answer says "this browser", and nothing is blocked. */
  for (let i = 0; i < 12; i++) {
    const r = await call("POST", "/api/guard/strike", { body: { kind: i % 2 ? "printscreen" : "devtools" } });
    assert.equal(r.status, 200);
    assert.equal(r.json.scope, "browser", "the page counts the strikes in its own browser");
    assert.equal(r.json.banned, false, "the network is never blocked");
  }
  assert.equal(logged.length, 12, "every strike is still logged for the owner");
  assert.ok(logged.every((e) => !e.until), "none of them blocked anything");
  assert.equal(logged[11].strikes, 12, "the log says how many came from that network today");

  /* 2. everyone on that network can still use Forlab */
  assert.equal((await call("GET", "/api/guard/status")).json.banned, false);
  const signIn = await call("POST", "/api/account/login", { body: { username: "student1", password: "password123" } });
  assert.equal(signIn.status, 200, "another student on the campus network can sign in");
  assert.equal((await call("GET", "/api/account", { token: signIn.json.token })).status, 200);

  /* 3. a signed-in reader's attempts still count on their account (three block it) */
  for (let i = 1; i <= 3; i++) {
    const r = await call("POST", "/api/guard/strike", { token: signIn.json.token, body: { kind: "devtools" } });
    assert.equal(r.json.scope, "account");
    assert.equal(!!r.json.accountBlocked, i === 3, "strike " + i);
  }
  const again = await call("POST", "/api/account/login", { body: { username: "student1", password: "password123" } });
  assert.equal(again.status, 403, "the account is blocked (and was signed out)");
  assert.equal(again.json.accountBlocked, true);
  assert.equal((await call("GET", "/api/guard/status")).json.banned, false, "but not the network");

  /* 4. a block the owner places on a network still works */
  const other = ipKey(SECRET, "10.99.0.1");
  await guard.block(other, { until: Date.now() + 60 * 60 * 1000 });
  assert.equal((await call("GET", "/api/account/known", { from: "10.99.0.1" })).status, 403, "the owner's block refuses the network");
  assert.equal((await call("GET", "/api/guard/status", { from: "10.99.0.1" })).json.reason, "admin");
  await guard.unblock(other);
  assert.equal((await call("GET", "/api/account/known", { from: "10.99.0.1" })).status, 200);

  /* 5. a block that strikes caused before this change no longer refuses anyone */
  const old = ipKey(SECRET, "10.77.0.1");
  await guardDocs.insertOne({ _id: old, strikes: 0, bans: 2, bannedUntil: Date.now() + 7 * 864e5, permanent: false, reason: "strikes", lastBanAt: Date.now(), rev: 1 });
  assert.equal((await call("GET", "/api/account/known", { from: "10.77.0.1" })).status, 200, "an old strike block is ignored");
  assert.equal((await call("GET", "/api/guard/status", { from: "10.77.0.1" })).json.banned, false);
  assert.ok(!(await guard.listBlocked()).some((b) => b.id === old), "and is not listed as a block");
} finally {
  server.close();
}

console.log("Guard tests passed: reports from readers who are not signed in never block a network; accounts and the owner's blocks still work.");
