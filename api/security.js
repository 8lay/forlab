/* Shared protections for the API: rate limits keyed on the real client address, response headers, and
   errors that never reveal how the server is built. */
import rateLimit, { ipKeyGenerator } from "express-rate-limit";
import { normaliseIp } from "./guard.js";

/* Azure can report the client as "1.2.3.4:5678", with a port that changes on every connection. Keyed on that,
   every limit could be dodged by opening a new connection, so limits use the address without the port. */
export function clientKey(req) {
  return ipKeyGenerator(normaliseIp(req.ip) || "unknown");
}

export function limiter({ windowMs, limit, message, keyGenerator = clientKey, ...rest }) {
  return rateLimit({
    windowMs,
    limit,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    message: { error: message || "Too many requests. Please try again later." },
    keyGenerator,
    ...rest
  });
}

export function securityHeaders(_req, res, next) {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "DENY");
  res.setHeader("Referrer-Policy", "no-referrer");
  res.setHeader("Strict-Transport-Security", "max-age=31536000; includeSubDomains");
  res.setHeader("Content-Security-Policy", "default-src 'none'; frame-ancestors 'none'");
  res.setHeader("Cross-Origin-Opener-Policy", "same-origin");
  res.setHeader("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
  res.setHeader("Cache-Control", "no-store");
  next();
}

/* Cross-site request forgery: the sign-in cookie goes with every request the browser makes to the API, even one
   that another website starts. Such a website can send a plain form or a "no-cors" fetch, but it cannot send
   "Content-Type: application/json" without the browser first asking the API (a CORS check), which refuses every
   site but Forlab's own. So a request that changes something and is signed in only by the cookie must be JSON.
   Requests with an Authorization header (the admin pages, the exam app, the pages once signed in) are never sent by
   another site without that same check, so they pass. */
const READ_ONLY = new Set(["GET", "HEAD", "OPTIONS"]);
export function hasCookie(header, name) {
  return typeof header === "string" && header.split(";").some((part) => part.split("=")[0].trim() === name);
}
export function refuseCrossSiteWrites({ cookieName }) {
  return (req, res, next) => {
    if (READ_ONLY.has(req.method) || req.headers.authorization || !hasCookie(req.headers.cookie, cookieName)) return next();
    const type = String(req.headers["content-type"] || "").split(";")[0].trim().toLowerCase();
    if (type === "application/json") return next();
    return res.status(415).json({ error: "Send this request as JSON." });
  };
}

/* Large uploads (a payment receipt, a question bank) are read only for a request that carries a valid sign-in, checked
   from its signature alone, before the body: otherwise anyone could make the server read and parse megabytes of
   JSON again and again without signing in. The route still checks the account itself afterwards. Reads and CORS
   checks (GET, HEAD, OPTIONS) pass, so the browser's check before an upload still gets its answer. */
export function signedInFirst(isSignedIn, error = "Please sign in to continue.") {
  return (req, res, next) => {
    if (READ_ONLY.has(req.method)) return next();
    let ok = false;
    try { ok = !!isSignedIn(req); } catch { ok = false; }
    return ok ? next() : res.status(401).json({ error });
  };
}

/* The last middleware: body-parser and route errors answer in JSON, without stack traces. */
export function jsonErrors(error, _req, res, _next) {
  if (res.headersSent) return;
  if (error && error.type === "entity.too.large") return res.status(413).json({ error: "Request too large" });
  if (error && (error.type === "entity.parse.failed" || error.status === 400)) return res.status(400).json({ error: "Malformed request" });
  console.error("Unhandled request error", error);
  return res.status(500).json({ error: "Something went wrong." });
}
