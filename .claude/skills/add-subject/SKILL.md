---
name: add-subject
description: Add a new subject (course) to forlab - its playbook of standing rules first, then its content folder, lecture list, pages, subjects-page cards, payments and its own design - across forlab and forlab-interactive, then its first lecture or unit through the add-lecture skill. Use when the user says "add a new subject", "new course", "add <course name> (<code>)", or sends material for a course that has no folder yet.
---

# Add a new subject

A subject is one course, by its course code (English for Computing is 1904102, National Culture 3400100). Do all of
this without being asked. Ask the owner only for what cannot be found in the material: the course code and name
if the slides do not show them.

## 1. The playbook first

1. Copy `docs/subjects/_template/` to `docs/subjects/<id>/` and fill in `PLAYBOOK.md` and `rules.json`:
   - from the material: language (`"ar"` draws right to left), grouping (weeks, or units: `"period": "unit"`), what
     a lecture or unit looks like, how to read the source (images for a damaged PDF);
   - from the owner's words in this conversation (every "always", "never", "I want");
   - from the shared rules in `CLAUDE.md` (curriculum only, ship every change, its own design, never borrowed);
   - National Culture's playbook (`docs/subjects/3400100/`) is the example for an Arabic subject of units, English
     for Computing's (`docs/subjects/1904102/`) for an English subject of weeks.
2. Put in `rules.json` only the rules a script can check (the fields are in `docs/subjects/README.md`), and add the
   subject's row to the table in `docs/subjects/README.md`. `npm test` fails until both are there.
3. Show the playbook to the owner in a few lines with the first lecture, so they can correct it once.

## 2. Set up the subject

In **forlab**:
- `content/<id>/` (made by `node tools/new-lecture.mjs --subject <id> …`).
- `content/<id>/subject.json`: `{ "name": "<the subject's name>" }`. The API finds every subject folder by
  itself (admins can grant it and it can be sold at once); this file only gives it its proper name.
- `api/payments.js`: the subject in `KNOWN_SUBJECT_NAMES`; a test in `tools/test-payments.mjs` that a payment for
  another subject does not open it.
- `subjects/index.html` (forlab.me's subjects page): a card linking `https://interactive.forlab.me/subjects/<id>/`.
- `npm test` now checks the subject (`check-content.mjs --all` reads every folder in `content/`).

In **forlab-interactive**:
- `subjects/<id>/course.json`: `{ "subject", "name", "lang", "period"?, "lectures": [] }` and
  `subjects/<id>/index.html`, the lecture list page (copy `subjects/3400100/index.html` or `subjects/1904102/index.html`,
  keep the lectures markers and the `window.FORLAB_SUBJECT` line, translate its text). Then
  `node tools/build-course.mjs`.
- `subjects/index.html`: the subject's card (its `id`, `category`, `href`, where its progress is kept, and the
  `data-progress` list on `<html>`).
- Its own look and design, never borrowed from another subject: the opening scene per lecture
  `OPENINGS["<id>/<code>"]` in `engine/lecture/09-opening.js`, its colours `.op[data-subject="<id>"][data-week="<n>"]`
  and `html[data-subject="<id>"]` in `engine/lecture.css`. Summary pages need the subject's own scenes in
  `tools/summary-scenes.mjs` first (the build refuses them otherwise).
- An Arabic subject: interface words in `engine/i18n-ar.js`, logical CSS properties (see "Arabic subjects" in
  `docs/ENGINE.md`).
- The engine never names a subject: use `S.id`, `S.name`, `S.store` (see "One engine, many subjects").

## 3. The first lecture or unit

Follow the `add-lecture` skill with the new playbook, through review (`curriculum-checker`, `check-lecture` with
`SUBJECT=<id>`) and shipping both repositories with the `ship` skill (forlab first).
