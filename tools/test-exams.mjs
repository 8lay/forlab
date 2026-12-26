/* The exam system (api/exams.js): the stratified draw, the violation judge and penalties, and the whole flow over
   HTTP against the fake API with the demo data (docs/session/dev/exam-demo.mjs). */
import assert from "node:assert/strict";
import express from "express";
import {
  ACCEPTED_SIGNALS, aboutTheOthers, allocate, drawExam, orderChoices, pointsAtOthers, sameThing, spreadOrder, grade, judge, penaltyFor, publicSubject, readReport, readSettings, registerExamRoutes,
  signRequest, validateQuestion, validateStructure, importRows, exportRows, withTopics
} from "../api/exams.js";
import { fakeCollection, makeApp } from "../docs/session/dev/fake-api.mjs";
import { DEMO_PASSWORD, DEMO_USERS, demoBank, seedExamDemo } from "../docs/session/dev/exam-demo.mjs";

let checks = 0;
const ok = (cond, msg) => { assert.ok(cond, msg); checks++; };
const eq = (a, b, msg) => { assert.deepEqual(a, b, msg); checks++; };

/* ------------------------------------------------ 1. sharing places out */
{
  eq(allocate(30, [{ cap: 99, weight: 1 }, { cap: 99, weight: 1 }, { cap: 99, weight: 1 }]), [10, 10, 10], "even split");
  const r = allocate(30, [{ cap: 99, weight: 1 }, { cap: 99, weight: 1 }, { cap: 99, weight: 1 }, { cap: 99, weight: 1 }]);
  eq(r.reduce((a, b) => a + b), 30, "all places given");
  ok(Math.max(...r) - Math.min(...r) <= 1, "as even as whole numbers allow");
  eq(allocate(30, [{ cap: 2, weight: 1 }, { cap: 99, weight: 1 }, { cap: 99, weight: 1 }]), [2, 14, 14], "a short topic gives all it has, the rest share its places");
  eq(allocate(30, [{ cap: 99, weight: 2 }, { cap: 99, weight: 1 }]), [20, 10], "proportional to weight");
  eq(allocate(30, [{ cap: 5, weight: 1 }, { cap: 5, weight: 1 }]), [5, 5], "never more than capacity");
  eq(allocate(10, [{ cap: 0, weight: 1 }, { cap: 99, weight: 1 }]), [0, 10], "an empty bucket gets nothing");
}

/* ------------------------------------------------ 2. the stratified draw on the real demo bank */
const bank = demoBank();
const efc = bank.find((b) => b.subject._id === "1904102");
const dm = bank.find((b) => b.subject._id === "discrete-math");
const nc = bank.find((b) => b.subject._id === "3400100");
const withIds = (b) => b.questions.map((q, i) => ({ ...q, _id: `${b.subject._id}-${i}` }));
{
  const qs = withIds(efc);
  /* "all / none of the above" choices always come last; the others are still shuffled */
  for (const t of ["جميع ما ذكر", "جميع ما ذُكر", "لا شيء مما ذكر", "كل ما سبق", "جميع الإجابات السابقة", "All of the above", "None of the above"]) ok(aboutTheOthers(t) && !pointsAtOthers(t), "goes last: " + t);
  for (const t of ["كلاهما", "أ و ب", "(أ) و (ب) معاً", "أ، ب، ج", "Both A and B", "A and C", "Both", "Neither a nor b", "both of these"]) ok(pointsAtOthers(t), "keeps the written order: " + t);
  for (const t of ["1976م", "تجميد الأحكام العرفية وتفعيل الحياة النيابية والحزبية", "جميع المواطنين", "Atlas 13 for both students because base GHz is similar, while leaving out all price and weight figures.", "A byte has 8 bits", "(a, c)", "{(a, b), (b, c)}"]) ok(!aboutTheOthers(t) && !pointsAtOthers(t), "an ordinary choice stays in the shuffle: " + t);
  {
    const cs = [{ id: "a", text: "جميع ما ذكر" }, { id: "b", text: "1976م" }, { id: "c", text: "1984م" }, { id: "d", text: "1989م" }];
    const firsts = new Set();
    for (let i = 0; i < 60; i++) { const o = orderChoices(cs); eq(o[3].id, "a", "جميع ما ذكر is always the last choice"); eq(o.length, 4, "no choice lost"); firsts.add(o[0].id); }
    ok(firsts.size > 1, "the other choices are still shuffled");
    const named = [{ id: "a", text: "1976م" }, { id: "b", text: "1984م" }, { id: "c", text: "أ و ب" }, { id: "d", text: "لا شيء مما ذكر" }];
    for (let i = 0; i < 30; i++) eq(orderChoices(named).map((c) => c.id).join(""), "abcd", "a question with أ و ب keeps its written order");
  }
  /* ---- variety */
  {
    const unit = { id: "v", number: 1, title: "V", tiers: [], topics: [1, 2, 3].map((i) => ({ id: "t" + i, title: "T" + i })) };
    const subj = { units: [unit], tiers: [] };
    const mk = (id, topic, text, right = "x" + id) => ({ _id: id, unitId: "v", topicId: topic, text, choices: [{ id: "a", text: right }, { id: "b", text: "other" }], correct: "a" });
    /* the same thing asked twice */
    ok(sameThing(mk("1", "t1", "In which year did the economic crisis of 1988 begin in Jordan?"), mk("2", "t1", "In which year did Jordan's 1988 economic crisis begin?")), "near-identical wording is the same thing");
    ok(sameThing(mk("1", "t1", "متى صدرت وثيقة الميثاق الوطني الأردني؟"), mk("2", "t1", "متى صَدَرت وثيقةُ الميثاقِ الوطني الأردني؟")), "Arabic with and without short vowels is the same thing");
    ok(!sameThing(mk("1", "t1", "What does CPU stand for?"), mk("2", "t1", "Which part of a computer stores files when it is switched off?")), "different questions are not the same thing");
    ok(sameThing(mk("1", "t1", "Which law was passed in 1992 about printing and publishing?", "Press and Publications Law"), mk("2", "t1", "In 1992 which law about publishing came out?", "Press and Publications Law")), "same answer and much the same wording is the same thing");
    ok(!sameThing(mk("1", "t1", "When did the National Charter appear?", "1990"), mk("2", "t1", "When were the riots in the south?", "1990")), "the same answer alone (a year) is not the same thing");
    /* a pool with a twin: the twin is never drawn while other questions are left */
    const twinPool = [mk("a1", "t1", "In which year did the economic crisis of 1988 begin in Jordan?"), mk("a2", "t1", "In which year did Jordan's 1988 economic crisis begin?"),
      ...[3, 4, 5, 6].map((i) => mk("a" + i, "t1", ["What does RAM do?", "Name an input device.", "What is a byte?", "What is an operating system?"][i - 3]))];
    for (let i = 0; i < 40; i++) {
      const d = drawExam({ subject: { units: [{ ...unit, topics: [unit.topics[0]] }], tiers: [] }, choice: { unitId: "v" }, questions: twinPool, size: 4 });
      ok(!(d.questions.some((q) => q._id === "a1") && d.questions.some((q) => q._id === "a2")), "two questions about the same thing are never both drawn while others are left");
    }
    /* questions the student has had before come last */
    const big = []; for (const t of ["t1", "t2", "t3"]) for (let k = 0; k < 10; k++) big.push(mk(t + "-" + k, t, `Question ${t} number ${k} about subject ${t}${k} alpha${k}${t}`));
    const seen = new Map(big.filter((q) => +q._id.split("-")[1] < 5).map((q) => [q._id, 1]));
    for (let i = 0; i < 20; i++) {
      const d = drawExam({ subject: subj, choice: { unitId: "v" }, questions: big, size: 15, seen });
      ok(d.questions.every((q) => !seen.has(q._id)), "a second exam gives questions the student has not had, while there are enough");
    }
    const d2 = drawExam({ subject: subj, choice: { unitId: "v" }, questions: big, size: 24, seen });
    eq(d2.questions.filter((q) => !seen.has(q._id)).length, 15, "with too few new ones, every new one is used and the rest are the least seen");
    /* order: two from one topic never side by side when it can be helped */
    for (let i = 0; i < 50; i++) {
      const d = drawExam({ subject: subj, choice: { unitId: "v" }, questions: big, size: 15 });
      ok(d.questions.every((q, j) => !j || q.topicId !== d.questions[j - 1].topicId), "no two questions from one topic side by side: " + d.questions.map((q) => q.topicId.slice(1)).join(""));
    }
    const lop = spreadOrder([...Array(6)].map((_, j) => ({ unitId: "v", topicId: "t1", _id: "x" + j })).concat([{ unitId: "v", topicId: "t2", _id: "y" }, { unitId: "v", topicId: "t3", _id: "z" }]));
    eq(lop.length, 8, "a lopsided exam keeps every question");
    ok(lop.filter((q, j) => j && q.topicId === lop[j - 1].topicId).length <= 3, "a lopsided exam has as few side-by-side repeats as it can");
  }

  for (let round = 0; round < 25; round++) {
    /* a unit exam: only that unit, spread evenly over its topics */
    const u2 = efc.subject.units.find((u) => u.number === 2);
    const d = drawExam({ subject: efc.subject, choice: { unitId: u2.id }, questions: qs, size: 30 });
    ok(!d.error, "unit draw works");
    eq(d.questions.length, 30, "30 questions");
    eq(new Set(d.questions.map((q) => q._id)).size, 30, "no question twice");
    ok(d.questions.every((q) => q.unitId === u2.id), "a unit exam stays in its unit");
    const perTopic = u2.topics.map((t) => d.questions.filter((q) => q.topicId === t.id).length);
    ok(Math.max(...perTopic) - Math.min(...perTopic) <= 1, "even over the unit's topics: " + perTopic);
    /* the questions come in a random order, mixed across topics, never grouped topic by topic */
    const runs = d.questions.filter((q, i) => i === 0 || q.topicId !== d.questions[i - 1].topicId).length;
    ok(runs > u2.topics.length, "a unit exam's topics are mixed, not in topic order: " + d.questions.map((q) => q.topicId).join(" "));

    /* the Midterm: only the units tagged Midterm (weeks 1-3), spread over every topic */
    const mid = drawExam({ subject: efc.subject, choice: { tierKey: "midterm" }, questions: qs, size: 30 });
    ok(mid.questions.every((q) => ["u1", "u2", "u3"].includes(q.unitId)), "the Midterm uses weeks 1-3 only");
    eq(new Set(mid.questions.map((q) => q._id)).size, 30, "no question twice in the Midterm");
    const shares = mid.plan.map((u) => u.quota);
    eq(shares, [10, 10, 10], "three units with three topics each share 30 evenly");
    const topicQuotas = mid.plan.flatMap((u) => u.topics.map((t) => t.quota));
    ok(Math.max(...topicQuotas) - Math.min(...topicQuotas) <= 1, "every Midterm topic gets 3 or 4: " + topicQuotas);

    /* the Final: every week */
    const fin = drawExam({ subject: efc.subject, choice: { tierKey: "final" }, questions: qs, size: 30 });
    eq(new Set(fin.questions.map((q) => q.unitId)).size, efc.subject.units.length, "the Final draws from every week that has lectures");
    const finRuns = fin.questions.filter((q, i) => i === 0 || q.unitId + q.topicId !== fin.questions[i - 1].unitId + fin.questions[i - 1].topicId).length;
    ok(finRuns > 17, "a Final's questions are mixed across units and topics: " + finRuns + " runs");
    /* week 5 has two lectures, the others three: units share in proportion to their topics */
    const w5 = fin.plan.find((u) => u.number === 5).quota;
    const fair = 30 * 2 / efc.subject.units.reduce((n, u) => n + u.topics.length, 0);
    ok(w5 >= Math.floor(fair) && w5 <= Math.ceil(fair), "a week with fewer topics gets a smaller share: " + w5);
  }
  /* a topic with too few questions: give all it has, top up from the others */
  const u1 = efc.subject.units.find((u) => u.number === 1);
  const thin = qs.filter((q) => !(q.topicId === u1.topics[0].id) || q._id.endsWith("-0") || q._id.endsWith("-1"));
  const d = drawExam({ subject: efc.subject, choice: { unitId: u1.id }, questions: thin, size: 30 });
  eq(d.questions.length, 30, "still 30 when a topic runs short");
  eq(d.questions.filter((q) => q.topicId === u1.topics[0].id).length, thin.filter((q) => q.topicId === u1.topics[0].id).length, "the short topic gives everything it has");
  /* fewer questions than the exam asks for: the exam takes all of them, never a repeat */
  const ch2 = dm.subject.units.find((u) => u.number === 2);
  const small = drawExam({ subject: dm.subject, choice: { unitId: ch2.id }, questions: withIds(dm), size: 30 });
  ok(!small.error && small.questions.length === 10 && small.size === 10 && small.short === true && new Set(small.questions.map((q) => q._id)).size === 10, "asked for 30 with 10 in the bank: all 10, once each");
  const all = drawExam({ subject: dm.subject, choice: { unitId: ch2.id }, questions: withIds(dm), size: 0 });
  ok(all.questions.length === 10 && all.short === false, "size 0 means every question in the unit");
  ok(/no questions/.test(drawExam({ subject: dm.subject, choice: { unitId: ch2.id }, questions: [], size: 30 }).error || ""), "no questions at all is refused");
  {
    const v = validateStructure({ name: "x", tiers: [{ label: "A", size: 0, marks: 2.5 }, { label: "B", size: 500, marks: -1 }], unitExam: { size: "", marks: "" } }, "abc").value;
    eq([v.tiers[0].size, v.tiers[0].marks, v.tiers[1].size, v.tiers[1].marks, v.unitExam.size, v.unitExam.marks], [0, 2.5, 30, 0, 0, 0], "exam settings: all questions, marks each, and bad values fall back");
  }
  const second = drawExam({ subject: dm.subject, choice: { tierKey: "second" }, questions: withIds(dm), size: 10 });
  eq(second.questions.length, 10, "an exam of 10 when the admin sets the size to 10");
  const ncSecond = drawExam({ subject: nc.subject, choice: { tierKey: "second" }, questions: withIds(nc), size: 30 });
  ok(/No units/.test(ncSecond.error), "an exam with no units tagged is refused");
  ok(drawExam({ subject: efc.subject, choice: { tierKey: "nope" }, questions: qs }).error, "an unknown exam is refused");
}

/* ------------------------------------------------ 3. what a student may see */
{
  const pub = JSON.stringify(publicSubject(efc.subject));
  ok(!/midterm"\]|"tiers":\["/.test(pub) && !pub.includes('"topics"'), "a student never sees which units are in which exam, or the topics");
  eq(publicSubject(efc.subject).tiers.map((t) => t.label), ["Midterm exam", "Final exam"], "but sees the exams' names");
  ok(validateStructure({ name: "x", units: [{ number: 1, tiers: ["ghost"], topics: [] }] }, "abc").error, "a unit cannot be tagged with an exam that does not exist");
  ok(validateStructure({ name: "x", tiers: [{ label: "A" }, { label: "a" }] }, "abc").error, "two exams with the same name are refused");
  ok(validateQuestion({ unitId: "u1", topicId: efc.subject.units[0].topics[0].id, text: "Q?", choices: ["a", "a"], correct: 0 }, efc.subject).error, "repeated choices are refused");
  {
    const t = efc.subject.units[0].topics[0].id, q = (choices) => validateQuestion({ unitId: "u1", topicId: t, text: "Q?", choices, correct: 0 }, efc.subject).error;
    eq(q(["a", "b", "a"]), 'The choice "a" appears twice. Each choice must be different.', "a choice used twice says twice");
    eq(q(["Network admin", "Network admin", "Network admin", "Network admin"]), 'The choice "Network admin" appears 4 times. Each choice must be different.', "a choice used four times says 4 times");
    eq(q(["x", "y", " y ", "y"]), 'The choice "y" appears 3 times. Each choice must be different.', "spaces around a choice do not hide a repeat");
  }
  eq(validateQuestion({ unitId: "u1", topicId: efc.subject.units[0].topics[0].id, text: "ما هو؟", choices: ["أ", "ب"], correct: 1 }, efc.subject).value.dir, "rtl", "Arabic questions are right to left");
  const csvBad = importRows({ format: "csv", text: "unit,topic,question,choice1,choice2,correct\n1,nope,Q?,a,b,1\n" }, efc.subject);
  ok(csvBad.errors && /no topic/.test(csvBad.errors[0]), "an import names the row that is wrong");
  /* an export imports again as it is, in both formats, with the right answers, marks and tricky text kept */
  {
    const unit = nc.subject.units[0], topic = unit.topics[0];
    const made = [
      { text: "سؤال فيه \"اقتباس\"، وفاصلة, وسطر\nثانٍ؟", choices: ["أ", "ب, مع فاصلة", "ج", "د", "هـ"], correct: 3, marks: 2 },
      { text: "Plain question?", choices: ["one", "two"], correct: 0, marks: 1 }
    ].map((m, i) => ({ ...validateQuestion({ unitId: unit.id, topicId: topic.id, ...m }, nc.subject).value, _id: "x" + i, createdAt: i }));
    for (const format of ["csv", "json"]) {
      const out = exportRows(nc.subject, made, format);
      eq(out.count, 2, `the ${format} export has every question`);
      const back = importRows({ format, text: out.text }, nc.subject);
      ok(!back.errors, `the ${format} export imports again: ${back.errors && back.errors[0]}`);
      eq(back.value.map((q) => [q.unitId, q.topicId, q.text, q.choices.map((c) => c.text), q.choices.findIndex((c) => c.id === q.correct), q.marks]),
        made.map((q) => [q.unitId, q.topicId, q.text, q.choices.map((c) => c.text), q.choices.findIndex((c) => c.id === q.correct), q.marks]), `the ${format} export keeps text, choices, answer and marks`);
    }
    ok(exportRows(nc.subject, made, "csv").text.startsWith("\uFEFFunit,topic,question,choice1,choice2,choice3,choice4,choice5,correct,marks"), "the CSV starts with the import's header, as wide as the longest question");
    eq(exportRows(nc.subject, [{ ...made[1], unitId: "gone" }], "json").count, 0, "a question whose unit was removed is left out");
  }
  /* a topic the unit does not have yet: the import names it, and can add it */
  {
    const u1 = efc.subject.units[0], t0 = u1.topics[0].title;
    const csv = (rows) => "unit,topic,question,choice1,choice2,correct\n" + rows.join("\n") + "\n";
    const only = importRows({ format: "csv", text: csv([`1,New topic,Q1?,a,b,1`, `1,new topic,Q2?,c,d,2`, `1,"${t0}",Q3?,e,f,1`]) }, efc.subject);
    ok(only.errors && only.onlyMissingTopics, "a file whose only problem is a new topic says so");
    eq(only.missingTopics.map((m) => [m.unit, m.title]), [[1, "New topic"]], "the new topic is listed once, whatever its letter case");
    const grown = withTopics(efc.subject, only.missingTopics);
    eq(grown.added, [{ unit: 1, title: "New topic" }], "the topic is added to its unit");
    ok(grown.value.units[0].topics.length === u1.topics.length + 1 && efc.subject.units[0].topics.length === u1.topics.length, "the subject itself is not changed until it is saved");
    const again = importRows({ format: "csv", text: csv([`1,New topic,Q1?,a,b,1`, `1,new topic,Q2?,c,d,2`, `1,"${t0}",Q3?,e,f,1`]) }, grown.value);
    ok(!again.errors && again.value.length === 3 && again.value[0].topicId === again.value[1].topicId, "then every row imports, into the new topic");
    const mixed = importRows({ format: "csv", text: csv([`1,New topic,Q1?,a,b,1`, `1,New topic,Q2?,c,c,1`]) }, efc.subject);
    ok(mixed.errors && !mixed.onlyMissingTopics, "a file with other problems is not offered the new topics");
    ok(!importRows({ format: "csv", text: csv([`99,New topic,Q1?,a,b,1`]) }, efc.subject).onlyMissingTopics, "a unit that does not exist is never added");
  }
}

/* ------------------------------------------------ 4. violations: the judge and the ladder */
{
  const s = readSettings(null);
  const T = 1_000_000_000;
  const rep = (category, codes, confidence = "verified") => readReport({ category, confidence, signals: codes.map((code) => ({ code })) }).value;
  ok(!judge(rep("screenshot", ["printscreen-key", "clipboard-image-new"], "suspected"), s, [], T).counts, "a suspected report never counts");
  ok(!judge(rep("screenshot", ["snipping-tool-opened"]), s, [], T).counts, "one signal is only logged");
  ok(judge(rep("screenshot", ["snipping-tool-opened", "clipboard-image-new"]), s, [], T).counts, "the Snipping Tool and a new picture on the clipboard count");
  const ps = judge(rep("screenshot", ["printscreen-key", "clipboard-image-new"]), s, [], T);
  ok(!ps.counts && ps.warning, "Print Screen (even with its picture) is a warning only");
  ok(judge(rep("screenshot", ["printscreen-key"]), s, [], T).warning, "Print Screen alone (the app held the key, no picture) is a warning");
  ok(judge(rep("screenshot", ["printscreen-key", "clipboard-image-new"], "suspected"), s, [], T).warning !== true, "a suspected report is not even a warning");
  ok(!judge(rep("recording", ["gamebar-installed", "gpu-overlay-idle", "recorder-installed"]), s, [], T).counts, "software that is only installed or idle never counts");
  ok(!judge(rep("recording", ["capture-api-active", "capture-api-active"]), s, [], T).counts, "the same signal twice is one signal");
  ok(judge(rep("recording", ["capture-api-active", "recorder-capturing"]), s, [], T).counts, "two independent recording signals count");
  const burst = judge(rep("screenshot", ["snipping-tool-opened", "clipboard-image-new"]), s, [{ _id: "x", category: "screenshot", status: "counted", at: T - 30000 }], T);
  ok(!burst.counts && burst.duplicateOf === "x", "a burst within two minutes counts once");
  ok(ACCEPTED_SIGNALS.tamper.includes("debugger-attached"), "tamper signals are listed");
  ok(!judge(rep("recording", ["recorder-running"]), s, [], T).counts, "a recorder that is only open never counts");
  ok(judge(rep("recording", ["recorder-running", "recording-file-growing"]), s, [], T).counts, "an open recorder and a growing video file count (the Windows app's signals)");
  ok(judge(rep("tamper", ["capture-protection-removed", "injected-module"]), s, [], T).counts, "protection removed from outside plus an injected DLL count as tampering");
  ok(!judge(rep("tamper", ["capture-protection-removed"]), s, [], T).counts, "protection removed alone is only logged");

  const mins = (n) => n * 60000;
  eq(penaltyFor(rep("screenshot", []), s, 0, null, T).ms, mins(2), "screenshot strike 1: 2 minutes");
  eq(penaltyFor(rep("screenshot", []), s, 2, null, T).ms, mins(18), "screenshot strike 3: 18 minutes");
  eq(penaltyFor(rep("screenshot", []), s, 40, null, T).ms, mins(720), "past the end of the ladder: its last step (12 hours)");
  eq(penaltyFor(rep("recording", []), s, 0, null, T).ms, mins(5), "recording strike 1: 5 minutes");
  eq(penaltyFor(rep("recording", []), s, 1, null, T).ms, mins(15), "recording strike 2: 15 minutes");
  eq(penaltyFor(rep("recording", []), s, 1, { timeout: { until: T + mins(3) } }, T).until, T + mins(3) + mins(15), "a new timeout adds onto one still running");
  eq(penaltyFor(rep("tamper", []), s, 0, null, T).kind, "ban", "verified tampering bans");
  eq(penaltyFor(rep("screenshot", []), { ...s, testMode: true }, 0, null, T).ms, 2000, "test mode: seconds instead of minutes");
}

/* ------------------------------------------------ 5. marking */
{
  const session = { items: [
    { qid: "a", correct: "x", marks: 2, unitId: "u1", topicId: "t1" },
    { qid: "b", correct: "y", marks: 1, unitId: "u1", topicId: "t2" },
    { qid: "c", correct: "z", marks: 1, unitId: "u2", topicId: "t3" }
  ], answers: { a: "x", b: "n" } };
  const r = grade(session, null);
  eq([r.score, r.total, r.percent, r.answered, r.correct], [2, 4, 50, 2, 1], "marks, percentage and counts");
  eq(r.units.map((u) => [u.unitId, u.score, u.total]), [["u1", 2, 3], ["u2", 0, 1]], "per-unit breakdown");
  ok(!JSON.stringify(r).includes("tiers"), "the breakdown says nothing about exam tags");
}

/* ------------------------------------------------ 6. the whole flow over HTTP */
process.env.GUARD_MS = "600000";
const users = fakeCollection();
const app = makeApp(users);
const server = await new Promise((resolve) => { const s = app.listen(0, () => resolve(s)); });
const base = `http://localhost:${server.address().port}`;
try {
  await seedExamDemo({ base, examCol: app.locals.examCol, entitlements: app.locals.entitlementDocs, users });
  const req = async (method, p, { token, body, headers = {} } = {}) => {
    const r = await fetch(base + p, { method, headers: { "Content-Type": "application/json", ...(token ? { Authorization: "Bearer " + token } : {}), ...headers }, body: body === undefined ? undefined : JSON.stringify(body) });
    return { status: r.status, json: await r.json().catch(() => ({})) };
  };
  const signIn = async (name) => (await req("POST", "/api/account/login", { body: { username: name, password: DEMO_PASSWORD } })).json.token;
  const ADMIN = "admin-token";
  const paid = await signIn(DEMO_USERS.paid), one = await signIn(DEMO_USERS.one), none = await signIn(DEMO_USERS.none), staff = await signIn(DEMO_USERS.staff);

  /* entitlement: only registered subjects appear, and the rest are refused */
  eq((await req("GET", "/api/exam/me", { token: paid })).json.subjects.map((s) => s.id).sort(), ["1904102", "3400100", "discrete-math"], "a student registered for all three sees all three");
  eq((await req("GET", "/api/exam/me", { token: one })).json.subjects.map((s) => s.id), ["1904102"], "a student registered for one sees one");
  eq((await req("GET", "/api/exam/me", { token: none })).json.subjects, [], "a student registered for none sees none");
  eq((await req("GET", "/api/exam/subjects/discrete-math", { token: one })).status, 403, "an unregistered subject is refused (403)");
  eq((await req("POST", "/api/exam/sessions", { token: none, body: { subjectId: "1904102", tierKey: "final" } })).status, 403, "starting an unregistered subject's exam is refused (403)");
  eq((await req("GET", "/api/exam/me")).status, 401, "signed out: refused");

  const subj = await req("GET", "/api/exam/subjects/1904102", { token: paid });
  ok(subj.status === 200 && !JSON.stringify(subj.json).includes('"topics"') && subj.json.units.every((u) => !("tiers" in u)), "the subject view hides tags and topics");

  /* an exam: 30 questions, one at a time, never the answers */
  const start = await req("POST", "/api/exam/sessions", { token: paid, body: { subjectId: "1904102", tierKey: "midterm" } });
  eq(start.status, 201, "the Midterm starts");
  const sid = start.json.id;
  eq(start.json.count, 30, "30 questions");
  ok(start.json.remainingMs > 59 * 60000 && start.json.remainingMs <= 60 * 60000, "the server's clock: 60 minutes");
  eq((await req("POST", "/api/exam/sessions", { token: paid, body: { subjectId: "1904102", unitId: "u1" } })).json.sessionId, sid, "one open exam at a time");
  const q1 = await req("GET", `/api/exam/sessions/${sid}/q/1`, { token: paid });
  /* look at the field names, not the text: a question's own words may say "correct" or "marks" */
  const keysOf = (v) => (v && typeof v === "object" ? Object.entries(v).flatMap(([k, x]) => [...(Array.isArray(v) ? [] : [k]), ...keysOf(x)]) : []);
  ok(q1.status === 200 && q1.json.choices.length >= 2 && !keysOf(q1.json).some((k) => /^(correct|marks|unitId|topicId)$/.test(k)), "a question comes without its answer, marks or unit");
  eq((await req("GET", `/api/exam/sessions/${sid}/q/1`, { token: one })).status, 404, "nobody else can open it");
  const stored = app.locals.examCol("exam_sessions").docs.find((s) => s._id === sid);
  ok(stored.items.every((it) => ["u1", "u2", "u3"].includes(it.unitId)), "the Midterm session holds weeks 1-3 only");
  eq(new Set(stored.items.map((it) => it.qid)).size, 30, "no repeated question in the session");

  /* answer three (two right, one wrong), mark one, leave the rest */
  const pick = (n, right) => { const it = stored.items[n - 1]; return right ? it.correct : it.choices.find((c) => c.id !== it.correct).id; };
  await req("PUT", `/api/exam/sessions/${sid}/q/1`, { token: paid, body: { choice: pick(1, true) } });
  await req("PUT", `/api/exam/sessions/${sid}/q/2`, { token: paid, body: { choice: pick(2, true), marked: true } });
  const after = await req("PUT", `/api/exam/sessions/${sid}/q/3`, { token: paid, body: { choice: pick(3, false) } });
  eq(after.json.answered.filter(Boolean).length, 3, "the report shows three answered");
  eq(after.json.marked.indexOf(true), 1, "and question 2 marked");
  eq((await req("PUT", `/api/exam/sessions/${sid}/q/4`, { token: paid, body: { choice: "not-a-choice" } })).status, 400, "an unknown option is refused");
  const done = await req("POST", `/api/exam/sessions/${sid}/submit`, { token: paid });
  eq([done.json.status, done.json.result.score, done.json.result.total], ["submitted", 2, 30], "marked on the server: 2 of 30");
  eq((await req("PUT", `/api/exam/sessions/${sid}/q/5`, { token: paid, body: { choice: null } })).status, 409, "no answers after the end");

  /* violations: logged, counted, timeout, override */
  const report = (category, codes, extra = {}) => req("POST", "/api/exam/violations", { token: paid, body: { category, confidence: "verified", reasonCode: category + "-test", signals: codes.map((code) => ({ code })), client: { version: "test" }, ...extra } });
  eq((await report("screenshot", ["snipping-tool-opened"])).json.counted, false, "one signal: logged, no timeout");
  const s2 = await req("POST", "/api/exam/sessions", { token: paid, body: { subjectId: "discrete-math", tierKey: "second" } });
  eq([s2.status, s2.json.count], [201, 10], "Discrete Mathematics, Second exam: 10 questions");
  const warn = await report("screenshot", ["printscreen-key", "clipboard-image-new"], { sessionId: s2.json.id });
  ok(warn.json.warning && !warn.json.counted && !warn.json.standing.timeout, "Print Screen: a warning, no timeout");
  eq((await req("GET", `/api/exam/sessions/${s2.json.id}`, { token: paid })).json.status, "active", "and the exam goes on");
  const hit = await report("screenshot", ["snipping-tool-opened", "clipboard-image-new"], { sessionId: s2.json.id });
  ok(hit.json.counted && hit.json.standing.timeout && hit.json.standing.timeout.remainingMs <= 2000, "verified: a timeout (2 seconds in test mode)");
  eq((await req("GET", `/api/exam/sessions/${s2.json.id}`, { token: paid })).json.status, "stopped", "the open exam is stopped");
  eq((await req("POST", "/api/exam/sessions", { token: paid, body: { subjectId: "1904102", unitId: "u1" } })).status, 423, "no new exam during a timeout");
  const me = (await req("GET", "/api/exam/me", { token: paid })).json;
  ok(me.standing.timeout, "the timeout is shown at sign-in");
  const paidId = String((await users.findOne({ usernameKey: DEMO_USERS.paid }))._id);
  eq((await req("POST", `/api/admin/exams/users/${paidId}/lift-timeout`, { token: ADMIN })).status, 200, "an admin lifts the timeout");
  const u1 = await req("POST", "/api/exam/sessions", { token: paid, body: { subjectId: "1904102", unitId: "u1" } });
  eq(u1.status, 201, "and the student can start again");

  const ban = await report("tamper", ["debugger-attached", "binary-hash-mismatch"], { sessionId: u1.json.id });
  ok(ban.json.counted && ban.json.standing.ban, "verified tampering: exam ban");
  eq((await req("POST", "/api/exam/sessions", { token: paid, body: { subjectId: "1904102", unitId: "u1" } })).status, 403, "banned: no exams");
  const sec = (await req("GET", "/api/admin/exams/security", { token: ADMIN })).json;
  const person = sec.people.find((p) => p.username === DEMO_USERS.paid);
  ok(person.ban && person.strikes.tamper === 1 && person.strikes.screenshot === 1, "the security centre shows the ban and the strikes");
  const tamperIncident = sec.incidents.find((i) => i.category === "tamper");
  ok(tamperIncident.why.includes("debugger-attached") && tamperIncident.client.version === "test", "each incident keeps its reason and forensic details");
  const dis = await req("POST", `/api/admin/exams/incidents/${tamperIncident._id}/dismiss`, { token: ADMIN });
  eq(dis.json.lifted, "ban", "dismissing a false positive lifts the ban it caused");
  eq((await req("POST", "/api/exam/sessions", { token: paid, body: { subjectId: "1904102", unitId: "u1" } })).status, 201, "and exams are open again");
  eq((await req("POST", `/api/admin/exams/users/${paidId}/reset-strikes`, { token: ADMIN, body: {} })).json.reset, 1, "reset strikes: the counted screenshot strike");
  const log = await (await fetch(base + "/debug/admin-log")).json();
  ok(["exam-lift", "exam-dismiss", "exam-strikes-reset"].every((a) => log.some((e) => e.action === a)), "every override is in the admin log");

  /* the browser app: open to students by default; staff only when an admin says so */
  eq(readSettings({ webClient: "staff" }).webClient, "everyone", "a setting saved before the browser app opened (the old default) reads as everyone");
  eq(readSettings({ webClient: "staff", webClientV: 2 }).webClient, "staff", "a staff-only choice saved since then stands");
  eq((await req("GET", "/api/exam/me", { token: paid })).status, 200, "a student can use the browser app");
  eq((await req("PUT", "/api/admin/exams/settings", { token: ADMIN, body: { webClient: "staff" } })).status, 200, "settings saved");
  eq((await req("GET", "/api/exam/me", { token: paid })).status, 426, "a student cannot use the browser preview when it is staff-only");
  eq((await req("GET", "/api/exam/me", { token: staff })).status, 200, "a QA account can");

  /* the desktop app signs every request on its session */
  const desk = { "X-Forlab-Client": "exam-desktop/0.1.0" };
  const ds = await req("POST", "/api/exam/sessions", { token: one, headers: desk, body: { subjectId: "1904102", unitId: "u4" } });
  ok(ds.status === 201 && typeof ds.json.key === "string", "the desktop app gets a session key");
  eq((await req("GET", `/api/exam/sessions/${ds.json.id}`, { token: one, headers: desk })).status, 401, "an unsigned request is refused");
  const ts = Date.now(), path1 = `/api/exam/sessions/${ds.json.id}`;
  const signed = await req("GET", path1, { token: one, headers: { ...desk, "X-Exam-Ts": String(ts), "X-Exam-Sig": signRequest(ds.json.key, "GET", path1, ts, undefined) } });
  eq(signed.status, 200, "a signed request works");
  const path2 = `/api/exam/sessions/${ds.json.id}/q/1`, body2 = { marked: true };
  eq((await req("PUT", path2, { token: one, body: body2, headers: { ...desk, "X-Exam-Ts": String(ts), "X-Exam-Sig": signRequest(ds.json.key, "PUT", path2, ts, { marked: false }) } })).status, 401, "a changed body breaks the signature");
  eq((await req("PUT", path2, { token: one, body: body2, headers: { ...desk, "X-Exam-Ts": String(ts), "X-Exam-Sig": signRequest(ds.json.key, "PUT", path2, ts, body2) } })).status, 200, "the right signature works");

  /* admin: the question bank and the structure */
  const dmTopic = demoBank().find((b) => b.subject._id === "discrete-math").subject.units[1].topics[0].title;
  const bad = await req("POST", "/api/admin/exams/questions/import", { token: ADMIN, body: { subjectId: "discrete-math", format: "csv", text: `unit,topic,question,choice1,choice2,correct\n2,"${dmTopic}",Q1?,a,b,1\n9,x,Q2?,a,b,1\n` } });
  ok(bad.status === 400 && bad.json.errors.length === 1 && /Question 2/.test(bad.json.errors[0]), "an import with one wrong row imports nothing, and names the row");
  const good = await req("POST", "/api/admin/exams/questions/import", { token: ADMIN, body: { subjectId: "discrete-math", format: "csv", text: `unit,topic,question,choice1,choice2,choice3,correct,marks\n2,"${dmTopic}","Import test, with a comma?",a,b,c,2,2\n` } });
  eq(good.json.imported, 1, "a correct CSV imports");
  const found = await req("GET", "/api/admin/exams/questions?subjectId=discrete-math&q=import%20test", { token: ADMIN });
  eq([found.json.total, found.json.questions[0].correct, found.json.questions[0].marks], [1, 1, 2], "it is found by keyword, with its answer and marks");
  const exp = await req("GET", "/api/admin/exams/questions/export?subjectId=discrete-math&format=csv", { token: ADMIN });
  ok(exp.status === 200 && /^question-bank-discrete-math-\d{4}-\d\d-\d\d\.csv$/.test(exp.json.filename) && exp.json.text.includes('"Import test, with a comma?",a,b,c,,2,2'), "the admin can export the bank as CSV");
  eq((await req("GET", "/api/admin/exams/questions/export?subjectId=discrete-math&format=json")).status, 401, "only an admin can export the bank");
  {
    const body = { subjectId: "discrete-math", format: "csv", text: "unit,topic,question,choice1,choice2,correct\n2,Imported topic,Topic test?,a,b,1\n" };
    const first = await req("POST", "/api/admin/exams/questions/import", { token: ADMIN, body });
    ok(first.status === 400 && first.json.onlyMissingTopics && first.json.missingTopics[0].title === "Imported topic", "an import into a topic the unit lacks lists the topic and imports nothing");
    const second = await req("POST", "/api/admin/exams/questions/import", { token: ADMIN, body: { ...body, addTopics: true } });
    ok(second.json.imported === 1 && second.json.addedTopics[0].title === "Imported topic", "asked to, it adds the topic and imports");
    const dmNow = (await req("GET", "/api/admin/exams/subjects", { token: ADMIN })).json.subjects.find((x) => x.id === "discrete-math");
    const topic = dmNow.units.find((u) => u.number === 2).topics.find((t) => t.title === "Imported topic");
    ok(topic && dmNow.counts[`${dmNow.units.find((u) => u.number === 2).id}/${topic.id}`] === 1, "the topic is saved with the subject, with its question");
    const bad = await req("POST", "/api/admin/exams/questions/import", { token: ADMIN, body: { ...body, text: "unit,topic,question,choice1,choice2,correct\n2,Another new topic,Q?,a,a,1\n", addTopics: true } });
    const dmAfter = (await req("GET", "/api/admin/exams/subjects", { token: ADMIN })).json.subjects.find((x) => x.id === "discrete-math");
    ok(bad.status === 400 && !bad.json.onlyMissingTopics && !dmAfter.units.some((u) => u.topics.some((t) => t.title === "Another new topic")), "a file with other problems adds no topic");
  }
  const subjects = (await req("GET", "/api/admin/exams/subjects", { token: ADMIN })).json.subjects;
  const dmS = subjects.find((s) => s.id === "discrete-math");
  const trimmed = { ...dmS, units: dmS.units.slice(0, 1) };
  eq((await req("PUT", "/api/admin/exams/subjects/discrete-math", { token: ADMIN, body: trimmed })).status, 409, "removing a unit that still has questions is refused");
  const prev = await req("POST", "/api/admin/exams/subjects/1904102/draw-preview", { token: ADMIN, body: { tierKey: "final" } });
  eq(prev.json.plan.reduce((n, u) => n + u.quota, 0), 30, "the draw preview shares out 30");
  {
    /* an exam set to every question, 2 marks each */
    const efcS = subjects.find((s) => s.id === "1904102");
    const set = { ...efcS, tiers: efcS.tiers.map((t) => (t.key === "final" ? { ...t, size: 0, marks: 2 } : t)) };
    eq((await req("PUT", "/api/admin/exams/subjects/1904102", { token: ADMIN, body: set })).status, 200, "an exam can be set to all questions, 2 marks each");
    const p2 = (await req("POST", "/api/admin/exams/subjects/1904102/draw-preview", { token: ADMIN, body: { tierKey: "final" } })).json;
    ok(p2.ok && p2.size === Math.min(p2.available, 300) && p2.size > 30 && p2.totalMarks === 2 * p2.size && p2.marksEach === 2, "the preview draws them all at 2 marks each: " + p2.size + "/" + p2.totalMarks);
    await req("PUT", "/api/admin/exams/settings", { token: ADMIN, body: { webClient: "everyone" } });
    const begin = () => req("POST", "/api/exam/sessions", { token: one, body: { subjectId: "1904102", tierKey: "final" } });
    let st = await begin();
    /* this student's earlier exam from the tests above is still open: close it in the store */
    if (st.status === 409) { app.locals.examCol("exam_sessions").docs.filter((x) => x._id === st.json.sessionId).forEach((x) => (x.status = "submitted")); st = await begin(); }
    eq([st.status, st.json.count], [201, p2.size], "a student's exam has every question");
    const res = await req("POST", `/api/exam/sessions/${st.json.id}/submit`, { token: one });
    eq(res.json.result && res.json.result.total, 2 * p2.size, "and is marked out of 2 for each: " + JSON.stringify(res.json).slice(0, 160));
    eq((await req("PUT", "/api/admin/exams/subjects/1904102", { token: ADMIN, body: efcS })).status, 200, "settings put back");
  }
  eq((await req("GET", "/api/admin/exams/subjects")).status, 401, "the portal needs an admin");
} finally {
  server.close();
}

/* ------------------------------------------------ 7. the clock: an exam that runs out is marked by the server */
{
  let clock = 1_700_000_000_000;
  const subjects = fakeCollection(), questions = fakeCollection();
  const cols = { exam_subjects: subjects, exam_questions: questions, exam_sessions: fakeCollection(), exam_incidents: fakeCollection(), exam_standing: fakeCollection(), exam_settings: fakeCollection() };
  await subjects.insertOne({ ...dm.subject, published: true });
  for (const [i, q] of dm.questions.entries()) await questions.insertOne({ ...q, _id: "q" + i });
  const a = express(); a.use(express.json());
  const user = { _id: "u1", username: "clock" };
  registerExamRoutes(a, {
    requireAdmin: (_q, _s, n) => n(),
    getAccounts: () => ({ userFromRequest: async () => user, roleOf: () => "qa", findUser: async () => user }),
    getPayments: () => ({ hasEntitlement: async () => true }),
    getCollection: async (n) => cols[n], now: () => clock
  });
  const srv = await new Promise((r) => { const s = a.listen(0, () => r(s)); });
  const b2 = `http://localhost:${srv.address().port}`;
  const call = async (m, p, body) => { const r = await fetch(b2 + p, { method: m, headers: { "Content-Type": "application/json" }, body: body ? JSON.stringify(body) : undefined }); return { status: r.status, json: await r.json() }; };
  try {
    const s = await call("POST", "/api/exam/sessions", { subjectId: "discrete-math", tierKey: "second" });
    eq(s.json.remainingMs, 20 * 60000, "20 minutes on the server's clock");
    clock += 19 * 60000;
    eq((await call("PUT", `/api/exam/sessions/${s.json.id}/q/1`, { choice: s.json.id ? (await call("GET", `/api/exam/sessions/${s.json.id}/q/1`)).json.choices[0].id : null })).status, 200, "answers count before the end");
    clock += 60000 + 6000;
    const late = await call("PUT", `/api/exam/sessions/${s.json.id}/q/2`, { marked: true });
    eq([late.status, late.json.status], [409, "expired"], "after the end: refused, and the exam is marked as expired");
    const view = await call("GET", `/api/exam/sessions/${s.json.id}`);
    ok(view.json.result && view.json.result.total === 10, "marked automatically when time ran out");
  } finally { srv.close(); }
}

console.log(`test-exams.mjs: ${checks} checks passed (stratified draw, privacy of exam tags, violations and penalties, overrides, signatures, the server's clock).`);
