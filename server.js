import express from "express";
import crypto from "node:crypto";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { MongoClient, ObjectId } from "mongodb";
import { AUTH_COOKIE, accountBodyParser, failedSignInLimiter, registerAccountRoutes } from "./api/accounts.js";
import { ipKey, registerGuardRoutes } from "./api/guard.js";
import { registerAdminRoutes } from "./api/admin.js";
import { createAdminAuth, ownerOnly } from "./api/adminAuth.js";
import { adminLogRecorder, createAdminLog } from "./api/adminLog.js";
import { namePins } from "./api/pins.js";
import { KIND_TEXT, duration } from "./api/strikes.js";
import { jsonErrors, limiter, refuseCrossSiteWrites, securityHeaders, signedInFirst } from "./api/security.js";
import { registerVoiceRoutes } from "./api/voice.js";
import { registerLectureRoutes } from "./api/lectures.js";
import { registerVideoRoutes } from "./api/videos.js";
import { paymentsProofBodyParser, registerPaymentRoutes } from "./api/payments.js";
import { registerExamRoutes } from "./api/exams.js";

const app = express();
const port = process.env.PORT || 3000;
const currentDirectory = path.dirname(fileURLToPath(import.meta.url));
const messageLimiter = limiter({ windowMs: 15 * 60 * 1000, limit: 5, message: "Too many messages. Please try again later." });

/* Pages on port 3000 of the same computer may use a copy of the API running there, never the live one. On the live
   API (Azure sets WEBSITE_SITE_NAME) any program on a student's computer could serve such a page and use their
   sign-in. */
const LOCAL_ORIGINS = ["http://localhost:3000", "http://127.0.0.1:3000"];
const allowedOrigins = new Set([
  "https://forlab.me",
  "https://www.forlab.me",
  "https://interactive.forlab.me",
  ...(process.env.WEBSITE_SITE_NAME ? [] : LOCAL_ORIGINS)
]);

const client = process.env.MONGODB_URI
    ? new MongoClient(process.env.MONGODB_URI)
    : null;
let clientPromise;

app.disable("x-powered-by");
app.set("trust proxy", 1);
app.use(securityHeaders);
// A ceiling for any one address, whatever it calls.
app.use("/api", limiter({ windowMs: 60 * 1000, limit: 600, skip: (req) => req.method === "OPTIONS" }));

// Account requests can carry a user's saved progress, so they get a larger body limit.
app.use("/api/account", accountBodyParser);
// Payment proof uploads can carry a receipt screenshot/PDF (max 3 MB raw -> ~4.1 MB base64).
app.use("/api/payments/orders/:id/proof", signedInFirst((req) => !!accounts && accounts.hasSignedToken(req)), paymentsProofBodyParser);
// A question-bank import (CSV or JSON) can be large.
app.use("/api/admin/exams/questions/import", signedInFirst((req) => !!adminAuth.read(adminAuth.bearer(req)), "Authentication required"), express.json({ limit: "2mb" }));
app.use(express.json({ limit: "20kb" }));

app.use((req, res, next) => {
  const origin = req.headers.origin;

  if (allowedOrigins.has(origin)) {
    res.setHeader("Access-Control-Allow-Origin", origin);
    res.setHeader("Access-Control-Allow-Credentials", "true");
  }
  res.setHeader("Vary", "Origin");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");

  if (req.method === "OPTIONS") {
    return res.sendStatus(204);
  }

  next();
});

/* Another website can make a signed-in reader's browser send requests here: writes signed in by the cookie must be
   JSON, which that website cannot send (api/security.js). */
app.use("/api", refuseCrossSiteWrites({ cookieName: AUTH_COOKIE }));

/* Compares fixed-length digests, so the time taken reveals neither the content nor the length of a secret. */
function safeEqual(left, right) {
  const digest = (value) => crypto.createHash("sha256").update(String(value)).digest();
  return crypto.timingSafeEqual(digest(left), digest(right));
}

/* Admin page tokens: the owner's sign-in, or an account with the Admin role (api/adminAuth.js). */
const adminAuth = createAdminAuth({
  getSecret: () => process.env.SESSION_SECRET,
  ownerName: () => process.env.ADMIN_USERNAME,
  getAccounts: () => accounts
});
const requireAdmin = adminAuth.requireAdmin;

/* The admin log (api/adminLog.js): every change made on the admin page and every automatic strike or block.
   Only the owner, solowarz and omaradel can read it. */
const adminLog = createAdminLog({ getCollection: () => collection("admin_log"), getUsers: () => collection("users"), getSettings: () => collection("settings") });

async function collection(name) {
  if (!client) {
    return null;
  }
  clientPromise ??= client.connect();
  const connectedClient = await clientPromise;
  return connectedClient.db("forlab").collection(name);
}

/* Attempts to open developer tools or take screenshots: strikes on the reader's account, or in their own browser
   when they are not signed in (api/guard.js). GUARD_EXEMPT_USERS (optional, comma-separated usernames) lists
   accounts the guard never applies to. */
let accounts = null;
const guardPins = namePins({ getSettings: () => collection("settings"), getUsers: () => collection("users"), docId: "guard-accounts" });
const guard = registerGuardRoutes(app, {
  getCollection: () => collection("guard"),
  getSecret: () => process.env.SESSION_SECRET,
  userFromRequest: (req) => (accounts ? accounts.userFromRequest(req) : null),
  /* a signed-in reader's attempt is a strike on their account (the count the admin page shows) */
  accountStrike: async (req, kind) => {
    const user = accounts ? await accounts.userFromRequest(req) : null;
    return user ? accounts.shortcutStrike(user, kind, (o, u) => adminLog.add({
      actor: { kind: "system", username: null, id: null }, action: o.block ? "auto-block" : "auto-strike",
      text: `Automatic strike for ${KIND_TEXT[kind] || kind} on a Forlab page (${o.strikes} of ${o.limit}).` + (o.block ? ` The account was blocked for ${duration(o.block.until - Date.now())}.` : ""),
      target: { kind: "account", id: String(u._id), username: u.username }, details: { kind, strikes: o.strikes, blocked: !!o.block, until: o.block ? o.block.until : null }
    })) : null;
  },
  /* the same for a reader who is not signed in: logged on their network, which is never blocked for it */
  onStrike: ({ id, kind, strikes }) => adminLog.add({
    actor: { kind: "system", username: null, id: null }, action: "auto-strike",
    text: `Automatic strike for ${KIND_TEXT[kind] || kind} on a Forlab page, by a reader who was not signed in, from network ${String(id).slice(0, 6).toUpperCase()} (${strikes} from that network today). Only that reader's browser is blocked after 3; the network is not.`,
    target: { kind: "network", id: String(id).slice(0, 6).toUpperCase(), label: "network " + String(id).slice(0, 6).toUpperCase() }, details: { kind, strikes, blocked: false, until: null }
  }),
  exemptUsers: () => (process.env.GUARD_EXEMPT_USERS || "").split(",").map((name) => name.trim().toLowerCase()).filter(Boolean),
  /* Only the solowarz account is allowed to take screenshots. */
  screenshotUsers: () => ["solowarz"],
  /* each name counts only for the account that first had it (api/pins.js) */
  isListed: (user, names) => guardPins.has(user, names)
});
// A banned address is refused by the public routes. The admin routes stay open so the owner is never locked out.
app.use(guard.refuseBanned({ skip: (req) => req.path.startsWith("/api/admin") || req.path.startsWith("/api/guard") }));
/* records each admin change that succeeds; installed before every /api/admin route */
app.use("/api/admin", adminLogRecorder({ log: adminLog, getAccounts: () => accounts, ownerName: () => process.env.ADMIN_USERNAME || "owner", duration }));

app.get("/api/messages", (_req, res) => {
  res.status(405).json({ error: "Method not allowed" });
});

app.post("/api/messages", messageLimiter, async (req, res) => {
  const { name, email, message, website } = req.body ?? {};

  if (typeof website === "string" && website.trim()) {
    return res.status(400).json({ error: "Unable to send message" });
  }

  if (!client) {
    return res.status(500).json({ error: "Database is not configured" });
  }

  if (
      typeof name !== "string" ||
      typeof message !== "string" ||
      !name.trim() ||
      !message.trim()
  ) {
    return res.status(400).json({
      error: "Name and message are required"
    });
  }

  if (
      (email !== undefined && typeof email !== "string") ||
      (typeof email === "string" && email.length > 254) ||
      name.length > 100 ||
      message.length > 5000
  ) {
    return res.status(400).json({ error: "One or more fields are too long" });
  }

  if (typeof email === "string" && email.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    return res.status(400).json({ error: "Enter a valid email address" });
  }

  try {
    clientPromise ??= client.connect();
    const connectedClient = await clientPromise;
    const messageDocument = {
      name: name.trim(),
      message: message.trim(),
      createdAt: new Date()
    };

    if (typeof email === "string" && email.trim()) {
      messageDocument.email = email.trim().toLowerCase();
    }

    await connectedClient.db("forlab").collection("messages").insertOne(messageDocument);

    return res.status(201).json({ success: true });
  } catch (error) {
    console.error("Failed to save contact message", error);
    return res.status(500).json({ error: "Unable to save message" });
  }
});

const adminLoginLimiter = limiter({ windowMs: 15 * 60 * 1000, limit: 10, message: "Too many sign-in attempts. Please try again later." });
/* Failed sign-ins per username, counted together on the admin sign-in and the site's sign-in, so guessing an admin's
   password from many networks, or through both doors, still stops after 10 tries in 15 minutes. */
const signInPerAccount = failedSignInLimiter();

app.post("/api/admin/logout", requireAdmin, (req, res) => {
  adminAuth.revoke(adminAuth.bearer(req));
  return res.json({ ok: true });
});

/* The admin page's sign-in form takes two kinds of sign-in: the owner's (ADMIN_USERNAME / ADMIN_PASSWORD), or a
   Forlab account with the Admin role, by its own username and password. Both get the same plain refusal. */
app.post("/api/admin/login", adminLoginLimiter, signInPerAccount, async (req, res) => {
  const { username, password } = req.body ?? {};

  if (!process.env.SESSION_SECRET) {
    return res.status(500).json({ error: "Admin login is not configured" });
  }

  if (typeof username !== "string" || typeof password !== "string") {
    return res.status(401).json({ error: "Invalid username or password" });
  }

  const ownerUsername = process.env.ADMIN_USERNAME, ownerPassword = process.env.ADMIN_PASSWORD;
  /* both compared every time, so the answer takes as long whichever one is wrong */
  const sameUsername = safeEqual(username, ownerUsername ?? "");
  const samePassword = safeEqual(password, ownerPassword ?? "");
  const isOwner = !!ownerUsername && !!ownerPassword && sameUsername && samePassword;
  if (isOwner) {
    return res.json({ token: adminAuth.create(), expiresIn: 8 * 60 * 60 });
  }

  try {
    const user = accounts ? await accounts.adminByPassword(username, password) : null;
    if (user) {
      return res.json({ token: adminAuth.create(user), username: user.username, account: true, expiresIn: 8 * 60 * 60 });
    }
  } catch (error) {
    console.error("Admin account sign-in failed", error);
    return res.status(500).json({ error: "Something went wrong." });
  }

  return res.status(401).json({ error: "Invalid username or password" });
});

app.get("/api/admin/messages", requireAdmin, async (_req, res) => {
  if (!client) {
    return res.status(500).json({ error: "Database is not configured" });
  }

  try {
    clientPromise ??= client.connect();
    const connectedClient = await clientPromise;
    const messages = await connectedClient
        .db("forlab")
        .collection("messages")
        .find({})
        .sort({ createdAt: -1 })
        .limit(100)
        .toArray();

    return res.json(messages);
  } catch (error) {
    console.error("Failed to load contact messages", error);
    return res.status(500).json({ error: "Unable to load messages" });
  }
});

app.delete("/api/admin/messages", requireAdmin, async (req, res) => {
  if (!client) {
    return res.status(500).json({ error: "Database is not configured" });
  }

  const { ids } = req.body ?? {};
  if (
      !Array.isArray(ids) ||
      ids.length < 1 ||
      ids.length > 100 ||
      ids.some((id) => typeof id !== "string" || !ObjectId.isValid(id))
  ) {
    return res.status(400).json({ error: "Provide between 1 and 100 valid message IDs" });
  }

  try {
    clientPromise ??= client.connect();
    const connectedClient = await clientPromise;
    const result = await connectedClient
        .db("forlab")
        .collection("messages")
        .deleteMany({
          _id: { $in: ids.map((id) => new ObjectId(id)) }
        });

    return res.json({ deletedCount: result.deletedCount });
  } catch (error) {
    console.error("Failed to delete contact messages", error);
    return res.status(500).json({ error: "Unable to delete messages" });
  }
});


async function startSession() {
  if (!client) return null;
  clientPromise ??= client.connect();
  const connectedClient = await clientPromise;
  return connectedClient.startSession();
}

let payments = null;
/* the owner's own sign-in and the admin-log readers may change roles, prices and the CliQ details; other Admins may not */
const requireOwner = ownerOnly((admin) => adminLog.canRead(admin));
registerAdminRoutes(app, { requireAdmin, requireOwner, adminAuth, adminLog, getAccounts: () => accounts, getPayments: () => payments, guard, contentDir: path.join(currentDirectory, "content") });

accounts = registerAccountRoutes(app, {
  ipKeyOf: (req) => ipKey(process.env.SESSION_SECRET, req.ip),
  getSecret: () => process.env.SESSION_SECRET,
  getUsers: () => collection("users"),
  getSettings: () => collection("settings"),
  perAccountLimiter: signInPerAccount
});

payments = registerPaymentRoutes(app, {
  requireAdmin,
  requireOwner,
  getAccounts: () => accounts,
  getSettings: () => collection("settings"),
  getOrders: () => collection("payment_orders"),
  getReceipts: () => collection("payment_receipts"),
  getEntitlements: () => collection("entitlements"),
  getAuditLogs: () => collection("payment_audit_logs"),
  startSession,
  contentDir: path.join(currentDirectory, "content")
});

registerLectureRoutes(app, {
  dir: path.join(currentDirectory, "content"),
  userFromRequest: (req) => (accounts ? accounts.userFromRequest(req) : null),
  isAdmin: async (req) => !!(await adminAuth.who(req)),
  roleOf: (user) => (accounts ? accounts.roleOf(user) : "student"),
  hasEntitlement: (userId, subjectId) => (payments ? payments.hasEntitlement(userId, subjectId) : false),
  getStudyNotes: () => collection("study_notes")
});

registerVoiceRoutes(app, { userFromRequest: (req) => (accounts ? accounts.userFromRequest(req) : null) });

/* the exam system: the exam portal on the admin page and the exam app (api/exams.js) */
registerExamRoutes(app, {
  requireAdmin,
  getAccounts: () => accounts,
  getPayments: () => payments,
  getCollection: (name) => collection(name),
  ipKeyOf: (req) => ipKey(process.env.SESSION_SECRET, req.ip)
});

/* the Downloads tab on the admin page: YouTube, Facebook and Instagram videos through yt-dlp (bin/, from the deploy) */
registerVideoRoutes(app, { requireAdmin, binDir: path.join(currentDirectory, "bin") });

app.use((_req, res) => {
  res.status(404).json({ error: "Not found" });
});

app.use(jsonErrors);

app.listen(port, () => {
  console.log(`Contact API listening on port ${port}`);
});