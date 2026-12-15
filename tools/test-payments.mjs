/* End-to-end automated security & functional test suite for the Back-to-Back Secure CliQ System. */
import assert from "node:assert/strict";
import crypto from "node:crypto";
import {
  BASE_PRICE_FILS,
  computePriceFils,
  detectReceiptMime,
  formatJod,
  isPaidLecture,
  normalizeTxReference,
  parseDiscountPercent,
  validateReceiptInput
} from "../api/payments.js";
import { fakeCollection, makeApp } from "../docs/session/dev/fake-api.mjs";

/* ---- 1. Pure unit tests */
assert.equal(BASE_PRICE_FILS, 7000);
assert.equal(formatJod(7000), "7.000");
assert.equal(formatJod(5250), "5.250");
assert.equal(formatJod(50), "0.050");
assert.equal(formatJod(0), "0.000");

assert.equal(computePriceFils(0), 7000);
assert.equal(computePriceFils(10), 6300);
assert.equal(computePriceFils(25), 5250);
assert.equal(computePriceFils(50), 3500);
assert.equal(computePriceFils(100), 0);

assert.ok(parseDiscountPercent(-1).error);
assert.ok(parseDiscountPercent(100.01).error);
assert.ok(parseDiscountPercent(NaN).error);
assert.ok(parseDiscountPercent("abc").error);
assert.ok(parseDiscountPercent(null).error);
assert.equal(parseDiscountPercent("12.5").value, 12.5);

assert.equal(isPaidLecture("1.1"), false);
assert.equal(isPaidLecture("3.3"), false);
assert.equal(isPaidLecture("4.0"), false);
assert.equal(isPaidLecture("4.1"), true);
assert.equal(isPaidLecture("4.2"), true);
assert.equal(isPaidLecture("4.10"), true);
assert.equal(isPaidLecture("5.0"), true);
assert.equal(isPaidLecture("10.1"), true);
assert.equal(isPaidLecture("invalid"), true); /* fail-closed */

const fakePng = Buffer.concat([
  Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
  crypto.randomBytes(200)
]);
const fakeJpeg = Buffer.concat([
  Buffer.from([0xff, 0xd8, 0xff, 0xe0]),
  crypto.randomBytes(200)
]);
const fakePdf = Buffer.concat([
  Buffer.from("%PDF-1.7\n"),
  crypto.randomBytes(200)
]);
const evilHtml = Buffer.from("<html><script>alert(1)</script></html>" + " ".repeat(150));

assert.equal(detectReceiptMime(fakePng).mimeType, "image/png");
assert.equal(detectReceiptMime(fakeJpeg).mimeType, "image/jpeg");
assert.equal(detectReceiptMime(fakePdf).mimeType, "application/pdf");
assert.equal(detectReceiptMime(evilHtml), null);

assert.ok(validateReceiptInput({ name: "hack.png", dataBase64: evilHtml.toString("base64") }).error);
assert.ok(validateReceiptInput({ name: "tiny.png", dataBase64: Buffer.from([0x89, 0x50, 0x4e, 0x47]).toString("base64") }).error);
assert.equal(validateReceiptInput({ name: "ok.png", dataBase64: fakePng.toString("base64") }).value.mimeType, "image/png");

assert.equal(normalizeTxReference("clq-9988 7766").key, "CLQ99887766");
assert.ok(normalizeTxReference("ab").error);

/* ---- 2. Live HTTP API tests against real Express routes */
const usersCol = fakeCollection();
const app = makeApp(usersCol, "test-cliq-secret", {
  register: 100,
  login: 100,
  data: 1000,
  payments: { createOrder: 20, proof: 50, proofPerUser: 4 }
});

const server = await new Promise((resolve) => {
  const s = app.listen(0, "127.0.0.1", () => resolve(s));
});
const base = `http://127.0.0.1:${server.address().port}`;

async function req(method, url, { token = null, body = null } = {}) {
  const headers = {};
  if (token) headers.Authorization = `Bearer ${token}`;
  if (body !== null) headers["Content-Type"] = "application/json";
  const r = await fetch(base + url, { method, headers, body: body !== null ? JSON.stringify(body) : undefined });
  const ct = r.headers.get("content-type") || "";
  if (ct.includes("application/json")) {
    return { status: r.status, headers: r.headers, json: await r.json() };
  }
  return { status: r.status, headers: r.headers, buffer: Buffer.from(await r.arrayBuffer()) };
}

try {
  /* Register two students and one admin user */
  const s1 = await req("POST", "/api/account/register", { body: { username: "student_one", password: "password123" } });
  assert.equal(s1.status, 201);
  const s2 = await req("POST", "/api/account/register", { body: { username: "student_two", password: "password123" } });
  assert.equal(s2.status, 201);
  const admAcct = await req("POST", "/api/account/register", { body: { username: "admin_user", password: "password123" } });
  assert.equal(admAcct.status, 201);

  const ADMIN = "admin-token";
  /* Promote admin_user to admin role */
  const listU = await req("GET", "/api/admin/users", { token: ADMIN });
  const admDoc = listU.json.users.find((u) => u.username === "admin_user");
  const s1Doc = listU.json.users.find((u) => u.username === "student_one");
  const s2Doc = listU.json.users.find((u) => u.username === "student_two");
  const prom = await req("POST", `/api/admin/users/${admDoc.id}/role`, { token: ADMIN, body: { role: "admin" } });
  assert.equal(prom.status, 200);

  /* Strict server-side gating for Lectures 4.1+ */
  assert.equal((await req("GET", "/api/lectures/1904102/1.1")).status, 401);
  assert.equal((await req("GET", "/api/lectures/1904102/4.1")).status, 401);

  /* Student 1 can access < 4.1 */
  const l33 = await req("GET", "/api/lectures/1904102/3.3", { token: s1.json.token });
  assert.equal(l33.status, 200);
  assert.ok(l33.json.source.includes("window.LECTURE"));
  assert.equal((await req("GET", "/api/lectures/1904102/3.3/extra", { token: s1.json.token })).status, 200);

  /* Student 1 CANNOT access >= 4.1 (403 with zero content exposed) */
  for (const p of ["/api/lectures/1904102/4.1", "/api/lectures/1904102/4.1/extra", "/api/lectures/1904102/4.2", "/api/lectures/1904102/4.2/extra"]) {
    const r = await req("GET", p, { token: s1.json.token });
    assert.equal(r.status, 403, `Expected 403 for ${p}`);
    assert.equal(r.json.paymentRequired, true);
    assert.equal(r.json.source, undefined);
  }

  /* Admin account (role === "admin") and Owner token CAN access >= 4.1 */
  assert.equal((await req("GET", "/api/lectures/1904102/4.1", { token: admAcct.json.token })).status, 200);
  assert.equal((await req("GET", "/api/lectures/1904102/4.2/extra", { token: admAcct.json.token })).status, 200);
  assert.equal((await req("GET", "/api/lectures/1904102/4.1", { token: ADMIN })).status, 200);

  /* Student cannot access ANY admin payment route */
  assert.equal((await req("POST", "/api/admin/payments/discount", { token: s1.json.token, body: { discountPercent: 100 } })).status, 401);
  assert.equal((await req("POST", "/api/admin/payments/config", { token: s1.json.token, body: { alias: "HACK", receiverName: "Hack" } })).status, 401);
  assert.equal((await req("POST", "/api/admin/payments/entitlements/grant", { token: s1.json.token, body: { userId: s1Doc.id, subjectId: "1904102" } })).status, 401);

  /* Before CliQ config is set, checkout fails cleanly with 503 */
  assert.equal((await req("POST", "/api/payments/orders", { token: s1.json.token, body: { subjectId: "1904102" } })).status, 503);

  /* Admin configures CliQ details and sets Global Discount to 25% */
  const cfgRes = await req("POST", "/api/admin/payments/config", {
    token: ADMIN,
    body: { alias: "FORLAB", receiverName: "Forlab Academy", bankName: "Arab Bank" }
  });
  assert.equal(cfgRes.status, 200);
  assert.equal(cfgRes.json.config.configured, true);

  assert.equal((await req("POST", "/api/admin/payments/discount", { token: ADMIN, body: { discountPercent: 150 } })).status, 400);
  const disc25 = await req("POST", "/api/admin/payments/discount", { token: ADMIN, body: { discountPercent: 25 } });
  assert.equal(disc25.status, 200);
  assert.equal(disc25.json.config.finalAmountFils, 5250);
  assert.equal(disc25.json.config.finalAmountJod, "5.250");

  /* Tamper-proof checkout: Student 1 tries to pass bogus price/discount/status -> ignored! */
  const o1Res = await req("POST", "/api/payments/orders", {
    token: s1.json.token,
    body: { subjectId: "1904102", price: 0, amountFils: 1, discountPercent: 99, status: "APPROVED" }
  });
  assert.equal(o1Res.status, 201);
  const o1 = o1Res.json.order;
  assert.equal(o1.status, "PENDING");
  assert.equal(o1.amountFils, 5250);
  assert.equal(o1.amountJod, "5.250");
  assert.equal(o1.discountPercent, 25);
  assert.match(o1.referenceCode, /^FL-[23456789ABCDEFGHJKLMNPQRSTUVWXYZ]{6}$/);
  assert.equal(o1.cliq.alias, "FORLAB");
  assert.equal(o1.cliq.receiverName, "Forlab Academy");
  assert.equal(o1.cliq.bankName, "Arab Bank");

  /* Admin changes Global Discount to 50%: Student 1's pending order stays locked at 5.250 JOD,
     while Student 2's new order immediately gets 3.500 JOD (50% off)! */
  const disc50 = await req("POST", "/api/admin/payments/discount", { token: ADMIN, body: { discountPercent: 50 } });
  assert.equal(disc50.status, 200);
  assert.equal(disc50.json.config.finalAmountJod, "3.500");

  const o1Again = await req("POST", "/api/payments/orders", { token: s1.json.token, body: { subjectId: "1904102" } });
  assert.equal(o1Again.status, 200);
  assert.equal(o1Again.json.existing, true);
  assert.equal(o1Again.json.order.amountFils, 5250); /* Still locked! */

  const o2Res = await req("POST", "/api/payments/orders", { token: s2.json.token, body: { subjectId: "1904102" } });
  assert.equal(o2Res.status, 201);
  const o2 = o2Res.json.order;
  assert.equal(o2.amountFils, 3500);
  assert.equal(o2.amountJod, "3.500");
  assert.equal(o2.discountPercent, 50);

  /* Anti-fraud proof checks: fake HTML disguised as PNG is rejected */
  const badProof = await req("POST", `/api/payments/orders/${o1.id}/proof`, {
    token: s1.json.token,
    body: { txReference: "CLQ-99887766", receipt: { name: "fake.png", dataBase64: evilHtml.toString("base64") } }
  });
  assert.equal(badProof.status, 400);

  /* Student 2 cannot submit proof for Student 1's order */
  const hijack = await req("POST", `/api/payments/orders/${o1.id}/proof`, {
    token: s2.json.token,
    body: { txReference: "CLQ-99887766" }
  });
  assert.equal(hijack.status, 404);

  /* Student 1 submits valid PNG receipt + CliQ txRef */
  const goodProof1 = await req("POST", `/api/payments/orders/${o1.id}/proof`, {
    token: s1.json.token,
    body: {
      txReference: "CLQ-9988-7766",
      senderName: "Ahmad Ali",
      note: "Sent via Arab Bank",
      receipt: { name: "transfer.png", dataBase64: fakePng.toString("base64") }
    }
  });
  assert.equal(goodProof1.status, 200);
  assert.equal(goodProof1.json.order.status, "SUBMITTED");
  assert.equal(goodProof1.json.order.hasReceipt, true);

  /* Submitting proof NEVER unlocks Lecture 4.1 before admin approval! */
  assert.equal((await req("GET", "/api/lectures/1904102/4.1", { token: s1.json.token })).status, 403);

  /* Duplicate CliQ txRef (even differently formatted) is blocked in DB! */
  const dupTx = await req("POST", `/api/payments/orders/${o2.id}/proof`, {
    token: s2.json.token,
    body: { txReference: "clq 99887766", receipt: { name: "other.jpg", dataBase64: fakeJpeg.toString("base64") } }
  });
  assert.equal(dupTx.status, 409);

  /* Duplicate receipt image hash with a different txRef is ALSO blocked in DB! */
  const dupImg = await req("POST", `/api/payments/orders/${o2.id}/proof`, {
    token: s2.json.token,
    body: { txReference: "CLQ-1122-3344", receipt: { name: "copied.png", dataBase64: fakePng.toString("base64") } }
  });
  assert.equal(dupImg.status, 409);

  /* Student 2 submits valid unique proof */
  const goodProof2 = await req("POST", `/api/payments/orders/${o2.id}/proof`, {
    token: s2.json.token,
    body: { txReference: "CLQ-1122-3344", receipt: { name: "real.jpg", dataBase64: fakeJpeg.toString("base64") } }
  });
  assert.equal(goodProof2.status, 200);

  /* Per-user rate limit on proof endpoint triggers 429 on 4th attempt (limit was 3) */
  const rateHit = await req("POST", `/api/payments/orders/${o2.id}/proof`, {
    token: s2.json.token,
    body: { txReference: "CLQ-EXTRA" }
  });
  assert.equal(rateHit.status, 429);

  /* Admin can view Student 1's receipt with Bearer admin token; unauthenticated gets 401 */
  assert.equal((await req("GET", `/api/admin/payments/orders/${o1.id}/receipt`)).status, 401);
  const recView = await req("GET", `/api/admin/payments/orders/${o1.id}/receipt`, { token: ADMIN });
  assert.equal(recView.status, 200);
  assert.equal(recView.headers.get("content-type"), "image/png");
  assert.deepEqual(recView.buffer, fakePng);

  /* Admin REJECTS Student 2's order -> still 403 on Lecture 4.1, and Student 2 receives notice */
  const rej = await req("POST", `/api/admin/payments/orders/${o2.id}/reject`, {
    token: ADMIN,
    body: { reason: "Underpaid: received 2.000 JOD instead of 3.500 JOD" }
  });
  assert.equal(rej.status, 200);
  assert.equal(rej.json.order.status, "REJECTED");
  assert.equal((await req("GET", "/api/lectures/1904102/4.1", { token: s2.json.token })).status, 403);

  /* Admin APPROVES Student 1's order -> atomically grants entitlement, unlocks 4.1+ & extra quiz! */
  const appr = await req("POST", `/api/admin/payments/orders/${o1.id}/approve`, {
    token: ADMIN,
    body: { note: "Verified 5.250 JOD in Arab Bank SMS" }
  });
  assert.equal(appr.status, 200);
  assert.equal(appr.json.order.status, "APPROVED");
  assert.equal(appr.json.entitlement.status, "ACTIVE");

  /* Double-approve is blocked */
  assert.equal((await req("POST", `/api/admin/payments/orders/${o1.id}/approve`, { token: ADMIN, body: {} })).status, 409);

  /* Student 1 NOW has full access to Lectures 4.1, 4.1/extra, 4.2, 4.2/extra! */
  for (const p of ["/api/lectures/1904102/4.1", "/api/lectures/1904102/4.1/extra", "/api/lectures/1904102/4.2", "/api/lectures/1904102/4.2/extra"]) {
    const r = await req("GET", p, { token: s1.json.token });
    assert.equal(r.status, 200, `Expected 200 for ${p} after approval`);
    assert.ok(r.json.source.length > 50);
  }

  /* ...but paying for English for Computing does not open National Culture (3400100): its Unit 4 (4.1) is paid on its own */
  for (const p of ["/api/lectures/3400100/4.1", "/api/lectures/3400100/4.1/extra", "/api/lectures/3400100/4.1/pages/1"]) {
    const r = await req("GET", p, { token: s1.json.token });
    assert.equal(r.status, 403, `Expected 403 for ${p} without National Culture access`);
    assert.equal(r.json.paymentRequired, true);
    assert.equal(r.json.subjectId, "3400100");
    assert.equal(r.json.source, undefined);
  }
  assert.equal((await req("GET", "/api/lectures/3400100/4.1", { token: ADMIN })).status, 200, "the owner can read National Culture 4.1");

  /* Student 1 received live approval notice */
  const n1 = await req("GET", "/api/account/notices", { token: s1.json.token });
  assert.ok(n1.json.notices.some((n) => n.kind === "payment_approved"));

  /* Manual Grant & Immediate Revoke */
  const grant2 = await req("POST", "/api/admin/payments/entitlements/grant", {
    token: ADMIN,
    body: { userId: s2Doc.id, subjectId: "1904102", reason: "Scholarship" }
  });
  assert.equal(grant2.status, 200);
  assert.equal((await req("GET", "/api/lectures/1904102/4.1", { token: s2.json.token })).status, 200);

  const revoke2 = await req("POST", "/api/admin/payments/entitlements/revoke", {
    token: ADMIN,
    body: { userId: s2Doc.id, subjectId: "1904102", reason: "Refund issued" }
  });
  assert.equal(revoke2.status, 200);
  assert.equal((await req("GET", "/api/lectures/1904102/4.1", { token: s2.json.token })).status, 403);
  /* revoking is silent: the student gets no notice of it */
  const n2 = await req("GET", "/api/account/notices", { token: s2.json.token });
  assert.ok(!n2.json.notices.some((n) => n.kind === "access_revoked"), "A revoke must not notify the student");
  assert.ok(!(usersCol.docs.find((d) => d.username === "student_two").notices || []).some((n) => n.kind === "access_revoked"), "A revoke must not store a notice");

  /* Audit trail contains every single admin action */
  const audit = await req("GET", "/api/admin/payments/audit", { token: ADMIN });
  assert.equal(audit.status, 200);
  const actions = audit.json.logs.map((l) => l.action);
  for (const expected of ["CLIQ_CONFIG_UPDATED", "DISCOUNT_UPDATED", "ORDER_REJECTED", "ORDER_APPROVED", "ACCESS_GRANTED", "ACCESS_REVOKED"]) {
    assert.ok(actions.includes(expected), `Audit trail missing ${expected}`);
  }

  /* Users listing includes active entitlements */
  const usersAfter = await req("GET", "/api/admin/users", { token: ADMIN });
  const u1After = usersAfter.json.users.find((u) => u.username === "student_one");
  const u2After = usersAfter.json.users.find((u) => u.username === "student_two");
  assert.deepEqual(u1After.entitlements, ["1904102"]);
  assert.deepEqual(u2After.entitlements, []);

  /* Dynamic global base price & per-subject pricing + 100% free access */
  const baseUpd = await req("POST", "/api/admin/payments/discount", {
    token: ADMIN,
    body: { basePriceJod: 5.0, discountPercent: 20 }
  });
  assert.equal(baseUpd.status, 200);
  assert.equal(baseUpd.json.config.baseAmountFils, 5000);
  assert.equal(baseUpd.json.config.finalAmountFils, 4000);

  const subSet = await req("POST", "/api/admin/payments/subject-pricing", {
    token: ADMIN,
    body: { subjectId: "3400100", basePriceJod: 10.0, discountPercent: 100 }
  });
  assert.equal(subSet.status, 200);
  assert.equal(subSet.json.config.subjectPricing["3400100"].finalAmountFils, 0);
  assert.equal(subSet.json.config.subjectPricing["3400100"].isFree, true);
  assert.equal(subSet.json.config.subjectPricing["1904102"].finalAmountFils, 4000);

  /* Student 2 has no entitlement for 3400100, but 100% discount grants free access */
  assert.equal((await req("GET", "/api/lectures/3400100/4.1", { token: s2.json.token })).status, 200);

  const book = "/api/lectures/3400100/4.1/pages/";
  assert.equal((await req("GET", book + "1")).status, 401);
  for (const page of [1, 31]) {
    const r = await req("GET", book + page, { token: s2.json.token });
    assert.equal(r.status, 200);
    assert.equal(r.headers.get("cache-control"), "private, no-store");
    assert.equal(Buffer.from(r.json.image, "base64").toString("ascii", 8, 12), "WEBP");
  }
  assert.equal((await req("GET", book + "32", { token: s2.json.token })).status, 404);

  /* Resetting 3400100 pricing restores global price and 403 gate */
  const subReset = await req("POST", "/api/admin/payments/subject-pricing", {
    token: ADMIN,
    body: { subjectId: "3400100", basePriceJod: null, discountPercent: null }
  });
  assert.equal(subReset.status, 200);
  assert.equal(subReset.json.config.subjectPricing["3400100"].finalAmountFils, 4000);
  assert.equal(subReset.json.config.subjectPricing["3400100"].isFree, false);
  assert.equal((await req("GET", "/api/lectures/3400100/4.1", { token: s2.json.token })).status, 403);

  const audit2 = await req("GET", "/api/admin/payments/audit", { token: ADMIN });
  assert.ok(audit2.json.logs.some((l) => l.action === "SUBJECT_PRICING_UPDATED"));

  /* every subject folder in content/ can be granted, whatever its id, with no list to update */
  {
    const fs = await import("node:fs"), os = await import("node:os"), path = await import("node:path");
    const { discoverSubjects } = await import("../api/payments.js");
    const found = discoverSubjects(new URL("../content", import.meta.url).pathname);
    for (const id of fs.readdirSync(new URL("../content", import.meta.url)).filter((d) => !d.startsWith("."))) {
      if (fs.statSync(new URL(`../content/${id}`, import.meta.url)).isDirectory()) assert.ok(found.has(id), `subject folder ${id} can be granted`);
    }
    assert.equal(found.get("discrete-math").name, "Discrete Mathematics");
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "subj-"));
    fs.mkdirSync(path.join(tmp, "linear-algebra"));
    fs.mkdirSync(path.join(tmp, "..hidden"));
    const fresh = discoverSubjects(tmp);
    assert.equal(fresh.get("linear-algebra").name, "Linear Algebra", "a new subject with no subject.json gets a name from its id");
    assert.ok(!fresh.has("..hidden"));
    fs.rmSync(tmp, { recursive: true });
  }
  console.log("ALL PAYMENT, ANTI-FRAUD, GATING & AUDIT TESTS PASSED!");
} finally {
  server.close();
}
