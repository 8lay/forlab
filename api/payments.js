/* Back-to-back server-verified CliQ payment system, subject entitlements, and audit trail.
   Mounted by server.js.

   Security invariants:
     - The client NEVER supplies a price, discount, or approval status; checkout accepts ONLY `subjectId`.
     - Payable amount is always computed server-side from BASE_PRICE_FILS (7000 fils = 7.000 JOD) minus
       the active global discount % (0–100%), and locked onto the order at creation time.
     - Changing the global discount % immediately affects new orders across all subjects while leaving
       historical and pending orders locked at their original quoted price.
     - Proof submissions validate magic bytes (JPEG, PNG, WebP, PDF), enforce size bounds (100 B – 3 MB),
       are rate-limited per IP and per user, and block duplicate CliQ transaction reference IDs and
       duplicate receipt hashes via unique database indexes.
     - Only a server-authenticated admin (`requireAdmin`) can mark an order APPROVED, which atomically
       grants a `(userId, subjectId)` entitlement in MongoDB and appends an immutable audit log entry.
*/
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import express from "express";
import { Binary, ObjectId } from "mongodb";
import { limiter as makeLimiter } from "./security.js";

export const BASE_PRICE_FILS = 7000; /* 7.000 JOD */
export const CURRENCY = "JOD";
export const MAX_RECEIPT_BYTES = 3 * 1024 * 1024; /* 3 MB */
export const MIN_RECEIPT_BYTES = 100;
export const CONFIG_DOC_ID = "cliq_config";

const REF_ALPHABET = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ"; /* 32 unambiguous chars (no 0/O/1/I/L) */
const PAID_MAJOR = 4;
const PAID_MINOR = 1;

const KNOWN_SUBJECT_NAMES = {
  "1904102": "English for Computing",
  "3400100": "الثقافة الوطنية"
};

export const ORDER_STATUSES = ["PENDING", "SUBMITTED", "APPROVED", "REJECTED", "CANCELLED"];

/* Formats integer fils (1 JOD = 1000 fils) as exact 3-decimal JOD string, e.g. 7000 -> "7.000". */
export function formatJod(fils) {
  const n = Math.max(0, Math.round(Number(fils) || 0));
  const whole = Math.floor(n / 1000);
  const frac = String(n % 1000).padStart(3, "0");
  return `${whole}.${frac}`;
}

/* Strictly validates a global discount percentage in [0, 100], rounded to at most 2 decimal places. */
export function parseDiscountPercent(value) {
  if (typeof value === "boolean" || value === null || value === undefined || value === "") {
    return { error: "Discount percentage must be a number between 0 and 100." };
  }
  const n = typeof value === "number" ? value : Number(String(value).trim());
  if (!Number.isFinite(n) || n < 0 || n > 100) {
    return { error: "Discount percentage must be between 0 and 100." };
  }
  const rounded = Math.round(n * 100) / 100;
  return { value: rounded };
}

/* Strictly validates a base price in JOD (0–1000.000 JOD), returning integer fils. */
export function parsePriceJod(value) {
  if (typeof value === "boolean" || value === null || value === undefined || value === "") {
    return { error: "Base price (JOD) must be a number between 0 and 1000." };
  }
  const n = typeof value === "number" ? value : Number(String(value).trim());
  if (!Number.isFinite(n) || n < 0 || n > 1000) {
    return { error: "Base price (JOD) must be between 0 and 1000." };
  }
  return { value: Math.round(n * 1000) };
}

/* Computes exact integer fils payable from a base price in fils and a validated discount %. */
export function computePriceFils(discountPercent, baseFils = BASE_PRICE_FILS) {
  const parsed = parseDiscountPercent(discountPercent);
  if (parsed.error) throw new Error(parsed.error);
  const raw = Math.round((baseFils * (100 - parsed.value)) / 100);
  return Math.max(0, Math.min(baseFils, raw));
}

export function resolveSubjectPricing(globalBaseFils, globalDiscountPercent, subjectOverride = null, subjectId = null) {
  const hasCustomBase = !!(subjectOverride && typeof subjectOverride.baseAmountFils === "number" && Number.isFinite(subjectOverride.baseAmountFils) && subjectOverride.baseAmountFils >= 0);
  const hasCustomDisc = !!(subjectOverride && typeof subjectOverride.discountPercent === "number" && Number.isFinite(subjectOverride.discountPercent) && subjectOverride.discountPercent >= 0 && subjectOverride.discountPercent <= 100);
  const baseAmountFils = hasCustomBase ? Math.round(subjectOverride.baseAmountFils) : globalBaseFils;
  const discountPercent = hasCustomDisc ? Math.round(subjectOverride.discountPercent * 100) / 100 : globalDiscountPercent;
  const finalAmountFils = computePriceFils(discountPercent, baseAmountFils);
  return {
    ...(subjectId ? { subjectId } : {}),
    baseAmountFils,
    baseAmountJod: formatJod(baseAmountFils),
    discountPercent,
    finalAmountFils,
    finalAmountJod: formatJod(finalAmountFils),
    isFree: finalAmountFils === 0,
    customBase: hasCustomBase,
    customDiscount: hasCustomDisc,
    currency: CURRENCY
  };
}

/* Strict lecture code comparator:
   - Lecture < 4.1 -> false (accessible to signed-in users without entitlement)
   - Lecture >= 4.1 -> true (requires admin role OR active (userId, subjectId) entitlement)
   Fail-closed: malformed codes return true. */
export function isPaidLecture(code) {
  if (typeof code !== "string") return true;
  const m = code.trim().match(/^(\d+)\.(\d+)$/);
  if (!m) return true;
  const major = Number(m[1]);
  const minor = Number(m[2]);
  if (!Number.isSafeInteger(major) || !Number.isSafeInteger(minor)) return true;
  if (major > PAID_MAJOR) return true;
  if (major < PAID_MAJOR) return false;
  return minor >= PAID_MINOR;
}

/* Generates a unique, human-friendly CliQ transfer note reference code such as FL-4829K1. */
export function generateReferenceCode() {
  const bytes = crypto.randomBytes(6);
  let suffix = "";
  for (let i = 0; i < 6; i++) suffix += REF_ALPHABET[bytes[i] % REF_ALPHABET.length];
  return `FL-${suffix}`;
}

/* Normalizes a student-submitted CliQ transaction reference for strict duplicate detection. */
export function normalizeTxReference(raw) {
  if (typeof raw !== "string") return { error: "CliQ transaction reference is required." };
  const cleaned = raw.trim().replace(/\s+/g, " ");
  if (cleaned.length < 4 || cleaned.length > 64) {
    return { error: "CliQ transaction reference must be between 4 and 64 characters." };
  }
  if (!/^[A-Za-z0-9._\-\/\s#]+$/.test(cleaned)) {
    return { error: "CliQ transaction reference contains unsupported characters." };
  }
  const key = cleaned.toUpperCase().replace(/[^A-Z0-9]/g, "");
  if (key.length < 4) {
    return { error: "CliQ transaction reference must contain at least 4 letters or digits." };
  }
  return { raw: cleaned, key };
}

/* Inspects the raw magic bytes of an uploaded receipt buffer. Never trusts client MIME or extension. */
export function detectReceiptMime(buf) {
  if (!Buffer.isBuffer(buf) || buf.length < 12) return null;
  /* JPEG: FF D8 FF */
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) {
    return { mimeType: "image/jpeg", ext: "jpg" };
  }
  /* PNG: 89 50 4E 47 0D 0A 1A 0A */
  if (
    buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47 &&
    buf[4] === 0x0d && buf[5] === 0x0a && buf[6] === 0x1a && buf[7] === 0x0a
  ) {
    return { mimeType: "image/png", ext: "png" };
  }
  /* WebP: RIFF....WEBP */
  if (
    buf[0] === 0x52 && buf[1] === 0x49 && buf[2] === 0x46 && buf[3] === 0x46 &&
    buf[8] === 0x57 && buf[9] === 0x45 && buf[10] === 0x42 && buf[11] === 0x50
  ) {
    return { mimeType: "image/webp", ext: "webp" };
  }
  /* PDF: %PDF- */
  if (buf[0] === 0x25 && buf[1] === 0x50 && buf[2] === 0x44 && buf[3] === 0x46 && buf[4] === 0x2d) {
    return { mimeType: "application/pdf", ext: "pdf" };
  }
  return null;
}

/* Validates and decodes an uploaded receipt payload { name, dataBase64 }. */
export function validateReceiptInput(receipt) {
  if (receipt === null || receipt === undefined) return { value: null };
  if (typeof receipt !== "object" || Array.isArray(receipt)) {
    return { error: "Invalid receipt upload." };
  }
  const rawB64 = typeof receipt.dataBase64 === "string" ? receipt.dataBase64.trim() : "";
  if (!rawB64) return { error: "Receipt file data is empty." };

  /* Strip optional data URI prefix if present (we still ignore its declared MIME type). */
  const comma = rawB64.indexOf(",");
  const b64 = (rawB64.startsWith("data:") && comma !== -1 ? rawB64.slice(comma + 1) : rawB64).replace(/\s+/g, "");
  /* Quick pre-check before allocating buffer */
  if (b64.length > Math.ceil((MAX_RECEIPT_BYTES * 4) / 3) + 16) {
    return { error: "Receipt file is too large. Maximum size is 3 MB." };
  }
  if (!/^[A-Za-z0-9+/]*={0,2}$/.test(b64) || b64.length % 4 === 1) {
    return { error: "Receipt file encoding is invalid." };
  }

  const buf = Buffer.from(b64, "base64");
  if (buf.length < MIN_RECEIPT_BYTES) {
    return { error: "Receipt file is too small or corrupted." };
  }
  if (buf.length > MAX_RECEIPT_BYTES) {
    return { error: "Receipt file is too large. Maximum size is 3 MB." };
  }

  const detected = detectReceiptMime(buf);
  if (!detected) {
    return { error: "Unsupported receipt format. Upload a JPEG, PNG, WebP image, or PDF document." };
  }

  const sha256 = crypto.createHash("sha256").update(buf).digest("hex");
  const rawName = typeof receipt.name === "string" ? receipt.name.trim() : "";
  const safeName = (rawName.replace(/[^A-Za-z0-9._-]/g, "_").slice(0, 80)) || `receipt.${detected.ext}`;

  return {
    value: {
      buffer: buf,
      mimeType: detected.mimeType,
      ext: detected.ext,
      size: buf.length,
      sha256,
      originalName: safeName
    }
  };
}

/* Discovers valid subject IDs from the content directory (plus known catalog). */
export function discoverSubjects(contentDir) {
  const map = new Map();
  for (const [id, name] of Object.entries(KNOWN_SUBJECT_NAMES)) {
    map.set(id, { id, name });
  }
  if (contentDir && fs.existsSync(contentDir)) {
    for (const entry of fs.readdirSync(contentDir)) {
      const full = path.join(contentDir, entry);
      if (/^\d{4,10}$/.test(entry) && fs.statSync(full).isDirectory() && !map.has(entry)) {
        map.set(entry, { id: entry, name: `Subject ${entry}` });
      }
    }
  }
  return map;
}

function cleanAdminActor(admin) {
  return {
    id: admin && admin.id ? String(admin.id) : null,
    username: (admin && admin.username) || "owner",
    owner: !!(admin && admin.owner)
  };
}

function bufferFromStored(data) {
  if (!data) return null;
  if (Buffer.isBuffer(data)) return data;
  if (data instanceof Uint8Array) return Buffer.from(data);
  if (data.buffer && Buffer.isBuffer(data.buffer)) return data.buffer;
  if (typeof data.value === "function") return Buffer.from(data.value(true));
  if (typeof data === "string") return Buffer.from(data, "base64");
  return null;
}

function toPublicOrder(order, includeAdminFields = false) {
  if (!order) return null;
  const out = {
    id: String(order._id),
    referenceCode: order.referenceCode,
    subjectId: order.subjectId,
    subjectName: order.subjectName,
    baseAmountFils: order.baseAmountFils,
    baseAmountJod: formatJod(order.baseAmountFils),
    discountPercent: order.discountPercent,
    amountFils: order.amountFils,
    amountJod: formatJod(order.amountFils),
    currency: order.currency || CURRENCY,
    cliq: order.cliqSnapshot || { alias: "", receiverName: "", bankName: "" },
    status: order.status,
    txReference: order.txReference || null,
    senderName: order.senderName || null,
    studentNote: order.studentNote || null,
    hasReceipt: !!order.hasReceipt,
    receiptMeta: order.receiptMeta || null,
    createdAt: order.createdAt || null,
    proofSubmittedAt: order.proofSubmittedAt || null,
    reviewedAt: order.reviewedAt || null,
    reviewNote: order.reviewNote || null
  };
  if (includeAdminFields) {
    out.userId = order.userId;
    out.username = order.username;
    out.reviewedBy = order.reviewedBy || null;
  }
  return out;
}

export function registerPaymentRoutes(app, {
  requireAdmin,
  getAccounts,
  getSettings,
  getOrders,
  getReceipts,
  getEntitlements,
  getAuditLogs,
  startSession = null,
  contentDir = null,
  env = process.env,
  limits = {}
}) {
  const subjects = discoverSubjects(contentDir);
  const subjectList = () => [...subjects.values()];

  const statusLimiter = makeLimiter({
    windowMs: 60 * 1000,
    limit: limits.status ?? 120,
    message: "Too many requests. Please slow down."
  });
  const createOrderLimiter = makeLimiter({
    windowMs: 15 * 60 * 1000,
    limit: limits.createOrder ?? 10,
    message: "Too many checkout attempts. Please wait 15 minutes and try again."
  });
  const proofLimiter = makeLimiter({
    windowMs: 15 * 60 * 1000,
    limit: limits.proof ?? 5,
    message: "Too many payment proof submissions. Please wait 15 minutes and try again."
  });
  const proofUserLimiter = makeLimiter({
    windowMs: 15 * 60 * 1000,
    limit: limits.proofPerUser ?? 5,
    message: "Too many payment proof submissions for this account. Please wait 15 minutes.",
    keyGenerator: (req) => "proof-user:" + (req._paymentUserId || "anon")
  });

  let indexesReady = null;
  async function ensureIndexes() {
    if (indexesReady) return indexesReady;
    indexesReady = (async () => {
      const [orders, entitlements, audit] = await Promise.all([getOrders(), getEntitlements(), getAuditLogs()]);
      if (!orders || !entitlements || !audit) {
        indexesReady = null;
        return false;
      }
      await Promise.all([
        orders.createIndex({ referenceCode: 1 }, { unique: true }),
        orders.createIndex({ userId: 1, subjectId: 1, createdAt: -1 }),
        orders.createIndex({ status: 1, proofSubmittedAt: -1, createdAt: -1 }),
        orders.createIndex(
          { activeTxReferenceKey: 1 },
          { unique: true, partialFilterExpression: { activeTxReferenceKey: { $type: "string" } } }
        ),
        orders.createIndex(
          { activeReceiptSha256: 1 },
          { unique: true, partialFilterExpression: { activeReceiptSha256: { $type: "string" } } }
        ),
        entitlements.createIndex({ userId: 1, subjectId: 1 }, { unique: true }),
        entitlements.createIndex({ status: 1, grantedAt: -1 }),
        audit.createIndex({ at: -1 }),
        audit.createIndex({ action: 1, at: -1 })
      ]);
      return true;
    })().catch((err) => {
      indexesReady = null;
      throw err;
    });
    return indexesReady;
  }

  /* Reads live CliQ configuration, global base price & discount %, and per-subject overrides from MongoDB. */
  async function getConfig() {
    const settings = await getSettings();
    const doc = settings ? await settings.findOne({ _id: CONFIG_DOC_ID }) : null;
    const baseAmountFils = doc && typeof doc.baseAmountFils === "number" && Number.isFinite(doc.baseAmountFils) && doc.baseAmountFils >= 0
      ? Math.round(doc.baseAmountFils)
      : BASE_PRICE_FILS;
    const discountPercent = doc && typeof doc.discountPercent === "number" ? doc.discountPercent : 0;
    const rawSubjectPrices = (doc && doc.subjectPrices && typeof doc.subjectPrices === "object") ? doc.subjectPrices : {};
    const alias = ((doc && typeof doc.alias === "string" ? doc.alias : "") || (env.CLIQ_ALIAS || "")).trim();
    const receiverName = ((doc && typeof doc.receiverName === "string" ? doc.receiverName : "") || (env.CLIQ_RECEIVER_NAME || "")).trim();
    const bankName = ((doc && typeof doc.bankName === "string" ? doc.bankName : "") || (env.CLIQ_BANK_NAME || "")).trim();
    const finalAmountFils = computePriceFils(discountPercent, baseAmountFils);
    const subjectPricing = {};
    for (const [id] of subjects) {
      subjectPricing[id] = resolveSubjectPricing(baseAmountFils, discountPercent, rawSubjectPrices[id] || null, id);
    }
    return {
      baseAmountFils,
      baseAmountJod: formatJod(baseAmountFils),
      discountPercent,
      finalAmountFils,
      finalAmountJod: formatJod(finalAmountFils),
      isFree: finalAmountFils === 0,
      subjectPricing,
      currency: CURRENCY,
      alias,
      receiverName,
      bankName,
      configured: !!(alias && receiverName),
      updatedAt: (doc && doc.updatedAt) || null,
      updatedBy: (doc && doc.updatedBy) || null
    };
  }

  function pricingForSubject(config, subjectId) {
    if (subjectId && config && config.subjectPricing && config.subjectPricing[subjectId]) {
      return config.subjectPricing[subjectId];
    }
    return resolveSubjectPricing(
      config ? config.baseAmountFils : BASE_PRICE_FILS,
      config ? config.discountPercent : 0,
      null,
      subjectId || null
    );
  }

  async function writeAudit(entry, session = null) {
    const audit = await getAuditLogs();
    if (!audit) return;
    const doc = {
      at: new Date(),
      action: entry.action,
      admin: cleanAdminActor(entry.admin),
      userId: entry.userId ? String(entry.userId) : null,
      username: entry.username || null,
      subjectId: entry.subjectId || null,
      subjectName: entry.subjectId && subjects.has(entry.subjectId) ? subjects.get(entry.subjectId).name : null,
      orderId: entry.orderId ? String(entry.orderId) : null,
      referenceCode: entry.referenceCode || null,
      amountFils: typeof entry.amountFils === "number" ? entry.amountFils : null,
      amountJod: typeof entry.amountFils === "number" ? formatJod(entry.amountFils) : null,
      details: entry.details || null
    };
    await audit.insertOne(doc, session ? { session } : undefined);
  }

  async function notifyStudent(userId, notice) {
    try {
      const accounts = getAccounts ? getAccounts() : null;
      if (accounts && typeof accounts.addNotice === "function") {
        await accounts.addNotice(userId, notice);
      }
    } catch (err) {
      console.error("Failed to deliver payment notice to student", err);
    }
  }

  async function hasEntitlement(userId, subjectId) {
    if (!userId || !subjectId) return false;
    const config = await getConfig();
    if (pricingForSubject(config, String(subjectId)).isFree) return true;
    const entitlements = await getEntitlements();
    if (!entitlements) return false;
    await ensureIndexes();
    const doc = await entitlements.findOne({
      userId: String(userId),
      subjectId: String(subjectId),
      status: "ACTIVE"
    });
    return !!doc;
  }

  async function listActiveEntitlementsForUser(userId) {
    const entitlements = await getEntitlements();
    if (!entitlements) return [];
    await ensureIndexes();
    const list = await entitlements.find({ userId: String(userId), status: "ACTIVE" }).toArray();
    return list.map((e) => ({
      subjectId: e.subjectId,
      subjectName: (subjects.get(e.subjectId) && subjects.get(e.subjectId).name) || e.subjectName || e.subjectId,
      grantedAt: e.grantedAt || null,
      source: e.source || "cliq_order"
    }));
  }

  async function getActiveEntitlementsMap() {
    const entitlements = await getEntitlements();
    if (!entitlements) return new Map();
    await ensureIndexes();
    const list = await entitlements.find({ status: "ACTIVE" }).toArray();
    const map = new Map();
    for (const e of list) {
      const arr = map.get(e.userId) || [];
      arr.push(e.subjectId);
      map.set(e.userId, arr);
    }
    return map;
  }

  /* Middleware: require an authenticated, unblocked Forlab user account. */
  async function requireUser(req, res, next) {
    try {
      const accounts = getAccounts ? getAccounts() : null;
      const user = accounts ? await accounts.userFromRequest(req) : null;
      if (!user) return res.status(401).json({ error: "Please sign in to continue." });
      req.user = user;
      req._paymentUserId = String(user._id);
      return next();
    } catch (err) {
      console.error("Payment auth check failed", err);
      return res.status(500).json({ error: "Something went wrong." });
    }
  }

  /* Helper: run a multi-collection mutation inside a MongoDB transaction when supported,
     falling back safely to conditional atomic updates when running on standalone/test DB. */
  async function runAtomic(work) {
    if (typeof startSession === "function") {
      const session = await startSession();
      if (session && typeof session.withTransaction === "function") {
        try {
          let result;
          await session.withTransaction(async () => {
            result = await work(session);
          });
          return result;
        } catch (err) {
          /* Standalone MongoDB without replica set throws code 20 (IllegalOperation) for transactions. */
          if (err && (err.code === 20 || /Transaction numbers are only allowed/i.test(err.message || ""))) {
            return work(null);
          }
          throw err;
        } finally {
          await session.endSession().catch(() => {});
        }
      }
    }
    return work(null);
  }

  /* ================================================================
     STUDENT ROUTES
     ================================================================ */

  /* Current user's entitlements, live server-computed pricing, and recent orders. */
  app.get("/api/payments/status", statusLimiter, requireUser, async (req, res) => {
    try {
      const ordersCol = await getOrders();
      if (!ordersCol) return res.status(500).json({ error: "Payments are not configured." });
      await ensureIndexes();

      const accounts = getAccounts();
      const isAdmin = accounts.roleOf(req.user) === "admin";
      const userId = String(req.user._id);
      const [config, entitlements, userOrders] = await Promise.all([
        getConfig(),
        listActiveEntitlementsForUser(userId),
        ordersCol.find({ userId }).toArray()
      ]);
      userOrders.sort((a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime());

      const qSub = typeof req.query.subjectId === "string" ? req.query.subjectId.trim() : "";
      const activePricing = qSub && subjects.has(qSub) ? pricingForSubject(config, qSub) : {
        baseAmountFils: config.baseAmountFils,
        baseAmountJod: config.baseAmountJod,
        discountPercent: config.discountPercent,
        finalAmountFils: config.finalAmountFils,
        finalAmountJod: config.finalAmountJod,
        isFree: config.isFree,
        currency: config.currency
      };

      return res.json({
        isAdmin,
        subjects: subjectList(),
        entitlements,
        pricing: activePricing,
        subjectPricing: config.subjectPricing,
        cliqConfigured: config.configured,
        orders: userOrders.slice(0, 20).map((o) => toPublicOrder(o, false))
      });
    } catch (err) {
      console.error("Failed to read payment status", err);
      return res.status(500).json({ error: "Unable to load payment status." });
    }
  });

  /* Tamper-proof checkout order creation.
     Reads ONLY `subjectId` from req.body — any client-supplied price/discount/status is ignored. */
  app.post("/api/payments/orders", createOrderLimiter, requireUser, async (req, res) => {
    try {
      const ordersCol = await getOrders();
      if (!ordersCol) return res.status(500).json({ error: "Payments are not configured." });
      await ensureIndexes();

      const subjectId = req.body && typeof req.body.subjectId === "string" ? req.body.subjectId.trim() : "";
      const subject = subjects.get(subjectId);
      if (!subject) {
        return res.status(400).json({ error: "Unknown subject." });
      }

      const accounts = getAccounts();
      const userId = String(req.user._id);
      if (accounts.roleOf(req.user) === "admin" || (await hasEntitlement(userId, subjectId))) {
        return res.status(409).json({ error: "You already have access to this subject.", alreadyUnlocked: true });
      }

      /* Return existing active PENDING / SUBMITTED order so it stays locked at its quoted price. */
      const existingList = await ordersCol.find({ userId, subjectId }).toArray();
      const active = existingList
        .filter((o) => o.status === "SUBMITTED" || o.status === "PENDING")
        .sort((a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime())[0];
      if (active) {
        return res.status(200).json({ order: toPublicOrder(active, false), existing: true });
      }

      const config = await getConfig();
      const subPricing = pricingForSubject(config, subject.id);
      const amountFils = subPricing.finalAmountFils;
      if (amountFils > 0 && !config.configured) {
        return res.status(503).json({ error: "CliQ payment details are not configured yet. Please check back soon or contact support." });
      }

      const now = new Date();
      let inserted = null;
      for (let attempt = 0; attempt < 6; attempt++) {
        const referenceCode = generateReferenceCode();
        const doc = {
          referenceCode,
          userId,
          username: req.user.username,
          subjectId: subject.id,
          subjectName: subject.name,
          baseAmountFils: subPricing.baseAmountFils,
          discountPercent: subPricing.discountPercent,
          amountFils,
          amountJod: formatJod(amountFils),
          currency: CURRENCY,
          cliqSnapshot: {
            alias: config.alias,
            receiverName: config.receiverName,
            bankName: config.bankName
          },
          status: "PENDING",
          txReference: null,
          txReferenceKey: null,
          senderName: null,
          studentNote: null,
          hasReceipt: false,
          receiptMeta: null,
          receiptSha256: null,
          createdAt: now,
          proofSubmittedAt: null,
          reviewedAt: null,
          reviewedBy: null,
          reviewNote: null
        };
        try {
          const r = await ordersCol.insertOne(doc);
          inserted = { ...doc, _id: r.insertedId };
          break;
        } catch (err) {
          if (err && err.code === 11000) continue;
          throw err;
        }
      }
      if (!inserted) {
        return res.status(500).json({ error: "Could not create payment order. Please try again." });
      }

      return res.status(201).json({ order: toPublicOrder(inserted, false), existing: false });
    } catch (err) {
      console.error("Failed to create payment order", err);
      return res.status(500).json({ error: "Unable to create payment order." });
    }
  });

  /* Cancel an unsubmitted PENDING order (never allowed after proof has been submitted). */
  app.post("/api/payments/orders/:id/cancel", statusLimiter, requireUser, async (req, res) => {
    try {
      if (!ObjectId.isValid(req.params.id)) return res.status(404).json({ error: "Order not found." });
      const ordersCol = await getOrders();
      if (!ordersCol) return res.status(500).json({ error: "Payments are not configured." });
      await ensureIndexes();

      const _id = new ObjectId(req.params.id);
      const userId = String(req.user._id);
      const order = await ordersCol.findOne({ _id, userId });
      if (!order) return res.status(404).json({ error: "Order not found." });
      if (order.status !== "PENDING") {
        return res.status(409).json({ error: "Only unsubmitted pending orders can be cancelled." });
      }
      const r = await ordersCol.updateOne(
        { _id, userId, status: "PENDING" },
        { $set: { status: "CANCELLED", cancelledAt: new Date() } }
      );
      if (r.matchedCount !== 1) {
        return res.status(409).json({ error: "Order could not be cancelled." });
      }
      return res.json({ ok: true });
    } catch (err) {
      console.error("Failed to cancel order", err);
      return res.status(500).json({ error: "Unable to cancel order." });
    }
  });

  /* Anti-fraud proof submission:
     - Rate-limited per IP and per user
     - Strict file-type (magic bytes) and size validation
     - Duplicate CliQ transaction reference IDs and duplicate receipt hashes blocked at DB index level */
  app.post("/api/payments/orders/:id/proof", proofLimiter, requireUser, proofUserLimiter, async (req, res) => {
    try {
      if (!ObjectId.isValid(req.params.id)) return res.status(404).json({ error: "Order not found." });
      const [ordersCol, receiptsCol] = await Promise.all([getOrders(), getReceipts()]);
      if (!ordersCol || !receiptsCol) return res.status(500).json({ error: "Payments are not configured." });
      await ensureIndexes();

      const _id = new ObjectId(req.params.id);
      const userId = String(req.user._id);
      const order = await ordersCol.findOne({ _id, userId });
      if (!order) return res.status(404).json({ error: "Order not found." });
      if (order.status === "SUBMITTED") {
        return res.status(409).json({ error: "Payment proof has already been submitted and is awaiting admin review." });
      }
      if (order.status === "APPROVED") {
        return res.status(409).json({ error: "This order is already approved." });
      }
      if (order.status !== "PENDING") {
        return res.status(409).json({ error: "This order is no longer open. Create a new checkout order." });
      }

      const body = req.body || {};
      let tx = null;
      const rawTx = typeof body.txReference === "string" ? body.txReference.trim() : "";
      if (order.amountFils > 0 || rawTx) {
        const parsedTx = normalizeTxReference(body.txReference);
        if (parsedTx.error) return res.status(400).json({ error: parsedTx.error });
        tx = parsedTx;
      }

      const receiptCheck = validateReceiptInput(body.receipt);
      if (receiptCheck.error) return res.status(400).json({ error: receiptCheck.error });
      const receipt = receiptCheck.value;

      const senderName = typeof body.senderName === "string" ? body.senderName.trim().slice(0, 100) || null : null;
      const studentNote = typeof body.note === "string" ? body.note.trim().slice(0, 300) || null : null;

      /* Pre-check duplicates cleanly before writing (unique indexes also enforce atomically). */
      if (tx) {
        const dupTx = await ordersCol.findOne({ activeTxReferenceKey: tx.key });
        if (dupTx) {
          return res.status(409).json({ error: "This CliQ transaction reference has already been submitted for another order." });
        }
      }
      if (receipt) {
        const dupReceipt = await ordersCol.findOne({ activeReceiptSha256: receipt.sha256 });
        if (dupReceipt) {
          return res.status(409).json({ error: "This receipt file has already been submitted for another order." });
        }
      }

      const now = new Date();
      const setFields = {
        status: "SUBMITTED",
        txReference: tx ? tx.raw : null,
        txReferenceKey: tx ? tx.key : null,
        senderName,
        studentNote,
        hasReceipt: !!receipt,
        receiptMeta: receipt ? { mimeType: receipt.mimeType, size: receipt.size, originalName: receipt.originalName } : null,
        receiptSha256: receipt ? receipt.sha256 : null,
        proofSubmittedAt: now
      };
      if (tx) setFields.activeTxReferenceKey = tx.key;
      if (receipt) setFields.activeReceiptSha256 = receipt.sha256;

      try {
        const r = await ordersCol.updateOne(
          { _id, userId, status: "PENDING" },
          { $set: setFields }
        );
        if (r.matchedCount !== 1) {
          return res.status(409).json({ error: "Order state changed. Please refresh and try again." });
        }
      } catch (err) {
        if (err && err.code === 11000) {
          const msg = String(err.message || "");
          if (msg.includes("Receipt") || msg.includes("Sha256")) {
            return res.status(409).json({ error: "This receipt file has already been submitted for another order." });
          }
          return res.status(409).json({ error: "This CliQ transaction reference has already been submitted for another order." });
        }
        throw err;
      }

      if (receipt) {
        try {
          await receiptsCol.updateOne(
            { _id },
            {
              $set: {
                orderId: String(_id),
                userId,
                mimeType: receipt.mimeType,
                ext: receipt.ext,
                size: receipt.size,
                sha256: receipt.sha256,
                originalName: receipt.originalName,
                data: new Binary(receipt.buffer),
                createdAt: now
              }
            },
            { upsert: true }
          );
        } catch (err) {
          /* Roll back order to PENDING if receipt persistence failed */
          await ordersCol.updateOne(
            { _id, status: "SUBMITTED" },
            {
              $set: { status: "PENDING", hasReceipt: false, receiptMeta: null, receiptSha256: null, proofSubmittedAt: null },
              $unset: { activeTxReferenceKey: "", activeReceiptSha256: "" }
            }
          ).catch(() => {});
          throw err;
        }
      }

      const updated = await ordersCol.findOne({ _id });
      return res.json({ order: toPublicOrder(updated, false) });
    } catch (err) {
      console.error("Failed to submit payment proof", err);
      return res.status(500).json({ error: "Unable to submit payment proof." });
    }
  });

  /* Owner-only view of their own uploaded receipt. */
  app.get("/api/payments/orders/:id/receipt", statusLimiter, requireUser, async (req, res) => {
    try {
      if (!ObjectId.isValid(req.params.id)) return res.status(404).json({ error: "Receipt not found." });
      const [ordersCol, receiptsCol] = await Promise.all([getOrders(), getReceipts()]);
      if (!ordersCol || !receiptsCol) return res.status(500).json({ error: "Payments are not configured." });
      const _id = new ObjectId(req.params.id);
      const order = await ordersCol.findOne({ _id, userId: String(req.user._id) });
      if (!order || !order.hasReceipt) return res.status(404).json({ error: "Receipt not found." });
      const rec = await receiptsCol.findOne({ _id });
      const buf = rec ? bufferFromStored(rec.data) : null;
      if (!buf) return res.status(404).json({ error: "Receipt not found." });
      res.setHeader("Content-Type", rec.mimeType || "application/octet-stream");
      res.setHeader("Content-Disposition", `inline; filename="receipt-${order.referenceCode}.${rec.ext || "bin"}"`);
      res.setHeader("Content-Security-Policy", "sandbox; default-src 'none'");
      return res.send(buf);
    } catch (err) {
      console.error("Failed to read student receipt", err);
      return res.status(500).json({ error: "Unable to load receipt." });
    }
  });

  /* ================================================================
     ADMIN ROUTES (strictly server-authenticated via requireAdmin)
     ================================================================ */

  /* Read global discount % and CliQ receiver details. */
  app.get("/api/admin/payments/config", requireAdmin, async (_req, res) => {
    try {
      const cfg = await getConfig();
      return res.json({ ...cfg, subjects: subjectList() });
    } catch (err) {
      console.error("Failed to read payment config", err);
      return res.status(500).json({ error: "Unable to load CliQ configuration." });
    }
  });

  /* Global Base Price & Discount % endpoint: 0–1000 JOD & 0–100%, validated server-side.
     Immediately affects new orders; historical & pending orders stay locked. */
  app.post("/api/admin/payments/discount", requireAdmin, async (req, res) => {
    try {
      const settings = await getSettings();
      if (!settings) return res.status(500).json({ error: "Database is not configured." });
      await ensureIndexes();

      const body = req.body || {};
      const hasDisc = body.discountPercent !== undefined;
      const hasBase = body.basePriceJod !== undefined;
      if (!hasDisc && !hasBase) {
        return res.status(400).json({ error: "Provide discountPercent or basePriceJod." });
      }

      const updateFields = { updatedAt: new Date(), updatedBy: cleanAdminActor(req.admin) };
      if (hasDisc) {
        const parsedDisc = parseDiscountPercent(body.discountPercent);
        if (parsedDisc.error) return res.status(400).json({ error: parsedDisc.error });
        updateFields.discountPercent = parsedDisc.value;
      }
      if (hasBase) {
        const parsedBase = parsePriceJod(body.basePriceJod);
        if (parsedBase.error) return res.status(400).json({ error: parsedBase.error });
        updateFields.baseAmountFils = parsedBase.value;
      }

      const before = await getConfig();
      await settings.updateOne({ _id: CONFIG_DOC_ID }, { $set: updateFields }, { upsert: true });

      const after = await getConfig();
      await writeAudit({
        action: "DISCOUNT_UPDATED",
        admin: req.admin,
        amountFils: after.finalAmountFils,
        details: {
          previousBaseJod: before.baseAmountJod,
          newBaseJod: after.baseAmountJod,
          previousDiscountPercent: before.discountPercent,
          newDiscountPercent: after.discountPercent,
          previousAmountJod: before.finalAmountJod,
          newAmountJod: after.finalAmountJod
        }
      });

      return res.json({ ok: true, config: after });
    } catch (err) {
      console.error("Failed to update global pricing", err);
      return res.status(500).json({ error: "Unable to update global pricing." });
    }
  });

  /* Per-subject Base Price & Discount % override endpoint. Passing null/empty resets to global. */
  app.post("/api/admin/payments/subject-pricing", requireAdmin, async (req, res) => {
    try {
      const settings = await getSettings();
      if (!settings) return res.status(500).json({ error: "Database is not configured." });
      await ensureIndexes();

      const body = req.body || {};
      const subjectId = typeof body.subjectId === "string" ? body.subjectId.trim() : "";
      if (!subjects.has(subjectId)) return res.status(400).json({ error: "Unknown subject." });

      const override = {};
      if (body.basePriceJod !== undefined && body.basePriceJod !== null && body.basePriceJod !== "") {
        const parsedBase = parsePriceJod(body.basePriceJod);
        if (parsedBase.error) return res.status(400).json({ error: parsedBase.error });
        override.baseAmountFils = parsedBase.value;
      }
      if (body.discountPercent !== undefined && body.discountPercent !== null && body.discountPercent !== "") {
        const parsedDisc = parseDiscountPercent(body.discountPercent);
        if (parsedDisc.error) return res.status(400).json({ error: parsedDisc.error });
        override.discountPercent = parsedDisc.value;
      }

      const now = new Date();
      const actor = cleanAdminActor(req.admin);
      const before = await getConfig();
      const existingDoc = await settings.findOne({ _id: CONFIG_DOC_ID });
      const nextSubjectPrices = {
        ...((existingDoc && existingDoc.subjectPrices && typeof existingDoc.subjectPrices === "object") ? existingDoc.subjectPrices : {})
      };
      if (Object.keys(override).length) {
        nextSubjectPrices[subjectId] = override;
      } else {
        delete nextSubjectPrices[subjectId];
      }

      await settings.updateOne(
        { _id: CONFIG_DOC_ID },
        { $set: { subjectPrices: nextSubjectPrices, updatedAt: now, updatedBy: actor } },
        { upsert: true }
      );

      const after = await getConfig();
      const subAfter = pricingForSubject(after, subjectId);
      const subBefore = pricingForSubject(before, subjectId);
      await writeAudit({
        action: "SUBJECT_PRICING_UPDATED",
        admin: req.admin,
        subjectId,
        amountFils: subAfter.finalAmountFils,
        details: {
          previousBaseJod: subBefore.baseAmountJod,
          newBaseJod: subAfter.baseAmountJod,
          previousDiscountPercent: subBefore.discountPercent,
          newDiscountPercent: subAfter.discountPercent,
          newAmountJod: subAfter.finalAmountJod,
          isFree: subAfter.isFree
        }
      });

      return res.json({ ok: true, config: after, subjectPricing: subAfter });
    } catch (err) {
      console.error("Failed to update subject pricing", err);
      return res.status(500).json({ error: "Unable to update subject pricing." });
    }
  });

  /* CliQ Details Config endpoint: update CliQ Alias / Receiver Name / Bank Name without redeploying. */
  app.post("/api/admin/payments/config", requireAdmin, async (req, res) => {
    try {
      const settings = await getSettings();
      if (!settings) return res.status(500).json({ error: "Database is not configured." });
      await ensureIndexes();

      const body = req.body || {};
      const alias = typeof body.alias === "string" ? body.alias.trim() : "";
      const receiverName = typeof body.receiverName === "string" ? body.receiverName.trim() : "";
      const bankName = typeof body.bankName === "string" ? body.bankName.trim() : "";

      if (!alias || alias.length > 80) {
        return res.status(400).json({ error: "CliQ Alias is required (up to 80 characters)." });
      }
      if (!receiverName || receiverName.length > 120) {
        return res.status(400).json({ error: "Receiver Name is required (up to 120 characters)." });
      }
      if (bankName.length > 120) {
        return res.status(400).json({ error: "Bank Name must be 120 characters or fewer." });
      }

      const before = await getConfig();
      const now = new Date();
      const actor = cleanAdminActor(req.admin);

      await settings.updateOne(
        { _id: CONFIG_DOC_ID },
        {
          $set: {
            alias,
            receiverName,
            bankName,
            updatedAt: now,
            updatedBy: actor
          }
        },
        { upsert: true }
      );

      const after = await getConfig();
      await writeAudit({
        action: "CLIQ_CONFIG_UPDATED",
        admin: req.admin,
        details: {
          previousAlias: before.alias,
          alias: after.alias,
          receiverName: after.receiverName,
          bankName: after.bankName
        }
      });

      return res.json({ ok: true, config: after });
    } catch (err) {
      console.error("Failed to update CliQ details", err);
      return res.status(500).json({ error: "Unable to save CliQ details." });
    }
  });

  /* Admin verification queue: list payment orders with counts and filters. */
  app.get("/api/admin/payments/orders", requireAdmin, async (req, res) => {
    try {
      const ordersCol = await getOrders();
      if (!ordersCol) return res.status(500).json({ error: "Database is not configured." });
      await ensureIndexes();

      const all = await ordersCol.find({}).toArray();
      const counts = { submitted: 0, pending: 0, approved: 0, rejected: 0, cancelled: 0, total: all.length };
      for (const o of all) {
        if (o.status === "SUBMITTED") counts.submitted++;
        else if (o.status === "PENDING") counts.pending++;
        else if (o.status === "APPROVED") counts.approved++;
        else if (o.status === "REJECTED") counts.rejected++;
        else if (o.status === "CANCELLED") counts.cancelled++;
      }

      const statusParam = typeof req.query.status === "string" ? req.query.status.toLowerCase() : "all";
      const q = typeof req.query.q === "string" ? req.query.q.trim().toLowerCase() : "";

      let filtered = all;
      if (statusParam === "submitted") filtered = all.filter((o) => o.status === "SUBMITTED");
      else if (statusParam === "pending") filtered = all.filter((o) => o.status === "PENDING");
      else if (statusParam === "queue") filtered = all.filter((o) => o.status === "SUBMITTED" || o.status === "PENDING");
      else if (statusParam === "approved") filtered = all.filter((o) => o.status === "APPROVED");
      else if (statusParam === "rejected") filtered = all.filter((o) => o.status === "REJECTED");

      if (q) {
        filtered = filtered.filter((o) =>
          String(o.username || "").toLowerCase().includes(q) ||
          String(o.referenceCode || "").toLowerCase().includes(q) ||
          String(o.txReference || "").toLowerCase().includes(q) ||
          String(o.senderName || "").toLowerCase().includes(q) ||
          String(o.subjectId || "").toLowerCase().includes(q)
        );
      }

      /* Sort SUBMITTED (ready for verification) first, then newest activity first. */
      const rank = { SUBMITTED: 0, PENDING: 1, APPROVED: 2, REJECTED: 3, CANCELLED: 4 };
      filtered.sort((a, b) => {
        const ra = rank[a.status] ?? 9;
        const rb = rank[b.status] ?? 9;
        if (statusParam === "all" || statusParam === "queue") {
          if (ra !== rb) return ra - rb;
        }
        const ta = new Date(a.proofSubmittedAt || a.reviewedAt || a.createdAt || 0).getTime();
        const tb = new Date(b.proofSubmittedAt || b.reviewedAt || b.createdAt || 0).getTime();
        return tb - ta;
      });

      return res.json({
        orders: filtered.slice(0, 200).map((o) => toPublicOrder(o, true)),
        counts
      });
    } catch (err) {
      console.error("Failed to list payment orders", err);
      return res.status(500).json({ error: "Unable to load payment orders." });
    }
  });

  /* Admin-only receipt binary stream (never publicly exposed). */
  app.get("/api/admin/payments/orders/:id/receipt", requireAdmin, async (req, res) => {
    try {
      if (!ObjectId.isValid(req.params.id)) return res.status(404).json({ error: "Receipt not found." });
      const [ordersCol, receiptsCol] = await Promise.all([getOrders(), getReceipts()]);
      if (!ordersCol || !receiptsCol) return res.status(500).json({ error: "Database is not configured." });
      const _id = new ObjectId(req.params.id);
      const order = await ordersCol.findOne({ _id });
      if (!order || !order.hasReceipt) return res.status(404).json({ error: "Receipt not found." });
      const rec = await receiptsCol.findOne({ _id });
      const buf = rec ? bufferFromStored(rec.data) : null;
      if (!buf) return res.status(404).json({ error: "Receipt not found." });

      res.setHeader("Content-Type", rec.mimeType || "application/octet-stream");
      res.setHeader("Content-Disposition", `inline; filename="receipt-${order.referenceCode}.${rec.ext || "bin"}"`);
      res.setHeader("Content-Security-Policy", "sandbox; default-src 'none'");
      return res.send(buf);
    } catch (err) {
      console.error("Failed to load admin receipt", err);
      return res.status(500).json({ error: "Unable to load receipt." });
    }
  });

  /* Approve a payment order: atomically transitions order to APPROVED and grants (userId, subjectId) entitlement. */
  app.post("/api/admin/payments/orders/:id/approve", requireAdmin, async (req, res) => {
    try {
      if (!ObjectId.isValid(req.params.id)) return res.status(404).json({ error: "Order not found." });
      const [ordersCol, entitlementsCol] = await Promise.all([getOrders(), getEntitlements()]);
      if (!ordersCol || !entitlementsCol) return res.status(500).json({ error: "Database is not configured." });
      await ensureIndexes();

      const _id = new ObjectId(req.params.id);
      const note = req.body && typeof req.body.note === "string" ? req.body.note.trim().slice(0, 300) || null : null;
      const now = new Date();
      const actor = cleanAdminActor(req.admin);

      const existing = await ordersCol.findOne({ _id });
      if (!existing) return res.status(404).json({ error: "Order not found." });
      if (existing.status === "APPROVED") {
        return res.status(409).json({ error: "This order has already been approved." });
      }
      if (existing.status !== "SUBMITTED" && existing.status !== "PENDING") {
        return res.status(409).json({ error: `Cannot approve an order in ${existing.status} state.` });
      }

      const outcome = await runAtomic(async (session) => {
        const opts = session ? { session } : undefined;
        const r = await ordersCol.updateOne(
          { _id, status: existing.status },
          {
            $set: {
              status: "APPROVED",
              reviewedAt: now,
              reviewedBy: actor,
              reviewNote: note
            }
          },
          opts
        );
        if (r.matchedCount !== 1) return { conflict: true };

        try {
          await entitlementsCol.updateOne(
            { userId: existing.userId, subjectId: existing.subjectId },
            {
              $set: {
                userId: existing.userId,
                username: existing.username,
                subjectId: existing.subjectId,
                subjectName: existing.subjectName,
                status: "ACTIVE",
                source: "cliq_order",
                orderId: String(_id),
                referenceCode: existing.referenceCode,
                amountFils: existing.amountFils,
                grantedAt: now,
                grantedBy: actor,
                revokedAt: null,
                revokedBy: null,
                revokeReason: null
              }
            },
            session ? { upsert: true, session } : { upsert: true }
          );
        } catch (err) {
          /* If not in a replica-set transaction, roll back the order status on failure. */
          if (!session) {
            await ordersCol.updateOne(
              { _id, status: "APPROVED" },
              { $set: { status: existing.status, reviewedAt: null, reviewedBy: null, reviewNote: null } }
            ).catch(() => {});
          }
          throw err;
        }

        await writeAudit({
          action: "ORDER_APPROVED",
          admin: req.admin,
          userId: existing.userId,
          username: existing.username,
          subjectId: existing.subjectId,
          orderId: String(_id),
          referenceCode: existing.referenceCode,
          amountFils: existing.amountFils,
          details: {
            txReference: existing.txReference || null,
            discountPercent: existing.discountPercent,
            note
          }
        }, session);

        return { conflict: false };
      });

      if (outcome.conflict) {
        return res.status(409).json({ error: "This order was already updated by another action." });
      }

      await notifyStudent(existing.userId, {
        kind: "payment_approved",
        title: "CliQ payment approved — Lectures 4.1+ unlocked",
        text: `Your payment (${existing.referenceCode}, ${formatJod(existing.amountFils)} JOD) for ${existing.subjectName} has been verified. You now have full access to Lectures 4.1 and above.`
      });
      const accounts = getAccounts();
      if (accounts && typeof accounts.addFavouriteSubject === "function") {
        await accounts.addFavouriteSubject(existing.userId, existing.subjectId).catch(() => {});
      }

      const updated = await ordersCol.findOne({ _id });
      const entitlement = await entitlementsCol.findOne({ userId: existing.userId, subjectId: existing.subjectId });
      return res.json({ ok: true, order: toPublicOrder(updated, true), entitlement });
    } catch (err) {
      console.error("Failed to approve payment order", err);
      return res.status(500).json({ error: "Unable to approve order." });
    }
  });

  /* Reject a payment order: does NOT grant access, releases active dedup key, logs audit trail & notifies student. */
  app.post("/api/admin/payments/orders/:id/reject", requireAdmin, async (req, res) => {
    try {
      if (!ObjectId.isValid(req.params.id)) return res.status(404).json({ error: "Order not found." });
      const ordersCol = await getOrders();
      if (!ordersCol) return res.status(500).json({ error: "Database is not configured." });
      await ensureIndexes();

      const _id = new ObjectId(req.params.id);
      const reason = req.body && typeof req.body.reason === "string" ? req.body.reason.trim().slice(0, 300) || null : null;
      const now = new Date();
      const actor = cleanAdminActor(req.admin);

      const existing = await ordersCol.findOne({ _id });
      if (!existing) return res.status(404).json({ error: "Order not found." });
      if (existing.status === "APPROVED") {
        return res.status(409).json({ error: "An approved order cannot be rejected. Revoke the student's access instead." });
      }
      if (existing.status !== "SUBMITTED" && existing.status !== "PENDING") {
        return res.status(409).json({ error: `Cannot reject an order in ${existing.status} state.` });
      }

      const r = await ordersCol.updateOne(
        { _id, status: existing.status },
        {
          $set: {
            status: "REJECTED",
            reviewedAt: now,
            reviewedBy: actor,
            reviewNote: reason
          },
          $unset: {
            activeTxReferenceKey: "",
            activeReceiptSha256: ""
          }
        }
      );
      if (r.matchedCount !== 1) {
        return res.status(409).json({ error: "This order was already updated by another action." });
      }

      await writeAudit({
        action: "ORDER_REJECTED",
        admin: req.admin,
        userId: existing.userId,
        username: existing.username,
        subjectId: existing.subjectId,
        orderId: String(_id),
        referenceCode: existing.referenceCode,
        amountFils: existing.amountFils,
        details: {
          txReference: existing.txReference || null,
          reason
        }
      });

      await notifyStudent(existing.userId, {
        kind: "payment_rejected",
        title: "CliQ payment was not approved",
        text: `Order ${existing.referenceCode} (${formatJod(existing.amountFils)} JOD) for ${existing.subjectName} was rejected.${reason ? " Reason: " + reason : ""} You can start a new order and submit valid payment proof.`
      });

      const updated = await ordersCol.findOne({ _id });
      return res.json({ ok: true, order: toPublicOrder(updated, true) });
    } catch (err) {
      console.error("Failed to reject payment order", err);
      return res.status(500).json({ error: "Unable to reject order." });
    }
  });

  /* List all entitlements (ACTIVE and REVOKED) for access management. */
  app.get("/api/admin/payments/entitlements", requireAdmin, async (_req, res) => {
    try {
      const entitlementsCol = await getEntitlements();
      if (!entitlementsCol) return res.status(500).json({ error: "Database is not configured." });
      await ensureIndexes();

      const list = await entitlementsCol.find({}).toArray();
      list.sort((a, b) => {
        if ((a.status === "ACTIVE") !== (b.status === "ACTIVE")) return a.status === "ACTIVE" ? -1 : 1;
        return new Date(b.grantedAt || b.revokedAt || 0).getTime() - new Date(a.grantedAt || a.revokedAt || 0).getTime();
      });

      return res.json({
        entitlements: list.map((e) => ({
          id: String(e._id),
          userId: e.userId,
          username: e.username,
          subjectId: e.subjectId,
          subjectName: (subjects.get(e.subjectId) && subjects.get(e.subjectId).name) || e.subjectName || e.subjectId,
          status: e.status,
          source: e.source || "manual_grant",
          orderId: e.orderId || null,
          referenceCode: e.referenceCode || null,
          amountFils: typeof e.amountFils === "number" ? e.amountFils : null,
          amountJod: typeof e.amountFils === "number" ? formatJod(e.amountFils) : null,
          grantedAt: e.grantedAt || null,
          grantedBy: e.grantedBy || null,
          grantReason: e.grantReason || null,
          revokedAt: e.revokedAt || null,
          revokedBy: e.revokedBy || null,
          revokeReason: e.revokeReason || null
        }))
      });
    } catch (err) {
      console.error("Failed to list entitlements", err);
      return res.status(500).json({ error: "Unable to load subject access list." });
    }
  });

  /* Manually grant subject access to a student. */
  app.post("/api/admin/payments/entitlements/grant", requireAdmin, async (req, res) => {
    try {
      const entitlementsCol = await getEntitlements();
      if (!entitlementsCol) return res.status(500).json({ error: "Database is not configured." });
      await ensureIndexes();

      const body = req.body || {};
      const userId = typeof body.userId === "string" ? body.userId.trim() : "";
      const subjectId = typeof body.subjectId === "string" ? body.subjectId.trim() : "";
      const reason = typeof body.reason === "string" ? body.reason.trim().slice(0, 300) || null : null;

      const subject = subjects.get(subjectId);
      if (!subject) return res.status(400).json({ error: "Unknown subject." });

      const accounts = getAccounts();
      const user = accounts ? await accounts.findUser(userId) : null;
      if (!user) return res.status(404).json({ error: "No such account." });

      const now = new Date();
      const actor = cleanAdminActor(req.admin);

      await entitlementsCol.updateOne(
        { userId: String(user._id), subjectId: subject.id },
        {
          $set: {
            userId: String(user._id),
            username: user.username,
            subjectId: subject.id,
            subjectName: subject.name,
            status: "ACTIVE",
            source: "manual_grant",
            orderId: null,
            referenceCode: null,
            amountFils: null,
            grantedAt: now,
            grantedBy: actor,
            grantReason: reason,
            revokedAt: null,
            revokedBy: null,
            revokeReason: null
          }
        },
        { upsert: true }
      );

      await writeAudit({
        action: "ACCESS_GRANTED",
        admin: req.admin,
        userId: String(user._id),
        username: user.username,
        subjectId: subject.id,
        details: { source: "manual_grant", reason }
      });

      await notifyStudent(String(user._id), {
        kind: "access_granted",
        title: `${subject.name} unlocked`,
        text: `An admin granted you full access to ${subject.name} (Lectures 4.1 and above).${reason ? " Note: " + reason : ""}`
      });
      if (accounts && typeof accounts.addFavouriteSubject === "function") {
        await accounts.addFavouriteSubject(String(user._id), subject.id).catch(() => {});
      }

      const entitlement = await entitlementsCol.findOne({ userId: String(user._id), subjectId: subject.id });
      return res.json({ ok: true, entitlement });
    } catch (err) {
      console.error("Failed to grant subject access", err);
      return res.status(500).json({ error: "Unable to grant access." });
    }
  });

  /* Manually revoke subject access from a student (immediately gates Lectures 4.1+ on next request). */
  app.post("/api/admin/payments/entitlements/revoke", requireAdmin, async (req, res) => {
    try {
      const entitlementsCol = await getEntitlements();
      if (!entitlementsCol) return res.status(500).json({ error: "Database is not configured." });
      await ensureIndexes();

      const body = req.body || {};
      const userId = typeof body.userId === "string" ? body.userId.trim() : "";
      const subjectId = typeof body.subjectId === "string" ? body.subjectId.trim() : "";
      const reason = typeof body.reason === "string" ? body.reason.trim().slice(0, 300) || null : null;

      const subject = subjects.get(subjectId);
      if (!subject) return res.status(400).json({ error: "Unknown subject." });

      const existing = await entitlementsCol.findOne({ userId, subjectId: subject.id });
      if (!existing || existing.status !== "ACTIVE") {
        return res.status(404).json({ error: "No active access found for this account and subject." });
      }

      const now = new Date();
      const actor = cleanAdminActor(req.admin);

      await entitlementsCol.updateOne(
        { userId, subjectId: subject.id, status: "ACTIVE" },
        {
          $set: {
            status: "REVOKED",
            revokedAt: now,
            revokedBy: actor,
            revokeReason: reason
          }
        }
      );

      await writeAudit({
        action: "ACCESS_REVOKED",
        admin: req.admin,
        userId,
        username: existing.username,
        subjectId: subject.id,
        orderId: existing.orderId || null,
        referenceCode: existing.referenceCode || null,
        amountFils: typeof existing.amountFils === "number" ? existing.amountFils : null,
        details: { reason }
      });

      await notifyStudent(userId, {
        kind: "access_revoked",
        title: `${subject.name} access revoked`,
        text: `An admin revoked access to ${subject.name} (Lectures 4.1 and above).${reason ? " Reason: " + reason : ""}`
      });

      const updated = await entitlementsCol.findOne({ userId, subjectId: subject.id });
      return res.json({ ok: true, entitlement: updated });
    } catch (err) {
      console.error("Failed to revoke subject access", err);
      return res.status(500).json({ error: "Unable to revoke access." });
    }
  });

  /* Full immutable audit trail of approvals, rejections, discount changes, config changes, grants, revocations. */
  app.get("/api/admin/payments/audit", requireAdmin, async (req, res) => {
    try {
      const auditCol = await getAuditLogs();
      if (!auditCol) return res.status(500).json({ error: "Database is not configured." });
      await ensureIndexes();

      const actionFilter = typeof req.query.action === "string" ? req.query.action.trim().toUpperCase() : "";
      const filter = actionFilter && actionFilter !== "ALL" ? { action: actionFilter } : {};
      const list = await auditCol.find(filter).toArray();
      list.sort((a, b) => new Date(b.at || 0).getTime() - new Date(a.at || 0).getTime());

      return res.json({
        logs: list.slice(0, 250).map((x) => ({
          id: String(x._id),
          at: x.at,
          action: x.action,
          admin: x.admin,
          userId: x.userId || null,
          username: x.username || null,
          subjectId: x.subjectId || null,
          subjectName: x.subjectName || null,
          orderId: x.orderId || null,
          referenceCode: x.referenceCode || null,
          amountFils: typeof x.amountFils === "number" ? x.amountFils : null,
          amountJod: x.amountJod || null,
          details: x.details || null
        }))
      });
    } catch (err) {
      console.error("Failed to load payment audit trail", err);
      return res.status(500).json({ error: "Unable to load audit trail." });
    }
  });

  return {
    getConfig,
    hasEntitlement,
    listActiveEntitlementsForUser,
    getActiveEntitlementsMap,
    subjects
  };
}

/* Dedicated larger body parser ONLY for receipt proof uploads (base64 up to ~4.1 MB for a 3 MB file). */
export const paymentsProofBodyParser = express.json({ limit: "5mb" });
