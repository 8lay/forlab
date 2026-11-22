/* Automated tests for HttpOnly auth cookies, logout cookie clearing, and referral tracking in api/accounts.js. */
import assert from "node:assert/strict";
import express from "express";
import { ObjectId } from "mongodb";
import { registerAccountRoutes } from "../api/accounts.js";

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
  getSecret: () => "test-cookie-secret-1234567890",
  getSettings: async () => null,
  ipKeyOf: () => "ip-test-1"
});

const server = await new Promise((res) => { const s = app.listen(0, "127.0.0.1", () => res(s)); });
const base = `http://127.0.0.1:${server.address().port}`;

try {
  // 1. Register with referral sets HttpOnly forlab_auth cookie and stores referral
  const reg = await fetch(`${base}/api/account/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username: "cookieTester", password: "password123", referral: "whatsapp-cs101" })
  });
  assert.equal(reg.status, 201);
  const setCookie = reg.headers.get("set-cookie") || "";
  assert.match(setCookie, /forlab_auth=/);
  assert.match(setCookie, /HttpOnly/i);
  const authCookiePair = setCookie.split(";")[0];

  // 2. Authenticate purely via HttpOnly cookie (NO Authorization header!)
  const me = await fetch(`${base}/api/account`, {
    headers: { Cookie: authCookiePair }
  });
  assert.equal(me.status, 200);
  const meJson = await me.json();
  assert.equal(meJson.username, "cookieTester");

  // 3. Referral is persisted and returned in listUsers()
  const list = await accounts.listUsers();
  assert.equal(list.length, 1);
  assert.equal(list[0].referral, "whatsapp-cs101");

  // 4. Malicious / invalid referral is sanitized away
  const reg2 = await fetch(`${base}/api/account/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username: "directUser", password: "password123", referral: "<script>alert(1)</script>" })
  });
  assert.equal(reg2.status, 201);
  const list2 = await accounts.listUsers();
  const u2 = list2.find((u) => u.username === "directUser");
  assert.equal(u2.referral, null);

  // 5. Logout clears the HttpOnly cookie
  const out = await fetch(`${base}/api/account/logout`, { method: "POST" });
  assert.equal(out.status, 200);
  const clearHeader = out.headers.get("set-cookie") || "";
  assert.match(clearHeader, /forlab_auth=;/);
  assert.match(clearHeader, /Max-Age=0/i);

  console.log("test-cookies.mjs: all 5 cookie & referral checks passed.");
} finally {
  server.close();
}
