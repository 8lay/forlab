/* Automated tests for admin progress/XP reset endpoints and progressResetAt propagation. */
import assert from "node:assert/strict";
import express from "express";
import { ObjectId } from "mongodb";
import { registerAccountRoutes } from "../api/accounts.js";
import { registerAdminRoutes } from "../api/admin.js";

function memoryCollection() {
  const docs = [];
  const matches = (doc, q) => Object.entries(q).every(([k, v]) => {
    if (v && typeof v === "object" && v instanceof ObjectId) return String(doc[k]) === String(v);
    return doc[k] === v;
  });
  return {
    docs,
    async createIndex() {},
    async findOne(q) { return docs.find((d) => matches(d, q)) || null; },
    async insertOne(doc) {
      if (docs.some((d) => d.usernameKey === doc.usernameKey)) {
        const err = new Error("duplicate"); err.code = 11000; throw err;
      }
      const id = new ObjectId();
      const copy = { ...doc, _id: id };
      docs.push(copy);
      return { insertedId: id };
    },
    async updateOne(q, upd) {
      const doc = docs.find((d) => matches(d, q));
      if (!doc) return { matchedCount: 0 };
      if (upd.$set) Object.assign(doc, upd.$set);
      return { matchedCount: 1 };
    },
    async deleteOne(q) {
      const idx = docs.findIndex((d) => matches(d, q));
      if (idx === -1) return { deletedCount: 0 };
      docs.splice(idx, 1);
      return { deletedCount: 1 };
    },
    find(q = {}) {
      const filtered = docs.filter((d) => matches(d, q));
      return { async toArray() { return filtered.map((d) => ({ ...d })); } };
    }
  };
}

const col = memoryCollection();
const app = express();
app.use(express.json());

const accounts = registerAccountRoutes(app, {
  getUsers: async () => col,
  getSecret: () => "test-reset-secret-1234567890",
  getSettings: async () => null,
  ipKeyOf: () => "ip-test-reset"
});

const ADMIN_TOKEN = "valid-admin-token";
const requireAdmin = (req, res, next) => {
  if (req.headers.authorization !== `Bearer ${ADMIN_TOKEN}`) {
    return res.status(401).json({ error: "Admin sign-in required" });
  }
  req.admin = { id: null, username: "owner" };
  return next();
};

registerAdminRoutes(app, {
  requireAdmin,
  getAccounts: () => accounts,
  guard: {
    keyOf: () => "ip-test-reset",
    stateOf: async () => null,
    listBlocked: async () => [],
    block: async () => {},
    unblock: async () => {},
    resetHistory: async () => {}
  }
});

const server = await new Promise((res) => { const s = app.listen(0, "127.0.0.1", () => res(s)); });
const base = `http://127.0.0.1:${server.address().port}`;

async function signupAndSeed(username, accent, lecKey) {
  const reg = await fetch(`${base}/api/account/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password: "password123" })
  });
  assert.equal(reg.status, 201);
  const { token } = await reg.json();
  const put = await fetch(`${base}/api/account/data`, {
    method: "PUT",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
    body: JSON.stringify({
      prefs: { theme: "dark", accent },
      progress: { "1904102": { [lecKey]: { v: 1, at: Date.now(), s: ["sec1"], p: ["p1"], q: true } } }
    })
  });
  assert.equal(put.status, 200);
  const doc = col.docs.find((d) => d.username === username);
  return { id: String(doc._id), token };
}

try {
  const u1 = await signupAndSeed("aliceReset", "lime", "1-1");
  const u2 = await signupAndSeed("bobReset", "rose", "1-2");

  // 1. Auth guard checks
  const unauth1 = await fetch(`${base}/api/admin/users/${u1.id}/reset-progress`, { method: "POST" });
  assert.equal(unauth1.status, 401);
  const unauth2 = await fetch(`${base}/api/admin/progress/reset-all`, { method: "POST" });
  assert.equal(unauth2.status, 401);

  // 2. Single-user reset clears only u1 progress while preserving prefs and leaving u2 intact
  const r1 = await fetch(`${base}/api/admin/users/${u1.id}/reset-progress`, {
    method: "POST",
    headers: { Authorization: `Bearer ${ADMIN_TOKEN}` }
  });
  assert.equal(r1.status, 200);
  const r1Json = await r1.json();
  assert.equal(r1Json.ok, true);
  assert.equal(r1Json.username, "aliceReset");
  assert.ok(r1Json.progressResetAt > 0);

  const me1 = await (await fetch(`${base}/api/account`, {
    headers: { Authorization: `Bearer ${u1.token}` }
  })).json();
  assert.deepEqual(me1.data.progress, {});
  assert.deepEqual(me1.data.prefs, { theme: "dark", accent: "lime" });
  assert.equal(me1.progressResetAt, r1Json.progressResetAt);

  const me2Before = await (await fetch(`${base}/api/account`, {
    headers: { Authorization: `Bearer ${u2.token}` }
  })).json();
  assert.ok(me2Before.data.progress["1904102"]["1-2"]);
  assert.equal(me2Before.progressResetAt, 0);

  // 3. Unknown user returns 404
  const notFound = await fetch(`${base}/api/admin/users/000000000000000000000000/reset-progress`, {
    method: "POST",
    headers: { Authorization: `Bearer ${ADMIN_TOKEN}` }
  });
  assert.equal(notFound.status, 404);

  // 4. Reset-all clears every user's progress while keeping prefs
  const rAll = await fetch(`${base}/api/admin/progress/reset-all`, {
    method: "POST",
    headers: { Authorization: `Bearer ${ADMIN_TOKEN}` }
  });
  assert.equal(rAll.status, 200);
  const rAllJson = await rAll.json();
  assert.equal(rAllJson.ok, true);
  assert.equal(rAllJson.resetCount, 2);
  assert.ok(rAllJson.progressResetAt >= r1Json.progressResetAt);

  const me2After = await (await fetch(`${base}/api/account`, {
    headers: { Authorization: `Bearer ${u2.token}` }
  })).json();
  assert.deepEqual(me2After.data.progress, {});
  assert.deepEqual(me2After.data.prefs, { theme: "dark", accent: "rose" });
  assert.equal(me2After.progressResetAt, rAllJson.progressResetAt);

  console.log("test-progress-reset.mjs: all 4 progress-reset checks passed.");
} finally {
  server.close();
}
