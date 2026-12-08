/* Runs the real account, payment, lecture, and admin routes against an in-memory stand-in for MongoDB.
   Used by the API test and by the browser tests (PORT, default 3999). */
import path from "node:path";
import { fileURLToPath } from "node:url";
import express from "express";
import { ObjectId } from "mongodb";
import { AUTH_COOKIE, accountBodyParser, registerAccountRoutes } from "../../../api/accounts.js";
import { ipKey, registerGuardRoutes } from "../../../api/guard.js";
import { registerAdminRoutes } from "../../../api/admin.js";
import { adminLogRecorder, createAdminLog } from "../../../api/adminLog.js";
import { namePins } from "../../../api/pins.js";
import { KIND_TEXT, duration as strikeDuration } from "../../../api/strikes.js";
import { createAdminAuth, ownerOnly } from "../../../api/adminAuth.js";
import { registerVoiceRoutes } from "../../../api/voice.js";
import { loadLectures, registerLectureRoutes } from "../../../api/lectures.js";
import { jsonErrors, refuseCrossSiteWrites, signedInFirst } from "../../../api/security.js";
import { registerVideoRoutes } from "../../../api/videos.js";
import { paymentsProofBodyParser, registerPaymentRoutes } from "../../../api/payments.js";
import { registerExamRoutes } from "../../../api/exams.js";
import { seedExamDemo } from "./exam-demo.mjs";

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");
const CONTENT_DIR = path.join(REPO_ROOT, "content");

export function fakeCollection() {
  const docs = [];
  const uniqueIndexes = [];

  /* as in MongoDB, a filter of null matches a missing field too */
  const match = (d, f = {}) => Object.entries(f).every(([k, v]) => {
    if (v instanceof ObjectId) return String(d[k]) === String(v);
    if (v === null) return d[k] == null;
    if (v && typeof v === "object" && Array.isArray(v.$in)) return v.$in.includes(d[k]);
    return d[k] === v;
  });

  function checkUnique(candidate, skipDoc = null) {
    for (const idx of uniqueIndexes) {
      if (idx.partialFilterExpression) {
        const passes = Object.entries(idx.partialFilterExpression).every(([k, cond]) => {
          if (cond && cond.$type === "string") return typeof candidate[k] === "string";
          return candidate[k] === cond;
        });
        if (!passes) continue;
      }
      const keys = Object.keys(idx.spec);
      const conflict = docs.some((d) => {
        if (d === skipDoc) return false;
        if (idx.partialFilterExpression) {
          const passes = Object.entries(idx.partialFilterExpression).every(([k, cond]) => {
            if (cond && cond.$type === "string") return typeof d[k] === "string";
            return d[k] === cond;
          });
          if (!passes) return false;
        }
        return keys.every((k) => String(d[k]) === String(candidate[k]));
      });
      if (conflict) {
        const e = new Error(`E11000 duplicate key error index: ${keys.join("_")}`);
        e.code = 11000;
        throw e;
      }
    }
  }

  return {
    docs,
    async createIndex(spec, opts = {}) {
      if (opts && opts.unique) {
        const sig = JSON.stringify({ spec, pfe: opts.partialFilterExpression || null });
        if (!uniqueIndexes.some((x) => x.sig === sig)) {
          uniqueIndexes.push({ sig, spec, partialFilterExpression: opts.partialFilterExpression || null });
        }
      }
      return Object.keys(spec || {}).join("_") || "idx";
    },
    async insertOne(doc) {
      if (doc.usernameKey !== undefined && docs.some((d) => d.usernameKey === doc.usernameKey)) {
        const e = new Error("E11000 duplicate key"); e.code = 11000; throw e;
      }
      if (doc._id !== undefined && docs.some((d) => String(d._id) === String(doc._id))) {
        const e = new Error("E11000 duplicate key"); e.code = 11000; throw e;
      }
      const _id = doc._id !== undefined ? doc._id : new ObjectId();
      const full = { ...doc, _id };
      checkUnique(full);
      docs.push(full);
      return { insertedId: _id };
    },
    async findOne(filter) {
      const d = docs.find((x) => match(x, filter));
      return d ? { ...d } : null;
    },
    async updateOne(filter, update, options) {
      const d = docs.find((x) => match(x, filter));
      if (!d && options && options.upsert) {
        const created = { ...filter, ...(update.$set || {}) };
        if (created._id === undefined) created._id = new ObjectId();
        checkUnique(created);
        docs.push(created);
        return { matchedCount: 0, upsertedCount: 1 };
      }
      if (!d) return { matchedCount: 0 };
      const next = { ...d, ...(update.$set || {}) };
      if (update.$unset) {
        for (const k of Object.keys(update.$unset)) delete next[k];
      }
      checkUnique(next, d);
      Object.assign(d, update.$set || {});
      if (update.$unset) {
        for (const k of Object.keys(update.$unset)) delete d[k];
      }
      return { matchedCount: 1 };
    },
    find(filter = {}) {
      const list = docs.filter((x) => match(x, filter)).map((d) => ({ ...d }));
      return {
        sort() { return this; },
        limit(n) { list.splice(n); return this; },
        toArray: async () => list
      };
    },
    async deleteOne(filter) {
      const i = docs.findIndex((x) => match(x, filter));
      if (i >= 0) docs.splice(i, 1);
      return { deletedCount: i >= 0 ? 1 : 0 };
    }
  };
}

/* the admin log's store: inserts, and newest-first reads with the $or / $lt filter api/adminLog.js uses */
export function fakeLogCollection() {
  const docs = [];
  const cmp = (a, b) => (a instanceof ObjectId || b instanceof ObjectId ? String(a).localeCompare(String(b)) : a < b ? -1 : a > b ? 1 : 0);
  const test = (d, q) => Object.entries(q).every(([k, v]) => {
    if (k === "$or") return v.some((sub) => test(d, sub));
    if (v && typeof v === "object" && !(v instanceof ObjectId) && "$lt" in v) return cmp(d[k], v.$lt) < 0;
    return cmp(d[k], v) === 0;
  });
  return {
    docs,
    async createIndex() { return "idx"; },
    async insertOne(doc) { const _id = new ObjectId(); docs.push({ ...doc, _id }); return { insertedId: _id }; },
    async findOne(q) { const d = docs.find((x) => test(x, q)); return d ? { ...d } : null; },
    find(q = {}) {
      let list = docs.filter((x) => test(x, q)).map((d) => ({ ...d }));
      return {
        sort(spec) { const keys = Object.entries(spec); list.sort((a, b) => { for (const [k, dir] of keys) { const c = cmp(a[k], b[k]); if (c) return c * dir; } return 0; }); return this; },
        limit(n) { list = list.slice(0, n); return this; },
        toArray: async () => list
      };
    }
  };
}

export function makeApp(collection, secret = "test-secret", limits = { register: 1000, login: 1000, data: 100000, onlineMs: +process.env.ONLINE_MS || undefined }) {
  const app = express();
  /* tests can give a browser its own network with an X-Forwarded-For header */
  app.set("trust proxy", true);
  app.use((req, res, next) => {
    res.setHeader("Access-Control-Allow-Origin", req.headers.origin || "*");
    if (req.headers.origin) res.setHeader("Access-Control-Allow-Credentials", "true");
    res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization, X-Forwarded-For");
    if (req.method === "OPTIONS") return res.sendStatus(204);
    next();
  });
  app.use("/api/account", accountBodyParser);
  app.use("/api/payments/orders/:id/proof", signedInFirst((req) => !!accounts && accounts.hasSignedToken(req)), paymentsProofBodyParser);
  app.use("/api/admin/exams/questions/import", signedInFirst((req) => req.headers.authorization === "Bearer admin-token" || !!adminAuth.read(adminAuth.bearer(req)), "Authentication required"), express.json({ limit: "2mb" }));
  app.use(express.json({ limit: "20kb" }));
  /* the same cross-site check as server.js */
  app.use("/api", refuseCrossSiteWrites({ cookieName: AUTH_COOKIE }));
  app.get("/debug", (_req, res) => res.json(collection.docs.map((d) => ({ username: d.username, rev: d.rev, data: JSON.parse(d.data) }))));
  const guardDocs = fakeCollection();
  const settingsDocs = fakeCollection();
  const orderDocs = fakeCollection();
  const receiptDocs = fakeCollection();
  const entitlementDocs = fakeCollection();
  const auditDocs = fakeCollection();
  const studyNoteDocs = fakeCollection();

  let accounts = null;
  let payments = null;
  const durations = (process.env.GUARD_MS || "4000,8000,16000").split(",").map(Number);
  /* the admin log, as in server.js */
  const logDocs = fakeLogCollection();
  const adminLog = createAdminLog({ getCollection: async () => logDocs, getUsers: async () => collection, getSettings: async () => settingsDocs });
  app.get("/debug/admin-log", (_req, res) => res.json(logDocs.docs));
  const guardPins = namePins({ getSettings: async () => settingsDocs, getUsers: async () => collection, docId: "guard-accounts" });
  const guard = registerGuardRoutes(app, { getCollection: async () => guardDocs, getSecret: () => secret, userFromRequest: (req) => accounts.userFromRequest(req), exemptUsers: () => ["owner_user"],
    screenshotUsers: () => ["solowarz"], isListed: (user, names) => guardPins.has(user, names),
    accountStrike: async (req, kind) => {
      const user = await accounts.userFromRequest(req);
      return user ? accounts.shortcutStrike(user, kind, (o, u) => adminLog.add({ actor: { kind: "system", username: null, id: null }, action: o.block ? "auto-block" : "auto-strike",
        text: `Automatic strike for ${KIND_TEXT[kind] || kind} on a Forlab page (${o.strikes} of ${o.limit}).` + (o.block ? ` The account was blocked for ${strikeDuration(o.block.until - Date.now())}.` : ""),
        target: { kind: "account", id: String(u._id), username: u.username }, details: { kind, strikes: o.strikes, blocked: !!o.block } })) : null;
    },
    onStrike: ({ id, kind, strikes }) => adminLog.add({ actor: { kind: "system", username: null, id: null }, action: "auto-strike",
      text: `Automatic strike for ${KIND_TEXT[kind] || kind} on a Forlab page, by a reader who was not signed in, from network ${String(id).slice(0, 6).toUpperCase()} (${strikes} from that network today). Only that reader's browser is blocked after 3; the network is not.`,
      target: { kind: "network", id: String(id).slice(0, 6).toUpperCase(), label: "network " + String(id).slice(0, 6).toUpperCase() }, details: { kind, strikes, blocked: false } }),
    durations, limits: { strike: 1000 } });
  app.post("/debug/guard-reset", (_req, res) => { guardDocs.docs.length = 0; res.json({ ok: true }); });
  app.get("/debug/guard", (_req, res) => res.json(guardDocs.docs));
  app.get("/debug/probe", guard.refuseBanned(), (_req, res) => res.json({ ok: true }));
  app.use(guard.refuseBanned({ skip: (req) => req.path.startsWith("/api/guard") || req.path.startsWith("/api/admin") || req.path.startsWith("/debug") }));

  app.use("/api/admin", adminLogRecorder({ log: adminLog, getAccounts: () => accounts, ownerName: () => "admin", duration: strikeDuration }));
  accounts = registerAccountRoutes(app, { getSecret: () => secret, getUsers: async () => collection, getSettings: async () => settingsDocs, ipKeyOf: (req) => ipKey(secret, req.ip), limits, strikeDurations: durations });
  const adminAuth = createAdminAuth({ getSecret: () => secret, ownerName: () => "admin", getAccounts: () => accounts });
  /* as in server.js: the owner's sign-in, or a Forlab account with the Admin role by its own username and password */
  app.post("/api/admin/login", async (req, res) => {
    const { username, password } = req.body ?? {};
    if (username === "admin" && password === "admin-pass") return res.json({ token: "admin-token", expiresIn: 28800 });
    const user = typeof username === "string" && typeof password === "string" ? await accounts.adminByPassword(username, password) : null;
    if (user) return res.json({ token: adminAuth.create(user), username: user.username, account: true, expiresIn: 28800 });
    return res.status(401).json({ error: "Invalid username or password" });
  });
  const requireAdmin = (req, res, next) => { if (req.headers.authorization === "Bearer admin-token") { req.admin = { owner: true, id: null, username: "admin" }; return next(); } return adminAuth.requireAdmin(req, res, next); };

  const requireOwner = ownerOnly((admin) => adminLog.canRead(admin));
  payments = registerPaymentRoutes(app, {
    requireAdmin,
    requireOwner,
    getAccounts: () => accounts,
    getSettings: async () => settingsDocs,
    getOrders: async () => orderDocs,
    getReceipts: async () => receiptDocs,
    getEntitlements: async () => entitlementDocs,
    getAuditLogs: async () => auditDocs,
    contentDir: CONTENT_DIR,
    limits: limits.payments || {}
  });

  registerAdminRoutes(app, { requireAdmin, requireOwner, adminAuth, adminLog, getAccounts: () => accounts, getPayments: () => payments, guard, contentDir: CONTENT_DIR, voiceSettings: () => fakeSettings(), voiceSynthesize: (ssml, c) => fakeSynth(ssml, c) });
  const inbox = [
    { _id: "m1", name: "Test sender", email: "sender@example.com", message: "Hello from the test inbox.", createdAt: new Date().toISOString() },
    { _id: "m2", name: "Lina Haddad", email: "lina@example.com", message: "Hi! The lecture on word formation helped a lot.\nCould you add more practice on suffixes like -tion and -ment?", createdAt: new Date(Date.now() - 3 * 3600e3).toISOString() },
    { _id: "m3", name: "Omar", email: "", message: "Is there a version of the glossary I can print?", createdAt: new Date(Date.now() - 2 * 86400e3).toISOString() }
  ];
  app.get("/api/admin/messages", requireAdmin, (_req, res) => res.json(inbox));
  app.delete("/api/admin/messages", requireAdmin, (req, res) => { const ids = (req.body && req.body.ids) || []; for (let i = inbox.length - 1; i >= 0; i--) if (ids.includes(inbox[i]._id)) inbox.splice(i, 1); res.json({ deletedCount: ids.length }); });
  /* a stand-in for the Azure voice: a quarter second of silence, and a record of what it was asked to say */
  const spoken = [];
  const silence = () => { const n = 6000, b = Buffer.alloc(44 + n * 2); b.write("RIFF", 0); b.writeUInt32LE(36 + n * 2, 4); b.write("WAVE", 8); b.write("fmt ", 12); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22); b.writeUInt32LE(24000, 24); b.writeUInt32LE(48000, 28); b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34); b.write("data", 36); b.writeUInt32LE(n * 2, 40); return b; };
  /* a fake Azure: VOICE_NO_HD=1 answers 400 for the HD voice, like a region that does not have it; VOICE_BAD_KEY=1 answers 401 */
  const fakeSynth = async (ssml) => {
    if (process.env.VOICE_BAD_KEY === "1") { const e = new Error("Speech service answered 401: Access denied due to invalid subscription key or wrong API endpoint."); e.status = 401; throw e; }
    if (process.env.VOICE_NO_FIRST === "1" && /Multilingual/.test(ssml)) { const e = new Error("Speech service answered 400: The voice is not available in this region."); e.status = 400; throw e; }
    spoken.push(ssml); return { audio: silence(), type: "audio/wav" };
  };
  const fakeSettings = () => ({ key: process.env.VOICE_FAKE === "1" ? "fake-key" : "", region: "westeurope", keyName: process.env.VOICE_FAKE === "1" ? "AZURE_SPEECH_KEY" : null, regionName: "SPEECH_REGION", voice: process.env.VOICE_FIXED || null });
  registerVoiceRoutes(app, { userFromRequest: (req) => accounts.userFromRequest(req), settings: fakeSettings, synthesize: fakeSynth, limits: { perMinute: 10000 } });
  app.get("/debug/voice", (_req, res) => res.json(spoken));
  registerLectureRoutes(app, {
    dir: CONTENT_DIR,
    userFromRequest: (req) => accounts.userFromRequest(req),
    isAdmin: async (req) => req.headers.authorization === "Bearer admin-token" || !!(await adminAuth.who(req)),
    roleOf: (u) => accounts.roleOf(u),
    hasEntitlement: (userId, subjectId) => payments.hasEntitlement(userId, subjectId),
    getStudyNotes: async () => studyNoteDocs,
    limits: { perMinute: 100000 }
  });
  /* local tests that skip sign-in read the lecture files here */
  /* /debug/lectures/4.2[/extra] for English for Computing, /debug/lectures/<subject>/1.1[/extra] for any other subject */
  app.get(["/debug/lectures/:a", "/debug/lectures/:a/:b", "/debug/lectures/:a/:b/:c"], (req, res) => {
    const { a, b, c } = req.params, other = /^(?:discrete-math|\d{4,10})$/.test(a);
    const key = other ? `${a}/${b}${c ? "/extra" : ""}` : `1904102/${a}${b ? "/extra" : ""}`;
    /* FAKE_EXTRA_CONTENT: another folder laid out like content/ (the Arabic test subject: docs/session/dev/ar-fixture) */
    const extra = process.env.FAKE_EXTRA_CONTENT ? path.resolve(REPO_ROOT, process.env.FAKE_EXTRA_CONTENT) : null;
    const src = (other && !b) ? null : (loadLectures(CONTENT_DIR).get(key) || (extra ? loadLectures(extra).get(key) : null));
    if (!src) return res.sendStatus(404);
    res.type("text/javascript").send(src);
  });
  /* the exam system, with its own collections; EXAM_DEMO=1 fills it with the demo subjects, questions and accounts */
  const examCols = new Map();
  const examCol = (name) => { if (!examCols.has(name)) examCols.set(name, fakeCollection()); return examCols.get(name); };
  registerExamRoutes(app, { requireAdmin, getAccounts: () => accounts, getPayments: () => payments, getCollection: async (name) => examCol(name), ipKeyOf: (req) => ipKey(secret, req.ip) });
  app.get("/debug/exams/:name", (req, res) => res.json(examCol("exam_" + req.params.name).docs));
  app.locals.examCol = examCol;
  app.locals.entitlementDocs = entitlementDocs;

  /* the Downloads tab, with a stand-in yt-dlp (YTDLP_PATH) */
  registerVideoRoutes(app, { requireAdmin, binDir: null, workDir: "/tmp/forlab-fake-downloads" });
  app.post("/debug/voice-reset", (_req, res) => { spoken.length = 0; res.json({ ok: true }); });
  app.use(jsonErrors);
  return app;
}

if (process.argv[1] && process.argv[1].endsWith("fake-api.mjs")) {
  const port = process.env.PORT || 3999;
  const users = fakeCollection();
  const app = makeApp(users);
  app.listen(port, () => {
    console.log("fake account API on " + port);
    /* EXAM_DEMO=1: the exam demo (docs/session/dev/exam-demo.mjs) */
    if (process.env.EXAM_DEMO === "1") {
      seedExamDemo({ base: "http://localhost:" + port, examCol: app.locals.examCol, entitlements: app.locals.entitlementDocs, users })
        .then((r) => console.log("exam demo ready:", JSON.stringify(r))).catch((e) => console.error("exam demo failed", e));
    }
  });
}
