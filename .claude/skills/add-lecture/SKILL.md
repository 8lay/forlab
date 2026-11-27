---
name: add-lecture
description: Add a new lecture, chapter or unit to any subject on forlab (English for Computing 1904102, National Culture 3400100, or a new one) from the lecturer's slides, PDF or notes - content, quiz bank, extra quiz, summary, opening, week design, lecture list and pages, across forlab and forlab-interactive - by following that subject's own playbook in docs/subjects/<id>/PLAYBOOK.md. Use whenever the user sends a lecture file or says "add Lecture 7.1", "add unit 5", "new chapter", even with no other instructions.
---

# Add a lecture, chapter or unit

Each subject has a playbook: the owner's standing instructions for adding to it. Follow it **completely, without
being asked and without asking first**. The owner does not want to repeat any of it.

1. **Which subject?** From the user's words or the source (its title, course code, language). English for
   Computing is `1904102`; National Culture (الثقافة الوطنية) is `3400100`. Ask only if it truly cannot be told.
2. **Read the playbook:** `docs/subjects/<id>/PLAYBOOK.md` (the list of subjects and playbooks is also put into the
   conversation by the project hook whenever a lecture, unit or subject is asked for). Its numbers are in
   `rules.json` beside it, and `node tools/check-content.mjs --subject <id> <code>` refuses a lecture that breaks
   them. Start the files with `node tools/new-lecture.mjs --subject <id> <code> "Short" "Full title"`.
3. **Read the general guide** for the block types: `docs/ADDING-A-LECTURE.md` (and `docs/ENGINE.md` in
   forlab-interactive for openings and new blocks).
4. **Do every step of the playbook,** in its order, through review and shipping both repositories. The rules in
   `CLAUDE.md` (curriculum only, ship every change, a unique design for every week) always hold too.
5. **Report** in a few lines: what was added, any new block or week design, anything from the source left out.

**A new subject, or one with no playbook yet?** Use the `add-subject` skill first: it writes the playbook (from the
template, the subject's lectures, its `course.json`, the git history and what the owner says) and sets the subject
up. `npm test` fails while any subject has no playbook.

**The owner gives a new standing rule** while adding a lecture ("always …", "never …", "from now on …")? Add it to
that subject's playbook (and to `rules.json` if a script can check it) in the same change, so no one has to say it
again.
