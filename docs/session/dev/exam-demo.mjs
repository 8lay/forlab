/* Demo data for the exam system, for local testing with the fake API (EXAM_DEMO=1).

   The question bank is built from the real quiz questions in the lecture files (content/), so nothing here is
   invented: each lecture becomes a topic, each week or chapter a unit.
     English for Computing (1904102)   Midterm + Final        every week, Midterm = weeks 1-3, Final = all
     Discrete Mathematics              First + Second + Final chapter 1 = First, chapter 2 = Second (10 questions)
     الثقافة الوطنية (3400100)          First + Second + Final only unit 4 exists, tagged First and Final; Second has
                                                              no units yet, to show that edge case
   Accounts (password demo-pass-1):
     demo_paid   registered for all three subjects
     demo_one    registered for English for Computing only
     demo_none   registered for nothing
     demo_staff  QA role, registered for nothing (sees the same as a student without subjects)
   Test mode is on, and students may use the browser preview of the exam app. */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { newId, validateQuestion, validateStructure } from "../../../api/exams.js";

const CONTENT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../../content");
export const DEMO_PASSWORD = "demo-pass-1";
export const DEMO_USERS = { paid: "demo_paid", one: "demo_one", none: "demo_none", staff: "demo_staff" };

function lectures(subject) {
  const dir = path.join(CONTENT, subject);
  return fs.readdirSync(dir).filter((f) => /^lecture-\d+-\d+\.js$/.test(f)).sort((a, b) => a.localeCompare(b, undefined, { numeric: true })).map((f) => {
    const w = {};
    new Function("window", fs.readFileSync(path.join(dir, f), "utf8"))(w);
    const [, major, minor] = f.match(/^lecture-(\d+)-(\d+)\.js$/);
    return { major: Number(major), minor: Number(minor), L: w.LECTURE || {} };
  });
}
/* the quiz's text is HTML (for <code> and the like); the exam shows plain text */
const plain = (html) => String(html || "").replace(/<br\s*\/?>/gi, " ").replace(/<[^>]+>/g, "").replace(/&nbsp;/g, " ").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();

/* units from lecture majors; topics from each lecture (or from each question's own topic, byQuestionTopic) */
function build({ id, name, lang, tiers, tag, unitTitle, byQuestionTopic = false }) {
  const lecs = lectures(id);
  const units = new Map();
  const rows = [];
  for (const { major, minor, L } of lecs) {
    if (!units.has(major)) units.set(major, { id: `u${major}`, number: major, title: unitTitle(major, L), tiers: tag(major), topics: [] });
    const unit = units.get(major);
    for (const q of L.quiz || []) {
      const title = plain(byQuestionTopic && q.topic ? q.topic : `${major}.${minor} ${plain(L.short || L.title)}`).slice(0, 120);
      let topic = unit.topics.find((t) => t.title === title);
      if (!topic) { topic = { id: `t${major}-${unit.topics.length + 1}`, title }; unit.topics.push(topic); }
      rows.push({ unitId: unit.id, topicId: topic.id, text: plain(q.q), choices: (q.options || []).map(plain), correct: q.answer, marks: 1 });
    }
  }
  const v = validateStructure({ name, lang, published: true, tiers, unitExam: { durationMin: 30, size: 30 }, units: [...units.values()] }, id);
  if (v.error) throw new Error(`${id}: ${v.error}`);
  const questions = [];
  let skipped = 0;
  for (const r of rows) {
    const q = validateQuestion(r, v.value);
    if (q.error) { skipped++; continue; }
    questions.push(q.value);
  }
  return { subject: v.value, questions, skipped };
}

export function demoBank() {
  return [
    build({
      id: "1904102", name: "English for Computing", lang: "en",
      tiers: [{ key: "midterm", label: "Midterm exam", durationMin: 60, size: 30 }, { key: "final", label: "Final exam", durationMin: 90, size: 30 }],
      tag: (week) => (week <= 3 ? ["midterm", "final"] : ["final"]),
      unitTitle: (week) => `Week ${week}`
    }),
    build({
      id: "discrete-math", name: "Discrete Mathematics", lang: "en",
      tiers: [{ key: "first", label: "First exam", durationMin: 60, size: 30 }, { key: "second", label: "Second exam", durationMin: 20, size: 10 }, { key: "final", label: "Final exam", durationMin: 90, size: 30 }],
      tag: (ch) => (ch === 1 ? ["first", "final"] : ["second", "final"]),
      unitTitle: (ch, L) => `Chapter ${ch}${L.chapter ? ": " + plain(L.chapter).slice(0, 100) : ""}`
    }),
    build({
      id: "3400100", name: "الثقافة الوطنية", lang: "ar", byQuestionTopic: true,
      tiers: [{ key: "first", label: "الامتحان الأول", durationMin: 60, size: 30 }, { key: "second", label: "الامتحان الثاني", durationMin: 60, size: 30 }, { key: "final", label: "الامتحان النهائي", durationMin: 90, size: 30 }],
      tag: () => ["first", "final"],
      unitTitle: (u, L) => plain(L.title).slice(0, 120) || `الوحدة ${u}`
    })
  ];
}

async function call(base, method, p, body, token) {
  const r = await fetch(base + p, { method, headers: { "Content-Type": "application/json", ...(token ? { Authorization: "Bearer " + token } : {}) }, body: body ? JSON.stringify(body) : undefined });
  const json = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(`${method} ${p}: ${r.status} ${json.error || ""}`);
  return json;
}

/* fills the exam collections, creates the demo accounts through the account API, and gives them their subjects */
export async function seedExamDemo({ base, examCol, entitlements, users }) {
  const bank = demoBank();
  for (const { subject, questions } of bank) {
    await examCol("exam_subjects").updateOne({ _id: subject._id }, { $set: { ...subject, createdAt: Date.now(), updatedAt: Date.now() } }, { upsert: true });
    const t = Date.now();
    for (const q of questions) await examCol("exam_questions").insertOne({ _id: newId(), ...q, createdAt: t, updatedAt: t, createdBy: "demo" });
  }
  await examCol("exam_settings").updateOne({ _id: "config" }, { $set: { testMode: true, webClient: "everyone" } }, { upsert: true });

  const ids = {};
  for (const name of Object.values(DEMO_USERS)) {
    try { await call(base, "POST", "/api/account/register", { username: name, password: DEMO_PASSWORD }); }
    catch { await call(base, "POST", "/api/account/login", { username: name, password: DEMO_PASSWORD }); }
    const doc = await users.findOne({ usernameKey: name });
    ids[name] = String(doc._id);
  }
  await call(base, "POST", `/api/admin/users/${ids[DEMO_USERS.staff]}/role`, { role: "qa" }, "admin-token");
  const grant = async (user, subjectId) => {
    if (await entitlements.findOne({ userId: ids[user], subjectId })) return;
    await entitlements.insertOne({ userId: ids[user], username: user, subjectId, status: "ACTIVE", grantedAt: new Date(), source: "demo" });
  };
  for (const s of ["1904102", "discrete-math", "3400100"]) await grant(DEMO_USERS.paid, s);
  await grant(DEMO_USERS.one, "1904102");
  return { subjects: bank.map((b) => `${b.subject.name}: ${b.questions.length} questions${b.skipped ? ` (${b.skipped} skipped)` : ""}`), users: ids };
}
