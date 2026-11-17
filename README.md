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
`POST /api/guard/strike`. Three strikes from one network address block it: 15 minutes, then 1 hour, 6 hours,
1 day and 7 days. Strikes are forgotten after a day without one, and the ladder restarts after 30 days
without a block. While blocked, every page is covered by a countdown and the API refuses the address (the
`/api/admin` routes stay open). Signed-in users see a faint watermark with their username on the study pages.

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

`/admin/` signs in with `ADMIN_USERNAME` / `ADMIN_PASSWORD`. It is never covered by a block, and its API
routes are never refused, so the owner can always undo a block, including one on their own network. Tabs:

- **Inbox**: the contact messages, as before.
- **Reset ban history** (Users and Blocks): lifts any block on that network, clears its strikes and starts the
  block ladder again, so the next block lasts 15 minutes.
- **Blocks**: every network blocked right now (by you, or after three shortcut attempts), the accounts seen
  on it, and an Unblock button. A banner appears on every tab while your own network is blocked, with
  "Unblock my network".
- **Trace**: find an account by the reference in a screenshot, or open a lecture's trace tool.
- **Users**: every account with its reference, join date and last visit. Search by username or reference.
  "Block…" blocks the account (signs it out everywhere and refuses sign-in), the network it last used
  (nobody on that address can use Forlab or create accounts), or both, for 1 hour, 1 day, 7 days, 30 days or
  permanently. Unblock buttons appear while a block lasts. Someone blocked sees a clear message when they try
  to sign in or sign up, and a blocked network sees a "blocked by the site owner" screen.

API (admin token): `GET /api/admin/users`, `POST /api/admin/users/:id/block`
(`{ account, network, minutes }` or `{ account, network, permanent: true }`), `POST /api/admin/users/:id/unblock`
(`{ account, network }`), `GET /api/admin/blocks`, `POST /api/admin/blocks/:id/unblock` (`:id` may be `mine`),
`GET /api/admin/marks`.

A network is known only after the account signs in or opens a page once after this update. Addresses are
stored only as HMACs.

## Natural voice (Azure AI Speech)

The lecture reader speaks with an Azure neural voice when the API has a Speech key, and with the device's own
voice otherwise. To turn the natural voice on:

1. In the Azure portal, create an **Azure AI services → Speech service** resource. The free tier (F0) covers
   0.5 million characters a month; after that, Standard (S0) costs about 15 US dollars per million characters.
2. Open the resource → **Keys and Endpoint**; copy **Key 1** and the **Location/Region** (for example `westeurope`).
3. In the App Service `forlab-api-8lay` → **Settings → Environment variables**, add `SPEECH_KEY` (the key) and
   `SPEECH_REGION` (the region). Optional: `SPEECH_VOICE` (default `en-US-AvaMultilingualNeural`; for example
   `en-GB-SoniaNeural` for a British voice). Save; the app restarts.

Only signed-in users can use it (`POST /api/voice`), each request is at most 700 characters, each account gets
120,000 characters a day, and finished audio is cached in memory so a paragraph many students hear is paid for once.

## Security notes

- Every API response carries `nosniff`, `DENY` framing, `no-referrer`, HSTS, a `default-src 'none'` CSP and
  `no-store`; Express's `X-Powered-By` header is off. Malformed or oversized requests get a short JSON error, never a stack trace.
- Rate limits are keyed on the client address without its port (Azure can add a changing port, which would let
  every connection count as a new client). Failed sign-ins are also limited per username (10 per 15 minutes).
- Every address is limited to 600 API calls a minute.
- Admin sign-out revokes the token on the server (`POST /api/admin/logout`). Admin secrets are compared through fixed-length digests.
- Pages refuse to be shown inside another site's frame.
- `sw.js` (served by both sites) shows one "you're offline" screen when there is no connection, instead of an old saved copy of the site. It caches nothing.
- Print Screen is three strikes at once (an immediate block); other shortcuts count one strike each.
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
