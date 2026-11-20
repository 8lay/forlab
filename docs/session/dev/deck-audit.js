// For every summary deck line: the closest passage in the lecture itself (its sections, without "plus" blocks,
// without the summaryDeck and the quiz bank), and how many of the line's content words that passage has.
// Usage: node deck-audit.js [code ...]   (prints every line, lowest coverage first per lecture)
const fs = require('fs');
const DIR = '/home/user/forlab/content/1904102/';
const codes = process.argv.slice(2).length ? process.argv.slice(2) : ['1-1', '1-2', '1-3', '2-1', '2-2', '2-3', '3-1', '3-2', '3-3', '4-1'];
const STOP = new Set('a an the and or of to in on for is are be it its as at by with from that this these those you your we our they their he she his her not no can will was were has have had do does did so if than then there here what which who how when where why one two three four five six seven eight nine ten into out up down about only also each every all any some more most less very just but use used using'.split(' '));
const strip = (h) => String(h).replace(/<[^>]+>/g, ' ').replace(/&gt;/g, '>').replace(/&lt;/g, '<').replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ').replace(/\[\[([^\]]*?)::([^\]]*)\]\]/g, '$1 $2');
const words = (t) => strip(t).toLowerCase().replace(/[“”"'’‘()\[\],.;:!?–—…·→=+*/]/g, ' ').split(/\s+/).filter((w) => w && !STOP.has(w));
function collect(x, out, plus) {
  if (x == null) return;
  if (typeof x === 'string') { if (!plus) out.push(strip(x)); return; }
  if (Array.isArray(x)) { x.forEach((y) => collect(y, out, plus)); return; }
  if (typeof x === 'object') { const p = plus || x.plus === true; for (const [k, v] of Object.entries(x)) { if (k === 'plus' || k === 'icon' || k === 'k' || k === 't' || k === 'tone') continue; collect(v, out, p); } }
}
for (const c of codes) {
  const w = {};
  new Function('window', fs.readFileSync(DIR + 'lecture-' + c + '.js', 'utf8'))(w);
  const L = w.LECTURE;
  const src = [];
  collect(L.scenes, src, false);
  /* passages: each collected string, and also neighbouring pairs (a definition split over two fields) */
  const passages = [];
  src.forEach((s, i) => { passages.push(s); if (i + 1 < src.length) passages.push(s + ' ' + src[i + 1]); });
  const pw = passages.map((p) => new Set(words(p)));
  const lines = [];
  const add = (where, text) => { if (text && strip(text).trim()) lines.push([where, strip(text).replace(/\s+/g, ' ').trim()]); };
  (L.summaryDeck || []).forEach((d, i) => {
    const tag = `${i + 1}.${d.t}`;
    add(tag + ' title', d.title); add(tag + ' lead', d.lead); add(tag + ' note', d.note); add(tag + ' q', d.q); add(tag + ' answer', d.answer);
    (d.items || []).forEach((it, j) => {
      if (typeof it === 'string') add(`${tag} item${j + 1}`, it);
      else if (Array.isArray(it)) it.forEach((s, k) => add(`${tag} item${j + 1}.${k}`, s));
      else if (it && typeof it === 'object') Object.entries(it).forEach(([k, v]) => { if (typeof v === 'string') add(`${tag} item${j + 1}.${k}`, v); });
    });
    (d.options || []).forEach((o, j) => { add(`${tag} opt${j + 1}${o.right ? '*' : ''}`, o.text); add(`${tag} opt${j + 1} why`, o.why); });
    (d.rows || []).forEach((r, j) => Object.entries(r).forEach(([k, v]) => { if (typeof v === 'string') add(`${tag} row${j + 1}.${k}`, v); }));
  });
  console.log(`\n================ ${c}  (${lines.length} lines)`);
  const res = lines.map(([where, text]) => {
    const ws = [...new Set(words(text))];
    if (!ws.length) return { where, text, cov: 1, best: '' };
    let best = -1, bi = -1;
    pw.forEach((set, i) => { const n = ws.filter((x) => set.has(x)).length; if (n > best) { best = n; bi = i; } });
    const missing = ws.filter((x) => !pw[bi].has(x));
    /* words found nowhere in the lecture at all */
    const nowhere = ws.filter((x) => !pw.some((s) => s.has(x)));
    return { where, text, cov: best / ws.length, best: passages[bi], missing, nowhere };
  });
  res.sort((a, b) => a.cov - b.cov);
  for (const r of res) console.log(`[${r.cov.toFixed(2)}] ${r.where}: ${r.text}\n        nowhere in lecture: ${JSON.stringify(r.nowhere || [])}\n        best: ${String(r.best).replace(/\s+/g, ' ').slice(0, 220)}`);
}
