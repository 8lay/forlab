/* Strikes and bans for attempts to open developer tools, view the source, save, print or take a screenshot.

   The pages report each attempt they catch (POST /api/guard/strike). A signed-in reader's attempt is a strike on
   their account (api/strikes.js). A reader who is not signed in gets strikes in their own browser only (theme.js
   counts them and covers the page after three); their network is never blocked for it, because many students share
   one address. Only the owner blocks a network (the admin page). Blocked addresses are refused by the rest of the
   API, and the pages ask GET /api/guard/status on load and cover themselves while a block lasts.

   Addresses are never stored as they are: each is kept as an HMAC under a key derived from the session secret.

   getCollection: async () => the MongoDB `guard` collection, or null when no database is configured.
   getSecret:     () => the session secret.
   userFromRequest: async (req) => the signed-in user, or null.
   exemptUsers:   () => usernames (lower case) the guard never applies to, e.g. the site owner.
   isListed:      async (user, names) => whether the account is one of those names; server.js pins each name to
                  one account id (api/pins.js), so taking a name after a rename gives nothing.
   accountStrike: optional async (req, kind) => the signed-in reader's account strike ({ scope: "account", strikes,
                  limit, next, accountBlocked, until }), or null when nobody is signed in. A signed-in reader's
                  attempts count on their account (the same count as the admin page and its strikes); a visitor's on
                  their network. */
import crypto from "node:crypto";

import { limiter } from "./security.js";

export const STRIKE_LIMIT = 3;
const MINUTE = 60 * 1000, HOUR = 60 * MINUTE, DAY = 24 * HOUR;
/* first ban, second ban, ... ; the last one repeats */
export const BAN_DURATIONS = [15 * MINUTE, HOUR, 6 * HOUR, DAY, 7 * DAY];
/* strikes that do not lead to a ban are forgotten after a day without a new one */
const STRIKE_MEMORY = DAY;
/* the ban ladder starts again after 30 days without a ban */
const BAN_MEMORY = 30 * DAY;
const KINDS = new Set(["devtools", "source", "save", "print", "screenshot", "printscreen"]);

/* the stored form of an address: an HMAC, so addresses are never kept as they are */
export function ipKey(secret, raw) {
  const k = crypto.createHmac("sha256", secret || "forlab").update("forlab/guard/v1").digest();
  return crypto.createHmac("sha256", k).update(normaliseIp(raw)).digest("base64url");
}

/* Azure's front end can report "1.2.3.4:5678"; IPv4 addresses can also arrive as "::ffff:1.2.3.4". */
export function normaliseIp(raw) {
  let ip = String(raw || "").trim();
  const bracketed = ip.match(/^\[([^\]]+)\](?::\d+)?$/);
  if (bracketed) ip = bracketed[1];
  if (/^\d{1,3}(\.\d{1,3}){3}:\d+$/.test(ip)) ip = ip.slice(0, ip.lastIndexOf(":"));
  if (/^::ffff:\d{1,3}(\.\d{1,3}){3}$/i.test(ip)) ip = ip.slice(7);
  return ip.toLowerCase();
}

export function registerGuardRoutes(app, { getCollection, getSecret, userFromRequest, exemptUsers = () => [], screenshotUsers = () => [], isListed = null, accountStrike = null, onStrike = null, durations = BAN_DURATIONS, limits = {} }) {
  const strikeLimiter = limiter({ windowMs: MINUTE, limit: limits.strike ?? 20 });

  function key(req) {
    return ipKey(getSecret(), req.ip);
  }
  /* Only a block by the owner (on the admin page) blocks a network. Strikes from readers who are not signed in no
     longer do: many students share one address (a university's Wi-Fi, a phone network), and one report, true or
     made up, would have locked all of them out. Blocks that strikes caused before this change are ignored. */
  function isBanned(doc, now) {
    return !!doc && doc.reason !== "strikes" && (!!doc.permanent || doc.bannedUntil > now);
  }

  async function inList(req, listFn) {
    const list = listFn();
    if (!list.length) return false;
    try {
      const user = await userFromRequest(req);
      if (!user) return false;
      return isListed ? !!(await isListed(user, list)) : list.includes(String(user.usernameKey || user.username || "").toLowerCase());
    } catch {
      return false;
    }
  }
  function exempt(req) { return inList(req, exemptUsers); }
  function canScreenshot(req) { return inList(req, screenshotUsers); }

  function view(doc, now) {
    const on = isBanned(doc, now);
    return {
      banned: on,
      until: on && !doc.permanent ? doc.bannedUntil : null,
      permanent: on && !!doc.permanent,
      reason: on ? doc.reason || "strikes" : null,
      strikes: on ? 0 : currentStrikes(doc, now),
      bans: doc ? doc.bans || 0 : 0,
      limit: STRIKE_LIMIT,
      next: nextDuration(doc, now)
    };
  }
  function currentStrikes(doc, now) {
    return doc && doc.lastStrikeAt && now - doc.lastStrikeAt < STRIKE_MEMORY ? doc.strikes || 0 : 0;
  }
  function pastBans(doc, now) {
    return doc && doc.lastBanAt && now - doc.lastBanAt < BAN_MEMORY ? doc.bans || 0 : 0;
  }
  /* how long the next ban would last */
  function nextDuration(doc, now) {
    return durations[Math.min(pastBans(doc, now), durations.length - 1)];
  }

  /* This request's block, or null. Used by the other routes. Fails open if the database is unreachable. */
  async function banOf(req) {
    try {
      const collection = await getCollection();
      if (!collection) return null;
      const now = Date.now();
      const doc = await collection.findOne({ _id: key(req) });
      return isBanned(doc, now) ? view(doc, now) : null;
    } catch (error) {
      console.error("Guard lookup failed", error);
      return null;
    }
  }

  function refuseBanned({ skip = () => false } = {}) {
    return async (req, res, next) => {
      if (req.method === "OPTIONS" || skip(req)) return next();
      const ban = await banOf(req);
      if (!ban || (await exempt(req))) return next();
      return res.status(403).json({
        error: ban.permanent ? "Your network has been blocked from Forlab." : "Access from your network is paused.",
        banned: true, until: ban.until, permanent: ban.permanent, reason: ban.reason
      });
    };
  }

  /* ---- for the owner's admin page; `id` is a stored address (ipKey) */
  async function stateOf(id) {
    const collection = await getCollection();
    if (!collection || !id) return null;
    return view(await collection.findOne({ _id: id }), Date.now());
  }
  async function block(id, { until = 0, permanent = false }) {
    const collection = await getCollection();
    if (!collection) throw new Error("No database");
    const now = Date.now();
    const doc = await collection.findOne({ _id: id });
    const set = { bannedUntil: permanent ? 0 : until, permanent: !!permanent, reason: "admin", strikes: 0, lastBanAt: now, rev: (doc ? doc.rev || 0 : 0) + 1 };
    if (doc) await collection.updateOne({ _id: id }, { $set: set });
    else await collection.insertOne({ _id: id, bans: 0, lastStrikeAt: 0, ...set });
  }
  async function unblock(id) {
    const collection = await getCollection();
    if (!collection) throw new Error("No database");
    const doc = await collection.findOne({ _id: id });
    if (doc) await collection.updateOne({ _id: id }, { $set: { bannedUntil: 0, permanent: false, reason: null, strikes: 0, rev: (doc.rev || 0) + 1 } });
  }

  app.get("/api/guard/status", async (req, res) => {
    try {
      const allowScreenshots = await canScreenshot(req);
      if (await exempt(req)) return res.json({ banned: false, until: null, strikes: 0, limit: STRIKE_LIMIT, exempt: true, allowScreenshots });
      const collection = await getCollection();
      if (!collection) return res.json({ banned: false, until: null, strikes: 0, limit: STRIKE_LIMIT, available: false, allowScreenshots });
      const now = Date.now();
      return res.json({ ...view(await collection.findOne({ _id: key(req) }), now), allowScreenshots });
    } catch (error) {
      console.error("Guard status failed", error);
      return res.status(500).json({ error: "Something went wrong." });
    }
  });

  app.post("/api/guard/strike", strikeLimiter, async (req, res) => {
    try {
      const kind = KINDS.has(req.body && req.body.kind) ? req.body.kind : "devtools";
      const isShot = kind === "screenshot" || kind === "printscreen";
      const allowScreenshots = await canScreenshot(req);
      if (isShot) {
        if (allowScreenshots) return res.json({ banned: false, until: null, strikes: 0, limit: STRIKE_LIMIT, allowScreenshots: true });
      } else if (await exempt(req)) {
        return res.json({ banned: false, until: null, strikes: 0, limit: STRIKE_LIMIT, exempt: true, allowScreenshots });
      }
      const collection = await getCollection();
      if (!collection) return res.json({ banned: false, until: null, strikes: 0, limit: STRIKE_LIMIT, available: false, allowScreenshots });
      if (accountStrike) {
        const out = await accountStrike(req, kind);
        if (out) return res.json(out);
      }
      /* A reader who is not signed in: the strike is counted on their network only as a record for the owner (how
         many today), and never blocks it. Their own browser counts its strikes and covers itself after three
         ("scope: browser", theme.js). */
      const id = key(req);
      for (let attempt = 0; attempt < 5; attempt++) {
        const now = Date.now();
        const doc = await collection.findOne({ _id: id });
        if (isBanned(doc, now)) return res.json(view(doc, now));
        const strikes = currentStrikes(doc, now) + 1;
        const next = { strikes, lastStrikeAt: now, lastKind: kind, rev: (doc ? doc.rev || 0 : 0) + 1 };
        if (!doc) {
          try {
            await collection.insertOne({ _id: id, bans: 0, bannedUntil: 0, permanent: false, reason: null, lastBanAt: 0, ...next });
          } catch (error) {
            if (error && error.code === 11000) continue;
            throw error;
          }
        } else {
          const result = await collection.updateOne({ _id: id, rev: doc.rev || 0 }, { $set: next });
          if (!result.matchedCount) continue;
        }
        /* the admin log: a strike from a reader who was not signed in, and how many came from that network today */
        if (onStrike) { try { onStrike({ id, kind, strikes, until: 0 }); } catch (error) { console.error("Strike callback failed", error); } }
        return res.json({ scope: "browser", banned: false, until: null, limit: STRIKE_LIMIT, allowScreenshots });
      }
      return res.status(409).json({ error: "Please try again." });
    } catch (error) {
      console.error("Guard strike failed", error);
      return res.status(500).json({ error: "Something went wrong." });
    }
  });

  /* forget an address's past: no block, no strikes, and the next block starts again at the first step */
  async function resetHistory(id) {
    const collection = await getCollection();
    if (!collection) throw new Error("No database");
    const doc = await collection.findOne({ _id: id });
    if (doc) await collection.updateOne({ _id: id }, { $set: { bannedUntil: 0, permanent: false, reason: null, strikes: 0, bans: 0, lastBanAt: 0, lastStrikeAt: 0, rev: (doc.rev || 0) + 1 } });
  }

  /* every address that is blocked right now */
  async function listBlocked() {
    const collection = await getCollection();
    if (!collection) return [];
    const now = Date.now();
    const docs = await collection.find({}).toArray();
    return docs.filter((doc) => isBanned(doc, now)).map((doc) => ({ id: doc._id, ...view(doc, now), lastKind: doc.lastKind || null }));
  }

  return { refuseBanned, banOf, keyOf: key, stateOf, block, unblock, listBlocked, resetHistory };
}
