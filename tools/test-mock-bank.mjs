/* Automated tests for GET /api/lectures/:subject/mock auth, 4.1+ gating, and 72-question bank integrity. */
import assert from "node:assert/strict";
import path from "node:path";
import { fileURLToPath } from "node:url";
import express from "express";
import { registerLectureRoutes } from "../api/lectures.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const app = express();

registerLectureRoutes(app, {
  dir: path.join(root, "content"),
  userFromRequest: async (req) => {
    const auth = req.headers.authorization || "";
    if (auth === "Bearer free-student") return { _id: "u-free", role: "student" };
    if (auth === "Bearer paid-student") return { _id: "u-paid", role: "student" };
    return null;
  },
  isAdmin: async (req) => req.headers.authorization === "Bearer admin-token",
  roleOf: (u) => (u && u.role === "admin" ? "admin" : "student"),
  hasEntitlement: async (uid, sub) => uid === "u-paid" && sub === "1904102"
});

const server = await new Promise((res) => { const s = app.listen(0, "127.0.0.1", () => res(s)); });
const base = `http://127.0.0.1:${server.address().port}`;

try {
  // 1. Unauthenticated request blocked with 401
  const r0 = await fetch(`${base}/api/lectures/1904102/mock`);
  assert.equal(r0.status, 401);

  // 2. Free signed-in student gets 1.1-3.3 ONLY (54 questions), zero 4.1+ leaks
  const rFree = await fetch(`${base}/api/lectures/1904102/mock`, {
    headers: { Authorization: "Bearer free-student" }
  });
  assert.equal(rFree.status, 200);
  const freeData = await rFree.json();
  assert.equal(freeData.unlockedAll, false);
  assert.equal(freeData.questions.length, 54);
  assert.ok(freeData.questions.every((q) => q.week <= 3), "Free user must not receive Week 4 mock questions!");
  assert.equal(freeData.lectures.filter((l) => l.locked).length, 3);

  // 3. Entitled student gets all 72 questions across all 12 lectures (24 scenario, 24 compare, 24 analysis)
  const rPaid = await fetch(`${base}/api/lectures/1904102/mock`, {
    headers: { Authorization: "Bearer paid-student" }
  });
  assert.equal(rPaid.status, 200);
  const paidData = await rPaid.json();
  assert.equal(paidData.unlockedAll, true);
  assert.equal(paidData.questions.length, 72);
  assert.equal(paidData.questions.filter((q) => q.kind === "scenario").length, 24);
  assert.equal(paidData.questions.filter((q) => q.kind === "compare").length, 24);
  assert.equal(paidData.questions.filter((q) => q.kind === "analysis").length, 24);

  // 4. Admin token gets all 72 questions
  const rAdm = await fetch(`${base}/api/lectures/1904102/mock`, {
    headers: { Authorization: "Bearer admin-token" }
  });
  assert.equal(rAdm.status, 200);
  const admData = await rAdm.json();
  assert.equal(admData.questions.length, 72);

  console.log("test-mock-bank.mjs: all 4 mock exam bank & gating checks passed (72 verified questions).");
} finally {
  server.close();
}
