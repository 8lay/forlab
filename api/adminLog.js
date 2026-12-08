import { ObjectId } from "mongodb";

/* The admin log: every change made on the admin page (roles and access given, blocks, strikes, resets, settings)
   and every strike or block the site gives by itself (shortcut strikes on an account or a network, and the blocks
   they cause). Entries are only ever added: there is no route that changes or deletes them.

   Only the owner can read it: the owner's own sign-in (ADMIN_USERNAME), and the accounts solowarz and omaradel.
   Those two accounts are pinned by their id the first time they are found (settings "admin-log-readers"), so
   renaming another account to one of these names later gives it nothing.

   An entry: { at, actor: { kind: "owner" | "admin" | "system", username, id }, action, text,
               target: { kind: "account" | "network" | "order" | "site", id, username, label } | null, details } */
export const LOG_READERS = ["solowarz", "omaradel"];
const PAGE = 100;

const clean = (value, max = 200) => (value === undefined || value === null ? null : String(value).slice(0, max));

export function createAdminLog({ getCollection, getUsers, getSettings }) {
  let indexed = null;
  async function col() {
    const c = await getCollection();
    if (c && !indexed) indexed = c.createIndex({ at: -1, _id: -1 }).catch((error) => { indexed = null; console.error("Admin log index failed", error); });
    return c;
  }

  /* never throws: a failed log entry must not undo or fail the action it records */
  async function add(entry) {
    try {
      const c = await col();
      if (!c) return;
      await c.insertOne({
        at: Date.now(),
        actor: entry.actor || { kind: "system", username: null, id: null },
        action: clean(entry.action, 60),
        text: clean(entry.text, 400),
        target: entry.target || null,
        details: entry.details || null
      });
    } catch (error) {
      console.error("Could not write the admin log", error);
    }
  }

  /* the readers' account ids: pinned once per name, the first time an account with that name exists */
  async function readerIds() {
    const settings = await getSettings(), users = await getUsers();
    if (!settings || !users) return {};
    const doc = (await settings.findOne({ _id: "admin-log-readers" })) || {};
    const ids = { ...(doc.ids || {}) };
    let changed = false;
    for (const name of LOG_READERS) {
      if (ids[name]) continue;
      const user = await users.findOne({ usernameKey: name }, { projection: { _id: 1 } });
      if (user) { ids[name] = String(user._id); changed = true; }
    }
    if (changed) await settings.updateOne({ _id: "admin-log-readers" }, { $set: { ids, at: new Date() } }, { upsert: true });
    return ids;
  }

  /* req.admin from requireAdmin: { owner: true } or { owner: false, id, username } */
  async function canRead(admin) {
    if (!admin) return false;
    if (admin.owner) return true;
    if (!admin.id) return false;
    const ids = await readerIds();
    return Object.values(ids).includes(String(admin.id));
  }

  /* newest first; before: an entry's id, for the next page */
  async function list({ before = null, limit = PAGE } = {}) {
    const c = await col();
    if (!c) return { entries: [], more: false };
    const query = {};
    if (before && ObjectId.isValid(before)) {
      const anchor = await c.findOne({ _id: new ObjectId(before) }, { projection: { at: 1 } });
      if (anchor) query.$or = [{ at: { $lt: anchor.at } }, { at: anchor.at, _id: { $lt: anchor._id } }];
    }
    const n = Math.min(Math.max(1, limit | 0), PAGE);
    const docs = await c.find(query).sort({ at: -1, _id: -1 }).limit(n + 1).toArray();
    return { entries: docs.slice(0, n).map(({ _id, ...rest }) => ({ id: String(_id), ...rest })), more: docs.length > n };
  }

  return { add, canRead, list, readerIds };
}

/* ------------------------------------------------------------------ recording what happens on the admin page */
const ROLE_NAME = { admin: "Admin", qa: "QA", student: "Student" };
const netLabel = (id) => (id ? String(id).slice(0, 6).toUpperCase() : "?");
function which(account, network) { return account && network ? "account and its network" : account ? "account" : "network"; }

/* What a successful admin request did, in plain words: { action, text, target, details }, or null to leave it out.
   Only named fields are kept: never a password, a token or a whole request body. */
export function describe({ method, path: p, body = {}, out = {}, pre = {}, duration = (ms) => `${Math.round(ms / 60000)} minutes`, now = Date.now() }) {
  body = body && typeof body === "object" ? body : {};
  out = out && typeof out === "object" ? out : {};
  const u = pre.user ? { kind: "account", id: String(pre.user._id), username: pre.user.username } : null;
  let m;
  if (method === "POST" && p === "/login") return out.account
      ? { action: "admin-signin", text: "Signed in to the admin page with their Forlab username and password" }
      : { action: "owner-signin", text: "Signed in to the admin page with the owner's password" };
  if (method === "POST" && p === "/account-login") return { action: "admin-signin", text: "Opened the admin page" };
  if (method === "POST" && p === "/logout") return { action: "admin-signout", text: "Signed out of the admin page" };
  if (method === "POST" && p === "/attempt") return { action: "admin-page-attempt", text: `Tried a blocked shortcut on the admin page (${clean(body.kind, 20)})` };
  if (method === "POST" && p === "/voice/test") return null; /* a test sound: changes nothing */
  if (method === "POST" && (m = p.match(/^\/users\/([^/]+)\/role$/))) {
    const to = out.role || body.role, from = pre.role;
    return { action: "role", text: `Changed the role${from ? ` from ${ROLE_NAME[from] || from}` : ""} to ${ROLE_NAME[to] || to}`, target: u, details: { from: from || null, to: to || null } };
  }
  if (method === "POST" && (m = p.match(/^\/users\/([^/]+)\/block$/))) {
    const account = !!body.account, network = !!body.network, permanent = !!body.permanent;
    const length = permanent ? "permanently" : `for ${duration(Number(body.minutes) * 60000)}`;
    return { action: "block", text: `Blocked the ${which(account, network)} ${length}`, target: u,
      details: { account, network, permanent, minutes: permanent ? null : Number(body.minutes) || null, network_id: network && pre.user && pre.user.ipKey ? netLabel(pre.user.ipKey) : null } };
  }
  if (method === "POST" && (m = p.match(/^\/users\/([^/]+)\/unblock$/))) {
    return { action: "unblock", text: `Unblocked the ${which(!!body.account, !!body.network)}`, target: u, details: { account: !!body.account, network: !!body.network } };
  }
  if (method === "POST" && (m = p.match(/^\/users\/([^/]+)\/strike$/))) {
    const reason = clean(typeof body.reason === "string" ? body.reason.trim() : "", 200);
    const blocked = out.block && out.block.until ? ` The account was blocked for ${duration(out.block.until - now)}.` : "";
    return { action: "strike", text: `Gave a strike (${out.strikes} of ${out.limit})${reason ? `. Reason: ${reason}` : ""}.${blocked}`, target: u, details: { reason: reason || null, strikes: out.strikes ?? null, blocked: !!out.block } };
  }
  if (method === "POST" && (m = p.match(/^\/users\/([^/]+)\/strikes\/([^/]+)\/revoke$/))) {
    return { action: "strike-revoke", text: `Took back a strike${out.lifted ? " and lifted the block it caused" : ""}`, target: u, details: { strike: clean(m[2], 40), lifted: !!out.lifted } };
  }
  if (method === "POST" && (m = p.match(/^\/users\/([^/]+)\/strikes\/clear$/))) return { action: "strikes-clear", text: "Cleared the account's active strikes", target: u };
  if (method === "POST" && (m = p.match(/^\/users\/([^/]+)\/strikes\/clear-history$/))) return { action: "strikes-clear-history", text: "Cleared the account's past strike record", target: u };
  if (method === "POST" && (m = p.match(/^\/users\/([^/]+)\/reset$/))) return { action: "network-reset", text: "Reset the account's network block history", target: u };
  if (method === "POST" && (m = p.match(/^\/users\/([^/]+)\/reset-progress$/))) return { action: "progress-reset", text: "Reset the account's progress and XP", target: u };
  if (method === "POST" && p === "/progress/reset-all") return { action: "progress-reset-all", text: `Reset progress and XP for every account${out.resetCount !== undefined ? ` (${out.resetCount})` : ""}`, target: { kind: "site" } };
  if (method === "POST" && (m = p.match(/^\/blocks\/([^/]+)\/(reset|unblock)$/))) {
    const net = m[1] === "mine" ? { kind: "network", label: "the admin's own network" } : { kind: "network", id: netLabel(m[1]), label: `network ${netLabel(m[1])}` };
    return m[2] === "reset" ? { action: "network-reset", text: `Reset the block history of ${net.label}`, target: net } : { action: "unblock", text: `Unblocked ${net.label}`, target: net };
  }
  if (method === "POST" && (p === "/signups" || p === "/signin")) {
    const open = out.open !== undefined ? out.open : body.open;
    return { action: p === "/signups" ? "switch-signups" : "switch-signin", text: `Turned ${p === "/signups" ? "new sign-ups" : "signing in"} ${open ? "on" : "off"}`, target: { kind: "site" }, details: { open: !!open } };
  }
  if (method === "POST" && (m = p.match(/^\/payments\/orders\/([^/]+)\/(approve|reject)$/))) {
    const o = out.order || {};
    const target = o.userId ? { kind: "account", id: String(o.userId), username: o.username || null } : { kind: "order", id: clean(m[1], 40) };
    const what = `payment ${o.referenceCode || m[1]}${o.amountJod ? ` (${o.amountJod} JOD)` : ""}${o.subjectName ? ` for ${o.subjectName}` : ""}`;
    return m[2] === "approve"
      ? { action: "access-grant", text: `Approved ${what}, which gives access`, target, details: { order: clean(m[1], 40), reference: o.referenceCode || null, subject: o.subjectId || null } }
      : { action: "payment-reject", text: `Rejected ${what}`, target, details: { order: clean(m[1], 40), reference: o.referenceCode || null, note: clean(o.reviewNote, 200) } };
  }
  if (method === "POST" && (m = p.match(/^\/payments\/entitlements\/(grant|revoke)$/))) {
    const e = (m[1] === "grant" ? out.entitlement : out.entitlement) || {};
    const subject = clean(body.subjectId, 60) || e.subjectId || "?";
    const reason = clean(typeof body.reason === "string" ? body.reason.trim() : "", 300);
    const target = u || (body.userId ? { kind: "account", id: clean(body.userId, 40), username: e.username || null } : null);
    return { action: m[1] === "grant" ? "access-grant" : "access-revoke", text: `${m[1] === "grant" ? "Gave" : "Took away"} access to ${subject}${reason ? `. Reason: ${reason}` : ""}`, target, details: { subject, reason: reason || null } };
  }
  if (method === "POST" && p === "/payments/discount") return { action: "payments-discount", text: `Updated global pricing (${body.basePriceJod !== undefined ? clean(body.basePriceJod, 12) + " JOD, " : ""}${body.discountPercent !== undefined ? clean(body.discountPercent, 10) + "% off" : ""})`, target: { kind: "site" } };
  if (method === "POST" && p === "/payments/subject-pricing") return { action: "payments-discount", text: `Updated pricing for subject ${clean(body.subjectId, 24)}`, target: { kind: "site" }, details: { subjectId: clean(body.subjectId, 24), basePriceJod: body.basePriceJod ?? null, discountPercent: body.discountPercent ?? null } };
  if (method === "POST" && p === "/payments/config") return { action: "payments-config", text: "Changed the payment settings", target: { kind: "site" }, details: { fields: Object.keys(body).slice(0, 20) } };
  if ((m = p.match(/^\/exams\//))) {
    const who = out.username ? { kind: "account", id: clean(out.userId, 40), username: out.username } : null;
    if (method === "PUT" && (m = p.match(/^\/exams\/subjects\/([^/]+)$/))) return { action: "exam-subject", text: `${out.created ? "Set up" : "Changed"} the exams of ${clean(body.name, 80) || m[1]}`, target: { kind: "site" }, details: { subject: clean(m[1], 40), published: !!body.published } };
    if (method === "DELETE" && (m = p.match(/^\/exams\/subjects\/([^/]+)$/))) return { action: "exam-subject", text: `Removed the exams of ${clean(out.name, 80) || m[1]}`, target: { kind: "site" } };
    if (method === "POST" && /\/draw-preview$/.test(p)) return null; /* a preview: changes nothing */
    if (method === "POST" && p === "/exams/questions") return { action: "exam-question", text: `Added a question to ${clean(out.subjectName, 80) || "the question bank"}`, target: { kind: "site" } };
    if (method === "PUT" && /^\/exams\/questions\/[^/]+$/.test(p)) return { action: "exam-question", text: "Edited a question in the question bank", target: { kind: "site" } };
    if (method === "DELETE" && /^\/exams\/questions\/[^/]+$/.test(p)) return { action: "exam-question", text: "Deleted a question from the question bank", target: { kind: "site" } };
    if (method === "GET" && p === "/exams/questions/export") return { action: "exam-question", text: `Downloaded the question bank of ${clean(out.subjectName, 80) || "a subject"} (${Number(out.count) || 0} questions, with answers)`, target: { kind: "site" } };
    if (method === "POST" && p === "/exams/questions/import") return { action: "exam-question", text: `Imported ${out.imported} questions into ${clean(out.subjectName, 80) || "the question bank"}${Array.isArray(out.addedTopics) && out.addedTopics.length ? ` and added ${out.addedTopics.length === 1 ? "the topic" : "the topics"} ${out.addedTopics.slice(0, 10).map((x) => `"${clean(x && x.title, 120)}" (unit ${Number(x && x.unit) || "?"})`).join(", ")}` : ""}`, target: { kind: "site" } };
    if (method === "POST" && /\/dismiss$/.test(p)) return { action: "exam-dismiss", text: `Dismissed a ${clean(out.category, 20)} incident as a false positive${out.lifted === "ban" ? " and lifted the exam ban it caused" : out.lifted === "timeout" ? " and lifted the timeout it caused" : out.lifted === "shortened" ? " and took its time off the timeout" : ""}`, target: who };
    if (method === "POST" && /\/lift-timeout$/.test(p)) return { action: "exam-lift", text: "Lifted the exam timeout", target: who };
    if (method === "POST" && /\/revoke-ban$/.test(p)) return { action: "exam-unban", text: "Revoked the exam ban", target: who };
    if (method === "POST" && /\/users\/[^/]+\/ban$/.test(p)) return { action: "exam-ban", text: `Banned the account from exams${body.reason ? `. Reason: ${clean(body.reason, 200)}` : ""}`, target: who };
    if (method === "POST" && /\/reset-strikes$/.test(p)) return { action: "exam-strikes-reset", text: `Reset ${out.category ? out.category + " " : ""}exam strikes (${out.reset})`, target: who };
    if (method === "PUT" && p === "/exams/settings") return { action: "exam-settings", text: "Changed the exam security settings", target: { kind: "site" }, details: { fields: Object.keys(body).slice(0, 10) } };
    if (method === "POST" && p === "/exams/simulate") return { action: "exam-simulate", text: `Simulated a ${clean(body.category, 20)} report in test mode (${out.counted ? "counted" : "logged only"})`, target: out.username ? { kind: "account", id: clean(out.userId, 40), username: out.username } : null };
  }
  if (method === "DELETE" && p === "/messages") return { action: "messages-delete", text: `Deleted ${Array.isArray(body.ids) ? body.ids.length : "some"} contact message(s)`, target: { kind: "site" } };
  if (method === "POST" && p === "/downloads") return { action: "download", text: "Started a video download", target: { kind: "site" }, details: { url: clean(body.url, 300) } };
  if (method === "DELETE" && (m = p.match(/^\/downloads\/([^/]+)$/))) return { action: "download-remove", text: "Removed a video download", target: { kind: "site" } };
  return { action: "other", text: `${method} ${clean(p, 120)}`, target: null };
}

/* Express middleware for /api/admin: records each change that succeeded (2xx), with who made it.
   Reads (GET) are not recorded, except a download of the whole question bank with its answers. The account named in the path or body is read before the change, so the entry
   shows its username and its role before a role change. */
export function adminLogRecorder({ log, getAccounts, ownerName = () => "owner", duration }) {
  return async function record(req, res, next) {
    if ((req.method === "GET" && req.path !== "/exams/questions/export") || req.method === "HEAD" || req.method === "OPTIONS") return next();
    const pre = {};
    try {
      const accounts = getAccounts();
      const m = req.path.match(/^\/users\/([^/]+)\//);
      const id = m ? m[1] : (req.path.startsWith("/payments/entitlements/") && req.body && typeof req.body.userId === "string" ? req.body.userId.trim() : null);
      if (accounts && id) {
        pre.user = await accounts.findUser(id);
        if (pre.user) pre.role = accounts.roleOf(pre.user);
      }
    } catch (error) {
      console.error("Admin log: could not read the account first", error);
    }
    const json = res.json.bind(res);
    let out = null;
    res.json = (value) => { out = value; return json(value); };
    const body = req.body, method = req.method, p = req.path;
    res.on("finish", () => {
      if (res.statusCode < 200 || res.statusCode >= 300) return;
      let entry;
      try { entry = describe({ method, path: p, body, out: out || {}, pre, duration }); } catch (error) { console.error("Admin log: could not describe", error); entry = { action: "other", text: `${method} ${p}` }; }
      if (!entry) return;
      const a = req.admin;
      const actor = a ? (a.owner ? { kind: "owner", username: a.username || ownerName(), id: null } : { kind: "admin", username: a.username || null, id: a.id || null })
        : p === "/login" ? (out && out.account ? { kind: "admin", username: out.username ? String(out.username) : null, id: null } : { kind: "owner", username: ownerName(), id: null })
        : p === "/account-login" ? { kind: "admin", username: out && out.username ? String(out.username) : null, id: null }
        : { kind: "system", username: null, id: null };
      log.add({ actor, ...entry });
    });
    return next();
  };
}
