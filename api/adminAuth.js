import crypto from "node:crypto";

/* Tokens for the admin page. Two ways in:
   - the owner's own sign-in (ADMIN_USERNAME / ADMIN_PASSWORD), and
   - a Forlab account with the Admin role, already signed in on the site (POST /api/admin/account-login).
   An account's token names the account, and every request checks again that it still has the Admin role, is not
   blocked and has not signed out everywhere, so taking the role away ends its admin access at once.

   getSecret:   () => the session secret.
   ownerName:   () => the owner's username (ADMIN_USERNAME).
   getAccounts: () => the accounts module (findUser, roleOf), or null. */
const LIFETIME = 8 * 60 * 60 * 1000;

export function createAdminAuth({ getSecret, ownerName = () => "owner", getAccounts }) {
  /* tokens signed out before they expire; kept in memory, so a restart forgets them (they expire within hours) */
  const revoked = new Map();
  const sign = (payload) => crypto.createHmac("sha256", getSecret()).update(payload).digest("base64url");

  function create(account = null) {
    const payload = Buffer.from(JSON.stringify({
      username: account ? account.username : ownerName(),
      ...(account ? { acct: String(account._id), v: account.tokenVersion ?? 0 } : {}),
      expiresAt: Date.now() + LIFETIME
    })).toString("base64url");
    return `${payload}.${sign(payload)}`;
  }

  /* the token's contents when its signature is right and it has not expired or been revoked; otherwise null */
  function read(token) {
    if (!token || typeof token !== "string" || !getSecret() || revoked.has(token)) return null;
    const [payload, signature] = token.split(".");
    if (!payload || !signature) return null;
    const expected = sign(payload);
    const a = Buffer.from(signature), b = Buffer.from(expected);
    if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
    try {
      const data = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
      return data.expiresAt > Date.now() ? data : null;
    } catch {
      return null;
    }
  }

  function revoke(token) {
    const now = Date.now();
    for (const [key, until] of revoked) if (until < now) revoked.delete(key);
    revoked.set(token, now + LIFETIME);
  }

  const bearer = (req) => {
    const authorization = req.headers.authorization ?? "";
    return authorization.startsWith("Bearer ") ? authorization.slice("Bearer ".length) : null;
  };

  /* who is using the admin page: { owner: true } or { owner: false, id, username }; null when not allowed */
  async function who(req) {
    const data = read(bearer(req));
    if (!data) return null;
    if (!data.acct) return { owner: true, id: null, username: data.username };
    const accounts = getAccounts();
    const user = accounts ? await accounts.findUser(data.acct) : null;
    if (!user || accounts.roleOf(user) !== "admin" || (user.tokenVersion ?? 0) !== data.v) return null;
    const b = user.block;
    if (b && (b.permanent || b.until > Date.now())) return null;
    return { owner: false, id: String(user._id), username: user.username };
  }

  async function requireAdmin(req, res, next) {
    try {
      const admin = await who(req);
      if (!admin) return res.status(401).json({ error: "Authentication required" });
      req.admin = admin;
      return next();
    } catch (error) {
      console.error("Admin check failed", error);
      return res.status(500).json({ error: "Something went wrong." });
    }
  }

  return { create, read, revoke, who, requireAdmin, bearer };
}

/* Changes only the owner may make: the CliQ payment details (where students send money), prices and discounts, and
   account roles (who is an Admin). Any Admin could change these before, so one admin account in the wrong hands
   could send students' payments elsewhere or make more admins. isOwner(req.admin) says who counts as the owner:
   the owner's own sign-in, and the accounts that may read the admin log (pinned by id, api/adminLog.js). */
export const OWNER_ONLY = "Only the owner can change this.";
export function ownerOnly(isOwner = (admin) => !!admin.owner) {
  return async (req, res, next) => {
    try {
      if (req.admin && (await isOwner(req.admin))) return next();
    } catch (error) {
      console.error("Owner check failed", error);
    }
    return res.status(403).json({ error: OWNER_ONLY });
  };
}
