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

  console.log("ALL STRIKE REVOCATION & HISTORY TESTS PASSED!");
} finally {
  server.close();
}
