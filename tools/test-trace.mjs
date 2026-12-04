/* Automated checks for the Admin Trace Screenshot Spacing Detector:
   1. Verifies every subject's content/<subject>/trace-index.json covers every lecture file and has valid gap counts.
   2. Verifies /api/admin/trace/index requires admin auth and returns the subject manifest.
   3. Verifies FNV-1a hash & multi-paragraph Bayesian scoring in admin/trace-detector.js. */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import express from "express";
import { registerAdminRoutes } from "../api/admin.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const contentDir = path.join(root, "content");

/* 1. Manifest completeness & gap count parity, for every subject with lectures (each needs its index:
   python3 tools/build-trace-index.py <subject>) */
const subjects = fs.readdirSync(contentDir).filter((d) => /^(?:discrete-math|\d{4,10})$/.test(d) &&
  fs.readdirSync(path.join(contentDir, d)).some((f) => /^lecture-\d+-\d+\.js$/.test(f)));
assert.ok(subjects.includes("1904102") && subjects.includes("3400100") && subjects.includes("discrete-math"));
const indexes = {};
let totalTargets = 0, totalLectures = 0;
for (const subject of subjects) {
  const subDir = path.join(contentDir, subject);
  const indexPath = path.join(subDir, "trace-index.json");
  assert.ok(fs.existsSync(indexPath), `content/${subject}/trace-index.json must exist (python3 tools/build-trace-index.py ${subject})`);
  indexes[subject] = JSON.parse(fs.readFileSync(indexPath, "utf8"));
  const codes = fs.readdirSync(subDir).map((f) => f.match(/^lecture-(\d+)-(\d+)\.js$/)).filter(Boolean).map((m) => `${m[1]}.${m[2]}`);
  totalLectures += codes.length;
  for (const code of codes) totalTargets += checkLecture(subject, code, indexes[subject][code]);
}
const traceIndex = indexes["1904102"];
const lectureCodes = Object.keys(traceIndex);
assert.ok(lectureCodes.length >= 12, "Expected at least 12 English for Computing lectures");

function checkLecture(subject, code, arr) {
  let n = 0;
  assert.ok(Array.isArray(arr) && arr.length >= 20, `${subject} lecture ${code} missing or too few targets in trace-index.json`);
  for (const item of arr) {
    assert.ok(Number.isInteger(item.i) && item.i >= 0, `Invalid idx in ${code}`);
    assert.ok(Number.isInteger(item.c) && item.c >= 6, `Invalid gap count in ${code}:${item.i}`);
    assert.equal(typeof item.t, "string");
    let spaces = 0;
    for (let k = 1; k < item.t.length - 1; k++) {
      const ch = item.t.charAt(k);
      if ((ch === " " || ch === "\u2004") && /\S/.test(item.t.charAt(k - 1)) && /\S/.test(item.t.charAt(k + 1))) spaces++;
    }
    assert.equal(spaces, item.c, `Gap count mismatch for ${subject} ${code}:${item.i}: expected ${item.c}, counted ${spaces}`);
    n++;
  }
  return n;
}

/* 2. Admin endpoint auth & response check */
const app = express();
app.use(express.json());
const requireAdmin = (req, res, next) => {
  if (req.headers.authorization === "Bearer test-admin-token") { req.admin = { username: "owner" }; return next(); }
  return res.status(401).json({ error: "Unauthorized" });
};
registerAdminRoutes(app, {
  requireAdmin,
  getAccounts: () => null,
  guard: { keyOf: () => "k", stateOf: async () => null, listBlocked: async () => [], block: async () => {}, unblock: async () => {}, resetHistory: async () => {} },
  contentDir
});
const server = await new Promise((resolve) => { const s = app.listen(0, "127.0.0.1", () => resolve(s)); });
const port = server.address().port;
try {
  const unauth = await fetch(`http://127.0.0.1:${port}/api/admin/trace/index`);
  assert.equal(unauth.status, 401, "/api/admin/trace/index must require admin authentication");
  const authed = await fetch(`http://127.0.0.1:${port}/api/admin/trace/index`, {
    headers: { Authorization: "Bearer test-admin-token" }
  });
  assert.equal(authed.status, 200);
  const body = await authed.json();
  assert.ok(body.subjects && body.subjects["1904102"], "Response must include subject 1904102");
  assert.equal(Object.keys(body.subjects["1904102"]).length, lectureCodes.length);
  for (const subject of subjects) assert.ok(body.subjects[subject], `Response must include subject ${subject}`);
} finally {
  server.close();
}

/* 3. Load admin/trace-detector.js in a minimal window sandbox and verify hash + Bayesian scorer */
const detectorSrc = fs.readFileSync(path.join(root, "admin", "trace-detector.js"), "utf8");
const fakeWin = {};
new Function("window", detectorSrc)(fakeWin);
const DET = fakeWin.ForlabTraceDetector;
assert.ok(DET && typeof DET.gapIndex === "function" && typeof DET.scoreAccounts === "function");

const users = Array.from({ length: 40 }, (_, i) => ({ username: `user_${i}`, mark: `seed_val_${i}` }));
const guilty = users[17];
const sampleParas = traceIndex["1.1"].slice(0, 4).map((item) => {
  const split = DET.splitTargetWords(item.t);
  const trueGap = DET.gapIndex(guilty.mark, "1.1", item.i, item.c);
  const gapsByIdx = {};
  for (let g = 0; g < item.c; g++) {
    gapsByIdx[g] = {
      gIdx: g,
      leftWord: split.words[g],
      rightWord: split.words[g + 1],
      measuredPx: g === trueGap ? 5.3 : 4.0,
      expectedNormPx: 4.0,
      excessPx: g === trueGap ? 1.3 : 0.0,
      score: g === trueGap ? 0.98 : 0.02,
      rank: g === trueGap ? 1 : 2
    };
  }
  return {
    id: `1.1:${item.i}`, code: "1.1", idx: item.i, sec: item.s, count: item.c,
    words: split.words, gapsByIdx, separation: 0.96, enabled: true, lockedGap: null
  };
});
const ranked = DET.scoreAccounts(sampleParas, users);
assert.equal(ranked[0].username, guilty.username, "Bayesian scorer must rank the true account #1");
assert.ok(ranked[0].confidence > 99, `Expected >99% confidence across 4 paragraphs, got ${ranked[0].confidence}`);
assert.equal(ranked[0].topHits, 4);

console.log(`test-trace.mjs: all checks passed (${subjects.length} subjects, ${totalLectures} lectures, ${totalTargets} verified targets, top match ${ranked[0].confidence.toFixed(1)}%).`);
