/* User accounts for Forlab: sign-up, sign-in, and a small per-user document that holds
   preferences and learning progress. Mounted by server.js.

   Storage: one document per user in the `users` collection.
     username      as typed (shown in the interface)
     usernameKey   lower-cased, unique
     password      { salt, hash } from scrypt, both base64
     tokenVersion  bumped when the password changes, which signs out every other device
     endedSessions [{ j, until }]: sessions signed out on their own device (a token's id and when it would expire),
                   so a copy of that token stops working too
     data          JSON text: { prefs: {...}, progress: { <subject>: { <key>: {...} } } }
     rev           incremented on every data write (optimistic concurrency)
*/
import crypto from "node:crypto";
import { promisify } from "node:util";
import express from "express";
import { limiter as makeLimiter } from "./security.js";
import { ObjectId } from "mongodb";
import * as Strikes from "./strikes.js";
import { BAN_DURATIONS } from "./guard.js";

const scrypt = promisify(crypto.scrypt);

const TOKEN_LIFETIME_MS = 30 * 24 * 60 * 60 * 1000;
export const AUTH_COOKIE = "forlab_auth";
const MAX_DATA_CHARS = 60000;
const USERNAME_PATTERN = /^[A-Za-z0-9][A-Za-z0-9_.-]{2,23}$/;
const PASSWORD_MIN = 8;
const PASSWORD_MAX = 128;
const KEY_PATTERN = /^[A-Za-z0-9_.:-]{1,40}$/;
const REFERRAL_PATTERN = /^[A-Za-z0-9._:@/-]{1,64}$/;
/* the roles an account can have; a new account is a Student */
export const ROLES = ["admin", "qa", "student"];

function parseCookie(header, name) {
  if (typeof header !== "string" || !header) return null;
  for (const part of header.split(";")) {
    const idx = part.indexOf("=");
    if (idx === -1) continue;
    if (part.slice(0, idx).trim() === name) {
      try { return decodeURIComponent(part.slice(idx + 1).trim()); } catch { return null; }
    }
  }
  return null;
}

function tokenFromRequest(req) {
  const authorization = req.headers.authorization ?? "";
  if (authorization.startsWith("Bearer ")) return authorization.slice("Bearer ".length);
  return parseCookie(req.headers.cookie, AUTH_COOKIE);
}

function authCookieAttrs(req, maxAgeSeconds) {
  const host = String(req.headers.host || "").split(":")[0].toLowerCase();
  const isForlab = /(^|\.)forlab\.me$/.test(host);
  const secure = req.secure || req.headers["x-forwarded-proto"] === "https" || isForlab;
  const parts = [`Path=/`, `Max-Age=${maxAgeSeconds}`, "HttpOnly"];
  if (isForlab) {
    parts.push("Domain=.forlab.me", "SameSite=Lax");
  } else if (secure) {
    parts.push("SameSite=None");
  } else {
    parts.push("SameSite=Lax");
  }
  if (secure) parts.push("Secure");
  return parts.join("; ");
}

function setAuthCookie(req, res, token) {
  const maxAge = Math.floor(TOKEN_LIFETIME_MS / 1000);
  res.append("Set-Cookie", `${AUTH_COOKIE}=${encodeURIComponent(token)}; ${authCookieAttrs(req, maxAge)}`);
}

function clearAuthCookie(req, res) {
  res.append("Set-Cookie", `${AUTH_COOKIE}=; ${authCookieAttrs(req, 0)}`);
}

function cleanReferral(value) {
  if (typeof value !== "string") return null;
  const trimmed = value.trim().slice(0, 64);
  return trimmed && REFERRAL_PATTERN.test(trimmed) ? trimmed : null;
}


function safeEqual(left, right) {
  const a = Buffer.from(left);
  const b = Buffer.from(right);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

function isPlainObject(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

async function hashPassword(password, salt = crypto.randomBytes(16)) {
  const hash = await scrypt(password.normalize("NFKC"), salt, 64);
  return { salt: salt.toString("base64"), hash: hash.toString("base64") };
}

async function verifyPassword(password, stored) {
  if (!stored || typeof stored.salt !== "string" || typeof stored.hash !== "string") {
    return false;
  }
  const candidate = await hashPassword(password, Buffer.from(stored.salt, "base64"));
  return safeEqual(candidate.hash, stored.hash);
}

function parseData(text) {
  try {
    const value = JSON.parse(text || "{}");
    return isPlainObject(value) ? value : {};
  } catch {
    return {};
  }
}

/* Applies a partial update to a user's data and returns { data, conflicts }.
   prefs: replaces the stored preferences.
   progress: { subject: { key: object | null } } replaces or (null) removes single entries,
             and { subject: null } removes a whole subject. Nothing else is touched.
   base: optional { subject: { key: number } }. For those entries the caller says which version it last saw
         (the entry's `at`, or 0 for "none"). If the stored entry is a different version, it is left alone and
         returned in `conflicts`, so that a device holding an older copy cannot overwrite newer work. */
export function mergeData(current, patch, base) {
  const conflicts = {};
  const next = {
    prefs: isPlainObject(current.prefs) ? current.prefs : {},
    progress: isPlainObject(current.progress) ? { ...current.progress } : {}
  };

  if (patch.prefs !== undefined) {
    if (!isPlainObject(patch.prefs)) {
      throw new Error("prefs must be an object");
    }
    next.prefs = patch.prefs;
  }

  if (patch.progress !== undefined) {
    if (!isPlainObject(patch.progress)) {
      throw new Error("progress must be an object");
    }
    for (const [subject, entries] of Object.entries(patch.progress)) {
      if (!KEY_PATTERN.test(subject)) {
        throw new Error("Invalid subject name");
      }
      if (entries === null) {
        delete next.progress[subject];
        continue;
      }
      if (!isPlainObject(entries)) {
        throw new Error("Each subject must be an object or null");
      }
      const merged = isPlainObject(next.progress[subject]) ? { ...next.progress[subject] } : {};
      for (const [key, value] of Object.entries(entries)) {
        if (!KEY_PATTERN.test(key)) {
          throw new Error("Invalid progress key");
        }
        const seen = isPlainObject(base) && isPlainObject(base[subject]) ? base[subject][key] : undefined;
        if (value !== null && !isPlainObject(value)) {
          throw new Error("Each progress entry must be an object or null");
        }
        if (seen !== undefined) {
          const stored = merged[key];
          const storedAt = isPlainObject(stored) ? Number(stored.at) || 0 : 0;
          if (typeof seen !== "number" || storedAt !== seen) {
            (conflicts[subject] ??= {})[key] = isPlainObject(stored) ? stored : null;
            continue;
          }
        }
        if (value === null) {
          delete merged[key];
        } else if (isPlainObject(value)) {
          merged[key] = value;
        } else {
          throw new Error("Each progress entry must be an object or null");
        }
      }
      next.progress[subject] = merged;
    }
  }

  return { data: next, conflicts };
}

/* getUsers: async () => the MongoDB `users` collection, or null when no database is configured.
   getSecret: () => the session secret, or a falsy value when it is not configured. */
/* strikeDurations: how long a strike block lasts, first, second, ... (the last repeats); the same ladder as a
   network's blocks for shortcut attempts (api/guard.js) */
export function registerAccountRoutes(app, { getUsers, getSecret, getSettings = async () => null, ipKeyOf = () => null, limits = {}, strikeDurations = BAN_DURATIONS, perAccountLimiter = null }) {
  /* Two switches on the admin board, each a settings document: "signups" (new accounts) and "signin" (signing in
     and staying signed in). Both are on unless the owner turned them off; each is read at most every 30 seconds,
     and at once on this server when the owner changes it. */
  const switches = { signups: { open: true, at: 0 }, signin: { open: true, at: 0 }, ads: { open: true, at: 0 } };
  async function switchOpen(name) {
    const s = switches[name];
    if (Date.now() - s.at < 30 * 1000) return s.open;
    try {
      const settings = await getSettings();
      const doc = settings ? await settings.findOne({ _id: name }) : null;
      switches[name] = { open: !doc || doc.open !== false, at: Date.now() };
    } catch (error) {
      console.error("Could not read the " + name + " setting", error);
      switches[name] = { open: s.open, at: Date.now() };
    }
    return switches[name].open;
  }
  async function setSwitch(name, open) {
    const settings = await getSettings();
    if (!settings) throw new Error("Settings are not configured");
    await settings.updateOne({ _id: name }, { $set: { open: !!open, changedAt: new Date() } }, { upsert: true });
    switches[name] = { open: !!open, at: Date.now() };
    return switches[name].open;
  }
  const signupsOpen = () => switchOpen("signups");
  const setSignupsOpen = (open) => setSwitch("signups", open);
  const signinOpen = () => switchOpen("signin");
  const setSigninOpen = (open) => setSwitch("signin", open);
  const adsOpen = () => switchOpen("ads");
  const setAdsOpen = (open) => setSwitch("ads", open);
  /* signing in switched off: only admin accounts may be signed in */
  async function paused(user) { return !!user && user.role !== "admin" && !(await signinOpen()); }
  /* the same plain failure for a closed sign-up, a refused sign-in and a paused session; "paused" tells the page to
     sign the reader out for now (their progress and notes stay in the browser and on the account) */
  const PLAIN = "Something went wrong. Please try again later.";

  const limiter = (windowMs, limit, message) => makeLimiter({ windowMs, limit, message });
  /* Password guessing spread over many addresses still hits one account: failed sign-ins are also limited per
     username. Successful sign-ins do not count. server.js passes the same limiter to the admin sign-in, so both
     share one count per username. */
  const accountLimiter = perAccountLimiter || failedSignInLimiter({ limit: limits.perAccount ?? 10 });
  const registerLimiter = limiter(60 * 60 * 1000, limits.register ?? 10, "Too many new accounts from this network. Please try again later.");
  const loginLimiter = limiter(15 * 60 * 1000, limits.login ?? 30, "Too many sign-in attempts. Please try again later.");
  const dataLimiter = limiter(60 * 1000, limits.data ?? 120, "Too many requests. Please slow down.");
  /* "still here" signals: about three a minute per open page, so a whole class on one network fits easily */
  const pingLimiter = limiter(60 * 1000, limits.ping ?? 1200, "Too many requests. Please slow down.");

  /* User tokens are signed with a key derived from the session secret, never with the secret itself,
     so a user token can never be accepted where an admin token is expected. */
  function userKey() {
    return crypto.createHmac("sha256", getSecret()).update("forlab/user-session/v1").digest();
  }

  function createToken(user) {
    const payload = Buffer.from(JSON.stringify({
      id: String(user._id),
      v: user.tokenVersion ?? 0,
      j: crypto.randomBytes(9).toString("base64url"),
      expiresAt: Date.now() + TOKEN_LIFETIME_MS
    })).toString("base64url");
    const signature = crypto.createHmac("sha256", userKey()).update(payload).digest("base64url");
    return `u1.${payload}.${signature}`;
  }

  function readToken(token) {
    if (typeof token !== "string") {
      return null;
    }
    const parts = token.split(".");
    if (parts.length !== 3 || parts[0] !== "u1") {
      return null;
    }
    const expected = crypto.createHmac("sha256", userKey()).update(parts[1]).digest("base64url");
    if (!safeEqual(parts[2], expected)) {
      return null;
    }
    try {
      const data = JSON.parse(Buffer.from(parts[1], "base64url").toString("utf8"));
      if (typeof data.id !== "string" || !ObjectId.isValid(data.id) || !(data.expiresAt > Date.now())) {
        return null;
      }
      return data;
    } catch {
      return null;
    }
  }

  /* a token still names a live session: the password was not changed since, and it was not signed out */
  function liveSession(user, claims) {
    if (!user || (user.tokenVersion ?? 0) !== claims.v) return false;
    return !(claims.j && Array.isArray(user.endedSessions) && user.endedSessions.some((e) => e && e.j === claims.j));
  }

  let indexReady = null;
  async function users() {
    const collection = await getUsers();
    if (collection) {
      indexReady ??= Promise.all([
        collection.createIndex({ usernameKey: 1 }, { unique: true }),
        collection.createIndex({ signupKey: 1 })
      ]).catch((error) => {
        indexReady = null;
        throw error;
      });
      await indexReady;
      seeded ??= seedRoles(collection).catch((error) => { seeded = null; console.error("Could not set the first admin accounts", error); });
      await seeded;
    }
    return collection;
  }
  /* Once: the owner's accounts get the admin role (they can still sign in when sign-ups are off).
     solowarz, and the "omar" account most recently active since 19 November 2026 (Amman time). The settings
     document "roles-seed-1" records who was chosen, so this never runs again; roles can be changed on the admin board. */
  let seeded = null;
  async function seedRoles(collection) {
    const settings = await getSettings();
    if (!settings || await settings.findOne({ _id: "roles-seed-1" })) return;
    const all = await collection.find({}, { projection: { usernameKey: 1, lastSeenAt: 1, role: 1 } }).toArray();
    const since = Date.UTC(2026, 10, 18, 21, 0, 0);
    const picks = [];
    const owner = all.find((u) => u.usernameKey === "solowarz");
    if (owner) picks.push(owner);
    const omar = all.filter((u) => String(u.usernameKey || "").includes("omar") && (u.lastSeenAt || 0) >= since)
      .sort((a, b) => (b.lastSeenAt || 0) - (a.lastSeenAt || 0))[0];
    if (omar) picks.push(omar);
    for (const u of picks) await collection.updateOne({ _id: u._id }, { $set: { role: "admin" } });
    await settings.updateOne({ _id: "roles-seed-1" }, { $set: { admins: picks.map((u) => u.usernameKey), at: new Date() } }, { upsert: true });
    console.log("Admin role given to: " + (picks.map((u) => u.usernameKey).join(", ") || "nobody"));
  }

  /* Wraps a handler: checks configuration, opens the collection, and turns unexpected failures into a 500. */
  function route(handler) {
    return async (req, res) => {
      if (!getSecret()) {
        return res.status(500).json({ error: "Accounts are not configured" });
      }
      try {
        const collection = await users();
        if (!collection) {
          return res.status(500).json({ error: "Accounts are not configured" });
        }
        return await handler(req, res, collection);
      } catch (error) {
        console.error("Account request failed", error);
        return res.status(500).json({ error: "Something went wrong. Please try again." });
      }
    };
  }

  function authed(handler) {
    return route(async (req, res, collection) => {
      const token = tokenFromRequest(req);
      const claims = readToken(token);
      const user = claims ? await collection.findOne({ _id: new ObjectId(claims.id) }) : null;
      if (!liveSession(user, claims)) {
        return res.status(401).json({ error: "Please sign in again" });
      }
      const block = blockOf(user);
      if (block) {
        return refuseBlocked(res, block);
      }
      if (await paused(user)) {
        return res.status(403).json({ error: PLAIN, paused: true });
      }
      return handler(req, res, collection, user);
    });
  }

  /* A per-user seed for the hidden marks in lecture text. Derived from the session secret, so it cannot be guessed
     from a username and nobody can copy another user's marks. */
  function markFor(user) {
    const key = crypto.createHmac("sha256", getSecret()).update("forlab/mark/v1").digest();
    return crypto.createHmac("sha256", key).update(String(user._id)).digest("base64url").slice(0, 16);
  }

  /* A short reference shown on the lecture pages, so a screenshot names its account at a glance. */
  const REF_ALPHABET = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";
  function refFor(user) {
    const key = crypto.createHmac("sha256", getSecret()).update("forlab/ref/v1").digest();
    const bytes = crypto.createHmac("sha256", key).update(String(user._id)).digest();
    let out = "";
    for (let i = 0; i < 8; i++) out += REF_ALPHABET[bytes[i] % 32];
    return out.slice(0, 4) + "-" + out.slice(4);
  }

  /* The account's role. Every new account is a Student; only an admin (on the admin page) can change it. */
  function roleOf(user) { return user && ROLES.includes(user.role) ? user.role : "student"; }

  /* a block placed on the account by the owner, or null */
  function blockOf(user, now = Date.now()) {
    const b = user && user.block;
    return b && (b.permanent || b.until > now) ? { until: b.permanent ? null : b.until, permanent: !!b.permanent, reason: b.reason || "admin" } : null;
  }
  /* A ticket handed to the page that a third strike signed out: with it, that page (and only it) can ask whether
     its account is still blocked, so a block an admin lifts early stops covering the page at once. */
  function blockTicketKey() { return crypto.createHmac("sha256", getSecret()).update("forlab/block-ticket/v1").digest(); }
  function blockTicket(user) {
    if (!getSecret() || !user) return null;
    const id = String(user._id);
    return `b1.${id}.${crypto.createHmac("sha256", blockTicketKey()).update(id).digest("base64url")}`;
  }
  function ticketUserId(ticket) {
    if (!getSecret() || typeof ticket !== "string" || ticket.length > 200) return null;
    const parts = ticket.split(".");
    if (parts.length !== 3 || parts[0] !== "b1" || !ObjectId.isValid(parts[1])) return null;
    const expected = crypto.createHmac("sha256", blockTicketKey()).update(parts[1]).digest("base64url");
    return safeEqual(parts[2], expected) ? parts[1] : null;
  }

  function refuseBlocked(res, block) {
    return res.status(403).json({
      error: block.permanent ? "This account has been blocked." : "This account is blocked for now.",
      accountBlocked: true, until: block.until, permanent: block.permanent, reason: block.reason
    });
  }

  /* ---- who is online: each open page of a signed-in user says "still here" every 25 seconds (POST
     /api/account/ping, theme.js) and "leaving" when it closes. Kept in memory only, per open tab; a user is online
     while any of their tabs has been heard from in the last 90 seconds. */
  const ONLINE_MS = limits.onlineMs ?? 90 * 1000;
  const presence = new Map(); /* user id -> Map(tab id -> last heard) */
  function heard(user, tab, away) {
    const id = String(user._id), now = Date.now();
    const tabs = presence.get(id) || new Map();
    if (away) tabs.delete(tab); else tabs.set(tab, now);
    for (const [t, at] of tabs) if (now - at > ONLINE_MS) tabs.delete(t);
    if (tabs.size) presence.set(id, tabs); else presence.delete(id);
  }
  function onlineInfo(id) {
    const tabs = presence.get(String(id)), now = Date.now();
    let last = 0;
    if (tabs) for (const at of tabs.values()) if (now - at <= ONLINE_MS && at > last) last = at;
    return { online: last > 0, heardAt: last || null };
  }
  /* forget closed tabs that never said goodbye */
  const sweep = setInterval(() => {
    const now = Date.now();
    for (const [id, tabs] of presence) {
      for (const [t, at] of tabs) if (now - at > ONLINE_MS) tabs.delete(t);
      if (!tabs.size) presence.delete(id);
    }
  }, 60 * 1000);
  if (sweep.unref) sweep.unref();

  /* remember the (hashed) network address an account was last used from, so the owner can block it */
  async function touch(collection, user, req) {
    const ipKey = ipKeyOf(req), now = Date.now();
    if (!ipKey || (user.ipKey === ipKey && now - (user.lastSeenAt || 0) < 60 * 60 * 1000)) return;
    try {
      await collection.updateOne({ _id: user._id }, { $set: { ipKey, lastSeenAt: now } });
    } catch (error) {
      console.error("Could not record last use", error);
    }
  }

  function session(user) {
    return {
      token: createToken(user),
      mark: markFor(user),
      ref: refFor(user),
      expiresIn: Math.floor(TOKEN_LIFETIME_MS / 1000),
      username: user.username,
      role: roleOf(user),
      data: parseData(user.data),
      progressResetAt: Number(user.progressResetAt) || 0,
      updatedAt: user.updatedAt ?? null
    };
  }

  function readCredentials(body) {
    const { username, password } = body ?? {};
    if (typeof username !== "string" || typeof password !== "string") {
      return { error: "Username and password are required" };
    }
    return { username: username.trim(), password };
  }

  /* Has an account been created on this network? Only the hashed address an account was created from (signupKey,
     never updated afterwards; ipKey is the last one used) is compared, and only yes or no goes back. The header's
     button says "Create account" until one has, then "Sign in". */
  /* Is the account behind this block ticket still blocked? Only that yes or no (and the block's end) goes back. */
  app.post("/api/account/block-status", dataLimiter, route(async (req, res, collection) => {
    res.set("Cache-Control", "no-store");
    const id = ticketUserId(req.body && req.body.ticket);
    if (!id) return res.status(400).json({ error: "Unknown ticket." });
    const b = blockOf(await collection.findOne({ _id: new ObjectId(id) }, { projection: { block: 1 } }));
    return res.json(b ? { blocked: true, until: b.until, permanent: b.permanent } : { blocked: false });
  }));

  app.get("/api/account/known", dataLimiter, route(async (req, res, collection) => {
    const key = ipKeyOf(req);
    const known = !!(key && await collection.findOne({ signupKey: key }, { projection: { _id: 1 } }));
    res.set("Cache-Control", "no-store");
    return res.json({ known });
  }));

  app.post("/api/account/register", registerLimiter, route(async (req, res, collection) => {
    /* closed by the owner: a plain failure, with nothing that says sign-ups are off */
    /* closed by the owner (new accounts, or signing in: a new account is signed in at once) */
    if (!(await signupsOpen()) || !(await signinOpen())) {
      return res.status(503).json({ error: PLAIN });
    }
    const credentials = readCredentials(req.body);
    if (credentials.error) {
      return res.status(400).json({ error: credentials.error });
    }
    if (!USERNAME_PATTERN.test(credentials.username)) {
      return res.status(400).json({ error: "Username must be 3 to 24 characters: letters, numbers, dot, dash or underscore, starting with a letter or number" });
    }
    if (credentials.password.length < PASSWORD_MIN || credentials.password.length > PASSWORD_MAX) {
      return res.status(400).json({ error: `Password must be ${PASSWORD_MIN} to ${PASSWORD_MAX} characters` });
    }

    let initial;
    try {
      initial = mergeData({}, isPlainObject(req.body.data) ? req.body.data : {}).data;
    } catch (error) {
      return res.status(400).json({ error: error.message });
    }
    const text = JSON.stringify(initial);
    if (text.length > MAX_DATA_CHARS) {
      return res.status(413).json({ error: "Too much data to save" });
    }

    const now = new Date();
    const referral = cleanReferral(req.body && req.body.referral);
    const user = {
      username: credentials.username,
      usernameKey: credentials.username.toLowerCase(),
      password: await hashPassword(credentials.password),
      tokenVersion: 0,
      data: text,
      rev: 0,
      createdAt: now,
      updatedAt: now,
      ipKey: ipKeyOf(req),
      signupKey: ipKeyOf(req),
      role: "student",
      lastSeenAt: Date.now(),
      ...(referral ? { referral } : {})
    };

    try {
      const result = await collection.insertOne(user);
      user._id = result.insertedId;
    } catch (error) {
      if (error && error.code === 11000) {
        return res.status(409).json({ error: "That username is already taken" });
      }
      throw error;
    }

    const out = session(user);
    setAuthCookie(req, res, out.token);
    return res.status(201).json(out);
  }));

  app.post("/api/account/login", loginLimiter, accountLimiter, route(async (req, res, collection) => {
    const credentials = readCredentials(req.body);
    if (credentials.error) {
      return res.status(400).json({ error: credentials.error });
    }
    const user = credentials.username.length <= 24
        ? await collection.findOne({ usernameKey: credentials.username.toLowerCase() })
        : null;
    /* Always run the hash, so a missing user takes as long as a wrong password. */
    const valid = user
        ? await verifyPassword(credentials.password.slice(0, PASSWORD_MAX), user.password)
        : (await hashPassword(credentials.password.slice(0, PASSWORD_MAX)), false);
    /* sign-ups switched off: only admin accounts sign in; everyone else, whether the account exists or not and
       whatever the password, gets the same plain failure as a closed sign-up */
    if (!(await signinOpen()) && !(valid && user.role === "admin")) {
      return res.status(503).json({ error: PLAIN });
    }
    if (!valid) {
      return res.status(401).json({ error: "Wrong username or password" });
    }
    const block = blockOf(user);
    if (block) {
      return refuseBlocked(res, block);
    }
    await touch(collection, user, req);
    const out = session(user);
    setAuthCookie(req, res, out.token);
    return res.json(out);
  }));

  /* Signing out ends this session on the server too, so a copy of its token (taken from the browser) stops working.
     Other devices stay signed in. Tokens from before this change have no id; they still expire after 30 days. */
  app.post("/api/account/logout", async (req, res) => {
    clearAuthCookie(req, res);
    try {
      const claims = getSecret() ? readToken(tokenFromRequest(req)) : null;
      const collection = claims && claims.j ? await users() : null;
      const user = collection ? await collection.findOne({ _id: new ObjectId(claims.id) }) : null;
      if (liveSession(user, claims)) {
        const now = Date.now();
        const kept = (Array.isArray(user.endedSessions) ? user.endedSessions : []).filter((e) => e && e.until > now);
        const endedSessions = [...kept, { j: claims.j, until: claims.expiresAt }].slice(-100);
        await collection.updateOne({ _id: user._id }, { $set: { endedSessions } });
      }
    } catch (error) {
      console.error("Could not end the session", error);
    }
    return res.json({ ok: true });
  });

  /* body: { tab: "<random id of the open page>", away: true when the page is closing } */
  app.post("/api/account/ping", pingLimiter, authed(async (req, res, collection, user) => {
    const tab = req.body && typeof req.body.tab === "string" && /^[A-Za-z0-9_-]{6,40}$/.test(req.body.tab) ? req.body.tab : null;
    if (!tab) return res.status(400).json({ error: "Missing tab" });
    heard(user, tab, req.body.away === true);
    await touch(collection, user, req);
    if (req.body.away === true) return res.status(204).end();
    /* notices the reader has not been shown yet (within the 30-day / 5-notice user window) */
    const now = Date.now();
    const view = Strikes.noticesView(Strikes.stateOf(user), { now });
    const visibleIds = new Set(view.map((n) => n.id));
    const fresh = (user.notices || []).filter((n) => !n.delivered && visibleIds.has(n.id));
    return res.json({ unread: view.filter((n) => !n.read).length, notices: Strikes.noticesView({ notices: fresh }, { now }) });
  }));

  /* the reader's inbox: newest 5 notices from the last 30 days (full history stays in DB for admin) */
  app.get("/api/account/notices", dataLimiter, authed(async (req, res, collection, user) => {
    const view = Strikes.noticesView(Strikes.stateOf(user));
    return res.json({ notices: view, unread: view.filter((n) => !n.read).length, strikes: Strikes.activeCount(Strikes.stateOf(user).record), limit: Strikes.STRIKE_LIMIT, maxNotices: Strikes.USER_NOTICE_LIMIT, retentionDays: 30 });
  }));
  app.post("/api/account/notices/shown", dataLimiter, authed(async (req, res, collection, user) => {
    const ids = Array.isArray(req.body && req.body.ids) ? req.body.ids.filter((id) => typeof id === "string").slice(0, 50) : [];
    if (!ids.length) return res.status(400).json({ error: "Send the ids that were shown" });
    await change(user._id, (state) => { for (const n of state.notices) if (ids.includes(n.id)) n.delivered = true; });
    return res.status(204).end();
  }));
  app.post("/api/account/notices/read", dataLimiter, authed(async (req, res, collection, user) => {
    await change(user._id, (state) => { for (const n of state.notices) { n.read = true; n.delivered = true; } });
    return res.json({ unread: 0 });
  }));

  const XP_RANKS = [
    [20, "Lab Legend"], [16, "Forlab Grandmaster"], [13, "Systems Virtuoso"],
    [10, "Algorithm Architect"], [7, "Circuit Crafter"], [5, "Logic Builder"],
    [3, "Bit Explorer"], [1, "Curious Spark"]
  ];
  function xpLevelOf(totalXp) {
    let xp = Math.max(0, Math.floor(Number(totalXp) || 0)), lvl = 1, rem = xp;
    while (rem >= 100 + (lvl - 1) * 60) { rem -= 100 + (lvl - 1) * 60; lvl++; }
    let title = "Curious Spark";
    for (const [minLvl, name] of XP_RANKS) { if (lvl >= minLvl) { title = name; break; } }
    return { level: lvl, title };
  }

  /* XP is counted by the pages, so a reader could save any number. The leaderboard counts each item up to XP_ITEM_MAX
     (the pages give at most 160 for one item), at most XP_DAY_MAX a day, and nothing dated more than a day ahead.
     The saved progress itself is not changed. */
  const XP_ITEM_MAX = 250, XP_DAY_MAX = 6000;
  function countedXp(items, cut, monthStart, now = Date.now()) {
    let totalXp = 0, monthlyXp = 0;
    const perDay = new Map();
    for (const it of Object.values(items)) {
      const at = Number(it && it.at);
      if (!it || !(at > cut) || at > now + 86400000 || !(Number(it.v) > 0)) continue;
      const day = new Date(at).toISOString().slice(0, 10), used = perDay.get(day) || 0;
      const v = Math.min(Math.floor(Number(it.v)), XP_ITEM_MAX, XP_DAY_MAX - used);
      if (v <= 0) continue;
      perDay.set(day, used + v);
      totalXp += v;
      if (at >= monthStart) monthlyXp += v;
    }
    return { totalXp, monthlyXp };
  }

  app.get(["/api/leaderboard", "/api/account/leaderboard"], dataLimiter, async (req, res) => {
    try {
      const now = new Date();
      const monthStart = new Date(now.getFullYear(), now.getMonth(), 1).getTime();
      const nextMonthStart = new Date(now.getFullYear(), now.getMonth() + 1, 1).getTime();
      const monthLabel = now.toLocaleDateString("en-US", { month: "long", year: "numeric" });
      const monthKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
      const todayKey = now.toISOString().slice(0, 10);
      const ydayKey = new Date(now.getTime() - 86400000).toISOString().slice(0, 10);

      const collection = await users();
      const viewer = await userFromRequest(req);
      const list = collection
        ? await collection.find({}, { projection: { username: 1, data: 1, progressResetAt: 1, block: 1 } }).toArray()
        : [];

      const entries = [];
      for (const u of list) {
        if (!u || typeof u.username !== "string" || blockOf(u)) continue;
        const parsed = parseData(u.data);
        const efc = (parsed.progress && isPlainObject(parsed.progress.efc)) ? parsed.progress.efc : {};
        const xpRec = isPlainObject(efc.xp) ? efc.xp : {};
        const cut = Math.max(Number(u.progressResetAt) || 0, Number(xpRec.resetAt) || 0);
        const items = isPlainObject(xpRec.items) ? xpRec.items : {};
        const { totalXp, monthlyXp } = countedXp(items, cut, monthStart);
        const { level, title } = xpLevelOf(totalXp);
        const ld = typeof xpRec.lastDay === "string" ? xpRec.lastDay : "";
        const streak = (ld === todayKey || ld === ydayKey) ? Math.max(0, Math.floor(Number(xpRec.streak) || 0)) : 0;
        if (monthlyXp > 0 || totalXp > 0 || (viewer && u.username === viewer.username)) {
          entries.push({ username: u.username, monthlyXp, totalXp, level, title, streak });
        }
      }

      entries.sort((a, b) => (b.monthlyXp - a.monthlyXp) || (b.totalXp - a.totalXp) || (b.streak - a.streak) || a.username.localeCompare(b.username));
      const ranked = entries.map((e, i) => ({ rank: i + 1, ...e }));
      const me = viewer ? (ranked.find((e) => e.username === viewer.username) || null) : null;

      return res.json({
        month: monthLabel,
        monthKey,
        endsAt: nextMonthStart,
        leaders: ranked.filter((e) => e.monthlyXp > 0 || e.totalXp > 0).slice(0, 50),
        me
      });
    } catch (error) {
      console.error("Leaderboard request failed", error);
      return res.status(500).json({ error: "Something went wrong." });
    }
  });

  app.get("/api/account", dataLimiter, authed(async (req, res, collection, user) => {
    await touch(collection, user, req);
    return res.json({ username: user.username, role: roleOf(user), mark: markFor(user), ref: refFor(user), data: parseData(user.data), progressResetAt: Number(user.progressResetAt) || 0, updatedAt: user.updatedAt ?? null });
  }));

  app.put("/api/account/data", dataLimiter, authed(async (req, res, collection, user) => {
    const patch = req.body;
    if (!isPlainObject(patch) || (patch.prefs === undefined && patch.progress === undefined)) {
      return res.status(400).json({ error: "Send prefs, progress, or both" });
    }

    /* Read, merge and write back; retry if another device saved in between. */
    let current = user;
    for (let attempt = 0; attempt < 4; attempt++) {
      let merged;
      let conflicts;
      try {
        ({ data: merged, conflicts } = mergeData(parseData(current.data), patch, patch.base));
      } catch (error) {
        return res.status(400).json({ error: error.message });
      }
      const text = JSON.stringify(merged);
      if (text.length > MAX_DATA_CHARS) {
        return res.status(413).json({ error: "Too much data to save" });
      }
      const updatedAt = new Date();
      const result = await collection.updateOne(
          { _id: current._id, rev: current.rev ?? 0 },
          { $set: { data: text, updatedAt, rev: (current.rev ?? 0) + 1 } }
      );
      if (result.matchedCount === 1) {
        return res.json({ data: merged, conflicts, updatedAt });
      }
      current = await collection.findOne({ _id: user._id });
      if (!current) {
        return res.status(401).json({ error: "Please sign in again" });
      }
    }
    return res.status(409).json({ error: "Your data changed on another device. Please try again." });
  }));

  app.post("/api/account/username", loginLimiter, authed(async (req, res, collection, user) => {
    const raw = req.body && typeof req.body.username === "string" ? req.body.username.trim() : "";
    if (!USERNAME_PATTERN.test(raw)) {
      return res.status(400).json({ error: "Username must be 3–24 characters (letters, numbers, . _ -), starting with a letter or number" });
    }
    const nextKey = raw.toLowerCase();
    if (raw === user.username) {
      return res.json({ username: user.username, unchanged: true });
    }
    if (nextKey !== user.usernameKey) {
      const taken = await collection.findOne({ usernameKey: nextKey });
      if (taken && String(taken._id) !== String(user._id)) {
        return res.status(409).json({ error: "That username is already taken" });
      }
    }
    try {
      await collection.updateOne(
        { _id: user._id },
        { $set: { username: raw, usernameKey: nextKey, updatedAt: new Date() } }
      );
    } catch (error) {
      if (error && error.code === 11000) {
        return res.status(409).json({ error: "That username is already taken" });
      }
      throw error;
    }
    return res.json({ username: raw });
  }));

  app.post("/api/account/password", loginLimiter, authed(async (req, res, collection, user) => {
    const { currentPassword, newPassword } = req.body ?? {};
    if (typeof currentPassword !== "string" || typeof newPassword !== "string") {
      return res.status(400).json({ error: "Current and new password are required" });
    }
    if (newPassword.length < PASSWORD_MIN || newPassword.length > PASSWORD_MAX) {
      return res.status(400).json({ error: `Password must be ${PASSWORD_MIN} to ${PASSWORD_MAX} characters` });
    }
    if (!(await verifyPassword(currentPassword.slice(0, PASSWORD_MAX), user.password))) {
      return res.status(401).json({ error: "Current password is wrong" });
    }
    const tokenVersion = (user.tokenVersion ?? 0) + 1;
    await collection.updateOne(
        { _id: user._id },
        { $set: { password: await hashPassword(newPassword), tokenVersion, updatedAt: new Date() } }
    );
    const out = session({ ...user, tokenVersion });
    setAuthCookie(req, res, out.token);
    return res.json(out);
  }));

  app.delete("/api/account", loginLimiter, authed(async (req, res, collection, user) => {
    const { password } = req.body ?? {};
    if (typeof password !== "string" || !(await verifyPassword(password.slice(0, PASSWORD_MAX), user.password))) {
      return res.status(401).json({ error: "Password is wrong" });
    }
    await collection.deleteOne({ _id: user._id });
    clearAuthCookie(req, res);
    return res.json({ deleted: true });
  }));

  /* the signed-in user behind a request, or null; used by other routes */
  async function userFromRequest(req) {
    if (!getSecret()) return null;
    const claims = readToken(tokenFromRequest(req));
    if (!claims) return null;
    const collection = await users();
    const user = collection ? await collection.findOne({ _id: new ObjectId(claims.id) }) : null;
    if (!liveSession(user, claims) || blockOf(user) || await paused(user)) return null;
    return user;
  }

  /* every account's mark seed, for tracing a leaked screenshot (owner only) */
  async function allMarks() {
    if (!getSecret()) return [];
    const collection = await users();
    if (!collection) return [];
    const list = await collection.find({}, { projection: { username: 1 } }).toArray();
    return list.map((user) => ({ username: user.username, mark: markFor(user) }));
  }

  /* ---- for the owner's admin page */
  async function listUsers() {
    if (!getSecret()) return [];
    const collection = await users();
    if (!collection) return [];
    const list = await collection.find({}, { projection: { username: 1, createdAt: 1, lastSeenAt: 1, ipKey: 1, block: 1, role: 1, referral: 1, strikes: 1, strikeLog: 1, strikeRecord: 1, strikeBlocks: 1, infractions: 1 } }).toArray();
    /* online first, then newest activity first */
    const lastOf = (u) => Math.max(u.lastSeenAt || 0, onlineInfo(u._id).heardAt || 0);
    list.sort((a, b) => (onlineInfo(b._id).online - onlineInfo(a._id).online) || (lastOf(b) - lastOf(a)));
    return list.map((user) => ({
      id: String(user._id),
      username: user.username,
      ref: refFor(user),
      mark: markFor(user),
      referral: user.referral ?? null,
      createdAt: user.createdAt ?? null,
      lastSeenAt: Math.max(user.lastSeenAt || 0, onlineInfo(user._id).heardAt || 0) || null,
      online: onlineInfo(user._id).online,
      ipKey: user.ipKey ?? null,
      block: blockOf(user),
      role: roleOf(user),
      admin: roleOf(user) === "admin",
      ...strikeSummary(user),
      infractions: user.infractions ? { count: user.infractions.count || 0, lastKind: user.infractions.lastKind || null, lastAt: user.infractions.lastAt || null } : { count: 0, lastKind: null, lastAt: null }
    }));
  }
  /* The admin page's sign-in form: a Forlab account with the Admin role, by its own username and password. Returns
     the account, or null for anyone else (no such account, wrong password, not an admin, or blocked). The hash
     always runs, so a missing account takes as long as a wrong password. */
  async function adminByPassword(username, password) {
    const credentials = readCredentials({ username, password });
    if (credentials.error) return null;
    const collection = await users();
    const user = collection && credentials.username.length <= 24
        ? await collection.findOne({ usernameKey: credentials.username.toLowerCase() })
        : null;
    const valid = user
        ? await verifyPassword(credentials.password.slice(0, PASSWORD_MAX), user.password)
        : (await hashPassword(credentials.password.slice(0, PASSWORD_MAX)), false);
    if (!valid || roleOf(user) !== "admin" || blockOf(user)) return null;
    return user;
  }
  async function findUser(id) {
    const collection = await users();
    if (!collection || !ObjectId.isValid(id)) return null;
    return collection.findOne({ _id: new ObjectId(id) });
  }
  async function setRole(id, role) {
    if (!ROLES.includes(role)) throw new Error("Unknown role");
    const collection = await users();
    const user = await findUser(id);
    if (!user) return null;
    await collection.updateOne({ _id: user._id }, { $set: { role } });
    return user;
  }
  async function setAdmin(id, admin) { return setRole(id, admin ? "admin" : "student"); }

  /* ---- strikes, blocks and notices (api/strikes.js). Each change reads the account, changes its strike state and
     writes it back only if nothing else changed it meanwhile (modRev); otherwise it reads it again. */
  async function change(id, fn) {
    const collection = await users();
    const _id = typeof id === "string" ? (ObjectId.isValid(id) ? new ObjectId(id) : null) : id;
    if (!collection || !_id) return null;
    for (let attempt = 0; attempt < 6; attempt++) {
      const user = await collection.findOne({ _id });
      if (!user) return null;
      const state = Strikes.stateOf(user);
      const out = fn(state, user) || {};
      if (out.error) return { out, user, state };
      const fields = Strikes.fieldsOf(state);
      /* the session version only when this change ends the sessions, so a password change meanwhile is kept */
      if (fields.tokenVersion === (user.tokenVersion ?? 0)) delete fields.tokenVersion;
      const result = await collection.updateOne({ _id, modRev: user.modRev ?? null }, { $set: { ...fields, modRev: (user.modRev || 0) + 1 } });
      if (result.matchedCount) {
        if (fields.tokenVersion !== undefined) presence.delete(String(_id)); /* signed out everywhere: not online */
        return { out, user, state };
      }
    }
    throw new Error("The account is busy. Please try again.");
  }
  function strikeSummary(user) {
    const state = Strikes.stateOf(user);
    return {
      strikes: Strikes.activeCount(state.record),
      strikeLimit: Strikes.STRIKE_LIMIT,
      strikeNext: Strikes.nextLength(state, strikeDurations),
      strikeRecord: Strikes.recordView(state)
    };
  }
  /* a strike from an admin, with an optional reason */
  async function addStrike(id, reason) {
    const r = await change(id, (state) => Strikes.addStrike(state, { source: "admin", reason }, { durations: strikeDurations }));
    return r && r.out;
  }
  /* a blocked shortcut on a page while signed in: the account's strike (the same count the admin page shows).
     Returns what the page shows: the count, and whether the account is now blocked. */
  /* onAdded(result, user): called once the strike is stored (the admin log) */
  async function shortcutStrike(user, kind, onAdded = null) {
    const r = await change(user._id, (state) => Strikes.addStrike(state, { source: "shortcut", kind, weight: kind === "printscreen" ? Strikes.STRIKE_LIMIT : 1 }, { durations: strikeDurations }));
    if (!r) return null;
    if (!r.out.error && onAdded) { try { onAdded(r.out, r.user); } catch (error) { console.error("Strike callback failed", error); } }
    if (r.out.error) {
      const b = blockOf(r.user);
      return b ? { scope: "account", banned: false, accountBlocked: true, ticket: blockTicket(r.user), until: b.until, permanent: b.permanent, reason: b.reason, strikes: Strikes.STRIKE_LIMIT, limit: Strikes.STRIKE_LIMIT } : null;
    }
    const o = r.out;
    return o.block
      ? { scope: "account", banned: false, accountBlocked: true, ticket: blockTicket(r.user), until: o.block.until, permanent: false, reason: "strikes", strikes: o.strikes, limit: o.limit, next: o.next }
      : { scope: "account", banned: false, strikes: o.strikes, limit: o.limit, next: o.next };
  }
  async function revokeStrike(id, strikeId) {
    const r = await change(id, (state) => Strikes.revokeStrike(state, strikeId));
    return r && r.out;
  }
  async function clearStrikes(id) {
    const r = await change(id, (state) => Strikes.clearStrikes(state));
    return r && r.out;
  }
  async function clearStrikeHistory(id) {
    const r = await change(id, (state) => Strikes.clearHistory(state));
    return r && r.out;
  }
  /* an attempt on the admin page by an admin account: logged on the account, never a strike */
  async function noteInfraction(user, kind) {
    try {
      const collection = await users();
      if (!collection || !user) return;
      const fresh = await collection.findOne({ _id: user._id }, { projection: { infractions: 1 } });
      const count = ((fresh && fresh.infractions && fresh.infractions.count) || 0) + 1;
      await collection.updateOne({ _id: user._id }, { $set: { infractions: { count, lastKind: kind, lastAt: Date.now() } } });
    } catch (error) {
      console.error("Could not record the attempt on the account", error);
    }
  }
  /* an admin's block or ban: signs the account out everywhere and uses up its strikes */
  async function blockUser(id, { until = 0, permanent = false }) {
    const r = await change(id, (state) => { Strikes.adminBlock(state, { until, permanent }); });
    return r && r.user;
  }
  async function unblockUser(id) {
    const r = await change(id, (state) => { Strikes.adminUnblock(state); });
    return r && r.user;
  }
  async function addNotice(id, { kind = "notice", title, text }) {
    const r = await change(id, (state) => {
      state.notices.push({
        id: crypto.randomBytes(6).toString("base64url"),
        at: Date.now(),
        kind,
        title: String(title || "Notice").slice(0, 140),
        text: String(text || "").slice(0, 500),
        strikes: null,
        limit: Strikes.STRIKE_LIMIT,
        read: false,
        delivered: false
      });
    });
    return !!(r && r.user);
  }

  async function resetUserProgress(id) {
    const collection = await users();
    const user = await findUser(id);
    if (!collection || !user) return null;
    const now = Date.now();
    const cur = parseData(user.data);
    const cleaned = JSON.stringify({ prefs: cur.prefs || {}, progress: {} });
    await collection.updateOne(
      { _id: user._id },
      { $set: { data: cleaned, progressResetAt: now, updatedAt: new Date(now), rev: (user.rev ?? 0) + 1 } }
    );
    return { username: user.username, progressResetAt: now };
  }

  async function resetAllProgress() {
    const collection = await users();
    if (!collection) return { resetCount: 0, progressResetAt: Date.now() };
    const now = Date.now();
    const all = await collection.find({}, { projection: { _id: 1, data: 1, rev: 1 } }).toArray();
    let resetCount = 0;
    for (const u of all) {
      const cur = parseData(u.data);
      const cleaned = JSON.stringify({ prefs: cur.prefs || {}, progress: {} });
      await collection.updateOne(
        { _id: u._id },
        { $set: { data: cleaned, progressResetAt: now, updatedAt: new Date(now), rev: (u.rev ?? 0) + 1 } }
      );
      resetCount++;
    }
    return { resetCount, progressResetAt: now };
  }

  async function addFavouriteSubject(id, subjectId) {
    if (!subjectId || typeof subjectId !== "string") return false;
    const collection = await users();
    const user = await findUser(id);
    if (!collection || !user) return false;
    const cur = parseData(user.data);
    const prefs = isPlainObject(cur.prefs) ? { ...cur.prefs } : {};
    const pages = isPlainObject(prefs.pages) ? { ...prefs.pages } : {};
    const favs = Array.isArray(pages.favSubjects) ? pages.favSubjects.slice() : [];
    if (!favs.includes(subjectId)) {
      favs.push(subjectId);
      pages.favSubjects = favs;
      prefs.pages = pages;
      const nextData = JSON.stringify({ prefs, progress: isPlainObject(cur.progress) ? cur.progress : {} });
      await collection.updateOne(
        { _id: user._id },
        { $set: { data: nextData, updatedAt: new Date(), rev: (user.rev ?? 0) + 1 } }
      );
    }
    return true;
  }

  /* the request carries a sign-in token with a right signature that has not expired (no database read): checked
     before a large body is read (security.js signedInFirst) */
  const hasSignedToken = (req) => !!(getSecret() && readToken(tokenFromRequest(req)));

  return { userFromRequest, hasSignedToken, allMarks, listUsers, findUser, adminByPassword, blockUser, unblockUser, resetUserProgress, resetAllProgress, addFavouriteSubject, signupsOpen, setSignupsOpen, signinOpen, setSigninOpen, adsOpen, setAdsOpen, setAdmin, setRole, roleOf, addStrike, shortcutStrike, revokeStrike, clearStrikes, clearStrikeHistory, noteInfraction, addNotice };
}

/* Failed sign-ins per username, whichever network they come from (successful ones do not count). */
export function failedSignInLimiter({ limit = 10, windowMs = 15 * 60 * 1000 } = {}) {
  return makeLimiter({
    windowMs,
    limit,
    message: "Too many failed sign-ins for this account. Please wait 15 minutes and try again.",
    skipSuccessfulRequests: true,
    keyGenerator: (req) => "user:" + String((req.body && req.body.username) || "").trim().toLowerCase().slice(0, 40)
  });
}

export const accountBodyParser = express.json({ limit: "100kb" });
