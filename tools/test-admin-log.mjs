/* The admin log (api/adminLog.js): what it records, who can read it, and what it never stores. */
import assert from "node:assert/strict";
import { describe } from "../api/adminLog.js";
import { fakeCollection, makeApp } from "../docs/session/dev/fake-api.mjs";

const usersCol = fakeCollection();
const app = makeApp(usersCol, "test-admin-log-secret");
const server = await new Promise((resolve) => { const s = app.listen(0, "127.0.0.1", () => resolve(s)); });
const base = `http://127.0.0.1:${server.address().port}`;
const OWNER = "admin-token";
let ip = 10;

async function req(method, url, { token = null, body = null, from = null } = {}) {
  const headers = { "X-Forwarded-For": from || "10.0.0.1" };
  if (token) headers.Authorization = `Bearer ${token}`;
  if (body !== null) headers["Content-Type"] = "application/json";
  const r = await fetch(base + url, { method, headers, body: body !== null ? JSON.stringify(body) : undefined });
  return { status: r.status, json: await r.json().catch(() => ({})) };
}
const logDocs = async () => (await req("GET", "/debug/admin-log")).json;
const register = async (username) => {
  const r = await req("POST", "/api/account/register", { body: { username, password: "password123" }, from: `10.0.1.${ip++}` });
  assert.equal(r.status, 201, `register ${username}`);
  return { token: r.json.token, id: String(usersCol.docs.find((d) => d.username === username)._id) };
};

try {
  /* ---- accounts: the two readers, another admin, and a student */
  const solo = await register("solowarz"), omar = await register("omaradel"), mallory = await register("mallory"), victim = await register("victim");
  for (const u of [solo, omar, mallory]) assert.equal((await req("POST", `/api/admin/users/${u.id}/role`, { token: OWNER, body: { role: "admin" } })).status, 200);
  const adminToken = async (u) => { const r = await req("POST", "/api/admin/account-login", { token: u.token }); assert.equal(r.status, 200); return r.json.token; };
  const soloA = await adminToken(solo), omarA = await adminToken(omar), malA = await adminToken(mallory);

  /* ---- who can read it */
  assert.equal((await req("GET", "/api/admin/me", { token: OWNER })).json.canReadLog, true, "owner can read");
  assert.equal((await req("GET", "/api/admin/me", { token: soloA })).json.canReadLog, true, "solowarz can read");
  assert.equal((await req("GET", "/api/admin/me", { token: omarA })).json.canReadLog, true, "omaradel can read");
  assert.equal((await req("GET", "/api/admin/me", { token: malA })).json.canReadLog, false, "another admin cannot");
  assert.equal((await req("GET", "/api/admin/log", { token: malA })).status, 404, "another admin gets Not found");
  assert.equal((await req("GET", "/api/admin/log", { token: victim.token })).status, 401, "a student is refused");
  assert.equal((await req("GET", "/api/admin/log")).status, 401, "no sign-in is refused");
  assert.equal((await req("GET", "/api/admin/log", { token: soloA })).status, 200);
  assert.equal((await req("GET", "/api/admin/log", { token: OWNER })).status, 200);

  /* ---- what another admin does is recorded, with who did it and to whom */
  assert.equal((await req("POST", `/api/admin/users/${victim.id}/strike`, { token: malA, body: { reason: "Shared answers" } })).status, 200);
  /* only the owner (and the log readers) may change a role; another admin is refused, and that is not recorded */
  assert.equal((await req("POST", `/api/admin/users/${victim.id}/role`, { token: malA, body: { role: "qa" } })).status, 403);
  assert.equal((await req("POST", `/api/admin/users/${victim.id}/role`, { token: soloA, body: { role: "qa" } })).status, 200);
  assert.equal((await req("POST", `/api/admin/users/${victim.id}/block`, { token: malA, body: { account: true, minutes: 90 } })).status, 200);
  assert.equal((await req("POST", `/api/admin/users/${victim.id}/unblock`, { token: malA, body: { account: true } })).status, 200);
  assert.equal((await req("POST", "/api/admin/signups", { token: malA, body: { open: false } })).status, 200);
  assert.equal((await req("POST", "/api/admin/signups", { token: malA, body: { open: true } })).status, 200);
  /* a refused action is not recorded */
  assert.equal((await req("POST", `/api/admin/users/${mallory.id}/strike`, { token: malA, body: {} })).status, 409);

  const log = (await req("GET", "/api/admin/log", { token: OWNER })).json.entries;
  const by = (action) => log.filter((e) => e.action === action);
  const strike = by("strike")[0];
  assert.ok(strike, "strike recorded");
  assert.equal(strike.actor.username, "mallory");
  assert.equal(strike.actor.kind, "admin");
  assert.equal(strike.target.username, "victim");
  assert.match(strike.text, /Gave a strike \(1 of 3\)\. Reason: Shared answers/);
  const role = by("role").find((e) => e.target.username === "victim");
  assert.match(role.text, /from Student to QA/);
  assert.equal(role.actor.username, "solowarz");
  assert.equal(by("role").filter((e) => e.actor.username === "mallory").length, 0, "the refused role change is not recorded");
  assert.equal(by("role").filter((e) => e.actor.kind === "owner").length, 3, "the owner's three role changes are recorded");
  assert.match(by("block")[0].text, /Blocked the account for 2 hours/);
  assert.match(by("unblock")[0].text, /Unblocked the account/);
  assert.deepEqual(by("switch-signups").map((e) => e.text), ["Turned new sign-ups on", "Turned new sign-ups off"]);
  assert.equal(log.filter((e) => e.target && e.target.username === "mallory" && e.action === "strike").length, 0, "the refused self-strike is not recorded");
  assert.equal(by("admin-signin").length, 3, "each admin's sign-in to the admin page is recorded");

  /* ---- automatic strikes and blocks: on an account, and on a network with no account */
  const v2 = await req("POST", "/api/account/login", { body: { username: "victim", password: "password123" }, from: "10.0.9.9" });
  assert.equal(v2.status, 200);
  for (let i = 0; i < 3; i++) assert.equal((await req("POST", "/api/guard/strike", { token: v2.json.token, body: { kind: "devtools" }, from: "10.0.9.9" })).status, 200);
  for (let i = 0; i < 3; i++) assert.equal((await req("POST", "/api/guard/strike", { body: { kind: "save" }, from: "10.0.7.7" })).status, 200);
  const auto = (await req("GET", "/api/admin/log", { token: soloA })).json.entries.filter((e) => e.actor.kind === "system");
  const accAuto = auto.filter((e) => e.target.kind === "account");
  assert.equal(accAuto.length, 3, "three automatic account strikes (the admin's block used up the earlier strike)");
  assert.equal(accAuto[0].action, "auto-block", "the third one blocks the account");
  assert.deepEqual(accAuto.slice(1).map((e) => e.action), ["auto-strike", "auto-strike"]);
  assert.match(accAuto[0].text, /opening the developer tools .*\(3 of 3\)\. The account was blocked for/);
  assert.equal(accAuto[0].target.username, "victim");
  /* a reader who is not signed in: each strike is logged on the network, which is never blocked for it */
  const netAuto = auto.filter((e) => e.target.kind === "network");
  assert.equal(netAuto.length, 3);
  assert.deepEqual(netAuto.map((e) => e.action), ["auto-strike", "auto-strike", "auto-strike"], "no automatic network block");
  assert.match(netAuto[0].text, /saving the page on a Forlab page, by a reader who was not signed in, from network \S{6} \(3 from that network today\)\. Only that reader's browser is blocked after 3; the network is not\./);

  /* ---- the owner's password sign-in is recorded; no password or token is ever stored */
  assert.equal((await req("POST", "/api/admin/login", { body: { username: "admin", password: "admin-pass" } })).status, 200);
  assert.equal((await req("POST", "/api/admin/login", { body: { username: "admin", password: "wrong-pass" } })).status, 401);
  const all = JSON.stringify(await logDocs());
  for (const secret of ["admin-pass", "wrong-pass", "password123", soloA, malA, solo.token]) assert.ok(!all.includes(secret), "nothing secret in the log");
  assert.equal((await logDocs()).filter((e) => e.action === "owner-signin").length, 1, "only the successful owner sign-in");

  /* ---- an Admin-role account signs in on the form with its own Forlab username and password */
  const formIn = (username, password) => req("POST", "/api/admin/login", { body: { username, password } });
  const soloForm = await formIn("Solowarz", "password123");
  assert.equal(soloForm.status, 200, "an admin account signs in with its Forlab password (any letter case in the name)");
  assert.equal(soloForm.json.username, "solowarz");
  assert.equal((await req("GET", "/api/admin/me", { token: soloForm.json.token })).json.username, "solowarz");
  assert.equal((await req("GET", "/api/admin/messages", { token: soloForm.json.token })).status, 200, "the token opens the admin page");
  assert.equal((await formIn("solowarz", "wrong-pass")).status, 401, "a wrong password is refused");
  assert.equal((await formIn("nobody-here", "password123")).status, 401, "an unknown account is refused");
  const studentForm = await formIn("victim", "password123");
  assert.equal(studentForm.status, 401, "a student account is refused");
  assert.equal(studentForm.json.error, "Invalid username or password", "with the same plain refusal");
  assert.equal((await formIn(null, "password123")).status, 401);
  const formLog = (await logDocs()).filter((e) => e.action === "admin-signin" && /Forlab username and password/.test(e.text));
  assert.equal(formLog.length, 1, "the account's form sign-in is recorded once");
  assert.equal(formLog[0].actor.kind, "admin");
  assert.equal(formLog[0].actor.username, "solowarz");
  assert.ok(!JSON.stringify(await logDocs()).includes(soloForm.json.token), "its token is not in the log");
  /* taking the Admin role away ends the form sign-in too */
  assert.equal((await req("POST", `/api/admin/users/${mallory.id}/role`, { token: OWNER, body: { role: "student" } })).status, 200);
  assert.equal((await formIn("mallory", "password123")).status, 401, "a former admin is refused");
  assert.equal((await req("POST", `/api/admin/users/${mallory.id}/role`, { token: OWNER, body: { role: "admin" } })).status, 200);

  /* ---- the readers are pinned by account id: renaming another account to "omaradel" gives it nothing */
  assert.equal((await req("POST", "/api/account/username", { token: omar.token, body: { username: "omar_new" } })).status, 200);
  assert.equal((await req("POST", "/api/account/username", { token: mallory.token, body: { username: "omaradel" } })).status, 200);
  const malA2 = await adminToken(mallory);
  assert.equal((await req("GET", "/api/admin/log", { token: malA2 })).status, 404, "a renamed impostor still cannot read it");
  assert.equal((await req("GET", "/api/admin/log", { token: omarA })).status, 200, "the real omaradel account still can, under its new name");

  /* ---- there is no way to change or delete it */
  for (const [m, u] of [["DELETE", "/api/admin/log"], ["POST", "/api/admin/log"], ["PUT", "/api/admin/log"]]) {
    assert.equal((await req(m, u, { token: OWNER, body: {} })).status, 404, `${m} /api/admin/log does not exist`);
  }

  /* ---- paging: newest first, then older with ?before= */
  for (let i = 0; i < 120; i++) await req("POST", "/api/admin/signin", { token: OWNER, body: { open: true } });
  const p1 = (await req("GET", "/api/admin/log", { token: OWNER })).json;
  assert.equal(p1.entries.length, 100);
  assert.equal(p1.more, true);
  const p2 = (await req("GET", `/api/admin/log?before=${p1.entries[99].id}`, { token: OWNER })).json;
  const total = (await logDocs()).length;
  assert.equal(p1.entries.length + p2.entries.length, total, "two pages hold every entry once");
  assert.equal(new Set(p1.entries.concat(p2.entries).map((e) => e.id)).size, total);
  assert.ok(p1.entries.every((e, i, a) => !i || a[i - 1].at >= e.at), "newest first");

  /* ---- the plain-English lines for actions the HTTP test does not reach */
  const d = (o) => describe({ duration: (ms) => `${Math.round(ms / 60000)} min`, ...o });
  assert.match(d({ method: "POST", path: "/payments/orders/abc/approve", out: { order: { userId: "u1", username: "sara", referenceCode: "CLQ1", amountJod: "5.000", subjectName: "English for Computing" } } }).text, /Approved payment CLQ1 \(5\.000 JOD\) for English for Computing, which gives access/);
  assert.equal(d({ method: "POST", path: "/payments/entitlements/grant", body: { userId: "u1", subjectId: "1904102", reason: "Scholarship" }, out: { entitlement: { username: "sara" } } }).text, "Gave access to 1904102. Reason: Scholarship");
  assert.equal(d({ method: "POST", path: "/payments/entitlements/revoke", body: { userId: "u1", subjectId: "1904102" } }).action, "access-revoke");
  assert.equal(d({ method: "POST", path: "/blocks/abcdef123/unblock" }).text, "Unblocked network ABCDEF");
  assert.equal(d({ method: "POST", path: "/users/x/block", body: { account: true, network: true, permanent: true } }).text, "Blocked the account and its network permanently");
  assert.equal(d({ method: "POST", path: "/voice/test" }), null);
  assert.equal(d({ method: "GET", path: "/exams/questions/export", out: { subjectName: "الثقافة الوطنية", count: 120 } }).text, "Downloaded the question bank of الثقافة الوطنية (120 questions, with answers)");
  assert.equal(d({ method: "POST", path: "/exams/questions/import", out: { imported: 79, subjectName: "الثقافة الوطنية", addedTopics: [{ unit: 4, title: "مرتكزات الأمن الوطني الأردني" }] } }).text, 'Imported 79 questions into الثقافة الوطنية and added the topic "مرتكزات الأمن الوطني الأردني" (unit 4)');

  console.log("test-admin-log.mjs: all admin log checks passed.");
} finally {
  server.close();
}
