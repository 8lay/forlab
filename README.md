# Forlab

The portfolio is hosted on GitHub Pages. Contact messages are stored in MongoDB Atlas through the Azure App Service API.

## Private messages dashboard

The admin page is at `/admin/` on the website (the old `/messages/` address forwards there). Configure these App Service environment variables before using it:

- `MONGODB_URI`: MongoDB Atlas connection string
- `ADMIN_USERNAME`: private dashboard username
- `ADMIN_PASSWORD`: private dashboard password
- `SESSION_SECRET`: long random secret used to sign expiring dashboard tokens

Keep these values in Azure App Service settings, never in the repository.

## Interactive lectures

The homepage links to the interactive learning experience at
`interactive.forlab.me/subjects/`. The subject and lecture prototypes live in
the `subjects/` directory and can be deployed to the interactive subdomain.

## Themes and accounts

`theme.js` is loaded by every page on forlab.me and on interactive.forlab.me (each site serves its own copy;
keep the two copies identical). It provides the settings button: theme, accent colour, text size, and an
optional account.

Without an account, settings and lecture progress stay in the browser. With an account they are also saved
through the API, so they follow the user to other devices.

### API

The account routes live in `api/accounts.js` and are mounted by `server.js`:

| Route | Purpose |
| --- | --- |
| `POST /api/account/register` | Create an account (`username`, `password`) |
| `POST /api/account/login` | Sign in |
| `GET /api/account` | The signed-in user's saved data |
| `PUT /api/account/data` | Save preferences and/or progress entries |
| `POST /api/account/password` | Change the password (signs out other devices) |
| `DELETE /api/account` | Delete the account |

### Configuration

Accounts need no new service. They use the same App Service settings as the messages dashboard:

- `MONGODB_URI`: accounts are stored in the `users` collection of the `forlab` database. The collection and
  its unique index on the username are created automatically the first time someone registers.
- `SESSION_SECRET`: signs the sign-in tokens (with a key derived from it, separate from the admin tokens).
  Changing it signs every user out.

If either setting is missing, the account routes answer "Accounts are not configured" and the rest of the
site keeps working without accounts.

Passwords are stored only as salted scrypt hashes. Accounts have no email address, so a forgotten password
cannot be recovered; delete the user's document from the `users` collection and let them register again.

## Guard: developer tools and screenshots

`theme.js` blocks the keyboard shortcuts for developer tools (F12, Ctrl+Shift+I/J/C/K, Cmd+Option+I/J/C),
view source (Ctrl+U), save (Ctrl+S), print (Ctrl+P and the print menu) and screenshots (Print Screen,
Cmd+Shift+3/4/5/6), and replaces the browser's right-click menu. Each attempt is a strike reported to
`POST /api/guard/strike`. A signed-in reader's strikes are on their account: three block it (15 minutes, then
1 hour, 6 hours, 1 day and 7 days). A reader who is not signed in gets strikes in their own browser only:
`theme.js` counts them and covers the page after three, on the same ladder. A network is never blocked for
strikes, because many students share one address (a university's Wi-Fi), and one made-up report would lock them
all out; those strikes are only logged on the network for the owner (`tools/test-guard.mjs`). Only the owner
blocks a network, on the admin page; while it is blocked, every page is covered by a countdown and the API refuses
the address (the `/api/admin` routes stay open). Signed-in users see a faint watermark with their username on the
study pages.

Addresses are stored only as HMACs (keyed from `SESSION_SECRET`) in the `guard` collection. To lift a block
early, delete the documents in that collection.

Optional setting: `GUARD_EXEMPT_USERS`, a comma-separated list of usernames the guard never applies to
(for example your own account, so you can use developer tools on the live site while signed in).

Copying (Ctrl+C, Ctrl+X, the browser's copy) is turned off outside text fields and is not a strike; the
page explains that text is copied by highlighting it and pressing Copy in the lecture toolbar (400 characters
at most). Windows keeps Win+Shift+S for itself, so the page counts it when Win and Shift are held and the
window then loses focus to the snipping tool (not on Macs, where Cmd+Shift starts many ordinary shortcuts).

Limits: a web page cannot stop developer tools opened from the browser menu, screenshots taken by a phone or
by screen-capture apps, or someone downloading the files directly. A block applies to everyone behind the
same address (for example a university network).

## Lectures need an account, and carry hidden marks

Lecture pages on interactive.forlab.me show a sign-in card to visitors who are not signed in.

Every signed-in reader also gets hidden marks: in each paragraph and list item with enough words, one
ordinary space is replaced by a slightly wider one (U+2004). Which space depends on a per-account seed
derived from `SESSION_SECRET`, so the marks cannot be guessed from a username or copied from someone else.
The words never change. The marks survive screenshots, phone photos, AI cleanup of the visible watermark and
copied text.

Each account also has a short reference such as `Ref. 7JW7-S40Q`, shown quietly in the lecture facts and at
the end of every section. If it is in a screenshot, search for it in the Users tab of the admin page.

To trace a leaked screenshot by its marks, open the admin page, choose the lecture in the Users tab and press
Open (or open any lecture with `?trace` at the end of the address and sign in with the admin account). In the screenshot, look for gaps between words that are a little
wider than the others; click the same gaps on the page. Each click narrows the list of matching accounts;
two or three gaps usually leave one. "Show one account's marks" highlights where a given account's marks are,
for a side-by-side check. The tool uses `GET /api/admin/marks` (admin token required).

Limits: the lecture files themselves are public on GitHub Pages, so the sign-in card stops casual readers,
not someone who downloads the files directly. Text that is retyped by hand loses the marks.

## Admin page

`/admin/` signs in with `ADMIN_USERNAME` / `ADMIN_PASSWORD`, or with the Forlab username and password of an
account with the Admin role, or straight away for an Admin-role account that is signed in on the site (the header
shows those accounts an **Admin** button). An account's
admin access is checked again on every request, so removing the role ends it at once. The page is never
covered by a block, and its API routes are never refused, so the owner can always undo a block, including one
on their own network. Only the owner (the `ADMIN_USERNAME` sign-in, and the accounts that may read the admin log)
can change account roles, prices and discounts, and the CliQ details; other Admins see those controls switched
off, and the API answers them 403 "Only the owner can change this." Tabs:

- **Inbox**: the contact messages, as before.
- **Users**: every account, in folding sections by role (Admins, QA, Students) with a count each. A row shows
  only the avatar, the name with a presence dot (green: online now; grey: offline), the role badge and a
  **User actions** button. That opens a dialog with the first sign-in, last seen, reference, account ID, account
  and network status, strikes and shortcut attempts, and:
  - **Role**: Admin, QA or Student. Every new account is a Student. Only admins can change roles (the API
    checks it).
  - **Strikes**: one count per account, 0 to 3. An admin's **Issue strike** (optional reason) and the reader's own
    blocked shortcuts on a page while signed in both add to it, so the admin page and the reader's warning always
    show the same number (Print Screen is all three at once). The third strike blocks the account (15 minutes,
    then 1 hour, 6 hours, 1 day, 7 days) and uses its strikes up: 0 of 3 while blocked and after.
    **Strike record** lists every strike with its date, source, reason and state (Active, Used by a block,
    Cleared, Revoked). **Revoke** takes one back; if it caused a block, the block is lifted, no longer counts on
    the ladder, and the strikes it used up count again (2 of 3). **Clear strikes** appears only while the account is
    not blocked.
  - **Block…**: the account (and optionally the network it last used) for 1 hour to 30 days. **Ban**: the account
    and its network, permanently. Both use up the account's strikes. Lift ban, Unblock and Reset network history
    appear when they apply.
  - The reader is told: every strike, revoke, clear, block and unblock goes to their inbox (Settings > Notices,
    with the strike count), and appears live at the top of the page when they are online.
  - You can't strike, block, ban or demote your own account, or block the network you are on.
  The Users tab and the dialog can't be selected, copied, saved, printed or inspected: those shortcuts and the
  right-click menu are stopped with a warning, and each attempt is logged (on the admin's account when they
  signed in with one). Soft sounds mark actions; the speaker button in the top bar turns them off.
- **Blocks**: every network blocked right now (by you, or after three shortcut attempts), the accounts seen
  on it, and an Unblock button. A banner appears on every tab while your own network is blocked, with
  "Unblock my network".
- **Trace**: find an account by the reference in a screenshot, or open a lecture's trace tool.

Shortcut attempts caught on the study pages while signed in are also shown on that account.

API (admin token): `GET /api/admin/me`, `GET /api/admin/users`, `POST /api/admin/users/:id/role` (`{ role }`:
`admin`, `qa` or `student`), `POST /api/admin/users/:id/strike` (`{ reason }`),
`POST /api/admin/users/:id/strikes/:strike/revoke`, `POST /api/admin/users/:id/strikes/clear`, `POST /api/admin/users/:id/block`
(`{ account, network, minutes }` or `{ account, network, permanent: true }`), `POST /api/admin/users/:id/unblock`
(`{ account, network }`), `POST /api/admin/users/:id/reset`, `GET /api/admin/blocks`,
`POST /api/admin/blocks/:id/unblock` (`:id` may be `mine`), `POST /api/admin/attempt`, `GET /api/admin/marks`.
`POST /api/admin/account-login` (with an account's own token) gives an Admin account its admin token.
Readers: `GET /api/account/notices`, `POST /api/account/notices/read`; `POST /api/account/ping` returns new notices,
which the page confirms with `POST /api/account/notices/shown` once they have been on screen.

A network is known only after the account signs in or opens a page once after this update. Addresses are
stored only as HMACs.

## Natural voice (Azure AI Speech)

The lecture reader speaks with an Azure neural voice when the API has a Speech key, and with the device's own
voice otherwise. To turn the natural voice on:

1. In the Azure portal, create an **Azure AI services → Speech service** resource. The free tier (F0) covers
   0.5 million characters a month; after that, Standard (S0) costs about 15 US dollars per million characters.
2. Open the resource → **Keys and Endpoint**; copy **Key 1** and the **Location/Region** (for example `westeurope`).
3. In the App Service `forlab-api-8lay` → **Settings → Environment variables**, add `SPEECH_KEY` (the key) and
   `SPEECH_REGION` (the region). Save; the app restarts.

Readers choose a **male** voice (the default: `en-US-AndrewMultilingualNeural`, else `en-US-AndrewNeural`, else
`en-US-GuyNeural`) or a **female** one (`en-US-AvaMultilingualNeural`, else `en-US-AriaNeural`), with the voice
button in each step-by-step tutorial or the Male/Female button in the lecture's voice bar. Optional settings fix
one voice for each: `SPEECH_VOICE_MALE` and `SPEECH_VOICE` (female), for example `en-GB-RyanNeural` and
`en-GB-SoniaNeural` for British voices. The admin page's Users tab can test both.

Only signed-in users can use it (`POST /api/voice`, with `voice: "male"` or `"female"`), each request is at most 700 characters, each account gets
120,000 characters a day, and finished audio is cached in memory so a paragraph many students hear is paid for once.
The whole site also has a daily limit for new text (2,000,000 characters; the app setting `VOICE_DAILY_LIMIT` changes
it), so many new accounts can't run up the bill. Past either limit, readers get their device's voice until the next day.

## Security notes

- Every API response carries `nosniff`, `DENY` framing, `no-referrer`, HSTS, a `default-src 'none'` CSP and
  `no-store`; Express's `X-Powered-By` header is off. Malformed or oversized requests get a short JSON error, never a stack trace.
- Rate limits are keyed on the client address without its port (Azure can add a changing port, which would let
  every connection count as a new client). Failed sign-ins are also limited per username (10 per 15 minutes,
  from any network), counted together on the site's sign-in and the admin sign-in (`tools/test-admin-login.mjs`).
- Every address is limited to 600 API calls a minute.
- Cross-site requests: a request that changes something (POST, PUT, DELETE) and is signed in only by the
  `forlab_auth` cookie must be `Content-Type: application/json`, or it gets 415. Another website cannot send JSON
  here without a CORS check, which only Forlab's own sites pass, so it cannot act for a signed-in reader. Requests
  with an `Authorization` header are not checked (`api/security.js`, `tools/test-csrf.mjs`). A new client that
  signs in by cookie must send JSON, even when the body is empty.
- XP is counted by the pages, so the leaderboard counts each item up to 250 XP, at most 6,000 XP a day, and nothing
  dated in the future (`countedXp` in `api/accounts.js`). Saved progress is not changed.
- Accounts named in the code or settings (solowarz's screenshot allowance, `GUARD_EXEMPT_USERS`, the admin-log readers)
  are pinned to the id of the first account with that name (`api/pins.js`), so a rename can't pass them to someone else.
- Large uploads (a payment receipt, up to 5 MB; a question bank, up to 2 MB) are read only when the request carries a
  valid sign-in, checked from its signature before the body (`signedInFirst` in `api/security.js`).
- Signing out of an account ends that session on the server too (`POST /api/account/logout` records the token's id in
  the account's `endedSessions`), so a copy of the token stops working; the reader's other devices stay signed in.
- Admin sign-out revokes the token on the server (`POST /api/admin/logout`). Admin secrets are compared through fixed-length digests.
- Pages refuse to be shown inside another site's frame.
- `sw.js` (served by both sites) shows one "you're offline" screen when there is no connection, instead of an old saved copy of the site. It caches nothing.
- Print Screen is three strikes at once (an immediate block of the account, or of the browser when nobody is signed
  in); other shortcuts count one strike each.
- While Win/Cmd and Shift are held, the page covers itself ("Screenshots are turned off on Forlab"), so a
  Win+Shift+S or Cmd+Shift+3/4/5 capture shows the cover. Plain Print Screen and phone screenshots happen before
  a page hears anything; no website can cover those.

## Lecture content

The lectures live in `content/<subject>/lecture-<n>-<m>.js` in this repository, not on the public website.
`GET /api/lectures/<subject>/<code>` (for example `/api/lectures/1904102/2.1`) gives a lecture only to a
signed-in, unblocked reader (or to the admin token, for the trace tool). The lecture pages on
interactive.forlab.me carry only each lecture's code, week and title, fetch the rest after sign-in, and keep
nothing on disk. To change a lecture, edit its file here and merge: the API is redeployed with it.

Backups: the files are in this repository (keep a local clone); accounts, progress and messages are in MongoDB
Atlas, which is separate from Azure (export them from Atlas now and then).

## Extra quizzes

Each lecture has a game at `…/lecture-x-y/extra-quiz/`, opened from the button at the end of the lecture. Its
questions live next to the lecture in `content/1904102/extra-x-y.js` and are served, like the lectures, only to
signed-in readers: `GET /api/lectures/1904102/<code>/extra`. A quiz file sets `window.EXTRA = { code, rounds }`;
round types are `choice` (multiple choice), `spot` (tap the one wrong word; `wrong` must appear once in `text`),
`crossword` (the grid is built from `words` in the browser) and `sort` (items into `groups`). Nothing is marked
until the reader hands in; then the mark, a breakdown per round and every answer with its explanation appear.

## Downloads tab: YouTube, Facebook and Instagram videos

The admin page's **Downloads** tab saves a video from YouTube, Facebook or Instagram in full quality. Paste a link,
choose **Best quality** (the best video and audio the site has, up to 4K and above, often WebM or MKV) or **Best MP4**
(plays everywhere; YouTube offers MP4 only up to 1080p), and press Download. The server downloads it with
[yt-dlp](https://github.com/yt-dlp/yt-dlp), joins the video and audio with ffmpeg, and **Save file** gives it to your
browser. Files are deleted from the server an hour after they are ready.

- **Programs:** the deploy workflow fetches the standalone Linux yt-dlp and ffmpeg into `bin/` and checks each against
  its published checksum. On the server, yt-dlp updates itself once a day, because the sites change often.
- **Routes:** in `api/videos.js`, admin token only. A download runs as a job, so it can take longer than Azure lets one
  request wait. The file link carries the job's own random key instead of the token.
- **Limits:** two downloads run at a time and the others wait. A download stops after 45 minutes.

Optional App Service settings:

- `YTDLP_COOKIES`: cookies in Netscape format, exported from a browser that is signed in. Instagram often wants a
  signed-in account. YouTube sometimes asks servers to prove they are not a robot; the tab says so when that happens.
- `YTDLP_MAX_SIZE`: the largest file to download (default `4G`). The server's temporary disk must have room for it.

## Exam system: the exam portal and the exam app

`/admin/examportal/` (linked from the admin page header) sets up each subject's exams (Midterm + Final, First + Second +
Final, or any names), its units and topics, and which units each exam covers (kept on the server; students never see
it). It also has the question bank (writing, editing, search, CSV/JSON import), results, and the security centre:
violation reports, timeouts, bans, and one-click overrides. Students sit exams in the exam app on the website,
`forlab.me/exam/` (`exam/index.html`), which looks like the Windows app. It is open to every student unless the portal's
settings make it staff-only or switch it off. The Windows app is in `exam-client/` (C# WinForms on .NET Framework 4.8)
and is on hold: it is not offered for download until it is signed (see HANDOFF). Desktop requests carry
`X-Forlab-Client: exam-desktop/<version>` and are signed with the exam's key.

The API is `api/exams.js` (`/api/exam/...` for students, `/api/admin/exams/...` for admins). It uses the same
`MONGODB_URI` and sign-in as everything else, and needs no new settings. Collections: `exam_subjects`,
`exam_questions`, `exam_sessions`, `exam_incidents`, `exam_standing`, `exam_settings` (created as they are used).
Only students registered for a subject (an active entitlement, as for lectures 4.1+) see it or can take its exams.

Design, data, the drawing algorithm, the penalty rules and how false positives are avoided:
`docs/exams/ARCHITECTURE.md`. The Windows checks run on GitHub's Windows machines
(`.github/workflows/exam-client-windows.yml`).

## Secure CliQ Payments & Lectures 4.1+ Gating

Lectures below `4.1` remain accessible to all signed-in readers. Lectures `4.1` and above (including summaries and
extra quizzes) are strictly gated server-side in `api/lectures.js`: only accounts with `role === "admin"`, a valid
admin token, or an `ACTIVE` `(userId, subjectId)` record in the `entitlements` MongoDB collection receive content;
everyone else receives `403 Forbidden` (`paymentRequired: true`) with no content or media URLs exposed.

- **Server-side pricing (`api/payments.js`):** checkout (`POST /api/payments/orders`) accepts only `{ subjectId }`.
  The server computes the exact payable amount in integer fils from `7.000 JOD` (`7000` fils) minus the active global
  discount % (`0–100%`), locks that quote on a `PENDING` order with a unique reference code (`FL-XXXXXX`), and returns
  the configured CliQ Alias, Receiver Name, Bank Name, exact JOD amount, and reference code.
- **Anti-fraud proof submission (`POST /api/payments/orders/:id/proof`):** rate-limited per IP and per account,
  validates receipt magic bytes (JPEG, PNG, WebP, PDF; 100 B – 3 MB), and enforces unique database indexes on active
  normalized CliQ transaction reference IDs and receipt SHA-256 hashes so one transfer cannot be reused.
- **Admin panel → CliQ Payments:**
  - **Global Discount %:** set `0–100%` server-side; takes effect immediately for new orders while existing pending
    and historical orders keep their original quoted price.
  - **CliQ Details Config:** update CliQ Alias, Receiver Name, and Bank Name live without redeploying (optional env
    fallbacks: `CLIQ_ALIAS`, `CLIQ_RECEIVER_NAME`, `CLIQ_BANK_NAME`).
  - **Pending CliQ Payments:** inspect student, subject, expected JOD amount, reference code, CliQ tx reference, and
    private receipt; **Approve & Unlock** atomically marks the order `APPROVED` and grants `(userId, subjectId)`
    access. **Reject** leaves access locked and notifies the student with the reason.
  - **Access Management & Audit Trail:** manually grant or revoke subject access (also available inside each user's
    User Actions dialog) and inspect the immutable `payment_audit_logs` trail.

