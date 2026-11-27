# forlab (forlab.me and its API)

forlab.me (static pages on GitHub Pages) and the Express API `forlab-api-8lay` (Azure App Service, MongoDB Atlas):
accounts, roles, strikes, admin, payments, voice, study notes, and the **lecture content** for English for Computing
(1904102), which the API serves to signed-in students. The lecture site that draws it is the sibling repository
**forlab-interactive** (`../forlab-interactive`). Read `docs/session/HANDOFF.md` first in a new session,
`docs/ADDING-A-LECTURE.md` for lecture work, and `README.md` for the API settings.

## The owner's rules

- **Ship every change:** PR into `main`, merge it yourself, confirm the deploy (the `ship` skill). Don't ask first.
- **No mistakes. Be fast.** Test before shipping: `npm test`, and a real browser for anything a student sees (the
  `check-lecture` skill in forlab-interactive).
- **Curriculum only:** quiz, summary and lecture content come only from the lecture (slides, lecturer's notes,
  study-guide notes). Never invent facts, examples, mnemonics or grammar terms. Use the lecture's own wording when
  summarising. Run the `curriculum-checker` agent on new content.
- **Every week looks unique, without being asked:** when you add a lecture from a new week, give that week its own
  summary scene and colours (`tools/summary-scenes.mjs` and `html[data-week]` in `engine/summary.css` in forlab-interactive), its own opening
  colours (`.op[data-week]` in `lecture.css`, and raise `WEEK_COLOURS` in `09-opening.js`), and give every lecture its
  own opening scene (`OPENINGS`). Never reuse or recolour an earlier week's design. Another subject (National Culture,
  3400100) never borrows English for Computing's designs: its scenes are `OPENINGS["<id>/<code>"]` and its colours
  `.op[data-subject="<id>"][data-week="<n>"]`. Check it in the browser next to the
  earlier weeks.
- **Secrets** live only in Azure app settings (`MONGODB_URI`, `SESSION_SECRET`, `SPEECH_KEY` …). Never put keys in
  code, files or chat.
- Write for students: plain, clear English in the UI, comments, commits and PRs.

## Working here

- **Adding a lecture, chapter or unit:** follow that subject's playbook, `docs/subjects/<id>/PLAYBOOK.md` (the
  `add-lecture` skill), all of it, without being told. **A new subject:** the `add-subject` skill (playbook first).
  The `route-request.mjs` hook lists the playbooks whenever such work is asked for. A new standing rule from the owner
  goes into that subject's playbook.
- `npm test`: the content check plus the API tests (about 3 seconds). The deploy runs it too.
- `node tools/check-content.mjs 4.2`: checks one lecture and prints the numbers `course.json` needs. It reads the block
  types from `../forlab-interactive`, so keep both repositories side by side.
- `node tools/new-lecture.mjs 5.3 "Short" "Full title"`: starts a lecture (see the `add-lecture` skill).
- Local API for browser tests: `env PORT=3999 VOICE_FAKE=1 node docs/session/dev/fake-api.mjs 3999` (run it in
  the background). It serves the content from `content/` and fakes the voice. More in HANDOFF, "Local testing".
- `theme.js` must be **byte-identical** to `../forlab-interactive/theme.js`. Change both and ship both. The same goes for
  `ar-hints.js` (AR Hints: Arabic meanings above English terms) and `dictionary.js` (its terms). After changing
  either, raise the `?v=` number where theme.js loads `/ar-hints.js`. All Arabic text (hints, text boxes, the rest of the page) uses Thmanyah Sans only where the
  reader has it installed (its licence forbids serving it from the site), else IBM Plex Sans Arabic from `fonts/`.
- The project hooks in `.claude/settings.json` run the content check after an edit to a lecture file, run
  `node --check` after an edit to the API or tools, warn when `theme.js` stops matching, and refuse edits to `.env`
  files and `package-lock.json`.
- Main moves fast (other sessions merge often). Always branch from a fresh `origin/main` and rebuild your change on
  top of it, never merge an old branch over newer work.
