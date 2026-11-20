// "Take the final quiz" on every summary page opens the lecture at its final quiz (and stays there while the page
// settles), on a desktop and a phone; a plain lecture address still opens at the top, and #sN still lands on its section
const { chromium } = require('playwright');
let pass = 0, fail = 0;
const ok = (n, c, x) => { if (c) pass++; else { fail++; console.log('FAIL:', n, x === undefined ? '' : JSON.stringify(x).slice(0, 300)); } };
const BASE = 'http://localhost:8765/subjects/1904102/';
const codes = ['1-1', '1-2', '1-3', '2-1', '2-2', '2-3', '3-1', '3-2', '3-3', '4-1'];
(async () => {
  const b = await chromium.launch(); const errs = [];
  for (const vp of [{ width: 1280, height: 860 }, { width: 390, height: 844 }]) {
    const ctx = await b.newContext({ viewport: vp });
    await ctx.addInitScript(() => { window.FORLAB_API = 'http://localhost:3999'; window.FORLAB_GUARD = false; window.FORLAB_GATE = false; window.FORLAB_LECTURES_FROM = 'http://localhost:3999/debug/lectures/'; });
    const p = await ctx.newPage(); p.on('pageerror', (e) => errs.push(e.message));
    const quizAt = () => p.evaluate(() => {
      const q = document.getElementById('quiz'); if (!q) return null;
      const r = q.getBoundingClientRect(), bar = document.querySelector('.bar, .topbar, header');
      const hd = q.querySelector('h2, h3');
      return { top: Math.round(r.top), barBottom: bar ? Math.round(bar.getBoundingClientRect().bottom) : 0, heading: hd ? hd.textContent.trim().slice(0, 40) : '', headTop: hd ? Math.round(hd.getBoundingClientRect().top) : null, y: Math.round(scrollY), hash: location.hash };
    });
    for (const c of codes) {
      const tag = `${vp.width}px ${c}`;
      await p.goto(BASE + 'lecture-' + c + '/summary/', { waitUntil: 'load' });
      await p.waitForSelector('.actions a.btn.pri', { timeout: 8000 });
      const btn = p.locator('.actions a.btn.pri');
      ok(`${tag}: the summary's main button is "Take the final quiz"`, (await btn.textContent()).trim() === 'Take the final quiz');
      await btn.scrollIntoViewIfNeeded();
      await Promise.all([p.waitForNavigation({ waitUntil: 'load' }), btn.click()]);
      await p.waitForTimeout(1500);
      const a = await quizAt();
      ok(`${tag}: it opens the lecture at the final quiz, its heading in view below the bar`, a && /\/lecture-\d-\d\/$/.test(new URL(p.url()).pathname) && a.hash === '#quiz' && a.top >= 40 && a.top <= 130 && a.headTop !== null && a.headTop >= a.barBottom && a.headTop < vp.height * .6, a);
      await p.waitForTimeout(2500);
      const b2 = await quizAt();
      ok(`${tag}: and it stays there while the page settles`, b2 && Math.abs(b2.top - a.top) <= 2, [a, b2]);
    }
    /* a plain address still opens at the top; #sN still lands on its section */
    await p.goto(BASE + 'lecture-2-1/', { waitUntil: 'load' }); await p.waitForTimeout(1500);
    ok(`${vp.width}px: a plain lecture address opens at the top`, (await p.evaluate(() => scrollY)) === 0);
    await p.goto(BASE + 'lecture-2-1/#s4', { waitUntil: 'load' }); await p.waitForTimeout(1500);
    const s4 = await p.evaluate(() => Math.round(document.getElementById('s4').getBoundingClientRect().top));
    ok(`${vp.width}px: #s4 still lands on section 4`, s4 >= 40 && s4 <= 130, s4);
    /* inside the lecture, the Final quiz link in the contents still works */
    await p.goto(BASE + 'lecture-2-1/', { waitUntil: 'load' }); await p.waitForTimeout(1500);
    /* the reader's own way: the visible link to the quiz (the contents on a desktop, "Go to the quiz" on a phone) */
    const links = p.locator('a[href="#quiz"]');
    let used = -1;
    for (let i = 0; i < await links.count(); i++) if (await links.nth(i).isVisible()) { used = i; break; }
    ok(`${vp.width}px: a link to the quiz is on show in the lecture`, used >= 0);
    if (used >= 0) await links.nth(used).click();
    await p.waitForTimeout(2500);
    const inPage = await quizAt();
    ok(`${vp.width}px: following it inside the lecture scrolls to the quiz`, inPage && inPage.top >= -2 && inPage.top <= 130, inPage);
    await ctx.close();
  }
  console.log(errs.length ? 'PAGE ERRORS ' + errs.join(' | ') : 'no page errors');
  console.log(pass + ' passed, ' + fail + ' failed');
  await b.close();
})();
