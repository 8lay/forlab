/* Tests that failed sign-ins are limited per username on the admin sign-in too, whichever network they come from,
   and that the admin sign-in and the site's sign-in share one count (server.js, failedSignInLimiter). */
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const port = 39000 + Math.floor(Math.random() * 900);
const env = { ...process.env, PORT: String(port), SESSION_SECRET: "test-admin-login-secret-123456", ADMIN_USERNAME: "owner-test", ADMIN_PASSWORD: "right-password-1" };
delete env.MONGODB_URI;
const child = spawn(process.execPath, ["server.js"], { cwd: root, env, stdio: ["ignore", "pipe", "pipe"] });
const base = `http://127.0.0.1:${port}`;
let ip = 1;
/* every attempt from a different network (Azure passes the address in X-Forwarded-For) */
const signIn = (route, username, password) => fetch(base + route, {
  method: "POST", headers: { "Content-Type": "application/json", "X-Forwarded-For": `10.9.${Math.floor(ip / 250)}.${(ip++ % 250) + 1}` },
  body: JSON.stringify({ username, password })
});

try {
  await new Promise((resolve, reject) => {
    const t = setTimeout(() => reject(new Error("server.js did not start")), 10000);
    child.stdout.on("data", (d) => { if (/listening/i.test(String(d))) { clearTimeout(t); resolve(); } });
    child.on("exit", (code) => reject(new Error("server.js exited " + code)));
  });

  /* the owner signs in; a success does not count */
  assert.equal((await signIn("/api/admin/login", "owner-test", "right-password-1")).status, 200);

  /* 10 wrong passwords for the owner, each from a new network: all refused, then the username is locked */
  for (let i = 0; i < 10; i++) assert.equal((await signIn("/api/admin/login", "owner-test", "guess-" + i)).status, 401, "wrong password " + i);
  const locked = await signIn("/api/admin/login", "OWNER-test", "right-password-1");
  assert.equal(locked.status, 429, "the 11th try is refused, even with the right password and any letter case");
  assert.match((await locked.json()).error, /Too many failed sign-ins/);

  /* the count is per username: another account is not affected */
  assert.equal((await signIn("/api/admin/login", "someone-else", "x")).status, 401);

  /* the admin sign-in and the site's sign-in share the count: 10 failures on the admin page lock the site sign-in too */
  for (let i = 0; i < 10; i++) await signIn("/api/admin/login", "solowarz-test", "guess-" + i);
  assert.equal((await signIn("/api/account/login", "solowarz-test", "guess-x")).status, 429, "the site sign-in shares the count");
} finally {
  child.kill();
}

console.log("Admin sign-in tests passed: failed tries are limited per username across networks and across both sign-ins.");
