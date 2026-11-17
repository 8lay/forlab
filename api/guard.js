/* Strikes and bans for attempts to open developer tools, view the source, save, print or take a screenshot.

   The pages report each attempt they catch (POST /api/guard/strike). Three strikes from one network address
   ban that address, and every further ban lasts longer than the one before. Banned addresses are refused by the
   rest of the API, and the pages ask GET /api/guard/status on load and cover themselves while a ban lasts.

   Addresses are never stored as they are: each is kept as an HMAC under a key derived from the session secret.

   getCollection: async () => the MongoDB `guard` collection, or null when no database is configured.
   getSecret:     () => the session secret.
   userFromRequest: async (req) => the signed-in user, or null.
   exemptUsers:   () => usernames (lower case) the guard never applies to, e.g. the site owner. */
import crypto from "node:crypto";
import rateLimit from "express-rate-limit";

export const STRIKE_LIMIT = 3;
const MINUTE = 60 * 1000, HOUR = 60 * MINUTE, DAY = 24 * HOUR;
/* first ban, second ban, ... ; the last one repeats */
export const BAN_DURATIONS = [15 * MINUTE, HOUR, 6 * HOUR, DAY, 7 * DAY];
/* strikes that do not lead to a ban are forgotten after a day without a new one */
const STRIKE_MEMORY = DAY;
/* the ban ladder starts again after 30 days without a ban */
const BAN_MEMORY = 30 * DAY;
const KINDS = new Set(["devtools", "source", "save", "print", "screenshot"]);

/* Azure's front end can report "1.2.3.4:5678"; IPv4 addresses can also arrive as "::ffff:1.2.3.4". */
export function normaliseIp(raw) {
  let ip = String(raw || "").trim();
  const bracketed = ip.match(/^\[([^\]]+)\](?::\d+)?$/);
  if (bracketed) ip = bracketed[1];
  if (/^\d{1,3}(\.\d{1,3}){3}:\d+$/.test(ip)) ip = ip.slice(0, ip.lastIndexOf(":"));
  if (/^::ffff:\d{1,3}(\.\d{1,3}){3}$/i.test(ip)) ip = ip.slice(7);
  return ip.toLowerCase();
}

export function registerGuardRoutes(app, { getCollection, getSecret, userFromRequest, exemptUsers = () => [], durations = BAN_DURATIONS, limits = {} }) {
  const strikeLimiter = rateLimit({
    windowMs: MINUTE,
    limit: limits.strike ?? 20,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    message: { error: "Too many requests." }
  });

  function key(req) {
    const secret = getSecret() || "forlab";
    const k = crypto.createHmac("sha256", secret).update("forlab/guard/v1").digest();
    return crypto.createHmac("sha256", k).update(normaliseIp(req.ip)).digest("base64url");
  }

  async function exempt(req) {
    const list = exemptUsers();
    if (!list.length) return false;
    try {
      const user = await userFromRequest(req);
      return !!user && list.includes(String(user.usernameKey || user.username || "").toLowerCase());
    } catch {
      return false;
    }
  }

  function view(doc, now) {
    const until = doc && doc.bannedUntil > now ? doc.bannedUntil : null;
    return {
      banned: !!until,
      until,
      strikes: until ? 0 : currentStrikes(doc, now),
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

  /* Is this request's address banned? Used by the other routes. Fails open if the database is unreachable. */
  async function bannedUntil(req) {
    try {
      const collection = await getCollection();
      if (!collection) return null;
      const doc = await collection.findOne({ _id: key(req) });
      return doc && doc.bannedUntil > Date.now() ? doc.bannedUntil : null;
    } catch (error) {
      console.error("Guard lookup failed", error);
      return null;
    }
  }

  function refuseBanned({ skip = () => false } = {}) {
    return async (req, res, next) => {
      if (req.method === "OPTIONS" || skip(req)) return next();
      const until = await bannedUntil(req);
      if (!until || (await exempt(req))) return next();
      return res.status(403).json({ error: "Access from your network is paused.", banned: true, until });
    };
  }

  app.get("/api/guard/status", async (req, res) => {
    try {
      if (await exempt(req)) return res.json({ banned: false, until: null, strikes: 0, limit: STRIKE_LIMIT, exempt: true });
      const collection = await getCollection();
      if (!collection) return res.json({ banned: false, until: null, strikes: 0, limit: STRIKE_LIMIT, available: false });
      const now = Date.now();
      return res.json(view(await collection.findOne({ _id: key(req) }), now));
    } catch (error) {
      console.error("Guard status failed", error);
      return res.status(500).json({ error: "Something went wrong." });
    }
  });

  app.post("/api/guard/strike", strikeLimiter, async (req, res) => {
    try {
      if (await exempt(req)) return res.json({ banned: false, until: null, strikes: 0, limit: STRIKE_LIMIT, exempt: true });
      const collection = await getCollection();
      if (!collection) return res.json({ banned: false, until: null, strikes: 0, limit: STRIKE_LIMIT, available: false });
      const kind = KINDS.has(req.body && req.body.kind) ? req.body.kind : "devtools";
      const id = key(req);
      /* a read, then a conditional write; a lost race is retried so two strikes never count as one */
      for (let attempt = 0; attempt < 5; attempt++) {
        const now = Date.now();
        const doc = await collection.findOne({ _id: id });
        if (doc && doc.bannedUntil > now) return res.json(view(doc, now));
        const strikes = currentStrikes(doc, now) + 1;
        const next = { strikes, lastStrikeAt: now, lastKind: kind, bans: pastBans(doc, now), bannedUntil: 0, lastBanAt: doc ? doc.lastBanAt || 0 : 0, rev: (doc ? doc.rev || 0 : 0) + 1 };
        if (strikes >= STRIKE_LIMIT) {
          next.bannedUntil = now + nextDuration(doc, now);
          next.bans += 1;
          next.lastBanAt = now;
          next.strikes = 0;
        }
        if (!doc) {
          try {
            await collection.insertOne({ _id: id, ...next });
          } catch (error) {
            if (error && error.code === 11000) continue;
            throw error;
          }
        } else {
          const result = await collection.updateOne({ _id: id, rev: doc.rev || 0 }, { $set: next });
          if (!result.matchedCount) continue;
        }
        const out = view({ _id: id, ...next }, now);
        if (next.bannedUntil) out.strikes = STRIKE_LIMIT;
        return res.json(out);
      }
      return res.status(409).json({ error: "Please try again." });
    } catch (error) {
      console.error("Guard strike failed", error);
      return res.status(500).json({ error: "Something went wrong." });
    }
  });

  return { refuseBanned, bannedUntil };
}
