/* Tests for the voice's daily limits (api/voice.js): each account has its own allowance, and the whole site has one
   more, counting only new text, so many new accounts can't run up the Azure bill. Text that was already read comes
   from the cache and costs nothing, so it is never refused. */
import assert from "node:assert/strict";
import express from "express";
import { ObjectId } from "mongodb";
import { registerVoiceRoutes } from "../api/voice.js";

let calls = 0;
const app = express();
app.use(express.json());
registerVoiceRoutes(app, {
  userFromRequest: async (req) => (req.headers["x-user"] ? { _id: new ObjectId(req.headers["x-user"].padStart(24, "0")) } : null),
  configured: () => true,
  settings: () => ({ key: "k", region: "westeurope" }),
  synthesize: async () => { calls++; return { audio: Buffer.from("ID3audio"), type: "audio/mpeg" }; },
  limits: { perMinute: 1000 },
  siteDailyChars: 1000
});
const server = await new Promise((resolve) => { const s = app.listen(0, "127.0.0.1", () => resolve(s)); });
const base = `http://127.0.0.1:${server.address().port}`;
const say = (user, text) => fetch(base + "/api/voice", { method: "POST", headers: { "Content-Type": "application/json", ...(user ? { "X-User": user } : {}) }, body: JSON.stringify({ text }) })
  .then(async (r) => ({ status: r.status, json: await r.json().catch(() => ({})) }));
const words = (n, seed) => (seed + " ").repeat(Math.ceil(n / (seed.length + 1))).slice(0, n).trim();

try {
  assert.equal((await say(null, "Hello")).status, 401, "signed-out readers can't use it");

  /* five new accounts each read 190 new characters: 950 of the site's 1000 */
  for (let i = 1; i <= 5; i++) assert.equal((await say(String(i), words(190, "user" + i))).status, 200, "account " + i);
  /* a sixth new account with 190 more new characters is past the site's limit: refused, with the device voice instead */
  const over = await say("6", words(190, "user6"));
  assert.equal(over.status, 429, "the site's daily limit refuses new text");
  assert.equal(over.json.quota, true, "the page switches to the device voice (quota)");
  const before = calls;
  /* text already read is still answered, from the cache, without calling Azure */
  assert.equal((await say("6", words(190, "user1"))).status, 200, "cached text is never refused");
  assert.equal(calls, before, "and costs nothing");
  /* a short new text that still fits is allowed */
  assert.equal((await say("7", "Short one.")).status, 200);
} finally {
  server.close();
}

console.log("Voice limit tests passed: each account and the whole site have a daily limit; cached text stays free.");
