/* Checks that the Windows exam app (exam-client/src/Json.cs and Api.cs) writes request bodies and signatures
   exactly as the server checks them (signRequest in api/exams.js). Needs the .NET SDK:
   node exam-client/tests/sign-check.mjs */
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { signRequest } from "../../api/exams.js";

const here = path.dirname(fileURLToPath(import.meta.url));
const key = "k3y_-ABCdef0123456789abcdefghijKLMNOPQRSTUV";
const cases = [
  { method: "GET", path: "/api/exam/sessions/abc_DEF-123/q/7", ts: 1764850000123, key, body: null },
  { method: "POST", path: "/api/exam/sessions/abc/heartbeat", ts: 1764850000999, key, body: {} },
  { method: "PUT", path: "/api/exam/sessions/abc/q/1", ts: 1764850001000, key, body: { choice: "c_9x-Y" } },
  { method: "PUT", path: "/api/exam/sessions/abc/q/30", ts: 1764850002000, key, body: { marked: true } },
  { method: "PUT", path: "/api/exam/sessions/abc/q/2", ts: 1764850002001, key, body: { choice: null } },
  { method: "POST", path: "/api/exam/violations", ts: 1764850003000, key, body: {
    sessionId: "abc", category: "screenshot", confidence: "verified", reasonCode: "printscreen-key",
    signals: [{ code: "printscreen-key", detail: "Win+Print Screen" }, { code: "screenshot-file-created", detail: "لقطة شاشة 2026-12-04 \"1\".png" }],
    client: { version: "1.0.0", os: "Windows 10.0.22631", build: "net48" } } },
  { method: "POST", path: "/api/exam/violations", ts: 1764850004000, key, body: {
    sessionId: "abc", category: "tamper", confidence: "suspected", reasonCode: "injected-module",
    signals: [{ code: "injected-module", detail: "tab\tnew\nline\r\\back\u0001\u001f <>&/    😀 \ud800 é" }], client: { version: "1.0.0", os: "", build: "" } } }
];
const file = path.join(os.tmpdir(), "forlab-sign-cases.json");
fs.writeFileSync(file, JSON.stringify(cases));
execFileSync("dotnet", ["build", path.join(here, "SignCheck"), "-c", "Release", "-nologo", "-v", "q"], { stdio: "ignore" });
const out = JSON.parse(execFileSync("dotnet", ["run", "--no-build", "--project", path.join(here, "SignCheck"), "-c", "Release", "--", file], { encoding: "utf8" }));
let bad = 0;
cases.forEach((c, i) => {
  const wantJson = JSON.stringify(c.body && typeof c.body === "object" ? c.body : {});
  const wantSig = signRequest(c.key, c.method, c.path, c.ts, c.body === null ? undefined : JSON.parse(JSON.stringify(c.body)));
  const okJson = out[i].json === wantJson, okSig = out[i].sig === wantSig;
  if (!okJson || !okSig) { bad++; console.log(`case ${i + 1} differs:\n  app  ${out[i].json} ${out[i].sig}\n  node ${wantJson} ${wantSig}`); }
});
if (bad) { console.log(`sign-check: ${bad} of ${cases.length} cases differ`); process.exit(1); }
console.log(`sign-check: the app's bodies and signatures match the server's in all ${cases.length} cases`);
