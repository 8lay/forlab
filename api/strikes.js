import crypto from "node:crypto";

/* Strikes on an account, and the account's notices. Plain functions on an account's stored fields; api/accounts.js
   reads the account, calls one of these, and writes the fields back.

   Every strike is kept in the account's strike record:
     { id, at, source: "admin" | "shortcut", kind, reason, weight, status, blockId, revokedAt }
   status:
     "active"   counts towards the limit
     "spent"    used up by a block: the third strike blocks the account, and all its active strikes are spent, so the
                count starts again at 0 (also when an admin blocks or bans the account)
     "cleared"  cleared by an admin while the account was not blocked
     "revoked"  taken back by an admin
   weight: 1, or 3 for the Print Screen key, which is never pressed by accident on a lecture page.

   Revoking a strike that was spent by a strike block (a false strike) undoes that block: the block is lifted if it
   is still on, it no longer counts on the block ladder, and the other strikes it used up count again (2 of 3).

   Notices: { id, at, kind, title, text, strikes, limit, read, delivered }. "delivered" means it was shown to the
   reader live (the card at the top of the page); "read" means it was seen in the inbox. */

export const STRIKE_LIMIT = 3;
/* a strike block older than this no longer makes the next one longer */
const LADDER_MEMORY = 30 * 24 * 60 * 60 * 1000;
const MAX_RECORD = 100;
const MAX_NOTICES = 50;

const newId = () => crypto.randomBytes(6).toString("base64url");

export function duration(ms) {
  if (ms < 60000) { const sec = Math.max(1, Math.round(ms / 1000)); return `${sec} second${sec === 1 ? "" : "s"}`; }
  const m = Math.round(ms / 60000);
  if (m < 60) return `${m} minute${m === 1 ? "" : "s"}`;
  if (m < 1440) { const h = Math.round(m / 60); return `${h} hour${h === 1 ? "" : "s"}`; }
  const d = Math.round(m / 1440);
  return `${d} day${d === 1 ? "" : "s"}`;
}

export const KIND_TEXT = {
  devtools: "opening the developer tools", source: "viewing the page source", save: "saving the page",
  print: "printing the page", screenshot: "a screenshot shortcut", printscreen: "the Print Screen key"
};

/* the account's strike state, copied so it can be changed; older accounts (a plain count and a short log) are
   carried over with deterministic IDs so read and revoke always refer to the exact same strike. */
export function stateOf(user) {
  let record = Array.isArray(user.strikeRecord)
    ? user.strikeRecord.map((s, i) => ({ ...s, id: s.id || `rec-${i}-${Number(s.at) || 0}` }))
    : null;
  if (!record) {
    const log = Array.isArray(user.strikeLog) ? user.strikeLog : [];
    const active = Math.max(0, Math.min(user.strikes || 0, STRIKE_LIMIT - 1));
    record = log.map((s, i) => ({
      id: `leg-${i}-${Number(s.at) || 0}`,
      at: s.at || 0,
      source: s.source === "shortcut" ? "shortcut" : "admin",
      kind: s.kind || null,
      reason: s.reason || null,
      weight: s.weight || 1,
      status: i >= log.length - active ? "active" : "spent",
      blockId: null,
      revokedAt: null
    }));
    for (let i = record.filter((s) => s.status === "active").length; i < active; i++) {
      record.push({
        id: `leg-pad-${i}`,
        at: 0, source: "admin", kind: null, reason: null, weight: 1,
        status: "active", blockId: null, revokedAt: null
      });
    }
  }
  return {
    record,
    blocks: Array.isArray(user.strikeBlocks) ? user.strikeBlocks.map((b) => ({ ...b })) : [],
    block: user.block ? { ...user.block } : null,
    tokenVersion: user.tokenVersion ?? 0,
    notices: Array.isArray(user.notices) ? user.notices.map((n) => ({ ...n })) : []
  };
}
/* the fields to write back */
export function fieldsOf(state) {
  return {
    strikeRecord: state.record.slice(-MAX_RECORD),
    strikeBlocks: state.blocks.slice(-MAX_RECORD),
    block: state.block,
    tokenVersion: state.tokenVersion,
    notices: state.notices.slice(-MAX_NOTICES),
    strikes: activeCount(state.record) /* kept for older readers of the field */
  };
}

export function activeCount(record) {
  return Math.min(STRIKE_LIMIT, record.filter((s) => s.status === "active").reduce((n, s) => n + (s.weight || 1), 0));
}
export function isBlocked(block, now = Date.now()) {
  return !!block && (!!block.permanent || block.until > now);
}
/* how long the next strike block lasts: one step up the ladder for each strike block in the last 30 days */
export function nextLength(state, durations, now = Date.now()) {
  const steps = state.blocks.filter((b) => !b.revoked && now - b.at < LADDER_MEMORY).length;
  return durations[Math.min(steps, durations.length - 1)];
}

function notify(state, n, now) {
  state.notices.push({ id: newId(), at: now, read: false, delivered: false, strikes: null, limit: STRIKE_LIMIT, ...n });
}
function countText(n) { return `You have ${n} of ${STRIKE_LIMIT} strikes.`; }
function leftText(n, length) {
  const left = STRIKE_LIMIT - n;
  return `${left === 1 ? "One more strike" : `${left} more strikes`} and your account is blocked for ${length}.`;
}
/* spend every active strike on a block */
function spend(state, blockId) {
  for (const s of state.record) if (s.status === "active") { s.status = "spent"; s.blockId = blockId; }
}

/* A new strike. source "admin" (with an optional reason) or "shortcut" (with the kind of shortcut).
   Returns { strikes, limit, next, block } after it: block is set when this strike blocked the account. */
export function addStrike(state, { source, kind = null, reason = null, weight = 1 }, { durations, now = Date.now() }) {
  /* a blocked account has no strikes to add to: the block already used them up */
  if (isBlocked(state.block, now)) return { error: "The account is blocked right now.", status: 409 };
  const strike = { id: newId(), at: now, source, kind, reason: reason ? String(reason).trim().slice(0, 200) || null : null, weight, status: "active", blockId: null, revokedAt: null };
  state.record.push(strike);
  const count = activeCount(state.record);
  const what = source === "shortcut" ? `Caught: ${KIND_TEXT[kind] || "a blocked shortcut"} on a Forlab page.` : strike.reason ? `Reason: ${strike.reason}.` : "";
  if (count >= STRIKE_LIMIT) {
    const length = nextLength(state, durations, now);
    const blockId = newId();
    state.blocks.push({ id: blockId, at: now, until: now + length, revoked: false });
    state.block = { until: now + length, permanent: false, at: now, reason: "strikes", strikeBlockId: blockId };
    spend(state, blockId);
    state.tokenVersion += 1; /* signed out everywhere */
    notify(state, { kind: "blocked", title: "Your account was blocked", strikes: STRIKE_LIMIT,
      text: `${what ? what + " " : ""}That was strike ${STRIKE_LIMIT} of ${STRIKE_LIMIT}, so your account was blocked for ${duration(length)}. Your strikes start again at 0 when it ends.` }, now);
    return { strikes: STRIKE_LIMIT, limit: STRIKE_LIMIT, next: length, block: { until: state.block.until, permanent: false } };
  }
  const length = nextLength(state, durations, now);
  if (source === "admin") {
    notify(state, { kind: "strike", title: "You've been given a strike", strikes: count, text: `${what ? what + " " : ""}${countText(count)} ${leftText(count, duration(length))}` }, now);
  } else {
    /* shown live as the warning card already; kept in the inbox too */
    notify(state, { kind: "strike", title: "Strike for a blocked shortcut", strikes: count, text: `${what} ${countText(count)} ${leftText(count, duration(length))}`, delivered: true }, now);
  }
  return { strikes: count, limit: STRIKE_LIMIT, next: length, block: null };
}

/* Take a strike back. Active strikes are always revocable; spent strikes are revocable only when they belong
   to a currently active strike-block (revoking lifts that block and restores its sibling strikes).
   Returns { strikes, lifted } or { error }. */
export function revokeStrike(state, strikeId, { now = Date.now() } = {}) {
  const strike = state.record.find((s) => s.id === strikeId);
  if (!strike) return { error: "No such strike", status: 404 };
  if (strike.status === "revoked") return { error: "This strike was already revoked", status: 409 };
  if (strike.status === "cleared") return { error: "This strike was already cleared", status: 409 };

  const was = strike.status;
  const blockId = strike.blockId;
  const liveBlockId = isBlocked(state.block, now) ? state.block.strikeBlockId || null : null;
  const isCurrentBlockStrike = was === "spent" && !!liveBlockId && blockId === liveBlockId;

  if (was === "spent" && !isCurrentBlockStrike) {
    return { error: "This strike belonged to a past block that has already ended.", status: 409 };
  }

  strike.status = "revoked";
  strike.revokedAt = now;
  let lifted = false;

  if (isCurrentBlockStrike) {
    const sb = state.blocks.find((b) => b.id === blockId);
    const others = state.record.filter((s) => s.blockId === blockId && s.status === "spent");
    const remaining = others.reduce((n, s) => n + (s.weight || 1), 0) + activeCount(state.record);
    if (remaining < STRIKE_LIMIT) {
      if (sb) sb.revoked = true; /* it no longer counts on the ladder */
      for (const s of others) { s.status = "active"; s.blockId = null; }
      state.block = null;
      lifted = true;
    }
  }

  const count = activeCount(state.record);
  notify(state, {
    kind: "revoked", title: lifted ? "A strike was removed and your block lifted" : "A strike was removed", strikes: count,
    text: `An admin removed a strike from your account${strike.reason ? ` (${strike.reason})` : ""}.${lifted ? " Your account is no longer blocked." : ""} ${countText(count)}`
  }, now);
  return { strikes: count, lifted };
}

/* Clear the active strikes; only while the account is not blocked (a block has already used them up). */
export function clearStrikes(state, { now = Date.now() } = {}) {
  if (isBlocked(state.block, now)) return { error: "The account is blocked: its strikes were used up by the block.", status: 409 };
  const active = state.record.filter((s) => s.status === "active");
  if (!active.length) return { error: "There are no strikes to clear.", status: 409 };
  for (const s of active) s.status = "cleared";
  notify(state, { kind: "cleared", title: "Your strikes were cleared", strikes: 0, text: `An admin cleared your strikes. ${countText(0)}` }, now);
  return { strikes: 0 };
}

/* Remove resolved past strike history (ended blocks, revoked, cleared) without touching active strikes or an active block. */
export function clearHistory(state, { now = Date.now() } = {}) {
  const liveBlockId = isBlocked(state.block, now) ? state.block.strikeBlockId || null : null;
  const keep = state.record.filter((s) => s.status === "active" || (s.status === "spent" && liveBlockId && s.blockId === liveBlockId));
  const removed = state.record.length - keep.length;
  if (!removed) return { error: "There is no past strike history to clear.", status: 409 };
  state.record = keep;
  return { removed, strikes: activeCount(state.record) };
}

/* An admin's block or ban: it uses up the active strikes too, so the count is 0 when it ends. */
export function adminBlock(state, { until = 0, permanent = false }, { now = Date.now() } = {}) {
  const blockId = newId();
  state.block = { until: permanent ? 0 : until, permanent: !!permanent, at: now, reason: "admin", blockId };
  spend(state, blockId);
  state.tokenVersion += 1;
  notify(state, { kind: "blocked", title: permanent ? "Your account was banned" : "Your account was blocked", strikes: 0,
    text: permanent ? "An admin banned your account." : `An admin blocked your account for ${duration(Math.max(60000, until - now))}. Your strikes start again at 0 when it ends.` }, now);
}
export function adminUnblock(state, { now = Date.now() } = {}) {
  const was = state.block;
  state.block = null;
  if (was && isBlocked(was, now)) {
    notify(state, { kind: "unblocked", title: "Your account was unblocked", strikes: activeCount(state.record), text: `An admin lifted the block on your account. ${countText(activeCount(state.record))}` }, now);
  }
}

/* for the admin page: the record, newest first */
export function recordView(state, now = Date.now()) {
  const liveBlockId = isBlocked(state.block, now) ? state.block.strikeBlockId || null : null;
  return state.record.slice().reverse().slice(0, 30).map((s) => {
    const blockOn = !!(s.status === "spent" && liveBlockId && s.blockId === liveBlockId);
    return {
      id: s.id,
      at: s.at,
      source: s.source,
      kind: s.kind,
      reason: s.reason,
      weight: s.weight || 1,
      status: s.status,
      revokedAt: s.revokedAt || null,
      blockOn,
      canRevoke: s.status === "active" || blockOn
    };
  });
}
export const USER_NOTICE_TTL_MS = 30 * 24 * 60 * 60 * 1000;
export const USER_NOTICE_LIMIT = 5;

/* for the reader: only notices from the last 30 days, capped to the 5 most recent (full history stays in DB for admin) */
export function noticesView(state, { now = Date.now(), limit = USER_NOTICE_LIMIT, maxAgeMs = USER_NOTICE_TTL_MS } = {}) {
  /* a student never sees that their access was revoked: notices sent before revoking became silent stay hidden */
  const list = (Array.isArray(state && state.notices) ? state.notices : []).filter((n) => !(n && n.kind === "access_revoked"));
  const filtered = maxAgeMs > 0
    ? list.filter((n) => n && (now - (Number(n.at) || 0)) <= maxAgeMs)
    : list.slice();
  const newest = filtered.slice().reverse();
  const capped = limit > 0 ? newest.slice(0, limit) : newest;
  return capped.map((n) => ({ id: n.id, at: n.at, kind: n.kind, title: n.title, text: n.text, strikes: n.strikes, limit: n.limit || STRIKE_LIMIT, read: !!n.read }));
}
