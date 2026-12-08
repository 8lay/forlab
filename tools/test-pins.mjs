/* Tests for name pins (api/pins.js): accounts named in the code or settings (solowarz may take screenshots, the
   GUARD_EXEMPT_USERS accounts are never struck) keep that only for the account that first had the name. Accounts can
   be renamed, so before this anyone could take the name after a rename and get the same allowance. */
import assert from "node:assert/strict";
import { fakeCollection, makeApp } from "../docs/session/dev/fake-api.mjs";

const usersCol = fakeCollection();
const app = makeApp(usersCol, "test-pins-secret-1234567890");
const server = await new Promise((resolve) => { const s = app.listen(0, "127.0.0.1", () => resolve(s)); });
const base = `http://127.0.0.1:${server.address().port}`;
let ip = 20;
const call = (method, path, { token, body } = {}) => fetch(base + path, {
  method, headers: { "Content-Type": "application/json", "X-Forwarded-For": `10.0.7.${ip}`, ...(token ? { Authorization: "Bearer " + token } : {}) },
  body: body === undefined ? undefined : JSON.stringify(body)
}).then(async (r) => ({ status: r.status, json: await r.json().catch(() => ({})) }));
const register = async (username) => { ip++; const r = await call("POST", "/api/account/register", { body: { username, password: "password123" } }); assert.equal(r.status, 201, username); return r.json.token; };
const rename = async (token, username) => assert.equal((await call("POST", "/api/account/username", { token, body: { username } })).status, 200, "rename to " + username);
const status = (token) => call("GET", "/api/guard/status", { token }).then((r) => r.json);

try {
  /* the owner's account may take screenshots; the exempt account is never struck */
  const owner = await register("solowarz"), exempt = await register("owner_user"), student = await register("student1");
  assert.equal((await status(owner)).allowScreenshots, true);
  assert.equal((await status(exempt)).exempt, true);
  assert.equal((await status(student)).allowScreenshots, false);

  /* they rename their accounts; they keep what they had */
  await rename(owner, "owner2");
  await rename(exempt, "someone_else");
  assert.equal((await status(owner)).allowScreenshots, true, "the owner keeps the allowance after a rename");
  assert.equal((await status(exempt)).exempt, true, "the exempt account stays exempt after a rename");

  /* a student takes the free names: that gives them nothing */
  await rename(student, "solowarz");
  const other = await register("owner_user");
  assert.equal((await status(student)).allowScreenshots, false, "taking the name solowarz gives no screenshot allowance");
  assert.ok(!(await status(other)).exempt, "taking an exempt name does not exempt the account");
  const strike = await call("POST", "/api/guard/strike", { token: other, body: { kind: "devtools" } });
  assert.equal(strike.json.scope, "account", "and its attempts count as strikes");
} finally {
  server.close();
}

console.log("Name pin tests passed: a named allowance stays with the account that had the name, not the name.");
