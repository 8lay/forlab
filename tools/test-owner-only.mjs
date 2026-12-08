/* Tests for the owner-only changes (api/adminAuth.js ownerOnly): the CliQ payment details, prices and discounts, and
   account roles. Any Admin could change these before, so one admin account in the wrong hands could send students'
   payments to another CliQ alias or make more admins. Now only the owner (and the admin-log readers) can. */
import assert from "node:assert/strict";
import { fakeCollection, makeApp } from "../docs/session/dev/fake-api.mjs";

const usersCol = fakeCollection();
const app = makeApp(usersCol, "test-owner-only-secret");
const server = await new Promise((resolve) => { const s = app.listen(0, "127.0.0.1", () => resolve(s)); });
const base = `http://127.0.0.1:${server.address().port}`;
const OWNER = "admin-token";
let ip = 10;

async function req(method, url, { token = null, body = null } = {}) {
  const headers = { "X-Forwarded-For": "10.0.0.1" };
  if (token) headers.Authorization = `Bearer ${token}`;
  if (body !== null) headers["Content-Type"] = "application/json";
  const r = await fetch(base + url, { method, headers, body: body !== null ? JSON.stringify(body) : undefined });
  return { status: r.status, json: await r.json().catch(() => ({})) };
}
const register = async (username) => {
  const r = await fetch(base + "/api/account/register", { method: "POST", headers: { "Content-Type": "application/json", "X-Forwarded-For": `10.0.1.${ip++}` }, body: JSON.stringify({ username, password: "password123" }) });
  assert.equal(r.status, 201, `register ${username}`);
  return { token: (await r.json()).token, id: String(usersCol.docs.find((d) => d.username === username)._id) };
};

try {
  const solo = await register("solowarz"), helper = await register("helper"), student = await register("student1");
  for (const u of [solo, helper]) assert.equal((await req("POST", `/api/admin/users/${u.id}/role`, { token: OWNER, body: { role: "admin" } })).status, 200);
  const adminToken = async (u) => { const r = await req("POST", "/api/admin/account-login", { token: u.token }); assert.equal(r.status, 200); return r.json.token; };
  const soloA = await adminToken(solo), helperA = await adminToken(helper);

  /* the admin page is told who may change these, so it can hide the controls */
  assert.equal((await req("GET", "/api/admin/me", { token: OWNER })).json.canManage, true);
  assert.equal((await req("GET", "/api/admin/me", { token: soloA })).json.canManage, true);
  assert.equal((await req("GET", "/api/admin/me", { token: helperA })).json.canManage, false);

  const cliq = { alias: "FORLAB", receiverName: "Forlab Owner", bankName: "Bank" };
  assert.equal((await req("POST", "/api/admin/payments/config", { token: OWNER, body: cliq })).status, 200);

  /* 1. another admin can't change where students send money, the prices or anyone's role */
  const changes = [
    ["/api/admin/payments/config", { alias: "THIEF", receiverName: "Someone Else", bankName: "" }],
    ["/api/admin/payments/discount", { discountPercent: 100 }],
    ["/api/admin/payments/subject-pricing", { subjectId: "1904102", basePriceJod: 0 }],
    [`/api/admin/users/${student.id}/role`, { role: "admin" }]
  ];
  for (const [url, body] of changes) {
    const r = await req("POST", url, { token: helperA, body });
    assert.equal(r.status, 403, `another admin is refused: ${url}`);
    assert.equal(r.json.error, "Only the owner can change this.");
  }
  const cfg = (await req("GET", "/api/admin/payments/config", { token: helperA })).json;
  assert.equal(cfg.alias, "FORLAB", "the CliQ alias did not change");
  assert.equal(cfg.discountPercent, 0, "the discount did not change");
  assert.equal(usersCol.docs.find((d) => d.username === "student1").role ?? "student", "student", "the role did not change");

  /* 2. the owner and the log readers still can */
  for (const token of [OWNER, soloA]) {
    for (const [url, body] of changes.slice(1)) assert.equal((await req("POST", url, { token, body })).status, 200, url);
  }
  assert.equal((await req("POST", "/api/admin/payments/config", { token: soloA, body: { ...cliq, bankName: "Other bank" } })).status, 200);

  /* 3. other admin work is unchanged: the plain admin can still read payments and strike a student */
  assert.equal((await req("GET", "/api/admin/payments/orders", { token: helperA })).status, 200);
  assert.equal((await req("POST", `/api/admin/users/${student.id}/strike`, { token: helperA, body: { reason: "Test" } })).status, 200);

  /* 4. students and readers who are not signed in are still refused as before */
  assert.equal((await req("POST", "/api/admin/payments/config", { token: student.token, body: cliq })).status, 401);
  assert.equal((await req("POST", "/api/admin/payments/config", { body: cliq })).status, 401);
} finally {
  server.close();
}

console.log("Owner-only tests passed: only the owner changes the CliQ details, prices and roles; other admin work is unchanged.");
