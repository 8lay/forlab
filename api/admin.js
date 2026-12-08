import fs from "node:fs";
import path from "node:path";
import { ROLES } from "./accounts.js";
import { ownerOnly } from "./adminAuth.js";
import { SUBJECT_ID } from "./subjectIds.js";
import { VOICE_SETS, fixedVoice, makeSpeaker, speechSettings } from "./voice.js";
/* The owner's routes for accounts: the trace tool's mark seeds, the users list, and blocking.
   requireAdmin: the admin-token middleware. getAccounts: () => what registerAccountRoutes returned.
   guard: what registerGuardRoutes returned. */
export function registerAdminRoutes(app, { requireAdmin, adminAuth, adminLog = null, getAccounts, getPayments = () => null, guard, contentDir = null, voiceSettings = null, voiceSynthesize = null, requireOwner = ownerOnly() }) {
  const accounts = getAccounts;
  /* the admin page can't act against the admin using it: their own account, or the network they are on */
  const SELF = "You can't do this to your own account.";
  const isSelf = (req, id) => !!(req.admin && req.admin.id && req.admin.id === String(id));

  /* An account with the Admin role, signed in on the site, opens the admin page without the owner's password.
     Anyone else gets the same plain refusal, whether the account exists or not. */
  if (adminAuth) {
    app.post("/api/admin/account-login", async (req, res) => {
      try {
        const user = accounts() ? await accounts().userFromRequest(req) : null;
        if (!user || accounts().roleOf(user) !== "admin" || (user.block && (user.block.permanent || user.block.until > Date.now()))) {
          return res.status(403).json({ error: "This account can't open the admin page." });
        }
        return res.json({ token: adminAuth.create(user), username: user.username, expiresIn: 8 * 60 * 60 });
      } catch (error) {
        console.error("Admin account sign-in failed", error);
        return res.status(500).json({ error: "Something went wrong." });
      }
    });
  }
  /* who is signed in to the admin page */
  app.get("/api/admin/me", requireAdmin, async (req, res) => {
    let canReadLog = false;
    try { canReadLog = !!(adminLog && await adminLog.canRead(req.admin)); } catch (error) { console.error("Admin log check failed", error); }
    /* canManage: may change roles, prices and the CliQ details (the same people as requireOwner in server.js) */
    return res.json({ ...req.admin, canReadLog, canManage: !!req.admin.owner || canReadLog });
  });

  /* The admin log (api/adminLog.js): only the owner, solowarz and omaradel. Anyone else gets "Not found", the
     same as a route that does not exist. ?before=<entry id> for older entries. There is no route that changes it. */
  app.get("/api/admin/log", requireAdmin, async (req, res) => {
    try {
      if (!adminLog || !(await adminLog.canRead(req.admin))) return res.status(404).json({ error: "Not found" });
      return res.json(await adminLog.list({ before: typeof req.query.before === "string" ? req.query.before : null }));
    } catch (error) {
      console.error("Failed to read the admin log", error);
      return res.status(500).json({ error: "Unable to read the log" });
    }
  });

  /* A blocked shortcut on the admin page's user directory (copy, save, print, developer tools, a screenshot).
     Logged on the admin's own account when they signed in with one, and in the server log either way. */
  const ATTEMPTS = new Set(["devtools", "printscreen", "screenshot", "source", "save", "print", "copy", "menu"]);
  app.post("/api/admin/attempt", requireAdmin, async (req, res) => {
    const kind = req.body && ATTEMPTS.has(req.body.kind) ? req.body.kind : null;
    if (!kind) return res.status(400).json({ error: "Unknown attempt" });
    console.warn(`Admin page: blocked ${kind} by ${req.admin.username || "the owner"}`);
    try {
      if (req.admin.id && accounts()) {
        const user = await accounts().findUser(req.admin.id);
        if (user) await accounts().noteInfraction(user, kind);
      }
    } catch (error) {
      console.error("Could not log the attempt", error);
    }
    return res.status(204).end();
  });
  // Owner only: each account's mark seed, used by the trace tool (?trace on a lecture page and admin screenshot detector).
  app.get("/api/admin/marks", requireAdmin, async (_req, res) => {
    try {
      return res.json({ users: accounts() ? await accounts().allMarks() : [] });
    } catch (error) {
      console.error("Failed to list marks", error);
      return res.status(500).json({ error: "Unable to list accounts" });
    }
  });

  // Owner only: exact watermark target index (idx, section, gap count, text) per lecture for the admin screenshot detector.
  let cachedTraceIndex = null;
  function loadTraceIndex() {
    if (cachedTraceIndex) return cachedTraceIndex;
    const subjects = {};
    if (contentDir && fs.existsSync(contentDir)) {
      for (const subject of fs.readdirSync(contentDir)) {
        if (!SUBJECT_ID.test(subject)) continue;
        const p = path.join(contentDir, subject, "trace-index.json");
        if (fs.existsSync(p)) {
          try { subjects[subject] = JSON.parse(fs.readFileSync(p, "utf8")); } catch (_) { /* skip damaged file */ }
        }
      }
    }
    cachedTraceIndex = subjects;
    return subjects;
  }
  app.get("/api/admin/trace/index", requireAdmin, (_req, res) => {
    try {
      return res.json({ subjects: loadTraceIndex() });
    } catch (error) {
      console.error("Failed to load trace index", error);
      return res.status(500).json({ error: "Unable to load lecture trace index" });
    }
  });

  // The owner only (requireOwner): an account's role, "admin", "qa" or "student" (admin accounts can sign in while
  // signing in is switched off). The older body { admin: true|false } still works.
  app.post("/api/admin/users/:id/role", requireAdmin, requireOwner, async (req, res) => {
    const body = req.body || {};
    const role = typeof body.role === "string" ? body.role : typeof body.admin === "boolean" ? (body.admin ? "admin" : "student") : null;
    if (!role || !ROLES.includes(role)) return res.status(400).json({ error: "Choose a role: " + ROLES.join(", ") });
    if (isSelf(req, req.params.id) && role !== "admin") return res.status(409).json({ error: "You can't remove your own Admin role." });
    try {
      const user = accounts() ? await accounts().setRole(req.params.id, role) : null;
      if (!user) return res.status(404).json({ error: "No such account" });
      return res.json({ ok: true, role, admin: role === "admin" });
    } catch (error) {
      console.error("Failed to change the role", error);
      return res.status(500).json({ error: "Unable to change the role" });
    }
  });

  // Admins only: whether the natural (Azure) voice is set up: which setting names were found, the region as it is
  // used, and the voice in use. Without it, readers hear the voice built into their own device.
  const speechCfg = voiceSettings || (() => speechSettings());
  const tester = makeSpeaker({ settings: speechCfg, ...(voiceSynthesize ? { synthesize: voiceSynthesize } : {}) });
  app.get("/api/admin/voice", requireAdmin, (_req, res) => {
    const c = speechCfg();
    const configured = !!(c.key && c.region);
    const now = (g) => (configured ? fixedVoice(c, g) || tester.chosen(g) || VOICE_SETS[g][0] : null);
    return res.json({ configured, keyName: c.keyName, regionName: c.regionName, region: c.region || null,
      voice: now("male"), voiceFemale: now("female"), fixed: !!(c.voiceMale || c.voice) });
  });
  // Admins only: say a short sentence with the natural voice, and report Azure's answer for each voice tried
  app.post("/api/admin/voice/test", requireAdmin, async (req, res) => {
    const c = speechCfg(), gender = req.body && req.body.voice === "female" ? "female" : "male";
    if (!(c.key && c.region)) return res.json({ ok: false, configured: false, keyName: c.keyName, regionName: c.regionName });
    try {
      const out = await tester.speak("Hello! This is the Forlab reader. Binary zero one one, base two, is three. Does this sound natural to you?", "body", 1, gender);
      return res.json({ ok: true, configured: true, voice: out.voice, region: c.region, tried: out.tried, type: out.type, audio: out.audio.toString("base64") });
    } catch (error) {
      return res.json({ ok: false, configured: true, region: c.region, status: error.status || 0, message: error.message, tried: error.tried || [] });
    }
  });

  // Owner/admin switches: "signups" (new accounts), "signin" (signing in and staying signed in), and "ads" (site-wide AdSense).
  for (const [name, get, set] of [["signups", "signupsOpen", "setSignupsOpen"], ["signin", "signinOpen", "setSigninOpen"], ["ads", "adsOpen", "setAdsOpen"]]) {
    app.get(`/api/admin/${name}`, requireAdmin, async (_req, res) => {
      try {
        return res.json({ open: accounts() ? await accounts()[get]() : true });
      } catch (error) {
        console.error(`Failed to read the ${name} setting`, error);
        return res.status(500).json({ error: "Unable to read the setting" });
      }
    });
    app.post(`/api/admin/${name}`, requireAdmin, async (req, res) => {
      if (!req.body || typeof req.body.open !== "boolean") return res.status(400).json({ error: "open must be true or false" });
      try {
        return res.json({ open: await accounts()[set](req.body.open) });
      } catch (error) {
        console.error(`Failed to change the ${name} setting`, error);
        return res.status(500).json({ error: "Unable to change the setting" });
      }
    });
  }

  // Public read-only setting: whether site-wide Google AdSense ads are enabled.
  app.get("/api/ads", async (_req, res) => {
    try {
      res.setHeader("Cache-Control", "public, max-age=30");
      return res.json({ enabled: accounts() ? await accounts().adsOpen() : true });
    } catch (error) {
      console.error("Failed to read the ads setting", error);
      return res.json({ enabled: true });
    }
  });

  // Owner only: every account, with its reference, and the state of its account and network blocks.
  app.get("/api/admin/users", requireAdmin, async (req, res) => {
    try {
      const payments = getPayments();
      const [list, entMap] = await Promise.all([
        accounts() ? accounts().listUsers() : [],
        payments && payments.getActiveEntitlementsMap ? payments.getActiveEntitlementsMap() : new Map()
      ]);
      const mine = guard.keyOf(req);
      const out = await Promise.all(list.map(async (user) => {
        const network = user.ipKey ? await guard.stateOf(user.ipKey) : null;
        const { ipKey: stored, ...rest } = user;
        return {
        ...rest,
        entitlements: entMap.get(user.id) || [],
        you: isSelf(req, user.id),
        yourNetwork: !!stored && stored === mine,
        networkKnown: !!stored,
        network: network && network.banned ? { until: network.until, permanent: network.permanent, reason: network.reason } : null,
        /* how many times the network has been blocked lately, its strikes, and how long the next block would last */
        history: network ? { bans: network.bans, strikes: network.strikes, next: network.next } : null
      };
      }));
      return res.json({ users: out });
    } catch (error) {
      console.error("Failed to list users", error);
      return res.status(500).json({ error: "Unable to list accounts" });
    }
  });

  /* body: { account: true|false, network: true|false, minutes: number } or { ..., permanent: true } */
  app.post("/api/admin/users/:id/block", requireAdmin, async (req, res) => {
    try {
      const { account = false, network = false, permanent = false, minutes } = req.body ?? {};
      if (!account && !network) {
        return res.status(400).json({ error: "Choose the account, the network, or both" });
      }
      if (!permanent && !(Number.isFinite(minutes) && minutes >= 1 && minutes <= 60 * 24 * 3650)) {
        return res.status(400).json({ error: "Choose how long the block lasts" });
      }
      if (account && isSelf(req, req.params.id)) return res.status(409).json({ error: SELF });
      const user = accounts() ? await accounts().findUser(req.params.id) : null;
      if (!user) {
        return res.status(404).json({ error: "No such account" });
      }
      if (network && user.ipKey && user.ipKey === guard.keyOf(req)) {
        return res.status(409).json({ error: "That is the network you are using now. Blocking it would lock you out of Forlab." });
      }
      if (network && !user.ipKey) {
        return res.status(409).json({ error: "This account's network is not known yet. It is recorded the next time they sign in or open a page." });
      }
      const until = permanent ? 0 : Date.now() + minutes * 60 * 1000;
      if (account) await accounts().blockUser(req.params.id, { until, permanent });
      if (network) await guard.block(user.ipKey, { until, permanent });
      return res.json({ ok: true });
    } catch (error) {
      console.error("Failed to block", error);
      return res.status(500).json({ error: "Unable to block" });
    }
  });

  /* a strike on the account, with an optional reason; the third blocks it (15 minutes, then longer each time,
     the same ladder as shortcut attempts) and uses up its strikes */
  app.post("/api/admin/users/:id/strike", requireAdmin, async (req, res) => {
    if (isSelf(req, req.params.id)) return res.status(409).json({ error: SELF });
    const reason = req.body && typeof req.body.reason === "string" ? req.body.reason : "";
    try {
      const result = accounts() ? await accounts().addStrike(req.params.id, reason) : null;
      if (!result) return res.status(404).json({ error: "No such account" });
      if (result.error) return res.status(result.status || 409).json({ error: result.error });
      return res.json({ ok: true, ...result });
    } catch (error) {
      console.error("Failed to add a strike", error);
      return res.status(500).json({ error: "Unable to add the strike" });
    }
  });
  /* take one strike back (from the strike record); a strike that caused a block lifts it, and the strikes that
     block used up count again */
  app.post("/api/admin/users/:id/strikes/:strike/revoke", requireAdmin, async (req, res) => {
    if (isSelf(req, req.params.id)) return res.status(409).json({ error: SELF });
    try {
      const result = accounts() ? await accounts().revokeStrike(req.params.id, String(req.params.strike)) : null;
      if (!result) return res.status(404).json({ error: "No such account" });
      if (result.error) return res.status(result.status || 409).json({ error: result.error });
      return res.json({ ok: true, ...result });
    } catch (error) {
      console.error("Failed to revoke a strike", error);
      return res.status(500).json({ error: "Unable to revoke the strike" });
    }
  });
  /* clear the active strikes (not while the account is blocked: the block already used them up) */
  app.post("/api/admin/users/:id/strikes/clear", requireAdmin, async (req, res) => {
    if (isSelf(req, req.params.id)) return res.status(409).json({ error: SELF });
    try {
      const result = accounts() ? await accounts().clearStrikes(req.params.id) : null;
      if (!result) return res.status(404).json({ error: "No such account" });
      if (result.error) return res.status(result.status || 409).json({ error: result.error });
      return res.json({ ok: true, ...result });
    } catch (error) {
      console.error("Failed to clear strikes", error);
      return res.status(500).json({ error: "Unable to clear the strikes" });
    }
  });
  /* clear resolved past strike history (ended blocks, revoked, cleared) without touching active strikes */
  app.post("/api/admin/users/:id/strikes/clear-history", requireAdmin, async (req, res) => {
    if (isSelf(req, req.params.id)) return res.status(409).json({ error: SELF });
    try {
      const result = accounts() ? await accounts().clearStrikeHistory(req.params.id) : null;
      if (!result) return res.status(404).json({ error: "No such account" });
      if (result.error) return res.status(result.status || 409).json({ error: result.error });
      return res.json({ ok: true, ...result });
    } catch (error) {
      console.error("Failed to clear strike history", error);
      return res.status(500).json({ error: "Unable to clear strike history" });
    }
  });

  /* body: { account: true|false, network: true|false } */
  app.post("/api/admin/users/:id/unblock", requireAdmin, async (req, res) => {
    try {
      const { account = false, network = false } = req.body ?? {};
      const user = accounts() ? await accounts().findUser(req.params.id) : null;
      if (!user) {
        return res.status(404).json({ error: "No such account" });
      }
      if (account) await accounts().unblockUser(req.params.id);
      if (network && user.ipKey) await guard.unblock(user.ipKey);
      return res.json({ ok: true });
    } catch (error) {
      console.error("Failed to unblock", error);
      return res.status(500).json({ error: "Unable to unblock" });
    }
  });

  /* Blocked networks, including blocks from shortcut attempts that belong to no account, and whether the
     admin's own network is one of them. The admin routes are never blocked, so the owner can always undo a block. */
  app.get("/api/admin/blocks", requireAdmin, async (req, res) => {
    try {
      const mine = guard.keyOf(req);
      const [blocked, list] = await Promise.all([guard.listBlocked(), accounts() ? accounts().listUsers() : []]);
      const out = blocked.map((block) => ({
        id: block.id,
        label: block.id.slice(0, 6).toUpperCase(),
        bans: block.bans,
        next: block.next,
        until: block.until,
        permanent: block.permanent,
        reason: block.reason,
        lastKind: block.lastKind,
        yours: block.id === mine,
        accounts: list.filter((user) => user.ipKey === block.id).map((user) => user.username)
      }));
      return res.json({ blocks: out, yoursBlocked: out.some((block) => block.yours) });
    } catch (error) {
      console.error("Failed to list blocks", error);
      return res.status(500).json({ error: "Unable to list blocks" });
    }
  });

  /* reset progress & XP for one specific user (including own account if admin wants a clean slate) */
  app.post("/api/admin/users/:id/reset-progress", requireAdmin, async (req, res) => {
    try {
      const result = accounts() ? await accounts().resetUserProgress(req.params.id) : null;
      if (!result) return res.status(404).json({ error: "No such account" });
      return res.json({ ok: true, ...result });
    } catch (error) {
      console.error("Failed to reset user progress", error);
      return res.status(500).json({ error: "Unable to reset progress" });
    }
  });

  /* reset progress & XP for every user account in the database */
  app.post("/api/admin/progress/reset-all", requireAdmin, async (_req, res) => {
    try {
      const result = accounts() ? await accounts().resetAllProgress() : { resetCount: 0, progressResetAt: Date.now() };
      return res.json({ ok: true, ...result });
    } catch (error) {
      console.error("Failed to reset all progress", error);
      return res.status(500).json({ error: "Unable to reset all progress" });
    }
  });

  /* reset an account's network: lift its block and start its block ladder again from the first step */
  app.post("/api/admin/users/:id/reset", requireAdmin, async (req, res) => {
    try {
      const user = accounts() ? await accounts().findUser(req.params.id) : null;
      if (!user) return res.status(404).json({ error: "No such account" });
      if (!user.ipKey) return res.status(409).json({ error: "This account's network is not known yet." });
      await guard.resetHistory(user.ipKey);
      return res.json({ ok: true });
    } catch (error) {
      console.error("Failed to reset", error);
      return res.status(500).json({ error: "Unable to reset" });
    }
  });
  app.post("/api/admin/blocks/:id/reset", requireAdmin, async (req, res) => {
    try {
      await guard.resetHistory(req.params.id === "mine" ? guard.keyOf(req) : req.params.id);
      return res.json({ ok: true });
    } catch (error) {
      console.error("Failed to reset", error);
      return res.status(500).json({ error: "Unable to reset" });
    }
  });

  /* :id is a blocked network's id, or "mine" for the admin's own network */
  app.post("/api/admin/blocks/:id/unblock", requireAdmin, async (req, res) => {
    try {
      await guard.unblock(req.params.id === "mine" ? guard.keyOf(req) : req.params.id);
      return res.json({ ok: true });
    } catch (error) {
      console.error("Failed to unblock", error);
      return res.status(500).json({ error: "Unable to unblock" });
    }
  });
}
