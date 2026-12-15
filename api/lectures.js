/* Lecture content, served only to signed-in readers (and to the owner's admin token, for the trace tool).
   The files live in content/<subject>/lecture-<n>-<m>.js, outside the public website; each sets window.LECTURE.
   They are read once at start-up. */
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { limiter } from "./security.js";

import { isPaidLecture } from "./payments.js";
import { SUBJECT_ID } from "./subjectIds.js";

export function loadLectures(dir) {
  const out = new Map();
  if (!fs.existsSync(dir)) return out;
  for (const subject of fs.readdirSync(dir)) {
    const sub = path.join(dir, subject);
    if (!SUBJECT_ID.test(subject) || !fs.statSync(sub).isDirectory()) continue;
    for (const file of fs.readdirSync(sub)) {
      /* lecture-1-2.js is the lecture, extra-1-2.js its extra quiz */
      const m = file.match(/^(lecture|extra)-(\d+)-(\d+)\.js$/);
      if (m) out.set(`${subject}/${m[2]}.${m[3]}` + (m[1] === "extra" ? "/extra" : ""), fs.readFileSync(path.join(sub, file), "utf8"));
    }
  }
  return out;
}

function shapeStudyNote(doc) {
  return {
    id: doc.id,
    s: doc.s,
    q: doc.q,
    n: doc.n || 0,
    t: doc.t,
    updatedAt: doc.updatedAt || doc.createdAt || 0,
    by: doc.by || ""
  };
}

export function registerLectureRoutes(app, {
  dir,
  userFromRequest,
  isAdmin,
  roleOf = (u) => (u && u.role === "admin" ? "admin" : "student"),
  hasEntitlement = async () => false,
  getStudyNotes = async () => null,
  limits = {}
}) {
  const lectures = loadLectures(dir);
  const perAddress = limiter({ windowMs: 60 * 1000, limit: limits.perMinute ?? 120, message: "Too many requests. Please wait a moment." });
  const writeLimiter = limiter({ windowMs: 60 * 1000, limit: limits.writePerMinute ?? 60, message: "Too many changes. Please wait a moment." });
  let indexed = false;

  async function studyNotesCol() {
    const col = await getStudyNotes();
    if (col && !indexed && typeof col.createIndex === "function") {
      indexed = true;
      col.createIndex({ subject: 1, code: 1, createdAt: 1 }).catch(() => {});
      col.createIndex({ subject: 1, code: 1, id: 1 }, { unique: true }).catch(() => {});
    }
    return col;
  }

  async function checkLectureAccess(req, res, subjectId, code) {
    if (await isAdmin(req)) return { ok: true, admin: true, username: "admin" };
    const user = await userFromRequest(req);
    if (!user) {
      res.status(401).json({ error: "Please sign in to read this lecture." });
      return null;
    }
    if (isPaidLecture(code)) {
      const allowed = roleOf(user) === "admin" || (await hasEntitlement(String(user._id), subjectId));
      if (!allowed) {
        res.status(403).json({
          error: "Unlock this subject to access Lecture 4.1 and above.",
          code: "PAYMENT_REQUIRED",
          paymentRequired: true,
          subjectId,
          lectureCode: code
        });
        return null;
      }
    }
    return { ok: true, admin: roleOf(user) === "admin", user };
  }

  async function requireStudyNoteAdmin(req, res) {
    if (await isAdmin(req)) return { username: "admin" };
    const user = await userFromRequest(req);
    if (!user) {
      res.status(401).json({ error: "Please sign in." });
      return null;
    }
    if (roleOf(user) !== "admin") {
      res.status(403).json({ error: "Only admins can manage universal study notes." });
      return null;
    }
    return { username: user.username };
  }

  app.get("/api/lectures/:subject/:code/study-notes", perAddress, async (req, res) => {
    try {
      const subjectId = req.params.subject;
      const code = req.params.code;
      if (!lectures.has(`${subjectId}/${code}`)) return res.status(404).json({ error: "No such lecture." });
      const access = await checkLectureAccess(req, res, subjectId, code);
      if (!access) return;

      const col = await studyNotesCol();
      if (!col) return res.json({ notes: [] });
      const docs = await col.find({ subject: subjectId, code }).sort({ createdAt: 1 }).limit(500).toArray();
      return res.json({ notes: docs.map(shapeStudyNote) });
    } catch (error) {
      console.error("Failed to load study notes", error);
      return res.status(500).json({ error: "Something went wrong." });
    }
  });

  app.post("/api/lectures/:subject/:code/study-notes", writeLimiter, async (req, res) => {
    try {
      const actor = await requireStudyNoteAdmin(req, res);
      if (!actor) return;

      const subjectId = req.params.subject;
      const code = req.params.code;
      if (!lectures.has(`${subjectId}/${code}`)) return res.status(404).json({ error: "No such lecture." });

      const col = await studyNotesCol();
      if (!col) return res.status(503).json({ error: "Database is not configured." });

      const { s, q, n, t } = req.body ?? {};
      const sec = Number(s);
      const occ = n === undefined ? 0 : Number(n);
      const quote = typeof q === "string" ? q.trim() : "";
      const text = typeof t === "string" ? t.trim() : "";

      if (!Number.isInteger(sec) || sec < 0 || sec > 200) {
        return res.status(400).json({ error: "Invalid section index." });
      }
      if (!Number.isInteger(occ) || occ < 0 || occ > 1000) {
        return res.status(400).json({ error: "Invalid occurrence index." });
      }
      if (!quote || quote.length > 400) {
        return res.status(400).json({ error: "Selected text must be between 1 and 400 characters." });
      }
      /* an empty note is a highlight for all students, with nothing to read */
      if (text.length > 3000) {
        return res.status(400).json({ error: "A study note can be at most 3,000 characters." });
      }

      const now = Date.now();
      const doc = {
        id: "sn_" + crypto.randomBytes(6).toString("hex"),
        subject: subjectId,
        code,
        s: sec,
        q: quote,
        n: occ,
        t: text,
        by: actor.username,
        createdAt: now,
        updatedAt: now
      };
      await col.insertOne(doc);
      return res.status(201).json({ note: shapeStudyNote(doc) });
    } catch (error) {
      console.error("Failed to create study note", error);
      return res.status(500).json({ error: "Could not save study note." });
    }
  });

  app.put("/api/lectures/:subject/:code/study-notes/:id", writeLimiter, async (req, res) => {
    try {
      const actor = await requireStudyNoteAdmin(req, res);
      if (!actor) return;

      const subjectId = req.params.subject;
      const code = req.params.code;
      const id = req.params.id;
      if (!lectures.has(`${subjectId}/${code}`)) return res.status(404).json({ error: "No such lecture." });
      if (!id || id.length > 64) return res.status(400).json({ error: "Invalid note ID." });

      const text = typeof req.body?.t === "string" ? req.body.t.trim() : "";
      /* an empty note is a highlight for all students, with nothing to read */
      if (text.length > 3000) {
        return res.status(400).json({ error: "A study note can be at most 3,000 characters." });
      }

      const col = await studyNotesCol();
      if (!col) return res.status(503).json({ error: "Database is not configured." });

      const now = Date.now();
      const filter = { subject: subjectId, code, id };
      const existing = await col.findOne(filter);
      if (!existing) return res.status(404).json({ error: "Study note not found." });

      await col.updateOne(filter, { $set: { t: text, updatedAt: now, updatedBy: actor.username } });
      return res.json({ note: shapeStudyNote({ ...existing, t: text, updatedAt: now }) });
    } catch (error) {
      console.error("Failed to update study note", error);
      return res.status(500).json({ error: "Could not update study note." });
    }
  });

  app.delete("/api/lectures/:subject/:code/study-notes/:id", writeLimiter, async (req, res) => {
    try {
      const actor = await requireStudyNoteAdmin(req, res);
      if (!actor) return;

      const subjectId = req.params.subject;
      const code = req.params.code;
      const id = req.params.id;
      if (!lectures.has(`${subjectId}/${code}`)) return res.status(404).json({ error: "No such lecture." });
      if (!id || id.length > 64) return res.status(400).json({ error: "Invalid note ID." });

      const col = await studyNotesCol();
      if (!col) return res.status(503).json({ error: "Database is not configured." });

      const result = await col.deleteOne({ subject: subjectId, code, id });
      if (!result || !result.deletedCount) return res.status(404).json({ error: "Study note not found." });
      return res.json({ ok: true });
    } catch (error) {
      console.error("Failed to delete study note", error);
      return res.status(500).json({ error: "Could not delete study note." });
    }
  });

  // Facsimiles use the same account and subject access as the lesson. Read just the requested page.
  app.get("/api/lectures/:subject/:code/pages/:page", perAddress, async (req, res) => {
    const { subject, code, page } = req.params;
    if (!lectures.has(subject + "/" + code) || !/^[1-9]\d{0,3}$/.test(page)) {
      return res.status(404).json({ error: "No such page." });
    }
    try {
      if (!(await checkLectureAccess(req, res, subject, code))) return;
      const file = path.join(dir, subject, "book-" + code.replace(".", "-"), page + ".webp");
      const image = await fs.promises.readFile(file, "base64");
      res.set("Cache-Control", "private, no-store");
      return res.json({ image });
    } catch (err) {
      if (err.code === "ENOENT") return res.status(404).json({ error: "No such page." });
      console.error("Lecture page failed", err);
      return res.status(500).json({ error: "Could not load this page." });
    }
  });

  app.get(["/api/lectures/:subject/:code", "/api/lectures/:subject/:code/:part"], perAddress, async (req, res) => {
    try {
      if (req.params.part && req.params.part !== "extra") return res.status(404).json({ error: "No such lecture." });
      const subjectId = req.params.subject;
      const code = req.params.code;
      const source = lectures.get(`${subjectId}/${code}` + (req.params.part ? "/extra" : ""));
      if (!source) return res.status(404).json({ error: "No such lecture." });

      const access = await checkLectureAccess(req, res, subjectId, code);
      if (!access) return;

      return res.json({ source });
    } catch (error) {
      console.error("Lecture request failed", error);
      return res.status(500).json({ error: "Something went wrong." });
    }
  });

  return { count: lectures.size };
}
