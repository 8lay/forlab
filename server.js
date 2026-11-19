import express from "express";
import crypto from "node:crypto";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { MongoClient, ObjectId } from "mongodb";
import { accountBodyParser, registerAccountRoutes } from "./api/accounts.js";
import { ipKey, registerGuardRoutes } from "./api/guard.js";
import { registerAdminRoutes } from "./api/admin.js";
import { jsonErrors, limiter, securityHeaders } from "./api/security.js";
import { registerVoiceRoutes } from "./api/voice.js";
import { registerLectureRoutes } from "./api/lectures.js";

const app = express();
const port = process.env.PORT || 3000;
const currentDirectory = path.dirname(fileURLToPath(import.meta.url));
const messageLimiter = limiter({ windowMs: 15 * 60 * 1000, limit: 5, message: "Too many messages. Please try again later." });

const allowedOrigins = new Set([
  "https://forlab.me",
  "https://www.forlab.me",
  "https://interactive.forlab.me",
  "http://localhost:3000",
  "http://127.0.0.1:3000"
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
app.use(express.json({ limit: "20kb" }));

app.use((req, res, next) => {
  const origin = req.headers.origin;

  if (allowedOrigins.has(origin)) {
    res.setHeader("Access-Control-Allow-Origin", origin);
  }
  res.setHeader("Vary", "Origin");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");

  if (req.method === "OPTIONS") {
    return res.sendStatus(204);
  }

  next();
});

/* Compares fixed-length digests, so the time taken reveals neither the content nor the length of a secret. */
function safeEqual(left, right) {
  const digest = (value) => crypto.createHash("sha256").update(String(value)).digest();
  return crypto.timingSafeEqual(digest(left), digest(right));
}

/* Admin tokens that were signed out before they expired. Kept in memory: a restart forgets them, which only
   matters for the few hours a token would have lived anyway. */
const revokedAdminTokens = new Map();
function revokeAdminToken(token) {
  const now = Date.now();
  for (const [key, until] of revokedAdminTokens) if (until < now) revokedAdminTokens.delete(key);
  revokedAdminTokens.set(token, now + 8 * 60 * 60 * 1000);
}

function createAdminToken() {
  const payload = Buffer.from(JSON.stringify({
    username: process.env.ADMIN_USERNAME,
    expiresAt: Date.now() + 8 * 60 * 60 * 1000
  })).toString("base64url");
  const signature = crypto
      .createHmac("sha256", process.env.SESSION_SECRET)
      .update(payload)
      .digest("base64url");

  return `${payload}.${signature}`;
}

function isAdminTokenValid(token) {
  if (!token || !process.env.SESSION_SECRET || revokedAdminTokens.has(token)) {
    return false;
  }

  const [payload, signature] = token.split(".");
  if (!payload || !signature) {
    return false;
  }

  const expectedSignature = crypto
      .createHmac("sha256", process.env.SESSION_SECRET)
      .update(payload)
      .digest("base64url");

  if (!safeEqual(signature, expectedSignature)) {
    return false;
  }

  try {
    const data = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
    return data.expiresAt > Date.now();
  } catch {
    return false;
  }
}

function requireAdmin(req, res, next) {
  const authorization = req.headers.authorization ?? "";
  const token = authorization.startsWith("Bearer ")
      ? authorization.slice("Bearer ".length)
      : null;

  if (!isAdminTokenValid(token)) {
    return res.status(401).json({ error: "Authentication required" });
  }

  next();
}

async function collection(name) {
  if (!client) {
    return null;
  }
  clientPromise ??= client.connect();
  const connectedClient = await clientPromise;
  return connectedClient.db("forlab").collection(name);
}

/* Attempts to open developer tools or take screenshots: three strikes ban the network address for a while.
   GUARD_EXEMPT_USERS (optional, comma-separated usernames) lists accounts the guard never applies to. */
let accounts = null;
const guard = registerGuardRoutes(app, {
  getCollection: () => collection("guard"),
  getSecret: () => process.env.SESSION_SECRET,
  userFromRequest: (req) => (accounts ? accounts.userFromRequest(req) : null),
  exemptUsers: () => (process.env.GUARD_EXEMPT_USERS || "").split(",").map((name) => name.trim().toLowerCase()).filter(Boolean)
});
// A banned address is refused by the public routes. The admin routes stay open so the owner is never locked out.
app.use(guard.refuseBanned({ skip: (req) => req.path.startsWith("/api/admin") || req.path.startsWith("/api/guard") }));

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

app.post("/api/admin/logout", requireAdmin, (req, res) => {
  revokeAdminToken(req.headers.authorization.slice("Bearer ".length));
  return res.json({ ok: true });
});

app.post("/api/admin/login", adminLoginLimiter, (req, res) => {
  const { username, password } = req.body ?? {};

  if (
      !process.env.ADMIN_USERNAME ||
      !process.env.ADMIN_PASSWORD ||
      !process.env.SESSION_SECRET
  ) {
    return res.status(500).json({ error: "Admin login is not configured" });
  }

  if (
      typeof username !== "string" ||
      typeof password !== "string" ||
      !safeEqual(username, process.env.ADMIN_USERNAME) ||
      !safeEqual(password, process.env.ADMIN_PASSWORD)
  ) {
    return res.status(401).json({ error: "Invalid username or password" });
  }

  return res.json({
    token: createAdminToken(),
    expiresIn: 8 * 60 * 60
  });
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


registerAdminRoutes(app, { requireAdmin, getAccounts: () => accounts, guard });

accounts = registerAccountRoutes(app, {
  ipKeyOf: (req) => ipKey(process.env.SESSION_SECRET, req.ip),
  getSecret: () => process.env.SESSION_SECRET,
  getUsers: () => collection("users"),
  getSettings: () => collection("settings")
});

registerLectureRoutes(app, {
  dir: path.join(currentDirectory, "content"),
  userFromRequest: (req) => (accounts ? accounts.userFromRequest(req) : null),
  isAdmin: (req) => {
    const authorization = req.headers.authorization ?? "";
    return authorization.startsWith("Bearer ") && isAdminTokenValid(authorization.slice("Bearer ".length));
  }
});

registerVoiceRoutes(app, { userFromRequest: (req) => (accounts ? accounts.userFromRequest(req) : null) });

app.use((_req, res) => {
  res.status(404).json({ error: "Not found" });
});

app.use(jsonErrors);

app.listen(port, () => {
  console.log(`Contact API listening on port ${port}`);
});