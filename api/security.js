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

/* The last middleware: body-parser and route errors answer in JSON, without stack traces. */
export function jsonErrors(error, _req, res, _next) {
  if (res.headersSent) return;
  if (error && error.type === "entity.too.large") return res.status(413).json({ error: "Request too large" });
  if (error && (error.type === "entity.parse.failed" || error.status === 400)) return res.status(400).json({ error: "Malformed request" });
  console.error("Unhandled request error", error);
  return res.status(500).json({ error: "Something went wrong." });
}
