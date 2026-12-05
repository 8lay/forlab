import fs from "node:fs";
import path from "node:path";

/* A subject's id is the name of its folder in content/: a course number such as 1904102, or a short name such as
   discrete-math. Every part of the API finds the subjects from those folders, so a new subject needs no change here. */
export const SUBJECT_ID = /^[a-z0-9][a-z0-9-]{1,39}$/;

/* the ids of every subject folder in contentDir */
export function subjectFolders(contentDir) {
  if (!contentDir || !fs.existsSync(contentDir)) return [];
  return fs.readdirSync(contentDir).filter((id) => SUBJECT_ID.test(id) && fs.statSync(path.join(contentDir, id)).isDirectory());
}

/* the subject's name: content/<id>/subject.json { "name": … } when it has one, else a name made from its id
   ("discrete-math" -> "Discrete Math") */
export function subjectName(contentDir, id) {
  try {
    const name = JSON.parse(fs.readFileSync(path.join(contentDir, id, "subject.json"), "utf8")).name;
    if (typeof name === "string" && name.trim()) return name.trim();
  } catch { /* no subject.json */ }
  return /^\d+$/.test(id) ? `Subject ${id}` : id.split("-").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
}
