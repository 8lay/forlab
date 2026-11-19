import { DEFAULT_VOICE } from "./voice.js";
/* The owner's routes for accounts: the trace tool's mark seeds, the users list, and blocking.
   requireAdmin: the admin-token middleware. getAccounts: () => what registerAccountRoutes returned.
   guard: what registerGuardRoutes returned. */
export function registerAdminRoutes(app, { requireAdmin, getAccounts, guard }) {
  const accounts = getAccounts;
  // Owner only: each account's mark seed, used by the trace tool (?trace on a lecture page).
  app.get("/api/admin/marks", requireAdmin, async (_req, res) => {
    try {
      return res.json({ users: accounts() ? await accounts().allMarks() : [] });
    } catch (error) {
      console.error("Failed to list marks", error);
      return res.status(500).json({ error: "Unable to list accounts" });
    }
  });

  // Owner only: give or take the admin role (admin accounts can sign in while sign-ups are switched off).
  app.post("/api/admin/users/:id/role", requireAdmin, async (req, res) => {
    if (!req.body || typeof req.body.admin !== "boolean") return res.status(400).json({ error: "admin must be true or false" });
    try {
      const user = accounts() ? await accounts().setAdmin(req.params.id, req.body.admin) : null;
      if (!user) return res.status(404).json({ error: "No such account" });
      return res.json({ ok: true, admin: req.body.admin });
    } catch (error) {
      console.error("Failed to change the role", error);
      return res.status(500).json({ error: "Unable to change the role" });
    }
  });

  // Owner only: whether the natural (Azure) voice is set up, and which voice it is. Without it, readers hear the
  // voice built into their own device.
  app.get("/api/admin/voice", requireAdmin, (_req, res) => {
    const configured = !!(process.env.SPEECH_KEY && process.env.SPEECH_REGION);
    return res.json({ configured, voice: configured ? (process.env.SPEECH_VOICE || DEFAULT_VOICE) : null, region: configured ? process.env.SPEECH_REGION : null });
  });

  // Owner only: the two switches. "signups": new accounts. "signin": signing in and staying signed in (admin accounts
  // always can; everyone else is signed out for now while it is off, and keeps their progress).
  for (const [name, get, set] of [["signups", "signupsOpen", "setSignupsOpen"], ["signin", "signinOpen", "setSigninOpen"]]) {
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

  // Owner only: every account, with its reference, and the state of its account and network blocks.
  app.get("/api/admin/users", requireAdmin, async (_req, res) => {
    try {
      const list = accounts() ? await accounts().listUsers() : [];
      const out = await Promise.all(list.map(async (user) => {
        const network = user.ipKey ? await guard.stateOf(user.ipKey) : null;
        const { ipKey: stored, ...rest } = user;
        return {
        ...rest,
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
      const user = accounts() ? await accounts().findUser(req.params.id) : null;
      if (!user) {
        return res.status(404).json({ error: "No such account" });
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
