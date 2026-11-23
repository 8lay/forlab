/* Lecture content, served only to signed-in readers (and to the owner's admin token, for the trace tool).
   The files live in content/<subject>/lecture-<n>-<m>.js, outside the public website; each sets window.LECTURE.
   They are read once at start-up. */
import fs from "node:fs";
import path from "node:path";
import { limiter } from "./security.js";

import { isPaidLecture } from "./payments.js";

export function loadLectures(dir) {
  const out = new Map();
  if (!fs.existsSync(dir)) return out;
  for (const subject of fs.readdirSync(dir)) {
    const sub = path.join(dir, subject);
    if (!/^\d{4,10}$/.test(subject) || !fs.statSync(sub).isDirectory()) continue;
    for (const file of fs.readdirSync(sub)) {
      /* lecture-1-2.js is the lecture, extra-1-2.js its extra quiz */
      const m = file.match(/^(lecture|extra)-(\d+)-(\d+)\.js$/);
      if (m) out.set(`${subject}/${m[2]}.${m[3]}` + (m[1] === "extra" ? "/extra" : ""), fs.readFileSync(path.join(sub, file), "utf8"));
    }
  }
  return out;
}

export function registerLectureRoutes(app, {
  dir,
  userFromRequest,
  isAdmin,
  roleOf = (u) => (u && u.role === "admin" ? "admin" : "student"),
  hasEntitlement = async () => false,
  limits = {}
}) {
  const lectures = loadLectures(dir);
  const perAddress = limiter({ windowMs: 60 * 1000, limit: limits.perMinute ?? 120, message: "Too many requests. Please wait a moment." });

  app.get(["/api/lectures/:subject/:code", "/api/lectures/:subject/:code/:part"], perAddress, async (req, res) => {
    try {
      if (req.params.part && req.params.part !== "extra") return res.status(404).json({ error: "No such lecture." });
      const subjectId = req.params.subject;
      const code = req.params.code;
      const source = lectures.get(`${subjectId}/${code}` + (req.params.part ? "/extra" : ""));
      if (!source) return res.status(404).json({ error: "No such lecture." });

      /* Server-authenticated admin token (e.g. trace tool) always has access. */
      if (await isAdmin(req)) return res.json({ source });

      const user = await userFromRequest(req);
      if (!user) return res.status(401).json({ error: "Please sign in to read this lecture." });

      /* Strict server-side gating for Lectures 4.1+:
         - Lecture < 4.1 -> accessible to signed-in users.
         - Lecture >= 4.1 -> accessible ONLY if role === "admin" OR a verified ACTIVE entitlement exists
           in the database for (userId, subjectId). Otherwise 403 Forbidden with no content/media exposed. */
      if (isPaidLecture(code)) {
        const allowed = roleOf(user) === "admin" || (await hasEntitlement(String(user._id), subjectId));
        if (!allowed) {
          return res.status(403).json({
            error: "Unlock this subject to access Lecture 4.1 and above.",
            code: "PAYMENT_REQUIRED",
            paymentRequired: true,
            subjectId,
            lectureCode: code
          });
        }
      }

      return res.json({ source });
    } catch (error) {
      console.error("Lecture request failed", error);
      return res.status(500).json({ error: "Something went wrong." });
    }
  });

  return { count: lectures.size };
}
