---
name: add-lecture
description: Add a new lecture to English for Computing (1904102) from the lecturer's slides or PDF - content, quiz bank, extra quiz, summary, the lecture list and the pages, across forlab and forlab-interactive. Use when the user provides a new lecture (for example "add Lecture 5.3" with a PDF).
---

# Add a lecture

Follow `docs/ADDING-A-LECTURE.md` (the five steps, how a lecture file is built, every block type). In short:

1. **Read the whole lecture first** (every slide and note). Everything a student will read must come from it:
   facts, examples, wording, grammar terms. Do not invent any, and use the lecture's own wording in summaries.
2. **Start the files:** `node tools/new-lecture.mjs 5.3 "Short title" "The full title of the lecture"`. This creates
   `content/1904102/lecture-5-3.js` and `extra-5-3.js` from the starter, fixes prev / next in the neighbours, and adds
   the lecture to `../forlab-interactive/subjects/1904102/course.json`.
3. **Write the lecture and the extra quiz.** Replace every TODO, and choose the block types that teach each part best
   (the list is in the guide). Quiz questions must make the student work something out, not just recall a line:
   no repeats between the quiz bank and the extra quiz, and the right answer must not stand out (for example by
   being the only long option). Check every answer by working it out.
4. **Check:** `node tools/check-content.mjs 5.3` until it says All good (the project hook also runs it after every
   edit). Copy its three numbers into course.json, then in `../forlab-interactive` run `node tools/build-course.mjs`.
5. **Review:** run the `curriculum-checker` agent on the new files against the lecture source, then the
   `check-lecture` skill in forlab-interactive (all widths, themes, the extra quiz and the summary page).
6. **Ship both repositories** (the `ship` skill in each). Merge the content (forlab) first, then the pages
   (forlab-interactive).

A new lecture usually also gets its own opening scene and, if the lecture needs one, a new block (see "A new kind of
animation" in the guide and `docs/ENGINE.md` in forlab-interactive).

**A new week always gets a design of its own** (do it without being asked): its own summary scene and colours
(`tools/summary-scenes.mjs`, `assets/summary.css`), its own opening colours (`.op[data-week]` in `lecture.css`,
`WEEK_COLOURS` in `09-opening.js`) and its own opening scene for every lecture. Never reuse an earlier week's design.
