/* The Forlab exam system: the exam portal on the admin page (forlab.me/admin/examportal) and the exam app students
   sit their exams in (the exam app on the website, forlab.me/exam; the Windows client is on hold). Mounted by server.js.

   The server owns everything that matters: the question bank, the answer key, which units belong to which exam,
   drawing each exam, the clock, the marking, and every timeout and ban. The exam app only shows one question at a
   time, sends the chosen option, and reports what it detects. Nothing secret is ever sent to it.

   Collections (database "forlab"):
     exam_subjects   one per subject: { _id: subjectId, name, lang, published, tiers, unitExam, units, updatedAt }
                     tiers:    [{ key, label, durationMin, size, marks }] the subject's exams (Midterm, Final, ...)
                     unitExam: { durationMin, size, marks }              a one-unit exam
                     size: the most questions an exam draws (0 = every question in its units); with fewer in the
                     bank the exam takes them all. marks: the marks for each question (0 = each question's own).
                     units:    [{ id, number, title, tiers: [key], topics: [{ id, title }] }]
                     A unit's `tiers` (which exams it is part of) is never sent to a student.
     exam_questions  { _id, subjectId, unitId, topicId, text, dir, choices: [{ id, text }], correct, marks, ... }
     exam_sessions   one exam sitting: the drawn questions (copied, with their answers), the chosen options,
                     the marked questions, startedAt / endsAt (the server's clock), status and result
     exam_incidents  every violation report and what was decided about it (forensic record for the admins)
     exam_standing   per account: { _id: userId, username, timeout, ban }
     exam_settings   { _id: "config", ladders, memoryDays, minSignals, testMode, webClient }

   Violations: the exam app reports what it saw (category, confidence, signals). The server decides. A report
   counts only when the app calls it verified AND it carries at least minSignals different signals that the
   server accepts for that category; anything else is logged for the admins and changes nothing. A burst of
   reports within two minutes counts once. Admins can dismiss any incident (which takes back the timeout or ban it
   caused), lift a timeout, revoke a ban, or reset strikes. */
import crypto from "node:crypto";

/* ------------------------------------------------------------------ limits and defaults */

export const DEFAULT_SIZE = 30;
export const MAX_SIZE = 100;
export const ALL_CAP = 300; /* "All questions" never draws more than this */
export const CATEGORIES = ["recording", "screenshot", "tamper"];
export const DEFAULT_SETTINGS = Object.freeze({
  ladders: { recording: [5, 15, 45, 120, 360, 1440], screenshot: [2, 6, 18, 60, 180, 720] }, /* minutes */
  memoryDays: 30,              /* a strike older than this no longer counts */
  minSignals: { recording: 2, screenshot: 2, tamper: 2 },
  testMode: false,             /* timeouts last seconds instead of minutes, and admins can simulate reports */
  webClient: "everyone"        /* who may sit exams in the browser app (forlab.me/exam): "everyone", "staff" (admin and QA), "off" */
});
/* the signals the server accepts as evidence; anything else (software merely installed, an idle overlay, ...) is kept
   in the record but never counts */
export const ACCEPTED_SIGNALS = Object.freeze({
  /* the Windows app (exam-client/src/Guard.cs) sends: recording-file-growing (a new video file in a capture folder keeps
     growing), recorder-log-recording (OBS Studio's log says it is recording), recorder-running (a screen recorder is
     open: never enough alone), recording-hotkey (Win+Alt+R) */
  recording: ["capture-api-active", "recorder-capturing", "duplication-active", "capture-hook-in-process", "capture-device-feed",
    "recording-file-growing", "recorder-log-recording", "recorder-running", "recording-hotkey"],
  screenshot: ["printscreen-key", "snip-hotkey", "snipping-tool-opened", "clipboard-image-new", "screenshot-file-created"],
  /* capture-protection-removed: something outside the app turned off the exam window's screen-capture protection */
  tamper: ["debugger-attached", "binary-hash-mismatch", "code-patched-in-memory", "injected-module", "request-signature-invalid", "capture-protection-removed"]
});
const BURST_MS = 2 * 60 * 1000;
const GRACE_MS = 5000;          /* an answer sent in the last seconds still counts */
const SIGNATURE_WINDOW_MS = 2 * 60 * 1000;
const DESKTOP_CLIENT = /^exam-desktop\/[0-9A-Za-z.+-]{1,24}$/;

const ID_RE = /^[A-Za-z0-9_-]{1,24}$/;
const SUBJECT_RE = /^[A-Za-z0-9][A-Za-z0-9-]{1,39}$/;
const ARABIC = /[؀-ۿݐ-ݿࢠ-ࣿﭐ-﷿ﹰ-﻿]/;

export const newId = (bytes = 9) => crypto.randomBytes(bytes).toString("base64url");
const clean = (v, max) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const int = (v, min, max, fallback) => {
  const n = Number(v);
  return Number.isInteger(n) && n >= min && n <= max ? n : fallback;
};
/* the marks for each question of an exam: 0 means each question keeps its own marks */
const marksEach = (v) => {
  const n = Number(v === undefined || v === null || v === "" ? 0 : v);
  return Number.isFinite(n) && n >= 0 && n <= 100 ? Math.round(n * 100) / 100 : 0;
};
export const dirOf = (text) => (ARABIC.test(String(text || "")) ? "rtl" : "ltr");

class Refusal extends Error {
  constructor(status, message, extra = {}) { super(message); this.status = status; this.extra = extra; }
}
const refuse = (status, message, extra) => { throw new Refusal(status, message, extra); };

/* ------------------------------------------------------------------ subject structure */

/* Checks and tidies a subject's exam structure from the admin page. New units, topics and tiers get ids here. */
export function validateStructure(input, subjectId) {
  if (!SUBJECT_RE.test(String(subjectId || ""))) return { error: "Subject id: letters, digits and dashes, 2 to 40 characters." };
  const b = input && typeof input === "object" ? input : {};
  const name = clean(b.name, 80);
  if (!name) return { error: "Give the subject a name." };
  const lang = b.lang === "ar" ? "ar" : "en";

  const tiersIn = Array.isArray(b.tiers) ? b.tiers : [];
  if (tiersIn.length > 8) return { error: "A subject can have at most 8 exams." };
  const tiers = [];
  for (const t of tiersIn) {
    const label = clean(t && t.label, 40);
    if (!label) return { error: "Every exam needs a name (for example Midterm exam)." };
    const key = ID_RE.test(String(t.key || "")) ? String(t.key) : newId(4);
    if (tiers.some((x) => x.key === key)) return { error: "Two exams have the same key." };
    if (tiers.some((x) => x.label.toLowerCase() === label.toLowerCase())) return { error: `There are two exams called "${label}".` };
    tiers.push({ key, label, durationMin: int(t.durationMin, 1, 600, 60), size: int(t.size, 0, MAX_SIZE, DEFAULT_SIZE), marks: marksEach(t.marks) });
  }
  const ue = b.unitExam && typeof b.unitExam === "object" ? b.unitExam : {};
  const unitExam = { durationMin: int(ue.durationMin, 1, 600, 30), size: int(ue.size, 0, MAX_SIZE, DEFAULT_SIZE), marks: marksEach(ue.marks) };

  const unitsIn = Array.isArray(b.units) ? b.units : [];
  if (unitsIn.length > 50) return { error: "A subject can have at most 50 units." };
  const units = [];
  for (const [i, u] of unitsIn.entries()) {
    const title = clean(u && u.title, 120);
    const number = int(u && u.number, 1, 999, i + 1);
    if (units.some((x) => x.number === number)) return { error: `Two units have the number ${number}.` };
    const id = ID_RE.test(String(u.id || "")) ? String(u.id) : newId(4);
    if (units.some((x) => x.id === id)) return { error: "Two units have the same id." };
    const unitTiers = [...new Set((Array.isArray(u.tiers) ? u.tiers : []).map(String))];
    for (const k of unitTiers) if (!tiers.some((t) => t.key === k)) return { error: `Unit ${number} is tagged with an exam that does not exist.` };
    const topicsIn = Array.isArray(u.topics) ? u.topics : [];
    if (topicsIn.length > 50) return { error: `Unit ${number} has more than 50 topics.` };
    const topics = [];
    for (const tp of topicsIn) {
      const tt = clean(tp && tp.title, 120);
      if (!tt) return { error: `A topic in unit ${number} has no title.` };
      const tid = ID_RE.test(String(tp.id || "")) ? String(tp.id) : newId(4);
      if (topics.some((x) => x.id === tid)) return { error: `Two topics in unit ${number} have the same id.` };
      topics.push({ id: tid, title: tt });
    }
    units.push({ id, number, title, tiers: unitTiers, topics }); /* the title is optional: the unit is always called "Unit <number>" */
  }
  units.sort((a, b2) => a.number - b2.number);
  return { value: { _id: String(subjectId), name, lang, published: b.published === true, tiers, unitExam, units } };
}

/* What a student may see of a subject: never the units' exam tags, and no topics. */
export function publicSubject(s) {
  return {
    id: s._id, name: s.name, lang: s.lang, dir: s.lang === "ar" ? "rtl" : "ltr",
    units: s.units.map((u) => ({ id: u.id, number: u.number, title: u.title })),
    tiers: s.tiers.map((t) => ({ key: t.key, label: t.label }))
  };
}

/* ------------------------------------------------------------------ questions */

export function validateQuestion(input, subject) {
  const b = input && typeof input === "object" ? input : {};
  const unit = subject.units.find((u) => u.id === b.unitId);
  if (!unit) return { error: "Choose the question's unit." };
  const topic = unit.topics.find((t) => t.id === b.topicId);
  if (!topic) return { error: "Choose the question's topic." };
  const text = clean(b.text, 2000);
  if (!text) return { error: "Write the question." };
  const choicesIn = Array.isArray(b.choices) ? b.choices : [];
  if (choicesIn.length < 2 || choicesIn.length > 8) return { error: "A question needs between 2 and 8 choices." };
  const choices = [];
  for (const c of choicesIn) {
    const ct = clean(typeof c === "string" ? c : c && c.text, 500);
    if (!ct) return { error: "Every choice needs text." };
    if (choices.some((x) => x.text === ct)) {
      const times = choicesIn.filter((o) => clean(typeof o === "string" ? o : o && o.text, 500) === ct).length;
      return { error: `The choice "${ct}" appears ${times === 2 ? "twice" : times + " times"}. Each choice must be different.` };
    }
    const cid = c && typeof c === "object" && ID_RE.test(String(c.id || "")) ? String(c.id) : newId(4);
    choices.push({ id: cid, text: ct });
  }
  const correct = Number(b.correct);
  if (!Number.isInteger(correct) || correct < 0 || correct >= choices.length) return { error: "Mark which choice is correct." };
  const marks = Number(b.marks === undefined || b.marks === "" ? 1 : b.marks);
  if (!Number.isFinite(marks) || marks <= 0 || marks > 100) return { error: "Marks must be more than 0 and at most 100." };
  return {
    value: {
      subjectId: subject._id, unitId: unit.id, topicId: topic.id, text, dir: dirOf(text + choices.map((c) => c.text).join(" ")),
      choices, correct: choices[correct].id, marks: Math.round(marks * 100) / 100
    }
  };
}

/* the admin page's form shape: the correct choice as an index */
export function adminQuestion(q) {
  return {
    id: q._id, subjectId: q.subjectId, unitId: q.unitId, topicId: q.topicId, text: q.text, dir: q.dir,
    choices: q.choices.map((c) => ({ id: c.id, text: c.text })), correct: Math.max(0, q.choices.findIndex((c) => c.id === q.correct)),
    marks: q.marks, updatedAt: q.updatedAt || q.createdAt || null
  };
}

/* Bulk import: JSON (an array of questions) or CSV with a header row:
   unit,topic,question,choice1,choice2,choice3,choice4,correct,marks
   unit: the unit's number; topic: the topic's title (or id); correct: 1-based number of the right choice.
   Returns every row's problem, so nothing is imported until the whole file is right. */
export function parseCsv(text) {
  const rows = [];
  let row = [], field = "", quoted = false;
  const s = String(text || "").replace(/^﻿/, "");
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (quoted) {
      if (ch === '"' && s[i + 1] === '"') { field += '"'; i++; } else if (ch === '"') quoted = false; else field += ch;
    } else if (ch === '"') quoted = true;
    else if (ch === ",") { row.push(field); field = ""; }
    else if (ch === "\n" || ch === "\r") {
      if (ch === "\r" && s[i + 1] === "\n") i++;
      row.push(field); field = "";
      if (row.some((x) => x.trim() !== "")) rows.push(row);
      row = [];
    } else field += ch;
  }
  row.push(field);
  if (row.some((x) => x.trim() !== "")) rows.push(row);
  return rows;
}

export function importRows({ format, text, items }, subject) {
  let raw = [];
  if (format === "csv") {
    const rows = parseCsv(text);
    if (rows.length < 2) return { errors: ["The CSV needs a header row and at least one question."] };
    const head = rows[0].map((h) => h.trim().toLowerCase());
    const col = (name) => head.indexOf(name);
    if (col("unit") < 0 || col("topic") < 0 || col("question") < 0 || col("correct") < 0) {
      return { errors: ["The header must include unit, topic, question, choice1, choice2, ..., correct (and marks if you want)."] };
    }
    const choiceCols = head.map((h, i) => (/^choice\d+$/.test(h) ? i : -1)).filter((i) => i >= 0);
    raw = rows.slice(1).map((r) => ({
      unit: r[col("unit")], topic: r[col("topic")], text: r[col("question")],
      choices: choiceCols.map((i) => r[i]).filter((c) => c !== undefined && String(c).trim() !== ""),
      correct: Number(r[col("correct")]) - 1, marks: col("marks") >= 0 ? r[col("marks")] : undefined
    }));
  } else {
    let list = items;
    if (list === undefined) { try { list = JSON.parse(String(text || "")); } catch { return { errors: ["That is not valid JSON."] }; } }
    if (!Array.isArray(list)) return { errors: ["The JSON must be a list of questions."] };
    raw = list.map((q) => ({ ...q, correct: q && q.correct !== undefined ? Number(q.correct) : undefined }));
  }
  if (raw.length === 0) return { errors: ["There are no questions in the file."] };
  if (raw.length > 1000) return { errors: ["Import at most 1000 questions at a time."] };
  const out = [], errors = [], missingTopics = [];
  let otherProblems = 0;
  raw.forEach((q, i) => {
    const unit = subject.units.find((u) => u.id === q.unitId || String(u.number) === String(q.unit ?? "").trim());
    const topicKey = String(q.topicId ?? q.topic ?? "").trim().toLowerCase();
    const topic = unit && unit.topics.find((t) => t.id.toLowerCase() === topicKey || t.title.toLowerCase() === topicKey);
    const v = validateQuestion({ unitId: unit && unit.id, topicId: topic && topic.id, text: q.text ?? q.question, choices: q.choices, correct: q.correct, marks: q.marks }, subject);
    if (v.error) errors.push(`Question ${i + 1}: ${!unit ? "no unit numbered " + JSON.stringify(q.unit ?? q.unitId ?? "") : !topic ? `no topic "${q.topic ?? q.topicId ?? ""}" in unit ${unit.number}` : v.error}`);
    else out.push(v.value);
    /* a topic title the unit does not have yet: the admin page offers to add it */
    const title = clean(q.topic, 120);
    if (unit && !topic && title) {
      if (!missingTopics.some((m) => m.unitId === unit.id && m.title.toLowerCase() === title.toLowerCase())) missingTopics.push({ unitId: unit.id, unit: unit.number, title });
      /* is the row right apart from its topic? */
      if (validateQuestion({ unitId: unit.id, topicId: "?", text: q.text ?? q.question, choices: q.choices, correct: q.correct, marks: q.marks }, { units: [{ ...unit, topics: [{ id: "?", title }] }] }).error) otherProblems++;
    } else if (v.error) otherProblems++;
  });
  return errors.length ? { errors, missingTopics, onlyMissingTopics: missingTopics.length > 0 && otherProblems === 0 } : { value: out };
}

/* The subject with the topics an import named added to their units (at most 50 topics in a unit). */
export function withTopics(subject, missing) {
  const units = subject.units.map((u) => ({ ...u, topics: u.topics.slice() }));
  const added = [];
  for (const m of missing) {
    const u = units.find((x) => x.id === m.unitId);
    if (!u || u.topics.some((t) => t.title.toLowerCase() === m.title.toLowerCase())) continue;
    if (u.topics.length >= 50) return { error: `Unit ${u.number} already has 50 topics.` };
    let id = newId(4);
    while (u.topics.some((t) => t.id === id)) id = newId(4);
    u.topics.push({ id, title: m.title });
    added.push({ unit: u.number, title: m.title });
  }
  return { value: { ...subject, units }, added };
}

/* Export: the whole bank of one subject in the same shapes the import takes, so an exported file can be imported
   again as it is. Questions come in the order of their unit and topic, then oldest first. */
const csvCell = (v) => { const t = String(v ?? ""); return /[",\r\n]/.test(t) || /^\s|\s$/.test(t) ? '"' + t.replace(/"/g, '""') + '"' : t; };
export function exportRows(subject, questions, format) {
  const place = new Map();
  subject.units.forEach((u, ui) => u.topics.forEach((t, ti) => place.set(u.id + "\n" + t.id, { u, t, rank: ui * 10000 + ti })));
  const rows = questions
    .map((q) => ({ q, at: place.get(q.unitId + "\n" + q.topicId) }))
    .filter((r) => r.at)
    .sort((a, b) => a.at.rank - b.at.rank || (a.q.createdAt || 0) - (b.q.createdAt || 0))
    .map(({ q, at }) => {
      /* the topic by its title, unless another topic of that unit has the same title */
      const sameTitle = at.u.topics.filter((t) => t.title.toLowerCase() === at.t.title.toLowerCase()).length > 1;
      return {
        unit: at.u.number, topic: sameTitle ? at.t.id : at.t.title, text: q.text,
        choices: q.choices.map((c) => c.text), correct: Math.max(0, q.choices.findIndex((c) => c.id === q.correct)), marks: q.marks
      };
    });
  if (format === "json") return { count: rows.length, text: JSON.stringify(rows, null, 2) + "\n" };
  const width = Math.max(4, ...rows.map((r) => r.choices.length));
  const head = ["unit", "topic", "question", ...Array.from({ length: width }, (_, i) => "choice" + (i + 1)), "correct", "marks"];
  const lines = [head.join(",")].concat(rows.map((r) =>
    [r.unit, r.topic, r.text, ...Array.from({ length: width }, (_, i) => r.choices[i] ?? ""), r.correct + 1, r.marks].map(csvCell).join(",")));
  /* the byte-order mark lets Excel read Arabic text correctly; the import skips it */
  return { count: rows.length, text: "\uFEFF" + lines.join("\r\n") + "\r\n" };
}

/* ------------------------------------------------------------------ the stratified draw */

/* Shares `total` places out between buckets as evenly as their weights allow, never giving a bucket more than its
   capacity. Places a full bucket cannot take go to the others. Each place goes to the bucket that has the fewest
   places for its weight so far (ties drawn at random), so the result is as fair as whole numbers allow. */
export function allocate(total, buckets, rand = crypto.randomInt) {
  const got = buckets.map(() => 0);
  let open = buckets.map((b, i) => i).filter((i) => buckets[i].cap > 0 && buckets[i].weight > 0);
  for (let left = total; left > 0 && open.length; left--) {
    let best = Infinity, pick = [];
    for (const i of open) {
      const load = (got[i] + 1) / buckets[i].weight;
      if (load < best - 1e-12) { best = load; pick = [i]; } else if (Math.abs(load - best) <= 1e-12) pick.push(i);
    }
    const i = pick[pick.length === 1 ? 0 : rand(pick.length)];
    got[i]++;
    if (got[i] >= buckets[i].cap) open = open.filter((j) => j !== i);
  }
  return got;
}

/* A choice that is about all the other choices ("All of the above", "None of the above", "جميع ما ذكر", "لا شيء
   مما ذكر", ...) only makes sense at the bottom, so it always goes last. */
const ABOUT_ALL_OTHERS = [
  /\b(all|none|each|any)\s+(of\s+)?(the\s+)?(above|these|those|previous|preceding|mentioned|answers|choices|options)\b/i,
  /(جميع|كل|كافة|لا\s*شيء|ولا\s*واحد|ولا\s*واحدة|لا\s*أحد|ليس\s*أي)\s*(من\s*|م)?(ما|مما)\s*(ذكر|ذُكر|سبق|تقدم|تقدّم)/,
  /(جميع|كل|كافة)\s*(الإجابات|الاجابات|الخيارات|البدائل|العبارات)\s*(السابقة|المذكورة|صحيحة)?/,
  /(لا\s*شيء|ولا\s*واحد[ةه]?)\s*(من|مما)\s*(الإجابات|الاجابات|الخيارات|البدائل|سبق|ذكر)/,
  /(ليس|ليست)\s*(أي|اي)\s*(مما|من)/
];
/* A choice that points at particular choices by their place ("Both A and B", "أ و ب", "كلاهما", "Neither"): moving
   any choice would make it wrong, so a question with one keeps the order it was written in. */
const POINTS_AT_OTHERS = [
  /\b(both|neither|either)\s*\(?[a-e]\)?\s*(and|nor|or|&)\s*\(?[a-e]\)?(?![a-z])/i,
  /^\s*\(?[a-e]\)?\s*(and|&)\s*\(?[a-e]\)?(\s*(only|both))?\s*[.!]?\s*$/i,
  /^\s*(both|neither)\s*[.!]?\s*$/i,
  /\b(both|neither)\s+of\s+(them|these|those|the\s+above)\b/i,
  /^\s*(كلاهما|كلتاهما|كلا\s*الخيارين|لا\s*هذا\s*ولا\s*ذاك|ولا\s*واحد\s*منهما)\s*[.،]?\s*$/,
  /(^|\s)[(]?[أابجده][)]?\s*(و|،|,)\s*[(]?[أابجده][)]?(\s*(و|،|,)\s*[(]?[أابجده][)]?)*\s*(معاً|معا|فقط)?\s*[.،]?\s*$/
];
const plain = (text) => String(text || "").replace(/[\u064B-\u0652\u0640]/g, "");
export const aboutTheOthers = (text) => ABOUT_ALL_OTHERS.some((re) => re.test(plain(text)));
export const pointsAtOthers = (text) => POINTS_AT_OTHERS.some((re) => re.test(plain(text)));

/* The choices as the student sees them: shuffled, with any "all / none of the above" choice at the bottom. A question
   with a choice that names other choices ("Both A and B", "أ و ب") keeps its written order. */
export function orderChoices(choices, rand = crypto.randomInt) {
  if (choices.some((c) => pointsAtOthers(c.text))) return [...choices];
  const mixed = shuffle(choices, rand);
  return mixed.filter((c) => !aboutTheOthers(c.text)).concat(mixed.filter((c) => aboutTheOthers(c.text)));
}

export function shuffle(list, rand = crypto.randomInt) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) { const j = rand(i + 1); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

/* Which units an exam covers. A unit exam: that unit alone. A tier exam (Midterm, Final, ...): every unit the admin
   tagged with it. */
export function eligibleUnits(subject, choice) {
  if (choice.unitId) {
    const u = subject.units.find((x) => x.id === choice.unitId);
    return u ? [u] : null;
  }
  if (choice.tierKey) {
    if (!subject.tiers.some((t) => t.key === choice.tierKey)) return null;
    return subject.units.filter((u) => u.tiers.includes(choice.tierKey));
  }
  return null;
}

/* ------------------------------------------------------------------ variety */

/* A question's words for comparing it with another: no accents or Arabic short vowels, alef/yaa/taa marbuta forms
   made one, no punctuation, lower case, words of two letters or more. */
function wordsOf(text) {
  return new Set(String(text || "").normalize("NFKD").replace(/[\u0300-\u036f\u064B-\u065F\u0670\u0640]/g, "")
    .replace(/[أإآٱ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه").toLowerCase()
    .split(/[^\p{L}\p{N}]+/u).filter((w) => w.length >= 2));
}
function overlap(a, b) {
  if (!a.size || !b.size) return 0;
  let both = 0;
  for (const w of a) if (b.has(w)) both++;
  return both / (a.size + b.size - both);
}
const answerOf = (q) => { const c = (q.choices || []).find((x) => x.id === q.correct); return c ? [...wordsOf(c.text)].sort().join(" ") : ""; };
/* Two questions ask about the same thing when their wording is mostly the same, or when they share the right answer
   and much of their wording. */
export function sameThing(a, b) {
  const t = overlap(a.words || wordsOf(a.text), b.words || wordsOf(b.text));
  if (t >= 0.6) return true;
  const ra = a.answer ?? answerOf(a), rb = b.answer ?? answerOf(b);
  return !!ra && ra === rb && t >= 0.3;
}

/* The order the questions go out in: random, but two questions from the same topic are never side by side unless
   one topic has more than half the exam (then as few times as possible). */
export function spreadOrder(questions, rand = crypto.randomInt) {
  const groups = new Map();
  for (const q of shuffle(questions, rand)) {
    const k = q.unitId + "/" + q.topicId;
    if (!groups.has(k)) groups.set(k, []);
    groups.get(k).push(q);
  }
  const out = [];
  let last = null;
  for (let left = questions.length; left > 0; left--) {
    const live = [...groups.entries()].filter(([, g]) => g.length);
    const most = Math.max(...live.map(([, g]) => g.length));
    /* a topic that holds more than half of what is left must go now, or it ends up side by side with itself */
    let choices = live.filter(([k, g]) => g.length * 2 > left && k !== last);
    if (!choices.length) choices = live.filter(([k]) => k !== last);
    if (!choices.length) choices = live;
    if (most * 2 <= left) {
      /* weighted by how many each topic has left, so the topics stay mixed all the way through */
      const total = choices.reduce((n, [, g]) => n + g.length, 0);
      let r = rand(total);
      const pick = choices.find(([, g]) => (r -= g.length) < 0) || choices[0];
      choices = [pick];
    }
    const [k, g] = choices[choices.length === 1 ? 0 : rand(choices.length)];
    out.push(g.shift());
    last = k;
  }
  return out;
}

/* Draws one exam. Units share the questions in proportion to how many topics they have (so a tier exam spreads
   evenly over every topic it covers), and each unit spreads its share evenly over its topics. A topic with too few
   questions gives everything it has, and its unfilled places go to the other topics. No question is drawn twice.
   size is the most questions to draw; 0 means every question in the units (up to ALL_CAP). When the units hold
   fewer questions than size, the exam takes all of them. Returns { questions, plan, size, short } or { error }.
   Variety: within each topic the questions this student has seen least in earlier exams come first (seen: question
   id -> times seen), a question about the same thing as one already drawn is left for last (sameThing), and the
   order never puts two questions from one topic side by side when it can be helped (spreadOrder). */
export function drawExam({ subject, choice, questions, size = DEFAULT_SIZE, rand = crypto.randomInt, seen: seenBefore = new Map() }) {
  const units = eligibleUnits(subject, choice);
  if (!units) return { error: "That exam does not exist." };
  if (units.length === 0) return { error: "No units are part of this exam yet." };
  const seen = new Set();
  const byTopic = new Map(); /* "unit/topic" -> questions */
  for (const q of questions) {
    const key = q.unitId + "/" + q.topicId;
    if (seen.has(String(q._id))) continue;
    seen.add(String(q._id));
    if (!byTopic.has(key)) byTopic.set(key, []);
    byTopic.get(key).push(q);
  }
  const plan = units.map((u) => {
    const topics = u.topics.map((t) => ({ unitId: u.id, topicId: t.id, title: t.title, pool: byTopic.get(u.id + "/" + t.id) || [] }));
    return { unitId: u.id, number: u.number, title: u.title, topics, cap: topics.reduce((n, t) => n + t.pool.length, 0), weight: topics.filter((t) => t.pool.length).length };
  });
  const available = plan.reduce((n, u) => n + u.cap, 0);
  if (available === 0) return { error: `There are no questions in this exam's ${units.length === 1 ? "unit" : "units"} yet. Add questions in the exam portal.`, available, size };
  const asked = size;
  size = size > 0 ? Math.min(size, available) : Math.min(available, ALL_CAP);
  const unitShares = allocate(size, plan.map((u) => ({ cap: u.cap, weight: u.weight })), rand);
  const picked = [];
  const timesSeen = (q) => seenBefore.get(String(q._id)) || 0;
  plan.forEach((u, ui) => {
    u.quota = unitShares[ui];
    const topicShares = allocate(u.quota, u.topics.map((t) => ({ cap: t.pool.length, weight: 1 })), rand);
    u.topics.forEach((t, ti) => {
      t.quota = topicShares[ti];
      /* least seen first, random among equals; then skip one that asks the same thing as one already drawn, unless
         nothing else is left */
      const order = shuffle(t.pool, rand).map((q) => ({ q, n: timesSeen(q), words: wordsOf(q.text), answer: answerOf(q) })).sort((a, b) => a.n - b.n);
      const took = [], later = [];
      for (const c of order) {
        if (took.length >= t.quota) break;
        if (picked.concat(took).some((p) => sameThing(c, p))) later.push(c); else took.push(c);
      }
      while (took.length < t.quota && later.length) took.push(later.shift());
      picked.push(...took);
    });
  });
  /* the questions go out in a random order, mixed across units and topics (topic 3, then 1, then 10, ...), never two
     from one topic side by side when it can be helped */
  return {
    questions: spreadOrder(picked.map((c) => c.q), rand), size, available, short: asked > 0 && available < asked,
    plan: plan.map((u) => ({ unitId: u.unitId, number: u.number, title: u.title, quota: u.quota, available: u.cap,
      topics: u.topics.map((t) => ({ topicId: t.topicId, title: t.title, quota: t.quota, available: t.pool.length })) }))
  };
}

/* ------------------------------------------------------------------ marking */

export function grade(session, subject) {
  let score = 0, total = 0;
  const units = new Map(), topics = new Map();
  const unitTitle = (id) => { const u = subject && subject.units.find((x) => x.id === id); return u ? { number: u.number, title: u.title } : { number: null, title: "Unit" }; };
  const topicTitle = (uid, tid) => { const u = subject && subject.units.find((x) => x.id === uid); const t = u && u.topics.find((x) => x.id === tid); return t ? t.title : "Topic"; };
  let answered = 0, correct = 0;
  for (const it of session.items) {
    const chosen = session.answers[it.qid];
    const right = chosen !== undefined && chosen === it.correct;
    if (chosen !== undefined) answered++;
    if (right) { score += it.marks; correct++; }
    total += it.marks;
    if (!units.has(it.unitId)) units.set(it.unitId, { unitId: it.unitId, ...unitTitle(it.unitId), score: 0, total: 0, questions: 0, correct: 0 });
    const u = units.get(it.unitId); u.total += it.marks; u.questions++; if (right) { u.score += it.marks; u.correct++; }
    const tk = it.unitId + "/" + it.topicId;
    if (!topics.has(tk)) topics.set(tk, { unitId: it.unitId, topicId: it.topicId, title: topicTitle(it.unitId, it.topicId), score: 0, total: 0, questions: 0, correct: 0 });
    const t = topics.get(tk); t.total += it.marks; t.questions++; if (right) { t.score += it.marks; t.correct++; }
  }
  const r2 = (n) => Math.round(n * 100) / 100;
  return {
    score: r2(score), total: r2(total), percent: total ? Math.round((score / total) * 1000) / 10 : 0,
    questions: session.items.length, answered, correct,
    units: [...units.values()].map((u) => ({ ...u, score: r2(u.score), total: r2(u.total) })).sort((a, b) => (a.number ?? 0) - (b.number ?? 0)),
    topics: [...topics.values()].map((t) => ({ ...t, score: r2(t.score), total: r2(t.total) }))
  };
}

/* ------------------------------------------------------------------ violations and penalties */

export function readSettings(doc) {
  const d = doc || {};
  const ladder = (v, fallback) => (Array.isArray(v) && v.length >= 1 && v.length <= 12 && v.every((n) => Number.isFinite(Number(n)) && Number(n) > 0 && Number(n) <= 525600) ? v.map(Number) : [...fallback]);
  const ms = d.minSignals || {};
  return {
    ladders: { recording: ladder(d.ladders && d.ladders.recording, DEFAULT_SETTINGS.ladders.recording), screenshot: ladder(d.ladders && d.ladders.screenshot, DEFAULT_SETTINGS.ladders.screenshot) },
    memoryDays: int(d.memoryDays, 1, 365, DEFAULT_SETTINGS.memoryDays),
    minSignals: Object.fromEntries(CATEGORIES.map((c) => [c, int(ms[c], 1, 5, DEFAULT_SETTINGS.minSignals[c])])),
    testMode: d.testMode === true,
    /* settings saved before the browser app opened to students (no webClientV) kept "staff", the old default:
       read as the new default. A choice saved since then stands. */
    webClient: !["staff", "everyone", "off"].includes(d.webClient) || (d.webClient === "staff" && d.webClientV !== 2) ? DEFAULT_SETTINGS.webClient : d.webClient
  };
}

export function validateSettings(b) {
  if (!b || typeof b !== "object") return { error: "Nothing to save." };
  const out = {};
  for (const c of ["recording", "screenshot"]) {
    const v = b.ladders && b.ladders[c];
    if (v === undefined) continue;
    const list = (Array.isArray(v) ? v : String(v).split(/[,\s→>]+/)).filter((x) => String(x).trim() !== "").map(Number);
    if (list.length < 1 || list.length > 12 || list.some((n) => !Number.isFinite(n) || n <= 0 || n > 525600)) {
      return { error: `The ${c} timeouts must be 1 to 12 numbers of minutes, each more than 0.` };
    }
    out.ladders = { ...(out.ladders || {}), [c]: list.map((n) => Math.round(n * 100) / 100) };
  }
  if (b.memoryDays !== undefined) {
    const n = int(b.memoryDays, 1, 365, null);
    if (n === null) return { error: "Strikes are remembered for 1 to 365 days." };
    out.memoryDays = n;
  }
  if (b.minSignals !== undefined) {
    out.minSignals = {};
    for (const c of CATEGORIES) {
      const n = int(b.minSignals[c], 1, 5, null);
      if (n === null) return { error: "Each category needs 1 to 5 signals before it counts." };
      out.minSignals[c] = n;
    }
  }
  if (b.testMode !== undefined) out.testMode = b.testMode === true;
  if (b.webClient !== undefined) {
    if (!["staff", "everyone", "off"].includes(b.webClient)) return { error: "Unknown web setting." };
    out.webClient = b.webClient;
  }
  return { value: out };
}

/* Tidies a report from the exam app. Returns { value } or { error }. */
export function readReport(b) {
  const r = b && typeof b === "object" ? b : {};
  if (!CATEGORIES.includes(r.category)) return { error: "Unknown violation category." };
  const signals = (Array.isArray(r.signals) ? r.signals : []).slice(0, 12).map((s) => ({
    code: clean(s && s.code, 40).toLowerCase(), detail: clean(s && s.detail, 200)
  })).filter((s) => /^[a-z0-9-]{2,40}$/.test(s.code));
  const c = r.client && typeof r.client === "object" ? r.client : {};
  return {
    value: {
      category: r.category,
      reasonCode: clean(r.reasonCode, 60) || r.category,
      confidence: r.confidence === "verified" ? "verified" : "suspected",
      signals,
      client: { version: clean(c.version, 40), os: clean(c.os, 80), build: clean(c.build, 80), machine: clean(c.machine, 80) },
      sessionId: typeof r.sessionId === "string" && ID_RE.test(r.sessionId) ? r.sessionId : null
    }
  };
}

/* Decides whether a report counts. `recent` is this account's incidents (any status). Pure, so it can be tested. */
export function judge(report, settings, recent, now) {
  const accepted = new Set(ACCEPTED_SIGNALS[report.category]);
  const strong = [...new Set(report.signals.map((s) => s.code).filter((c) => accepted.has(c)))];
  const need = settings.minSignals[report.category];
  if (report.confidence !== "verified") return { counts: false, why: "The exam app was not sure (suspected), so it was only logged.", strong };
  /* The owner's rule: a Print Screen press may be an accident, so it is only a warning and the exam goes on. (The app
     holds the key during an exam, so no picture is made; on computers where it cannot, the picture is black.)
     Screenshots taken another way (Snipping Tool, screenshot apps) still count. */
  if (report.category === "screenshot" && strong.includes("printscreen-key")) {
    return { counts: false, warning: true, why: "Print Screen was pressed during the exam. A warning only: the exam goes on.", strong };
  }
  if (strong.length < need) {
    return { counts: false, why: `Only ${strong.length} of the ${need} independent signals needed for a ${report.category} violation, so it was only logged.`, strong };
  }
  const burst = recent.find((i) => i.category === report.category && i.status === "counted" && now - i.at < BURST_MS);
  if (burst) return { counts: false, why: "Part of the same attempt as a violation counted less than two minutes ago.", strong, duplicateOf: burst._id };
  return { counts: true, why: `Verified by ${strong.length} independent signals: ${strong.join(", ")}.`, strong };
}

/* The penalty for a counted report: the next step on the category's ladder, added on top of any timeout already
   running. Tamper: an exam ban, until an admin lifts it. */
export function penaltyFor(report, settings, counted, standing, now) {
  if (report.category === "tamper") return { kind: "ban", strikeNo: counted + 1 };
  const ladder = settings.ladders[report.category];
  const strikeNo = counted + 1;
  const unit = settings.testMode ? 1000 : 60000;
  const ms = Math.round(ladder[Math.min(strikeNo, ladder.length) - 1] * unit);
  const from = standing && standing.timeout && standing.timeout.until > now ? standing.timeout.until : now;
  return { kind: "timeout", strikeNo, ms, until: from + ms };
}

export function activeStanding(standing, now) {
  const s = standing || {};
  return {
    timeout: s.timeout && s.timeout.until > now ? { until: s.timeout.until, category: s.timeout.category, remainingMs: s.timeout.until - now } : null,
    ban: s.ban ? { at: s.ban.at, reason: s.ban.reason } : null
  };
}

/* ------------------------------------------------------------------ routes */

export function registerExamRoutes(app, { requireAdmin, getAccounts, getPayments, getCollection, ipKeyOf = () => null, now = () => Date.now(), rand = crypto.randomInt }) {
  const col = async (name) => {
    const c = await getCollection(name);
    if (!c) refuse(503, "The exam system is not configured.");
    return c;
  };
  const subjectsCol = () => col("exam_subjects");
  const questionsCol = () => col("exam_questions");
  const sessionsCol = () => col("exam_sessions");
  const incidentsCol = () => col("exam_incidents");
  const standingCol = () => col("exam_standing");
  const settingsCol = () => col("exam_settings");

  let indexed = null;
  function ensureIndexes() {
    indexed ??= (async () => {
      await (await questionsCol()).createIndex({ subjectId: 1, unitId: 1, topicId: 1 });
      await (await sessionsCol()).createIndex({ userId: 1, status: 1 });
      await (await incidentsCol()).createIndex({ userId: 1, at: -1 });
    })().catch((e) => { indexed = null; if (!(e instanceof Refusal)) console.error("Exam indexes failed", e); });
    return indexed;
  }

  const wrap = (fn) => async (req, res) => {
    try {
      await ensureIndexes();
      await fn(req, res);
    } catch (e) {
      if (e instanceof Refusal) return res.status(e.status).json({ error: e.message, ...e.extra });
      console.error("Exam route failed", e);
      return res.status(500).json({ error: "Something went wrong." });
    }
  };

  async function settings() { return readSettings(await (await settingsCol()).findOne({ _id: "config" })); }
  async function loadSubject(id) {
    const s = typeof id === "string" && SUBJECT_RE.test(id) ? await (await subjectsCol()).findOne({ _id: id }) : null;
    return s || refuse(404, "That subject has no exams.");
  }
  async function standingOf(userId) { return (await (await standingCol()).findOne({ _id: String(userId) })) || null; }
  async function saveStanding(userId, username, fields) {
    await (await standingCol()).updateOne({ _id: String(userId) }, { $set: { username, ...fields, updatedAt: now() } }, { upsert: true });
  }

  /* --------------------------------------------- who the student is, and may they sit exams here */
  async function student(req) {
    const accounts = getAccounts();
    const user = accounts ? await accounts.userFromRequest(req) : null;
    if (!user) refuse(401, "Please sign in with your Forlab account.");
    const role = accounts.roleOf(user);
    const desktop = DESKTOP_CLIENT.test(String(req.headers["x-forlab-client"] || ""));
    if (!desktop) {
      const web = (await settings()).webClient;
      const staff = role === "admin" || role === "qa";
      if (web === "off" || (web === "staff" && !staff)) refuse(426, "Exams are not open on the website right now.");
    }
    return { user, role, id: String(user._id), username: user.username, desktop };
  }
  async function entitled(me, subjectId) {
    if (me.role === "admin") return true;
    const payments = getPayments();
    return payments ? payments.hasEntitlement(me.id, subjectId) : false;
  }
  async function refuseIfSanctioned(me) {
    const st = activeStanding(await standingOf(me.id), now());
    if (st.ban) refuse(403, "Your exam access is suspended. Contact Forlab.", { standing: st });
    if (st.timeout) refuse(423, "You can take exams again when the timeout ends.", { standing: st });
    return st;
  }

  /* desktop requests on a session are signed with the session's key: HMAC-SHA256 over method, path, time and body */
  function checkSignature(req, session) {
    if (!session.key) return;
    const ts = Number(req.headers["x-exam-ts"]);
    const sig = String(req.headers["x-exam-sig"] || "");
    if (!Number.isFinite(ts) || Math.abs(now() - ts) > SIGNATURE_WINDOW_MS) refuse(401, "The exam app's clock or signature is wrong.", { code: "signature" });
    const want = signRequest(session.key, req.method, req.originalUrl.split("?")[0], ts, req.body);
    const a = Buffer.from(sig), b = Buffer.from(want);
    if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) refuse(401, "The exam app's clock or signature is wrong.", { code: "signature" });
  }

  /* finishes a session whose time is up; returns the session as it now is */
  async function settle(session) {
    if (session.status !== "active" || now() <= session.endsAt + GRACE_MS) return session;
    const subject = await (await subjectsCol()).findOne({ _id: session.subjectId });
    const result = grade(session, subject);
    const fields = { status: "expired", endedAt: session.endsAt, result };
    await (await sessionsCol()).updateOne({ _id: session._id, status: "active" }, { $set: fields });
    return { ...session, ...fields };
  }
  async function mySession(me, id, { forWrite = false } = {}) {
    const s = typeof id === "string" && ID_RE.test(id) ? await (await sessionsCol()).findOne({ _id: id }) : null;
    if (!s || s.userId !== me.id) refuse(404, "That exam was not found.");
    if (me.desktop || s.key) checkSignature(me.req, s);
    const settled = await settle(s);
    if (forWrite && settled.status !== "active") refuse(409, "This exam has ended.", { status: settled.status });
    return settled;
  }
  const sessionView = (s) => ({
    id: s._id, subjectId: s.subjectId, subjectName: s.subjectName, dir: s.dir, label: s.label, status: s.status,
    count: s.items.length, remainingMs: Math.max(0, s.endsAt - now()), endsAt: s.endsAt,
    answered: s.items.map((it) => s.answers[it.qid] !== undefined),
    marked: s.items.map((it) => s.marked.includes(it.qid)),
    ...(s.status !== "active" && s.showScore !== false && s.result ? { result: { score: s.result.score, total: s.result.total, percent: s.result.percent } } : {}),
    ...(s.stopReason ? { stopReason: s.stopReason } : {})
  });

  /* --------------------------------------------- student routes */

  app.get("/api/exam/me", wrap(async (req, res) => {
    const me = await student(req);
    const st = activeStanding(await standingOf(me.id), now());
    const all = await (await subjectsCol()).find({}).toArray();
    const mine = [];
    for (const s of all.sort((a, b) => a.name.localeCompare(b.name))) {
      if (!s.published && me.role !== "admin") continue;
      if (await entitled(me, s._id)) mine.push({ id: s._id, name: s.name, lang: s.lang, dir: s.lang === "ar" ? "rtl" : "ltr" });
    }
    const active = (await (await sessionsCol()).find({ userId: me.id, status: "active" }).toArray()).find((s) => s.endsAt + GRACE_MS > now());
    res.json({ username: me.username, role: me.role, standing: st, subjects: mine, activeSession: active ? active._id : null, serverTime: now() });
  }));

  app.get("/api/exam/subjects/:id", wrap(async (req, res) => {
    const me = await student(req);
    const s = await loadSubject(req.params.id);
    if (!(s.published || me.role === "admin") || !(await entitled(me, s._id))) refuse(403, "You are not registered for this subject.");
    res.json(publicSubject(s));
  }));

  app.post("/api/exam/sessions", wrap(async (req, res) => {
    const me = await student(req);
    me.req = req;
    const body = req.body || {};
    const s = await loadSubject(body.subjectId);
    if (!(s.published || me.role === "admin") || !(await entitled(me, s._id))) refuse(403, "You are not registered for this subject.");
    await refuseIfSanctioned(me);
    const sessions = await sessionsCol();
    for (const old of await sessions.find({ userId: me.id, status: "active" }).toArray()) {
      const settled = await settle(old);
      if (settled.status === "active") refuse(409, "You already have an exam open. Finish it first.", { sessionId: old._id });
    }
    const choice = typeof body.unitId === "string" && body.unitId ? { unitId: body.unitId } : typeof body.tierKey === "string" && body.tierKey ? { tierKey: body.tierKey } : null;
    if (!choice) refuse(400, "Choose a unit or an exam.");
    const tier = choice.tierKey ? s.tiers.find((t) => t.key === choice.tierKey) : null;
    const unit = choice.unitId ? s.units.find((u) => u.id === choice.unitId) : null;
    if (!tier && !unit) refuse(400, "That exam does not exist.");
    const conf = tier || s.unitExam;
    const pool = await (await questionsCol()).find({ subjectId: s._id }).toArray();
    /* how many times this student has already had each question, in their earlier exams in this subject */
    const seen = new Map();
    for (const old of await sessions.find({ userId: me.id, subjectId: s._id }).toArray()) {
      for (const it of old.items || []) seen.set(it.qid, (seen.get(it.qid) || 0) + 1);
    }
    const drawn = drawExam({ subject: s, choice, questions: pool, size: conf.size, rand, seen });
    const each = marksEach(conf.marks);
    if (drawn.error) refuse(422, drawn.error);
    const start = now();
    const session = {
      _id: newId(), userId: me.id, username: me.username, subjectId: s._id, subjectName: s.name, dir: s.lang === "ar" ? "rtl" : "ltr",
      mode: tier ? "tier" : "unit", tierKey: tier ? tier.key : null, unitId: unit ? unit.id : null,
      label: tier ? tier.label : `Unit ${unit.number}`,
      items: drawn.questions.map((q) => ({
        qid: String(q._id), text: q.text, dir: q.dir, choices: orderChoices(q.choices, rand).map((c) => ({ id: c.id, text: c.text })),
        correct: q.correct, marks: each || q.marks, unitId: q.unitId, topicId: q.topicId
      })),
      answers: {}, marked: [], startedAt: start, endsAt: start + conf.durationMin * 60000, lastSeen: start,
      status: "active", client: me.desktop ? String(req.headers["x-forlab-client"]) : "web", preview: !me.desktop,
      key: me.desktop ? newId(32) : null
    };
    await sessions.insertOne(session);
    res.status(201).json({ ...sessionView(session), ...(session.key ? { key: session.key } : {}) });
  }));

  app.get("/api/exam/sessions/:id", wrap(async (req, res) => {
    const me = await student(req); me.req = req;
    res.json(sessionView(await mySession(me, req.params.id)));
  }));

  app.get("/api/exam/sessions/:id/q/:n", wrap(async (req, res) => {
    const me = await student(req); me.req = req;
    const s = await mySession(me, req.params.id, { forWrite: true });
    const n = int(req.params.n, 1, s.items.length, null);
    if (n === null) refuse(404, "There is no question with that number.");
    const it = s.items[n - 1];
    res.json({ n, count: s.items.length, text: it.text, dir: it.dir, choices: it.choices, selected: s.answers[it.qid] ?? null, marked: s.marked.includes(it.qid), remainingMs: Math.max(0, s.endsAt - now()) });
  }));

  app.put("/api/exam/sessions/:id/q/:n", wrap(async (req, res) => {
    const me = await student(req); me.req = req;
    const s = await mySession(me, req.params.id, { forWrite: true });
    const n = int(req.params.n, 1, s.items.length, null);
    if (n === null) refuse(404, "There is no question with that number.");
    const it = s.items[n - 1];
    const b = req.body || {};
    const answers = { ...s.answers };
    let marked = [...s.marked];
    if (b.choice !== undefined) {
      if (b.choice === null) delete answers[it.qid];
      else if (it.choices.some((c) => c.id === b.choice)) answers[it.qid] = b.choice;
      else refuse(400, "That is not one of the choices.");
    }
    if (b.marked !== undefined) marked = b.marked === true ? [...new Set([...marked, it.qid])] : marked.filter((q) => q !== it.qid);
    await (await sessionsCol()).updateOne({ _id: s._id, status: "active" }, { $set: { answers, marked, lastSeen: now() } });
    res.json(sessionView({ ...s, answers, marked }));
  }));

  app.post("/api/exam/sessions/:id/heartbeat", wrap(async (req, res) => {
    const me = await student(req); me.req = req;
    const s = await mySession(me, req.params.id);
    if (s.status === "active") await (await sessionsCol()).updateOne({ _id: s._id, status: "active" }, { $set: { lastSeen: now() } });
    res.json(sessionView(s));
  }));

  app.post("/api/exam/sessions/:id/submit", wrap(async (req, res) => {
    const me = await student(req); me.req = req;
    const s = await mySession(me, req.params.id);
    if (s.status !== "active") return res.json(sessionView(s));
    const subject = await (await subjectsCol()).findOne({ _id: s.subjectId });
    const result = grade(s, subject);
    const fields = { status: "submitted", endedAt: now(), result };
    await (await sessionsCol()).updateOne({ _id: s._id, status: "active" }, { $set: fields });
    res.json(sessionView({ ...s, ...fields }));
  }));

  /* the exam app reports what it detected; the server decides what it means */
  async function handleReport({ userId, username, report, ip, simulated = false }) {
    const conf = await settings();
    const t = now();
    const incidents = await incidentsCol();
    const memory = conf.memoryDays * 86400000;
    const recent = (await incidents.find({ userId }).toArray()).filter((i) => t - i.at < memory);
    const verdict = judge(report, conf, recent, t);
    const standing = await standingOf(userId);
    const doc = {
      _id: newId(), userId, username, sessionId: report.sessionId, at: t, category: report.category, reasonCode: report.reasonCode,
      confidence: report.confidence, signals: report.signals, accepted: verdict.strong, client: report.client, network: ip ? String(ip).slice(0, 12) : null,
      status: verdict.counts ? "counted" : verdict.warning ? "warned" : "logged", why: verdict.why, duplicateOf: verdict.duplicateOf || null,
      test: conf.testMode, simulated, penalty: null
    };
    if (verdict.counts) {
      const counted = recent.filter((i) => i.category === report.category && i.status === "counted").length;
      const p = penaltyFor(report, conf, counted, standing, t);
      doc.strikeNo = p.strikeNo;
      if (p.kind === "ban") {
        doc.penalty = { kind: "ban" };
        await saveStanding(userId, username, { ban: { at: t, incidentId: doc._id, reason: report.reasonCode } });
      } else {
        doc.penalty = { kind: "timeout", ms: p.ms, until: p.until };
        const parts = standing && standing.timeout && standing.timeout.until > t ? [...(standing.timeout.parts || [])] : [];
        parts.push({ incidentId: doc._id, ms: p.ms });
        await saveStanding(userId, username, { timeout: { until: p.until, category: report.category, parts } });
      }
      if (report.sessionId) {
        const sessions = await sessionsCol();
        const s = await sessions.findOne({ _id: report.sessionId });
        if (s && s.userId === userId && s.status === "active") {
          const subject = await (await subjectsCol()).findOne({ _id: s.subjectId });
          await sessions.updateOne({ _id: s._id, status: "active" }, { $set: { status: "stopped", endedAt: t, stopReason: report.category, result: grade(s, subject) } });
        }
      }
    }
    await incidents.insertOne(doc);
    return { doc, standing: activeStanding(await standingOf(userId), now()) };
  }

  app.post("/api/exam/violations", wrap(async (req, res) => {
    const me = await student(req); me.req = req;
    const r = readReport(req.body);
    if (r.error) refuse(400, r.error);
    if (r.value.sessionId) await mySession(me, r.value.sessionId);
    const { doc, standing } = await handleReport({ userId: me.id, username: me.username, report: r.value, ip: ipKeyOf(req) });
    res.json({ counted: doc.status === "counted", warning: doc.status === "warned", why: doc.why, standing, incident: doc._id });
  }));

  /* --------------------------------------------- admin: structure */

  async function questionCounts(subjectId) {
    const counts = {};
    for (const q of await (await questionsCol()).find({ subjectId }).toArray()) {
      const k = q.unitId + "/" + q.topicId;
      counts[k] = (counts[k] || 0) + 1;
    }
    return counts;
  }

  app.get("/api/admin/exams/subjects", requireAdmin, wrap(async (_req, res) => {
    const all = await (await subjectsCol()).find({}).toArray();
    const known = (() => { try { const p = getPayments(); return p && p.subjects ? [...p.subjects.values()].map((x) => ({ id: x.id, name: x.name })) : []; } catch { return []; } })();
    const subjects = [];
    for (const s of all.sort((a, b) => a.name.localeCompare(b.name))) subjects.push({ ...s, id: s._id, counts: await questionCounts(s._id) });
    res.json({ subjects, knownSubjects: known });
  }));

  app.put("/api/admin/exams/subjects/:id", requireAdmin, wrap(async (req, res) => {
    const v = validateStructure(req.body, req.params.id);
    if (v.error) refuse(400, v.error);
    const counts = await questionCounts(v.value._id);
    const orphan = Object.entries(counts).find(([k]) => {
      const [uid, tid] = k.split("/");
      const u = v.value.units.find((x) => x.id === uid);
      return !u || !u.topics.some((t) => t.id === tid);
    });
    if (orphan) {
      const [uid] = orphan[0].split("/");
      refuse(409, `A unit or topic you removed still has ${orphan[1]} question${orphan[1] === 1 ? "" : "s"}. Move or delete ${orphan[1] === 1 ? "it" : "them"} first.`, { unitId: uid });
    }
    const subjects = await subjectsCol();
    const before = await subjects.findOne({ _id: v.value._id });
    await subjects.updateOne({ _id: v.value._id }, { $set: { ...v.value, updatedAt: now(), ...(before ? {} : { createdAt: now() }) } }, { upsert: true });
    res.json({ subject: { ...v.value, id: v.value._id, counts }, created: !before });
  }));

  app.delete("/api/admin/exams/subjects/:id", requireAdmin, wrap(async (req, res) => {
    const s = await loadSubject(req.params.id);
    const n = Object.values(await questionCounts(s._id)).reduce((a, b) => a + b, 0);
    if (n) refuse(409, `This subject still has ${n} questions. Delete them first.`);
    await (await subjectsCol()).deleteOne({ _id: s._id });
    res.json({ ok: true, name: s.name });
  }));

  /* what a draw would look like: the shares per unit and topic, without starting an exam */
  app.post("/api/admin/exams/subjects/:id/draw-preview", requireAdmin, wrap(async (req, res) => {
    const s = await loadSubject(req.params.id);
    const b = req.body || {};
    const choice = b.unitId ? { unitId: String(b.unitId) } : { tierKey: String(b.tierKey || "") };
    const conf = choice.tierKey ? s.tiers.find((t) => t.key === choice.tierKey) : s.unitExam;
    if (!conf) refuse(400, "That exam does not exist.");
    const drawn = drawExam({ subject: s, choice, questions: await (await questionsCol()).find({ subjectId: s._id }).toArray(), size: conf.size, rand });
    if (drawn.error) return res.json({ ok: false, error: drawn.error, available: drawn.available, size: drawn.size });
    const each = marksEach(conf.marks), total = drawn.questions.reduce((n, q) => n + (each || q.marks), 0);
    res.json({ ok: true, size: drawn.size, asked: conf.size, short: drawn.short, available: drawn.available, marksEach: each, totalMarks: Math.round(total * 100) / 100, durationMin: conf.durationMin, plan: drawn.plan, questions: drawn.questions.map((q) => ({ id: q._id, unitId: q.unitId, topicId: q.topicId, text: q.text.slice(0, 120) })) });
  }));

  /* --------------------------------------------- admin: question bank */

  app.get("/api/admin/exams/questions", requireAdmin, wrap(async (req, res) => {
    const s = await loadSubject(String(req.query.subjectId || ""));
    const q = clean(req.query.q, 100).toLowerCase();
    let list = await (await questionsCol()).find({ subjectId: s._id }).toArray();
    if (req.query.unitId) list = list.filter((x) => x.unitId === req.query.unitId);
    if (req.query.topicId) list = list.filter((x) => x.topicId === req.query.topicId);
    if (q) list = list.filter((x) => x.text.toLowerCase().includes(q) || x.choices.some((c) => c.text.toLowerCase().includes(q)));
    list.sort((a, b) => (b.updatedAt || b.createdAt || 0) - (a.updatedAt || a.createdAt || 0));
    res.json({ total: list.length, questions: list.slice(0, 500).map(adminQuestion) });
  }));

  app.get("/api/admin/exams/questions/export", requireAdmin, wrap(async (req, res) => {
    const s = await loadSubject(String(req.query.subjectId || ""));
    const format = req.query.format === "json" ? "json" : "csv";
    const out = exportRows(s, await (await questionsCol()).find({ subjectId: s._id }).toArray(), format);
    const day = new Date(now()).toISOString().slice(0, 10);
    res.json({ count: out.count, subjectName: s.name, format, filename: `question-bank-${s._id}-${day}.${format}`, text: out.text });
  }));

  app.post("/api/admin/exams/questions", requireAdmin, wrap(async (req, res) => {
    const s = await loadSubject(String((req.body || {}).subjectId || ""));
    const v = validateQuestion(req.body, s);
    if (v.error) refuse(400, v.error);
    const doc = { _id: newId(), ...v.value, createdAt: now(), updatedAt: now(), createdBy: req.admin ? req.admin.username : null };
    await (await questionsCol()).insertOne(doc);
    res.status(201).json({ question: adminQuestion(doc), subjectName: s.name });
  }));

  app.put("/api/admin/exams/questions/:id", requireAdmin, wrap(async (req, res) => {
    const questions = await questionsCol();
    const existing = await questions.findOne({ _id: String(req.params.id) });
    if (!existing) refuse(404, "That question was not found.");
    const s = await loadSubject(existing.subjectId);
    const v = validateQuestion(req.body, s);
    if (v.error) refuse(400, v.error);
    /* keep the ids of choices whose text did not change, so the record of past exams still lines up */
    v.value.choices = v.value.choices.map((c) => { const same = existing.choices.find((x) => x.text === c.text); return same ? { ...c, id: same.id } : c; });
    const idx = Number((req.body || {}).correct);
    v.value.correct = v.value.choices[idx].id;
    await questions.updateOne({ _id: existing._id }, { $set: { ...v.value, updatedAt: now() } });
    res.json({ question: adminQuestion({ ...existing, ...v.value, updatedAt: now() }) });
  }));

  app.delete("/api/admin/exams/questions/:id", requireAdmin, wrap(async (req, res) => {
    const questions = await questionsCol();
    const existing = await questions.findOne({ _id: String(req.params.id) });
    if (!existing) refuse(404, "That question was not found.");
    await questions.deleteOne({ _id: existing._id });
    res.json({ ok: true });
  }));

  app.post("/api/admin/exams/questions/import", requireAdmin, wrap(async (req, res) => {
    const b = req.body || {};
    const s = await loadSubject(String(b.subjectId || ""));
    const input = { format: b.format === "csv" ? "csv" : "json", text: b.text, items: b.items };
    let subject = s, added = [];
    let r = importRows(input, subject);
    /* "Add the missing topics and import": only when the topics are the file's only problem */
    if (r.errors && b.addTopics === true && r.onlyMissingTopics) {
      const grown = withTopics(s, r.missingTopics);
      if (grown.error) refuse(400, grown.error);
      subject = grown.value; added = grown.added;
      r = importRows(input, subject);
    }
    if (r.errors) {
      return res.status(400).json({
        error: r.errors[0], errors: r.errors.slice(0, 50), count: r.errors.length,
        missingTopics: (r.missingTopics || []).map((m) => ({ unit: m.unit, title: m.title })), onlyMissingTopics: !!r.onlyMissingTopics
      });
    }
    if (added.length) await (await subjectsCol()).updateOne({ _id: s._id }, { $set: { units: subject.units, updatedAt: now() } });
    const questions = await questionsCol();
    const t = now();
    for (const q of r.value) await questions.insertOne({ _id: newId(), ...q, createdAt: t, updatedAt: t, createdBy: req.admin ? req.admin.username : null });
    res.json({ imported: r.value.length, subjectName: s.name, addedTopics: added });
  }));

  /* --------------------------------------------- admin: results, security and overrides */

  app.get("/api/admin/exams/sessions", requireAdmin, wrap(async (req, res) => {
    let list = await (await sessionsCol()).find(req.query.userId ? { userId: String(req.query.userId) } : {}).sort({ startedAt: -1 }).limit(300).toArray();
    list = await Promise.all(list.map(settle));
    list.sort((a, b) => b.startedAt - a.startedAt);
    res.json({
      sessions: list.slice(0, 200).map((s) => ({
        id: s._id, userId: s.userId, username: s.username, subjectId: s.subjectId, subjectName: s.subjectName, label: s.label, mode: s.mode,
        status: s.status, startedAt: s.startedAt, endsAt: s.endsAt, endedAt: s.endedAt || null, lastSeen: s.lastSeen, client: s.client, preview: !!s.preview,
        answered: Object.keys(s.answers).length, count: s.items.length, result: s.result || null, stopReason: s.stopReason || null
      }))
    });
  }));

  app.get("/api/admin/exams/security", requireAdmin, wrap(async (req, res) => {
    const t = now();
    const conf = await settings();
    const memory = conf.memoryDays * 86400000;
    let incidents = await (await incidentsCol()).find(req.query.userId ? { userId: String(req.query.userId) } : {}).sort({ at: -1 }).limit(500).toArray();
    incidents.sort((a, b) => b.at - a.at);
    const standings = await (await standingCol()).find({}).toArray();
    const people = new Map();
    const person = (id, username) => { if (!people.has(id)) people.set(id, { userId: id, username, strikes: { recording: 0, screenshot: 0, tamper: 0 }, incidents: 0, timeout: null, ban: null }); return people.get(id); };
    for (const i of incidents) {
      const p = person(i.userId, i.username);
      p.incidents++;
      if (i.status === "counted" && t - i.at < memory) p.strikes[i.category]++;
    }
    for (const s of standings) { const p = person(s._id, s.username); const a = activeStanding(s, t); p.timeout = a.timeout; p.ban = a.ban; }
    res.json({ now: t, settings: conf, people: [...people.values()].sort((a, b) => (b.ban ? 2 : b.timeout ? 1 : 0) - (a.ban ? 2 : a.timeout ? 1 : 0) || b.incidents - a.incidents), incidents: incidents.slice(0, 300) });
  }));

  async function adminTarget(userId) {
    const st = await standingOf(userId);
    let username = st && st.username;
    if (!username) {
      const any = await (await incidentsCol()).findOne({ userId: String(userId) });
      username = any && any.username;
    }
    if (!username) {
      const accounts = getAccounts();
      const u = accounts ? await accounts.findUser(String(userId)) : null;
      username = u && u.username;
    }
    if (!username) refuse(404, "No exam record for that account.");
    return { st, username };
  }

  /* a false positive: the incident stops counting, and the time or ban it caused is taken back */
  app.post("/api/admin/exams/incidents/:id/dismiss", requireAdmin, wrap(async (req, res) => {
    const incidents = await incidentsCol();
    const i = await incidents.findOne({ _id: String(req.params.id) });
    if (!i) refuse(404, "That incident was not found.");
    const t = now();
    let lifted = null;
    const st = await standingOf(i.userId);
    if (st && st.ban && st.ban.incidentId === i._id) { await saveStanding(i.userId, i.username, { ban: null }); lifted = "ban"; }
    if (st && st.timeout && st.timeout.until > t) {
      const part = (st.timeout.parts || []).find((p) => p.incidentId === i._id);
      if (part) {
        const until = st.timeout.until - part.ms;
        const parts = st.timeout.parts.filter((p) => p.incidentId !== i._id);
        await saveStanding(i.userId, i.username, { timeout: until > t ? { ...st.timeout, until, parts } : null });
        lifted = until > t ? "shortened" : "timeout";
      }
    }
    await incidents.updateOne({ _id: i._id }, { $set: { status: "dismissed", decidedBy: req.admin ? req.admin.username : null, decidedAt: t, before: i.status } });
    res.json({ ok: true, lifted, userId: i.userId, username: i.username, category: i.category });
  }));

  app.post("/api/admin/exams/users/:userId/lift-timeout", requireAdmin, wrap(async (req, res) => {
    const { username } = await adminTarget(req.params.userId);
    await saveStanding(req.params.userId, username, { timeout: null });
    res.json({ ok: true, userId: req.params.userId, username });
  }));

  app.post("/api/admin/exams/users/:userId/revoke-ban", requireAdmin, wrap(async (req, res) => {
    const { username } = await adminTarget(req.params.userId);
    await saveStanding(req.params.userId, username, { ban: null });
    res.json({ ok: true, userId: req.params.userId, username });
  }));

  app.post("/api/admin/exams/users/:userId/ban", requireAdmin, wrap(async (req, res) => {
    const { username } = await adminTarget(req.params.userId);
    await saveStanding(req.params.userId, username, { ban: { at: now(), incidentId: null, reason: clean((req.body || {}).reason, 200) || "admin" } });
    res.json({ ok: true, userId: req.params.userId, username });
  }));

  /* strikes go back to zero; the incidents stay in the record, marked as reset */
  app.post("/api/admin/exams/users/:userId/reset-strikes", requireAdmin, wrap(async (req, res) => {
    const { username } = await adminTarget(req.params.userId);
    const category = CATEGORIES.includes((req.body || {}).category) ? req.body.category : null;
    const incidents = await incidentsCol();
    let n = 0;
    for (const i of await incidents.find({ userId: String(req.params.userId) }).toArray()) {
      if (i.status !== "counted" || (category && i.category !== category)) continue;
      await incidents.updateOne({ _id: i._id }, { $set: { status: "reset", decidedBy: req.admin ? req.admin.username : null, decidedAt: now() } });
      n++;
    }
    res.json({ ok: true, reset: n, category, userId: req.params.userId, username });
  }));

  app.get("/api/admin/exams/settings", requireAdmin, wrap(async (_req, res) => {
    res.json({ settings: await settings(), defaults: DEFAULT_SETTINGS, accepted: ACCEPTED_SIGNALS });
  }));

  app.put("/api/admin/exams/settings", requireAdmin, wrap(async (req, res) => {
    const v = validateSettings(req.body);
    if (v.error) refuse(400, v.error);
    const merged = { ...(await settings()), ...v.value };
    await (await settingsCol()).updateOne({ _id: "config" }, { $set: { ...merged, webClientV: 2, updatedAt: now() } }, { upsert: true });
    res.json({ settings: readSettings(merged) });
  }));

  /* test mode only: sends a report through the same judge as the exam app, for an account the admin names */
  app.post("/api/admin/exams/simulate", requireAdmin, wrap(async (req, res) => {
    if (!(await settings()).testMode) refuse(409, "Turn on test mode first.");
    const b = req.body || {};
    const accounts = getAccounts();
    const users = accounts && typeof b.username === "string" ? await accounts.listUsers?.() : null;
    const found = users ? users.find((u) => String(u.username).toLowerCase() === b.username.trim().toLowerCase()) : null;
    if (!found) refuse(404, "No account with that username.");
    const r = readReport({ ...b, sessionId: b.sessionId || undefined });
    if (r.error) refuse(400, r.error);
    const userId = String(found.id || found._id);
    const { doc, standing } = await handleReport({ userId, username: found.username, report: r.value, simulated: true });
    res.json({ counted: doc.status === "counted", warning: doc.status === "warned", why: doc.why, standing, incident: doc, userId, username: found.username });
  }));

  return { handleReport, settings };
}

/* the signature the exam app sends with each request on a session (and the server checks) */
export function signRequest(key, method, path, ts, body) {
  const bodyHash = crypto.createHash("sha256").update(JSON.stringify(body && typeof body === "object" ? body : {})).digest("hex");
  return crypto.createHmac("sha256", key).update(`${method.toUpperCase()}\n${path}\n${ts}\n${bodyHash}`).digest("base64url");
}
