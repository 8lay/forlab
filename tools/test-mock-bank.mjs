/* Automated tests verifying that all 72 exam questions are blended directly into each lecture's L.quiz bank
   (280 total quiz questions across 12 lectures), with no separate L.mock array, no kind/comparative badges,
   and balanced option lengths across the 72 blended questions. */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const subDir = path.join(root, "content", "1904102");
const files = fs.readdirSync(subDir).filter((f) => /^lecture-\d+-\d+\.js$/.test(f)).sort();
assert.equal(files.length, 17, "Expected 17 lecture files");

let totalQuizQuestions = 0;
let blendedQuestions = 0;
let strictlyLongestCorrect = 0;

for (const file of files) {
  const w = {};
  new Function("window", fs.readFileSync(path.join(subDir, file), "utf8"))(w);
  const L = w.LECTURE;
  assert.ok(L && Array.isArray(L.quiz), `${file}: missing L.quiz`);
  assert.equal(L.mock, undefined, `${file}: L.mock must not exist separately; questions must be blended into L.quiz`);
  assert.ok(L.quiz.length >= 22, `${file}: expected at least 22 blended quiz questions, got ${L.quiz.length}`);

  totalQuizQuestions += L.quiz.length;

  for (const [idx, q] of L.quiz.entries()) {
    assert.equal(q.kind, undefined, `${file} Q${idx + 1}: must not carry a separate kind badge`);
    assert.equal(q.stem, undefined, `${file} Q${idx + 1}: must not carry a separate stem property`);
    assert.ok(!/^Compare\b/i.test(q.q), `${file} Q${idx + 1}: must not explicitly start with 'Compare': ${q.q}`);
  }

  // The last 6 questions in each lecture's L.quiz are the blended exam questions
  const added = L.quiz.slice(-6);
  for (const [idx, q] of added.entries()) {
    blendedQuestions++;
    assert.equal(q.options.length, 4, `${file} blended Q${idx + 1} must have 4 options`);
    const lens = q.options.map((o) => o.length);
    const maxLen = Math.max(...lens);
    const minLen = Math.min(...lens);
    const ratio = maxLen / Math.max(1, minLen);
    assert.ok(ratio <= 1.35, `Option length imbalance in ${file} blended Q${idx + 1}: ratio=${ratio.toFixed(2)}`);
    if (lens[q.answer] === maxLen && lens.filter((l) => l === maxLen).length === 1) {
      strictlyLongestCorrect++;
    }
  }
}

assert.equal(totalQuizQuestions, 503, `Expected 503 total blended quiz questions across 17 lectures, found ${totalQuizQuestions}`);
assert.equal(blendedQuestions, 102, `Expected 102 blended exam questions, found ${blendedQuestions}`);
assert.ok(strictlyLongestCorrect <= 25, `Longest-answer bias detected: ${strictlyLongestCorrect}/102`);

console.log(`test-mock-bank.mjs: verified ${totalQuizQuestions} blended quiz questions across 17 lectures (102 exam questions integrated, 0 separate mock arrays, longest-is-correct=${strictlyLongestCorrect}/102).`);

