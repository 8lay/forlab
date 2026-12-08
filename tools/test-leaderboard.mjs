/* Tests for the leaderboard's XP count (api/accounts.js countedXp): the pages count XP themselves, so a reader could
   save any number. The leaderboard counts each item up to 250, at most 6,000 a day, and nothing dated in the future;
   honest progress counts in full. */
import assert from "node:assert/strict";
import { fakeCollection, makeApp } from "../docs/session/dev/fake-api.mjs";

const usersCol = fakeCollection();
const app = makeApp(usersCol, "test-leaderboard-secret-12345");
const server = await new Promise((resolve) => { const s = app.listen(0, "127.0.0.1", () => resolve(s)); });
const base = `http://127.0.0.1:${server.address().port}`;
let ip = 30;
const register = async (username) => {
  ip++;
  const r = await fetch(base + "/api/account/register", { method: "POST", headers: { "Content-Type": "application/json", "X-Forwarded-For": `10.0.8.${ip}` }, body: JSON.stringify({ username, password: "password123" }) });
  assert.equal(r.status, 201);
};
const setXp = (username, items) => {
  const doc = usersCol.docs.find((d) => d.username === username);
  doc.data = JSON.stringify({ prefs: {}, progress: { efc: { xp: { items } } } });
};

try {
  const now = Date.now(), hour = 3600000;
  /* an honest reader: sections, a passed quiz and an extra quiz with a new best (160) */
  await register("honest");
  setXp("honest", { "sec:1.1:0": { v: 25, at: now - 3 * hour }, "quiz-pass:1.1": { v: 80, at: now - 2 * hour }, "xq:1.1": { v: 160, at: now - hour } });
  /* a reader who saved their own numbers: one huge item, many 250s on one day, and items dated next year */
  await register("faker");
  const items = { "made-up": { v: 1e9, at: now - hour } };
  for (let i = 0; i < 100; i++) items["x" + i] = { v: 250, at: now - hour };
  items["future"] = { v: 200, at: now + 365 * 864e5 };
  setXp("faker", items);

  const board = await fetch(base + "/api/leaderboard").then((r) => r.json());
  const row = (name) => board.leaders.find((e) => e.username === name);
  assert.equal(row("honest").totalXp, 265, "honest progress counts in full");
  assert.ok(row("faker").totalXp <= 6000 + 250, "a made-up day counts at most the day's limit, got " + row("faker").totalXp);
  assert.ok(row("faker").totalXp >= 6000 - 250, "but still counts real-looking items");
  assert.ok(row("faker").monthlyXp <= row("faker").totalXp);
} finally {
  server.close();
}

console.log("Leaderboard tests passed: honest XP counts in full; made-up XP is bounded per item and per day.");
