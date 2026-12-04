# The Forlab exam system

Two parts, one server:

- **The exam portal**, `forlab.me/admin/examportal/` (`admin/examportal/index.html`): admins set up each subject's
  exams, write and import questions, see results, and run the security centre.
- **The exam app on the website**, `forlab.me/exam/` (`exam/index.html`), where students sit exams. It looks like the
  Windows app (its own title bar, window buttons, grey window, Tahoma) and goes full screen when an exam starts. A web
  page cannot stop screenshots: Print Screen gives a warning (the exam goes on), and copying, printing and the right-click
  menu are blocked during an exam. The portal's settings can make it staff-only or switch it off.
- **The exam app for Windows** (`exam-client/`): the same screens, with screenshot protection. **On hold:** not offered
  for download until it is signed with the owner's certificate (HANDOFF, "Exam system").

The server (`api/exams.js`, mounted by `server.js`) owns everything that matters: the question bank, the answer key,
which units belong to which exam, drawing each exam, the clock, the marking, and every timeout and ban. The app shows
one question at a time, sends the chosen option, and reports what it detects. Nothing secret is ever sent to it.

## Technology

| Part | Choice | Why |
|---|---|---|
| Server | The existing Express API on Azure, MongoDB Atlas | Accounts, roles, entitlements (CliQ payments), the admin sign-in and the admin log already live there. The exam system reuses them instead of starting a second service. |
| Exam portal | A static page on forlab.me, like `/admin/` | Same sign-in (`forlab_admin_token`, or an Admin-role account), same look, nothing new to host. |
| Windows app | C# **WinForms** on **.NET Framework 4.8**, one `.exe` of about 115 KB | .NET Framework 4.8 is part of every Windows 10 and 11, so students install nothing else, and the file stays tiny. It builds with the .NET SDK on Linux or Windows (`dotnet build exam-client/ForlabExam.csproj -c Release`). WinForms draws real Win32 controls with right-to-left layout for Arabic. The owner wants the **Windows 7/10 look of a classic Windows program** (not Vista, not the older "Windows Classic" 3D look): a grey window (`#F0F0F0`), flat light-grey buttons that turn blue under the mouse, white text boxes, square corners, and **Tahoma** for English and Arabic (no modern fonts). WinForms draws exactly these controls with `Application.EnableVisualStyles()` on Windows 10/11; the app sets `Font = Tahoma`. Its icon is `exam/exam-icon.svg` (an exam paper with a tick), turned into `exam-client/app.ico`. The exam app on the website (`exam/`) shows exactly this look. Calling `SetWindowDisplayAffinity` and the other Win32 checks is direct (P/Invoke). GitHub's Windows machines build and test it (below). Qt would also work but adds a large runtime and a licence question; WPF does not look like Windows 7 without restyling every control. |

## How the Windows app is checked, when this session cannot run Windows

Windows features are tested on **real Windows machines in GitHub Actions** (`.github/workflows/exam-client-windows.yml`).
They run on every change to the app's files, on Windows Server 2022 and 2025. The first test,
`.github/exam-client/capture-probe.ps1`, opens a solid red window and takes screenshots of it the way capture tools do:

| Step | Result on both versions |
|---|---|
| No protection | the screenshot is 100% red (the test can see the window) |
| `WDA_EXCLUDEFROMCAPTURE` | 0% red: the window is not in the screenshot, and `PrintWindow` gets nothing either |
| `WDA_MONITOR` | 0% red, the same |
| Protection removed | 100% red again |
| `WDA_EXCLUDEFROMCAPTURE` over a plain black "curtain" window | **100% black** |

What this taught us: a protected window does not turn black in a recording. It **disappears**, and the recording shows
whatever is behind it. So the app puts a black curtain window (not protected) behind the exam window. Recorders and
screenshots then show solid black, as the specification asks. The pictures of every run are kept as the run's artifacts.

The second test, `.github/exam-client/app-test.ps1`, builds the real app and drives it like a student against the
local test server (`docs/session/dev/fake-api.mjs` with the exam demo), on both Windows versions:

- **Run A** (screenshots allowed for the test only): sign in, English for Computing, Midterm, answer, Next, Mark, the
  exam report with its U marks, End exam, "Are you sure", the result window "نتيجتك هي: X / 30" with the exam window
  gone, Ok back to the subjects still signed in, then an Arabic exam (National Culture, unit 4). Screenshots `a1`–`a8`.
- **Run B** (protected, as students get it): the exam window is at least 97% black in a screen capture; Print Screen
  is pressed; the picture on the clipboard is black; the server records a counted screenshot incident with two accepted
  signals; the exam stops; the sign-in screen shows the timeout.

A third check, `exam-client/tests/sign-check.mjs`, proves the app signs requests exactly as the server checks them.
The tested `.exe` of every run is kept as an artifact (`exam-app-windows-2022`). Run B checks that Print Screen is
only a warning and the exam goes on, and that a real screenshot (a picture on the clipboard and a new picture file) is
counted and stops the exam.

**Violations are never lost.** The server is the record, not the app. Reports go to the server the moment they happen.
Every exam has a heartbeat (`lastSeen`), and the server's clock ends the exam even if the app is closed or the network
is pulled. The app also keeps any report it could not send (encrypted with Windows DPAPI, in
`%LOCALAPPDATA%\Forlab\Exam\store.dat`) and sends it after the next sign-in, and every 30 seconds while it runs. A student who kills the app gains nothing: the exam keeps running on the server and is marked when
its time is up.

## Data (MongoDB, database `forlab`)

| Collection | One document per | Fields |
|---|---|---|
| `users`, `entitlements` | (existing) | accounts and roles; `(userId, subjectId)` access from CliQ payments |
| `exam_subjects` | subject | `_id` (subject id), `name`, `lang` (`en`/`ar`), `published`, `tiers` [`{key, label, durationMin, size, marks}`], `unitExam` `{durationMin, size, marks}` (`size` 0 = every question; `marks` 0 = each question's own), `units` [`{id, number, title, tiers: [key], topics: [{id, title}]}`] |
| `exam_questions` | question | `subjectId`, `unitId`, `topicId`, `text`, `dir`, `choices` [`{id, text}`], `correct` (choice id), `marks` |
| `exam_sessions` | exam sitting | `userId`, `subjectId`, `mode` (`unit`/`tier`), `label`, `items` (the drawn questions, copied with their answers, choices shuffled), `answers`, `marked`, `startedAt`, `endsAt`, `lastSeen`, `status` (`active`, `submitted`, `expired`, `stopped`), `result`, `key` (the desktop app's signing key) |
| `exam_incidents` | violation report | `userId`, `sessionId`, `at`, `category`, `reasonCode`, `confidence`, `signals`, `accepted`, `client` (app version, OS, build, machine), `network` (hashed), `status` (`counted`, `logged`, `dismissed`, `reset`), `why`, `strikeNo`, `penalty`, `test`, `decidedBy` |
| `exam_standing` | account | `timeout` `{until, category, parts: [{incidentId, ms}]}`, `ban` `{at, incidentId, reason}` |
| `exam_settings` | (one) | `ladders`, `memoryDays`, `minSignals`, `testMode`, `webClient` |

A unit's `tiers` (which exams it is part of) and its topics are **never** sent to a student
(`publicSubject` in `api/exams.js`; `tools/test-exams.mjs` checks it).

## API

Students (a Forlab sign-in token; the desktop app also sends `X-Forlab-Client: exam-desktop/<version>`):

| Route | Does |
|---|---|
| `GET /api/exam/me` | username, timeout or ban, the subjects the account is registered for (published ones only), an open exam |
| `GET /api/exam/subjects/:id` | units (number, title) and exam names. 403 if not registered |
| `POST /api/exam/sessions` `{subjectId, unitId \| tierKey}` | draws and starts an exam. 403 not registered, 423 timeout, 403 banned, 409 one already open, 422 too few questions |
| `GET /api/exam/sessions/:id` | status, time left, which questions are answered and marked |
| `GET /api/exam/sessions/:id/q/:n` | question `n`: text and choices, never the answer |
| `PUT /api/exam/sessions/:id/q/:n` `{choice, marked}` | answer or mark |
| `POST /api/exam/sessions/:id/heartbeat` | keeps `lastSeen`, returns the time left |
| `POST /api/exam/sessions/:id/submit` | marks it on the server |
| `POST /api/exam/violations` | a report from the app (below) |

Requests from the desktop app on an exam are signed: `X-Exam-Ts` and
`X-Exam-Sig = HMAC-SHA256(session key, method \n path \n time \n sha256(body))`, within two minutes. The key is given
once, when the exam starts.

Admins (`/api/admin/exams/...`, admin sign-in; every change is written to the admin log): `subjects` (list, `PUT :id`,
`DELETE :id`, `POST :id/draw-preview`), `questions` (list with `subjectId`, `unitId`, `topicId`, `q`; create, edit,
delete; `POST import` with CSV or JSON, all or nothing), `sessions` (results), `security` (people and incidents),
`incidents/:id/dismiss`, `users/:id/lift-timeout`, `users/:id/revoke-ban`, `users/:id/ban`,
`users/:id/reset-strikes`, `settings` (GET/PUT), `simulate` (test mode only).

## Drawing an exam (`drawExam`)

Stratified, never a flat random pick:

1. **Which units.** A unit exam: that unit only. A tier exam (Midterm, First, Final, ...): every unit the admin tagged
   with it.
2. **Units share the places in proportion to their topics** (a unit with three topics gets more than one with two).
   So a tier exam spreads evenly over every topic it covers. Each place goes to the unit with the fewest places for its
   weight so far; ties are drawn at random.
3. **Inside each unit, topics share evenly**, the same way.
4. **A topic with too few questions** gives all it has; its unfilled places go to the other topics (and a short unit's
   to the other units).
5. **Fewer questions in all than the exam's size:** the exam uses every question its units have (each once), and the
   portal's draw preview says so. With no questions at all the exam does not start. The admin chooses each exam's
   **Questions** (empty = every question in its units, at most 300) and **Marks each** (empty = each question's own
   marks; a number gives every question in that exam the same marks). The exam app's report wraps the question
   numbers into rows when there are more than 30.
6. Questions are sampled without repeats, then shuffled, and each question's choices are shuffled.

The portal's **Try a draw** shows the shares for any exam without starting one.

## Violations, penalties, and false positives

The app reports; the server decides. A report is `{category, confidence, reasonCode, signals: [{code, detail}], client}`.

A report **counts** only when all of these hold:

- the app calls it `verified` (a `suspected` report is only logged);
- it carries at least `minSignals` (default 2) **different** signals that the server accepts for that category:

  | Category | Signals the server accepts |
  |---|---|
  | recording | `capture-api-active`, `recorder-capturing`, `duplication-active`, `capture-hook-in-process`, `capture-device-feed`, `recording-file-growing`, `recorder-log-recording`, `recorder-running`, `recording-hotkey` |
  | screenshot | `printscreen-key`, `snip-hotkey`, `snipping-tool-opened`, `clipboard-image-new`, `screenshot-file-created` |
  | tamper | `debugger-attached`, `binary-hash-mismatch`, `code-patched-in-memory`, `injected-module`, `request-signature-invalid`, `capture-protection-removed` |

  Anything else is kept in the record but never counts. That includes software that is merely **installed** or
  **idle**: Xbox Game Bar, NVIDIA/AMD overlays, antivirus, accessibility tools.
- it is not part of a burst: reports within two minutes of a counted one count once.

What the app watches (`exam-client/src/Guard.cs`), and what each gives. It uses only ordinary, visible Windows
features, because version 1.0.0 used a keyboard hook, debugger checks, reading OBS's log and checking loaded DLLs, and
Bitdefender called it malware for that (and blocked forlab.me for serving it):

- **Print Screen** (also Alt and Win+Print Screen): the app holds these keys as hotkeys while an exam is open, so the
  press makes no picture. **It is only a warning** (the owner's rule: it may be an accident): the app says so, the
  exam goes on, and the server records it as a warning (`warned`), with no timeout. Where Windows itself owns the key
  (Windows 11 can open the Snipping Tool with it), the app cannot hold it; closing the Snipping Tool with Esc makes no
  picture and counts for nothing.
- **Screenshots:** Snipping Tool or Snip & Sketch opening, a new picture on the clipboard, a new picture file in
  Pictures, Pictures\Screenshots or OneDrive's Screenshots. Two of these count.
- **Recording:** a known recorder running (OBS, Bandicam, ShareX, Camtasia …) together with a video file growing in
  Videos, Captures or Screen Recordings. A recorder that is only **running** never counts on its own.
- **Protection removed:** the window's capture protection switched off from outside (logged; it never counts alone).

**Penalties** (all stored and enforced on the server, so reinstalling the app or changing the clock does nothing):

- Recording: 5 min, 15 min, 45 min, 2 h, 6 h, 24 h. Screenshot: 2 min, 6 min, 18 min, 1 h, 3 h, 12 h. Admins can
  change both. A new timeout is added on top of one still running. Strikes older than 30 days (adjustable) stop
  counting.
- Verified tampering: an **exam ban** at once, which stays until an admin lifts it. It blocks the exam system only.
  An admin can also block the whole Forlab account from the Users tab of the admin page.
- A counted report during an exam stops that exam, and marks the answers given so far.

**Overrides** (Security tab, one click each, all in the admin log): **Dismiss** an incident (a false positive: it stops
counting, and the timeout time or the ban it caused is taken back), **Lift timeout**, **Revoke ban**,
**Reset strikes**. Every incident shows the server's reason in words, the signals (accepted ones in green), and the
app version, OS, network (hashed) and exam.

**Test mode** (a switch in Settings): timeouts last seconds instead of minutes, and admins can send simulated reports
for any account through the same checks.

## Threat model (summary)

| Threat | Answer |
|---|---|
| Reading the bank or the answers from the app | The app never has them: one question at a time, no answer, no marks, no unit or topic. |
| Seeing which units are in which exam | Never sent; drawing happens on the server. |
| Taking an unpaid subject | Entitlement checked on every route (403). Unpaid subjects never appear. |
| Changing the clock, killing the app, pulling the network | The server's clock ends and marks the exam. |
| Two exams at once, or a second device | One open exam per account (409). |
| Replaying or editing requests | Desktop requests are signed with the exam's key, the body included, within two minutes. |
| Using the website to dodge the Windows app's protection | The website is the students' way in while the Windows app is on hold. It cannot block screenshots: Print Screen gives a warning that the server records, copy, print and right-click are blocked, and an admin can make it staff-only or switch it off in the portal's settings. |
| Screenshots and recorders | Display affinity (`WDA_EXCLUDEFROMCAPTURE`) on every app window, over a black curtain on every screen (proven in CI), plus detection that reports to the server. |
| A phone camera, a capture card on the HDMI output, a virtual machine | No software can stop a camera. The app can detect some virtual machines and capture devices and report them. Forlab's existing hidden marks and watermark help trace a leaked photo. |
| Debuggers, patching, injection | The protection is re-checked every 1.5 seconds. Anti-debug and DLL checks were taken out (antivirus programs read them as malware). Not done: the binary's hash checked by the server, certificate pinning. These slow an attacker down; they do not stop a determined one. That is why the server holds every secret and decision. |
| Banning an innocent student | Two independent accepted signals, verified, before anything counts; installed software never counts; one click to undo; everything explained in the record. |

## Testing

- `node tools/test-exams.mjs` (part of `npm test`): 391 checks. The draw (evenness, short topics, too few questions,
  no repeats, the Midterm staying in weeks 1-3), what students can and cannot see, entitlement, the judge and the
  ladders, overrides, signatures and the server's clock.
- `docs/session/dev/exam-portal-test.cjs`: the portal and the exam app on the website in a real browser (63 checks, screenshots in
  `docs/session/dev/shots/exam/`). Run the fake API first with the demo:
  `EXAM_DEMO=1 PORT=3999 node docs/session/dev/fake-api.mjs 3999`.
- The demo (`docs/session/dev/exam-demo.mjs`) builds the question bank from the real lecture quizzes (620 questions,
  nothing invented). English for Computing: Midterm + Final. Discrete Mathematics and National Culture: First +
  Second + Final. Accounts `demo_paid` (all three subjects), `demo_one` (one), `demo_none` (none) and `demo_staff`
  (QA). Password `demo-pass-1`.

## Publishing a new version of the app

**The download is off the site** (since 2026-12-04, see HANDOFF). Before it comes back:

1. Sign the `.exe` with a code-signing certificate in the owner's name (Azure Trusted Signing, or an OV/EV
   certificate). An unsigned new program that protects its window and watches the screen looks like malware to
   antivirus programs.
2. Submit the signed file to Bitdefender (bitdefender.com/submit) and Microsoft (the Defender file submission page) as
   a false positive, and wait until they clear it.
3. Host the file away from forlab.me (for example its own subdomain or a file host), so a wrong detection can never
   block the main site again.

Then, for each version: change the code, raise `Version` in `ForlabExam.csproj` and `Api.Version` in `src/Api.cs`,
push, and take the `.exe` from the passing "Exam client on Windows" run (`exam-app-windows-2022` artifact). Write its
SHA-256 and the version on `exam/index.html`.

## Not done yet

- **Code signing.** Needed before the app can be offered again (above). Signing needs a certificate in the owner's
  name; once there is one, the workflow can sign the file.
- Certificate pinning and the server checking the binary's hash. No obfuscation: antivirus programs treat obfuscated programs as suspicious.
