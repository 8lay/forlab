/* Automated tests for universal admin study-notes API (GET/POST/PUT/DELETE). */
import assert from "node:assert/strict";
import path from "node:path";
import { fileURLToPath } from "node:url";
import express from "express";
import { registerLectureRoutes } from "../api/lectures.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const contentDir = path.join(root, "content");

/* Minimal in-memory Mongo collection shim */
const docs = [];
const fakeCol = {
  async createIndex() {},
  find(filter) {
    let list = docs.filter((d) => Object.entries(filter).every(([k, v]) => d[k] === v));
    return {
      sort(spec) {
        if (spec.createdAt) list = [...list].sort((a, b) => (a.createdAt - b.createdAt) * spec.createdAt);
        return this;
      },
      limit(n) { list = list.slice(0, n); return this; },
      async toArray() { return list; }
    };
  },
  async findOne(filter) {
    return docs.find((d) => Object.entries(filter).every(([k, v]) => d[k] === v)) || null;
  },
  async insertOne(doc) { docs.push({ ...doc }); return { insertedId: doc.id }; },
  async updateOne(filter, update) {
    const d = docs.find((x) => Object.entries(filter).every(([k, v]) => x[k] === v));
    if (!d) return { matchedCount: 0, modifiedCount: 0 };
    Object.assign(d, update.$set || {});
    return { matchedCount: 1, modifiedCount: 1 };
  },
  async deleteOne(filter) {
    const idx = docs.findIndex((x) => Object.entries(filter).every(([k, v]) => x[k] === v));
    if (idx === -1) return { deletedCount: 0 };
    docs.splice(idx, 1);
    return { deletedCount: 1 };
  }
};

const USERS = {
  "admin-tok": { _id: "u_admin", username: "solowarz", role: "admin" },
  "student-free": { _id: "u_free", username: "s_free", role: "student" },
  "student-paid": { _id: "u_paid", username: "s_paid", role: "student" }
};

const app = express();
app.use(express.json());
registerLectureRoutes(app, {
  dir: contentDir,
  userFromRequest: async (req) => {
    const auth = req.headers.authorization || "";
    const tok = auth.startsWith("Bearer ") ? auth.slice(7) : "";
    return USERS[tok] || null;
  },
  isAdmin: async () => false,
  roleOf: (u) => (u && u.role === "admin" ? "admin" : "student"),
  hasEntitlement: async (uid, sub) => uid === "u_paid" && sub === "1904102",
  getStudyNotes: async () => fakeCol,
  limits: { perMinute: 500, writePerMinute: 500 }
});

const server = await new Promise((resolve) => { const s = app.listen(0, "127.0.0.1", () => resolve(s)); });
const base = `http://127.0.0.1:${server.address().port}`;
const req = (method, p, tok, body) => fetch(`${base}${p}`, {
  method,
  headers: {
    ...(tok ? { Authorization: `Bearer ${tok}` } : {}),
    ...(body ? { "Content-Type": "application/json" } : {})
  },
  ...(body ? { body: JSON.stringify(body) } : {})
});

try {
  // 1. Guests blocked from reading or writing
  assert.equal((await req("GET", "/api/lectures/1904102/1.1/study-notes")).status, 401);
  assert.equal((await req("POST", "/api/lectures/1904102/1.1/study-notes", null, { s: 0, q: "CPU", n: 0, t: "Note" })).status, 401);

  // 2. Students cannot create universal study notes
  assert.equal((await req("POST", "/api/lectures/1904102/1.1/study-notes", "student-free", { s: 0, q: "CPU", n: 0, t: "Note" })).status, 403);

  // 3. Validation checks for admin
  assert.equal((await req("POST", "/api/lectures/1904102/1.1/study-notes", "admin-tok", { s: 0, q: "   ", n: 0, t: "Note" })).status, 400);
  const longOk = await req("POST", "/api/lectures/1904102/1.1/study-notes", "admin-tok", { s: 0, q: "CPU", n: 0, t: "x".repeat(3000) });
  assert.equal(longOk.status, 201);
  const longNote = (await longOk.json()).note;
  assert.equal((await req("DELETE", `/api/lectures/1904102/1.1/study-notes/${longNote.id}`, "admin-tok")).status, 200);
  assert.equal((await req("POST", "/api/lectures/1904102/1.1/study-notes", "admin-tok", { s: 0, q: "CPU", n: 0, t: "x".repeat(3001) })).status, 400);
  // an empty note is a highlight for all students
  const hl = await req("POST", "/api/lectures/1904102/1.1/study-notes", "admin-tok", { s: 0, q: "CPU", n: 0, t: "   " });
  assert.equal(hl.status, 201);
  const hlNote = (await hl.json()).note;
  assert.equal(hlNote.t, "");
  assert.equal((await req("DELETE", "/api/lectures/1904102/1.1/study-notes/" + hlNote.id, "admin-tok")).status, 200);
  assert.equal((await req("POST", "/api/lectures/1904102/9.9/study-notes", "admin-tok", { s: 0, q: "CPU", n: 0, t: "Note" })).status, 404);

  // 4. Admin creates a universal study note -> student sees it immediately
  const cr = await req("POST", "/api/lectures/1904102/1.1/study-notes", "admin-tok", { s: 2, q: "English", n: 0, t: "Key exam term!" });
  assert.equal(cr.status, 201);
  const { note } = await cr.json();
  assert.ok(note.id.startsWith("sn_"));
  assert.equal(note.q, "English");
  assert.equal(note.t, "Key exam term!");

  const stGet = await req("GET", "/api/lectures/1904102/1.1/study-notes", "student-free");
  assert.equal(stGet.status, 200);
  const stData = await stGet.json();
  assert.equal(stData.notes.length, 1);
  assert.equal(stData.notes[0].t, "Key exam term!");

  // 5. Paid lecture gating enforced on GET study-notes too (Lecture 4.1+)
  assert.equal((await req("GET", "/api/lectures/1904102/5.1/study-notes", "student-free")).status, 403);
  assert.equal((await req("GET", "/api/lectures/1904102/5.1/study-notes", "student-paid")).status, 200);

  // 6. Student cannot edit or delete; Admin can edit and delete
  assert.equal((await req("PUT", `/api/lectures/1904102/1.1/study-notes/${note.id}`, "student-free", { t: "Hack" })).status, 403);
  assert.equal((await req("DELETE", `/api/lectures/1904102/1.1/study-notes/${note.id}`, "student-free")).status, 403);

  const up = await req("PUT", `/api/lectures/1904102/1.1/study-notes/${note.id}`, "admin-tok", { t: "Updated note!" });
  assert.equal(up.status, 200);
  assert.equal((await up.json()).note.t, "Updated note!");

  const del = await req("DELETE", `/api/lectures/1904102/1.1/study-notes/${note.id}`, "admin-tok");
  assert.equal(del.status, 200);
  assert.equal((await (await req("GET", "/api/lectures/1904102/1.1/study-notes", "student-free")).json()).notes.length, 0);

  console.log("test-study-notes.mjs: all 6 auth, gating, CRUD & validation checks passed.");
} finally {
  server.close();
}
