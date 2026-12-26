# Session handoff (2026-12-26)

Read this first in a new session. It covers how the owner wants work done, how the two sites fit together, what
was built recently, and how to test it locally.

## The owner's standing rules

- **After every change:** open a PR into `main` and merge it yourself, without asking ("Merge now, and always").
  Then confirm the deploy succeeded (GitHub Actions runs).
- **No mistakes. Be fast.** Verify with real browser tests (Playwright) before shipping.
- **Curriculum only.** Quiz and summary content must come only from the lecture (the slides, lecturer's notes and
  study-guide notes). Never invent facts, examples, mnemonics or grammar terms. The owner checks this and gets
  angry when something is "not in the slides". When summarising, use the lecture's own wording.
- **Secrets** live only in Azure app settings. Never put keys in code or chat.
- **Branch** `claude/friendly-bell-54mtbu` in each repo: recreate it from `origin/main` before new work, then
  push it (`--force-with-lease`).
- **Commit and PR footers.**
  - Commits end with `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>` and the session link line.
  - PR bodies end with the "Generated with Claude Code" line.
  - No model names anywhere else.

## The two repositories

| Repo | What | Deploy |
|---|---|---|
| `8lay/forlab-interactive` | interactive.forlab.me: English for Computing (1904102), the lecture engine, summary pages, `theme.js` | GitHub Pages on push to main; CI "Built files match their sources" |
| `8lay/forlab` | forlab.me, plus the Express API (`forlab-api-8lay` on Azure, MongoDB Atlas): accounts, roles, strikes, admin, voice, lecture content | GitHub Action deploys to Azure on push to main |

- **`theme.js`:** must be byte-identical in both repos. Copy forlab → forlab-interactive and check with `cmp`.
- **Lecture content:** `forlab/content/1904102/lecture-x-y.js` and `extra-x-y.js`, served by the API behind
  sign-in. Check it with `node tools/check-content.mjs`. Adding a lecture: `docs/ADDING-A-LECTURE.md`.
- **Lecture engine:** shared by every subject, built from `forlab-interactive/engine/lecture/NN-*.js` into `engine/lecture.js`
  with `node tools/build-lecture.mjs` (`--check` in CI).
- **National Culture (الثقافة الوطنية, 3400100):** an Arabic subject grouped by units (`"period": "unit"`). Unit 4 is
  lecture 4.1 (`content/3400100/`), paid like English for Computing (4.1+ needs the subject's own CliQ unlock). Its
  source is the unit's PDF; its text layer is damaged, so always read the pages as images. `npm test` checks it.
  The owner may ask for an **extra explanation** of a point: put it in an `explain` block (or `{{words}}` inside a
  sentence), never into the lecture's own text. It is drawn in teal and labelled "توضيح إضافي", so students can tell it
  apart. Its ordering activities use `time: true` (order of date, not steps) and the two slideshows `list: true`.
- **Arabic subjects:** `"lang": "ar"` in a subject's `course.json` draws it right to left (see "Arabic subjects" in
  forlab-interactive's `docs/ENGINE.md`). An Arabic test lecture for local checks is in `docs/session/dev/ar-fixture/`
  (fake API: `FAKE_EXTRA_CONTENT=docs/session/dev/ar-fixture`).
- **Course pages:** built from each `subjects/<id>/course.json` with `node tools/build-course.mjs` (`--check`). Each page
  carries `window.FORLAB_SUBJECT` (see "One engine, many subjects" in forlab-interactive's `docs/ENGINE.md`).
  This writes the lecture pages, the lecture list and the summary pages.

## Summary pages (`lecture-x-y/summary/`)

- **Content:** each lecture's `summaryDeck` in forlab content. Section types: `pairs`, `flip`, `steps`
  (`up: true` draws a stack bottom-up), `parts`, `exit`; 4.1 also uses `systems`, `place`, `groups`, `switches`,
  `say`.
  - Flip card fields are plain text: markup is escaped.
  - Never put a note before the exit question that gives its answer away.
- **Opening scene:** one per week, from `tools/summary-scenes.mjs`. Week 1 is a green study, 2 a graphite
  hardware lab, 3 a violet desktop, 4 the cobalt room; week 5 starts again at week 1.
  - Colours are set per `html[data-week]` in `engine/summary.css`.
  - The opening dot sits on the centre object's `data-led` point.
- **Colour variables:** the summary's own colours are named `--wk-*` so the site's theme picker cannot override
  them (it sets `--accent` and `--line`). Cards follow the theme's `--t-*` tokens, so Dark and Midnight stay
  readable.
- **Buttons:** "Take the final quiz" links to `../#quiz`. The lecture's `14-landing.js` lands on `#quiz` and
  `#sN` after building.

## Lecture openings (`engine/lecture/09-opening.js` in forlab-interactive)

- **What:** every lecture opens with its own animated title sequence (about 3 s) on a stage above its title, built from
  the lecture's `words`. One scene per lecture (1.1 `screen` … 4.1 `binary`). A new lecture gets its week's scene.
  See "The opening" in forlab-interactive's `docs/ENGINE.md`.
- **Behaviour:**
  - It plays after the loading screen has gone, and only once the stage is on screen.
  - It pauses while scrolled away. It has no button to play it again (removed at the owner's request).
  - With reduced motion the finished scene is shown, still.
  - It is hidden from screen readers, Find and the voice.
- **Title:** split into word spans so that it can rise in; its text and line breaks are unchanged.
- **Phones:** the stage is 40% as tall as it is wide, at least 190px; its sides are cut on phones.
- **Known, older issue:** lecture 3.1 scrolls sideways by 40px below about 350px wide: a table in section 4 (also on main
  before the openings).

## Weeks 7, 9 and 10 (2026-12-26)

- **Lectures added:** 7.1, 7.2, 7.3 (AI), 9.1, 9.2, 9.3 (reading technical texts), 10.1, 10.2 (processes and procedures).
- **There is no week 8.** The course's Week 8 links opened the Week 7.1–7.3 PDFs: the files are named `Week_8.x_…_Week_7.x`
  and their slides say "WEEK 7". They are on the site once, as 7.1–7.3, and 9.1 follows 7.3. If real week 8 slides arrive,
  add them as a new week (its own colours and scenes) and change the previous and next links of 7.3 and 9.1.
- **10.3 is not on the site:** 10.2's last slide names it as the next lecture, but its slides were not supplied.
- **10.2, speaking task:** the lecturer's diagram cards are not in the PDF, so the page has a drawing board and no cards.
- **10.1, warm-up:** the slides give no answer order. "Two ticks" is accepted before or after "download" (`early: true`).
- **Blocks:** 20 new ones in `08-blocks-ai.js`, `08-blocks-reading.js` and `08-blocks-process.js`. Their classes start with
  `vx-`, and every rule in `lecture.css` for a short name inside them (`.ring`, `.case`, `.drv` …) is scoped to `.vx`.

## Admin Downloads tab (`api/videos.js`, `admin/index.html`)

- **What:** YouTube, Facebook and Instagram videos in full quality through yt-dlp. See "Downloads tab" in README.md.
- **Programs:** yt-dlp (standalone Linux build) and ffmpeg are fetched by the deploy workflow into `bin/`, which git
  ignores, with checksums checked. If that step fails, the API still deploys.
- **Local testing:** run the fake API with `YTDLP_PATH` pointing to a stand-in script (it prints `PROG`, `TITLE` and
  `FILE` lines like the real one).
- **Not proven yet:** a real download from Azure. YouTube often blocks datacenter addresses until `YTDLP_COOKIES` is set.

## Lecture 4.2 (bits, bytes and simple conversions)

- Content: `content/1904102/lecture-4-2.js` and `extra-4-2.js`, all from the lecture PDF. The 18 quiz questions
  and the extra quiz's final round are new worked problems (no repeats between them, every answer checked by
  computation, the right answer is never the only long option).
- Engine (forlab-interactive): the `convlab` block in `engine/lecture/08-blocks-conversions.js`: binary →
  decimal, decimal → binary, binary ↔ hex, each step animated and said in the lecture's words; the reader can
  type their own number. Opening scene `byte` in `09-opening.js`.

## Other recent work (all merged)

- **Accounts:** roles and badges (Student by default, set by admins only); admin directory and User Actions
  modal; content protection.
- **Strikes** (`api/strikes.js`):
  - 3/3 blocks the account and resets the count to 0; unblocking leaves 0/3.
  - Revoking a false strike lifts the block and restores 2/3.
  - Clear strikes only works while the account is not blocked.
  - Notices inbox plus a live card; Win+Shift+S counts as a strike.
- **Voice** (`api/voice.js`): Azure Speech, a male voice (Andrew Multilingual, the default) or a female one (Ava
  Multilingual), chosen by the reader and kept on the device (`forlab:voice`); reads abbreviations, amounts, bits
  and hex naturally (`forEar` in forlab-interactive's `tools.js`); the admin page tests each voice.
- **Speaking tutorials**: every step-by-step block (`stepper` in `08-blocks-animations.js`: `convlab`, `steps`,
  `installer`) says each step the reader moves to; Play waits for the sentence. A lab that plays by itself when it
  comes into view speaks too once the reader has tapped or clicked anywhere on the page (browsers allow sound only
  after that); before it plays silently with "Tap to hear", and the first tap starts the voice. It stays quiet while
  another voice speaks and stops when scrolled away. The voice button cycles Male → Female → Off (`forlab:tutor-voice`).

## Local testing

1. **Static servers:** `python3 -m http.server 8765` in forlab-interactive and `8766` in forlab.
2. **Fake API:** from `/home/user/forlab`, run
   `env PORT=3999 VOICE_FAKE=1 node docs/session/dev/fake-api.mjs 3999`. It needs `npm install` in forlab first.
3. **In Playwright pages:** set `window.FORLAB_API = 'http://localhost:3999'` and `window.FORLAB_GUARD = false`.
   - For lecture pages without sign-in, also set `window.FORLAB_GATE = false` and
     `window.FORLAB_LECTURES_FROM = 'http://localhost:3999/debug/lectures/'`.
4. **Test scripts** in `docs/session/dev/`. They take screenshots into a `shots/` folder beside them, so create
   `shots/sum` and `shots/weeks` first.

   | Script | Checks |
   |---|---|
   | `allsum-test.js` | every summary, every section |
   | `seed-weeks-test.js` | the opening of each scene |
   | `glyphfit3.js` | the title clears each scene at 15 screen sizes |
   | `theme-colors-test.js` | week colours under every site theme |
   | `quizlink-test.js` | "Take the final quiz" lands on the quiz |
   | `deck-audit.js` | every summary line against its lecture's text (lowest match first) |
   | `opening-test.js` | every lecture's opening: its scene and words, the title's line breaks, Find, landing on `#sN` / `#quiz`, refresh, no replay button, pausing, reduced motion |

## Exam system (2026-12-04)

- **What:** the exam portal (`admin/examportal/`), the exam app on the website (`exam/`, forlab.me/exam; the old preview path
  `admin/examportal/client/` redirects there) and
  the API (`api/exams.js`). Read `docs/exams/ARCHITECTURE.md` first.
- **2026-12-04: the download was taken down.** Bitdefender's behaviour monitor called `ForlabExam.exe` 1.0.0 malware
  (a keyboard hook, clipboard and folder watching, debugger checks, full-screen black windows, unsigned and new) and
  then blocked the whole forlab.me site for serving it. `exam/ForlabExam.exe` was removed and `forlab.me/exam/` says
  the app is being updated. **Never host an unsigned exam app on forlab.me again.** Before it comes back: drop the
  spyware-like behaviour, sign it with the owner's certificate, submit it to Bitdefender and Microsoft as a false
  positive, and host the download away from the main site.
- **2026-12-04: the exam app moved onto the website.** `forlab.me/exam/` is now the exam app itself, open to every
  student, drawn like the Windows app (title bar with its own minimise, full-screen and close buttons). It goes full
  screen when an exam starts. Print Screen sends a `printscreen-key` report that the server answers with a warning
  (status `warned`, no timeout). Settings: `webClient` is `everyone` by default; an older saved `staff` (from when it
  was a preview) reads as `everyone` until an admin saves the settings again (`webClientV: 2`).
- **The Windows app** (`exam-client/`, C# WinForms on .NET Framework 4.8, one `.exe` of about 115 KB, nothing else to
  install). On hold: not on the site until it is signed (above). It builds here
  too: `dotnet build exam-client/ForlabExam.csproj -c Release` (the .NET 8 SDK). To publish a new version, follow
  "Publishing a new version of the app" in ARCHITECTURE: the `.exe` comes from a passing Windows run's artifact, and
  its SHA-256 goes on the download page. Not signed yet (SmartScreen warns the first time): signing needs the owner's
  certificate.
- **Windows checks:** `.github/workflows/exam-client-windows.yml` runs on GitHub's Windows Server 2022/2025 machines
  whenever the app's files change. It proved that display affinity hides the exam window from screenshots and that a
  black curtain window behind it makes recordings solid black. `app-test.ps1` drives the real app like a student
  (UI Automation ids are the WinForms `Name`s) and checks Print Screen is caught and the picture is black. Windows
  PowerShell 5.1 reads scripts without a BOM as ANSI: keep `app-test.ps1` saved as UTF-8 **with a BOM** (it has Arabic).
- **Tests:** `node tools/test-exams.mjs` (in `npm test`); browser: `EXAM_DEMO=1 PORT=3999 node docs/session/dev/fake-api.mjs 3999`,
  then `node docs/session/dev/exam-portal-test.cjs` (pages are served by Playwright itself, with `/api` passed through).
- **Demo data** (`docs/session/dev/exam-demo.mjs`) comes from the lecture quizzes, nothing invented. Accounts
  `demo_paid`, `demo_one`, `demo_none`, `demo_staff`, password `demo-pass-1`.

## Open ideas, not requested

- The site's own pages could use the same `--t-*` theme tokens more widely.
