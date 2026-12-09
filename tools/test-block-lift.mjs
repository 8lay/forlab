/* Tests that a block an admin lifts early stops covering the page that the third strike signed out.
   The strike that blocks an account hands that page a ticket; with it the page asks
   POST /api/account/block-status whether the block still stands. */
import assert from "node:assert/strict";
import { fakeCollection, makeApp } from "../docs/session/dev/fake-api.mjs";

const usersCol = fakeCollection();
const app = makeApp(usersCol, "test-block-lift-secret-1234567890");
const server = await new Promise((resolve) => { const s = app.listen(0, "127.0.0.1", () => resolve(s)); });
const base = `http://127.0.0.1:${server.address().port}`;
const call = (method, path, { token, body } = {}) => fetch(base + path, {
  method,
  headers: { "Content-Type": "application/json", "X-Forwarded-For": "10.0.7.1", ...(token ? { Authorization: "Bearer " + token } : {}) },
  body: body === undefined ? undefined : JSON.stringify(body)
}).then(async (r) => ({ status: r.status, json: await r.json().catch(() => ({})) }));

try {
  assert.equal((await call("POST", "/api/account/register", { body: { username: "reader7", password: "password123" } })).status, 201);
  const { json: { token } } = await call("POST", "/api/account/login", { body: { username: "reader7", password: "password123" } });

  /* the third strike blocks the account and gives the page a ticket */
  const hit = await call("POST", "/api/guard/strike", { token, body: { kind: "printscreen" } });
  assert.equal(hit.json.accountBlocked, true);
  assert.match(String(hit.json.ticket), /^b1\./);
  const ask = (ticket) => call("POST", "/api/account/block-status", { body: { ticket } });
  const still = await ask(hit.json.ticket);
  assert.equal(still.status, 200);
  assert.equal(still.json.blocked, true);
  assert.ok(still.json.until > Date.now());

  /* a made-up or altered ticket says nothing */
  assert.equal((await ask("b1.000000000000000000000000.x")).status, 400);
  assert.equal((await ask(hit.json.ticket.slice(0, -2) + "zz")).status, 400);
  assert.equal((await ask(undefined)).status, 400);

  /* an admin lifts the block: the same ticket now says it is over, and signing in works */
  const user = usersCol.docs.find((u) => u.username === "reader7");
  const lifted = await call("POST", `/api/admin/users/${user._id}/unblock`, { token: "admin-token", body: { account: true } });
  assert.equal(lifted.status, 200, JSON.stringify(lifted.json));
  assert.equal((await ask(hit.json.ticket)).json.blocked, false);
  assert.equal((await call("POST", "/api/account/login", { body: { username: "reader7", password: "password123" } })).status, 200);
  console.log("Block lift checks passed.");
} finally {
  server.close();
}
