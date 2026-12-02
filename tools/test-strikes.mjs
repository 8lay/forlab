/* Automated regression tests for strike migration, deterministic IDs, revocation, ended-block protection, and history cleanup. */
import assert from "node:assert/strict";
import * as Strikes from "../api/strikes.js";
import { fakeCollection, makeApp } from "../docs/session/dev/fake-api.mjs";

/* ---- 1. Pure unit tests on legacy strikeLog migration */
const legacyUser = {
  strikes: 1,
  strikeLog: [
    { at: 1795026420000 },
    { at: 1795026421000 },
    { at: 1795026422000 },
    { at: 1795026480000 },
    { at: 1795026481000 },
    { at: 1795026482000 },
    { at: 1795026780000 }
  ]
};
const st1 = Strikes.stateOf(legacyUser);
const st2 = Strikes.stateOf(legacyUser);
assert.deepEqual(st1.record.map((s) => s.id), st2.record.map((s) => s.id), "Legacy strike IDs must be deterministic across reads");
const activeLegacy = st1.record.find((s) => s.status === "active");
assert.ok(activeLegacy, "Legacy user must have 1 active strike");
assert.equal(Strikes.activeCount(st1.record), 1);

/* Revoking the legacy active strike must succeed using the ID read earlier */
const revRes = Strikes.revokeStrike(st2, activeLegacy.id);
assert.equal(revRes.error, undefined);
assert.equal(revRes.strikes, 0);
assert.equal(Strikes.activeCount(st2.record), 0);

/* Trying to revoke a legacy ended-block spent strike must fail with 409 (not resurrect old strikes) */
const spentLegacy = st2.record.find((s) => s.status === "spent");
const revOld = Strikes.revokeStrike(st2, spentLegacy.id);
assert.equal(revOld.status, 409);
assert.equal(Strikes.activeCount(st2.record), 0);

/* Active strike-block: revoking a strike from the CURRENT block lifts the block and restores 2 of 3 */
const now = Date.now();
const fresh = Strikes.stateOf({});
Strikes.addStrike(fresh, { source: "admin", reason: "s1" }, { durations: [60000], now });
Strikes.addStrike(fresh, { source: "admin", reason: "s2" }, { durations: [60000], now: now + 1000 });
const third = Strikes.addStrike(fresh, { source: "admin", reason: "s3" }, { durations: [60000], now: now + 2000 });
assert.ok(third.block, "3rd strike must trigger a block");
assert.equal(Strikes.activeCount(fresh.record), 0);
const viewBlocked = Strikes.recordView(fresh, now + 3000);
assert.equal(viewBlocked.filter((x) => x.canRevoke && x.blockOn).length, 3);

/* If the block already ended (after 60s), its strikes are NO LONGER revocable and never resurrect expired strikes */
const viewEnded = Strikes.recordView(fresh, now + 120000);
assert.equal(viewEnded.filter((x) => x.canRevoke).length, 0);
const revAfterEnd = Strikes.revokeStrike(fresh, fresh.record[2].id, { now: now + 120000 });
assert.equal(revAfterEnd.status, 409);
assert.equal(Strikes.activeCount(fresh.record), 0);

/* While the block IS still active, revoking one strike lifts it and restores 2 active strikes */
const revDuringBlock = Strikes.revokeStrike(fresh, fresh.record[2].id, { now: now + 5000 });
assert.equal(revDuringBlock.lifted, true);
assert.equal(revDuringBlock.strikes, 2);

/* clearHistory removes resolved entries without touching active strikes */
const clrHist = Strikes.clearHistory(fresh, { now: now + 6000 });
assert.equal(clrHist.removed, 1);
assert.equal(clrHist.strikes, 2);
assert.equal(fresh.record.length, 2);

/* ---- 2. Live HTTP API test against Express routes (simulating the exact production legacy user!) */
const usersCol = fakeCollection();
const app = makeApp(usersCol, "test-strikes-secret");
const server = await new Promise((resolve) => {
  const s = app.listen(0, "127.0.0.1", () => resolve(s));
});
const base = `http://127.0.0.1:${server.address().port}`;
const ADMIN = "admin-token";

async function req(method, url, { token = null, body = null } = {}) {
  const headers = {};
  if (token) headers.Authorization = `Bearer ${token}`;
  if (body !== null) headers["Content-Type"] = "application/json";
  const r = await fetch(base + url, { method, headers, body: body !== null ? JSON.stringify(body) : undefined });
  return { status: r.status, json: await r.json().catch(() => ({})) };
}

try {
  const reg = await req("POST", "/api/account/register", { body: { username: "legacy_qa", password: "password123" } });
  assert.equal(reg.status, 201);

  /* Inject legacy strikeLog + strikes: 1 directly into DB (no strikeRecord field, matching production!) */
  const doc = usersCol.docs.find((d) => d.username === "legacy_qa");
  doc.strikes = 1;
  doc.strikeLog = legacyUser.strikeLog.slice();

  const u1 = (await req("GET", "/api/admin/users", { token: ADMIN })).json.users.find((u) => u.username === "legacy_qa");
  assert.equal(u1.strikes, 1);
  const activeItem = u1.strikeRecord.find((x) => x.status === "active");
  assert.ok(activeItem && activeItem.canRevoke === true);
  assert.equal(u1.strikeRecord.filter((x) => x.status === "spent").every((x) => x.canRevoke === false), true);

  /* Revoke the active legacy strike via API -> must succeed (200) and drop strikes to 0! */
  const revApi = await req("POST", `/api/admin/users/${u1.id}/strikes/${encodeURIComponent(activeItem.id)}/revoke`, {
    token: ADMIN,
    body: {}
  });
  assert.equal(revApi.status, 200);
  assert.equal(revApi.json.strikes, 0);

  /* Subsequent GET /api/admin/users reflects strikes === 0 and status === "revoked" */
  const u2 = (await req("GET", "/api/admin/users", { token: ADMIN })).json.users.find((u) => u.username === "legacy_qa");
  assert.equal(u2.strikes, 0);
  assert.equal(u2.strikeRecord.find((x) => x.id === activeItem.id).status, "revoked");

  /* Clear past history removes all 7 resolved entries cleanly */
  const chApi = await req("POST", `/api/admin/users/${u1.id}/strikes/clear-history`, { token: ADMIN, body: {} });
  assert.equal(chApi.status, 200);
  assert.equal(chApi.json.removed, 7);

  const u3 = (await req("GET", "/api/admin/users", { token: ADMIN })).json.users.find((u) => u.username === "legacy_qa");
  assert.equal(u3.strikes, 0);
  assert.equal(u3.strikeRecord.length, 0);

  /* ---- 3. User notice 30-day expiration & 5-notice display cap (full history preserved in DB for admin!) */
  const reg2 = await req("POST", "/api/account/register", { body: { username: "notice_user", password: "password123" } });
  assert.equal(reg2.status, 201);
  const userTok = reg2.json.token;
  const nDoc = usersCol.docs.find((d) => d.username === "notice_user");
  const nowMs = Date.now();
  const dayMs = 24 * 60 * 60 * 1000;
  /* Put 2 expired notices (>30 days old) + 7 recent notices into the DB */
  nDoc.notices = [
    { id: "old1", at: nowMs - 45 * dayMs, kind: "strike", title: "Old 1", text: "Expired", read: false, delivered: false },
    { id: "old2", at: nowMs - 31 * dayMs, kind: "strike", title: "Old 2", text: "Expired", read: false, delivered: false },
    { id: "r1", at: nowMs - 10 * dayMs, kind: "info", title: "Recent 1", text: "One", read: false, delivered: false },
    { id: "r2", at: nowMs - 9 * dayMs, kind: "info", title: "Recent 2", text: "Two", read: false, delivered: false },
    { id: "r3", at: nowMs - 8 * dayMs, kind: "info", title: "Recent 3", text: "Three", read: false, delivered: false },
    { id: "r4", at: nowMs - 7 * dayMs, kind: "info", title: "Recent 4", text: "Four", read: false, delivered: false },
    { id: "r5", at: nowMs - 6 * dayMs, kind: "info", title: "Recent 5", text: "Five", read: false, delivered: false },
    { id: "r6", at: nowMs - 5 * dayMs, kind: "info", title: "Recent 6", text: "Six", read: false, delivered: false },
    { id: "r7", at: nowMs - 1 * dayMs, kind: "info", title: "Recent 7", text: "Seven", read: false, delivered: false },
    /* a revoke notice sent before revoking became silent: never shown to the student */
    { id: "rv", at: nowMs - 2 * 60 * 1000, kind: "access_revoked", title: "Access revoked", text: "Hidden", read: false, delivered: false }
  ];

  const userNotices = await req("GET", "/api/account/notices", { token: userTok });
  assert.equal(userNotices.status, 200);
  assert.equal(userNotices.json.notices.length, 5, "User must only see up to 5 recent notices");
  assert.deepEqual(userNotices.json.notices.map((x) => x.id), ["r7", "r6", "r5", "r4", "r3"]);
  assert.equal(userNotices.json.unread, 5, "Unread count must only count visible notices");
  assert.equal(nDoc.notices.length, 10, "Full notice history must remain untouched in DB for admin");

  const pingRes = await req("POST", "/api/account/ping", { token: userTok, body: { tab: "tab_test_12345" } });
  assert.equal(pingRes.status, 200);
  assert.equal(pingRes.json.unread, 5);
  assert.equal(pingRes.json.notices.length, 5);
  assert.ok(!pingRes.json.notices.some((x) => x.id === "old1" || x.id === "old2" || x.id === "r1" || x.id === "r2"));
  assert.ok(!pingRes.json.notices.some((x) => x.id === "rv") && !userNotices.json.notices.some((x) => x.id === "rv"), "A revoke notice is never shown to the student");

  /* ---- 4. User username change */
  const badName = await req("POST", "/api/account/username", { token: userTok, body: { username: "a" } });
  assert.equal(badName.status, 400);

  const takenName = await req("POST", "/api/account/username", { token: userTok, body: { username: "LEGACY_QA" } });
  assert.equal(takenName.status, 409);

  const renamed = await req("POST", "/api/account/username", { token: userTok, body: { username: "fresh_handle" } });
  assert.equal(renamed.status, 200);
  assert.equal(renamed.json.username, "fresh_handle");

  /* Case-only change of own username must succeed */
  const recased = await req("POST", "/api/account/username", { token: userTok, body: { username: "Fresh_Handle" } });
  assert.equal(recased.status, 200);
  assert.equal(recased.json.username, "Fresh_Handle");

  const acctAfter = await req("GET", "/api/account", { token: userTok });
  assert.equal(acctAfter.status, 200);
  assert.equal(acctAfter.json.username, "Fresh_Handle");

  const adminAfter = (await req("GET", "/api/admin/users", { token: ADMIN })).json.users.find((u) => u.username === "Fresh_Handle");
  assert.ok(adminAfter, "Admin user list must reflect the updated username");

  console.log("ALL STRIKE REVOCATION, NOTICES RETENTION & USERNAME CHANGE TESTS PASSED!");
} finally {
  server.close();
}
