const { chromium } = require('playwright');
let pass = 0, fail = 0;
const ok = (n, c, x) => { if (c) pass++; else { fail++; console.log('FAIL:', n, x === undefined ? '' : JSON.stringify(x).slice(0, 400)); } };
const API = 'http://localhost:3999', BASE = 'http://localhost:8765/subjects/1904102/';
const post = (p, b) => fetch(API + p, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(b) }).then((r) => r.json());
const fs = require('fs');
const decks = {};
for (const c of ['1-1', '1-2', '1-3', '2-1', '2-2', '2-3', '3-1', '3-2', '3-3', '4-1']) {
  const w = {};
  new Function('window', fs.readFileSync('/home/user/forlab/content/1904102/lecture-' + c + '.js', 'utf8'))(w);
  decks[c] = w.LECTURE.summaryDeck;
}
const signIn = (p, s) => p.evaluate((s) => { document.cookie = 'forlab_session=' + encodeURIComponent(JSON.stringify({ token: s.token, username: s.username, role: s.role, mark: s.mark, ref: s.ref })) + '; path=/'; }, s);
(async () => {
  await post('/api/account/register', { username: 'allsum', password: 'password123' });
  const s = await post('/api/account/login', { username: 'allsum', password: 'password123' });
  const b = await chromium.launch();
  const errs = [];
  for (const vp of [{ width: 1280, height: 860 }, { width: 390, height: 844 }]) {
    const ctx = await b.newContext({ viewport: vp });
    await ctx.addInitScript(() => { window.FORLAB_API = 'http://localhost:3999'; window.FORLAB_GUARD = false; });
    const p = await ctx.newPage();
    p.on('pageerror', (e) => errs.push(e.message));
    await p.goto(BASE, { waitUntil: 'load' });
    await signIn(p, s);
    for (const c of Object.keys(decks)) {
      if (c === '4-1') continue; /* 4.1 has its own tests */
      const tag = `${vp.width}px ${c}`;
      await p.goto(BASE + 'lecture-' + c + '/summary/', { waitUntil: 'load' });
      await p.waitForTimeout(1300);
      const n = decks[c].length;
      ok(`${tag}: ${n} sections + the points, jump list matches`, (await p.locator('.sx').count()) === n + 1 && (await p.locator('#jump a').count()) === n + 1);
      ok(`${tag}: title word and code`, /Lecture \d\.\d/.test(await p.getAttribute('h1.title', 'aria-label')) && (await p.textContent('.sfx')).includes(c.replace('-', '.')));
      for (const sec of await p.$$('.sx')) { await sec.evaluate((e) => e.scrollIntoView({ block: 'center' })); await p.waitForTimeout(250); }
      for (const sec of await p.$$('.sx-pairs, .sx-steps, .sx-parts, .sx-flip')) { await sec.evaluate((e) => e.scrollIntoView({ block: 'center' })); await p.waitForTimeout(2600); }
      const st = await p.evaluate(() => ({
        pairs: [...document.querySelectorAll('.pair')].every((x) => x.classList.contains('on')),
        steps: [...document.querySelectorAll('.steps li')].every((x) => x.classList.contains('on')),
        parts: [...document.querySelectorAll('.part')].every((x) => x.classList.contains('on')),
        over: document.documentElement.scrollWidth - innerWidth
      }));
      ok(`${tag}: every pair, step and part played`, st.pairs && st.steps && st.parts, st);
      ok(`${tag}: no sideways scroll`, st.over <= 0, st);
      if (await p.locator('.sx-flip .card3').count()) {
        const card = p.locator('.sx-flip .card3').nth(1);
        await card.click();
        await p.waitForTimeout(700);
        ok(`${tag}: a flip card turns`, (await card.getAttribute('aria-pressed')) === 'true');
      }
      const opts = p.locator('.sx-exit .opt');
      ok(`${tag}: four answers`, (await opts.count()) === 4);
      const texts = await opts.allTextContents();
      const dk = decks[c].find((d) => d.t === 'exit');
      const rightText = dk.options.find((o) => o.right).text.replace(/<[^>]+>/g, '');
      const ri = texts.findIndex((t) => t.includes(rightText.slice(0, 25)));
      const wi = ri === 0 ? 1 : 0;
      await opts.nth(wi).click();
      await p.waitForTimeout(700);
      const ex = await p.evaluate(() => ({
        right: [...document.querySelectorAll('.sx-exit .opt')].findIndex((o) => o.classList.contains('right')),
        wrong: [...document.querySelectorAll('.sx-exit .opt')].findIndex((o) => o.classList.contains('wrong')),
        ans: getComputedStyle(document.querySelector('.exit-answer')).display,
        whys: [...document.querySelectorAll('.sx-exit .why')].every((w) => getComputedStyle(w).display === 'block')
      }));
      ok(`${tag}: exit: right one marked, wrong pick marked, reasons and explanation shown`, ri >= 0 && ex.right === ri && ex.wrong === wi && ex.ans === 'block' && ex.whys, [ri, ex]);
      ok(`${tag}: the lecture's own points and after-class card`, (await p.locator('.point').count()) >= 4 && /After class/.test(await p.textContent('.sx-points')));
      if (vp.width === 390 && ['1-1', '2-1', '3-3'].includes(c)) {
        await p.evaluate(() => scrollTo(0, 0));
        await p.waitForTimeout(800);
        await p.screenshot({ path: `${__dirname}/shots/sum/hero-${c}.png` });
      }
    }
    await ctx.close();
  }
  const ctx = await b.newContext({ viewport: { width: 1280, height: 860 } });
  await ctx.addInitScript(() => { window.FORLAB_API = 'http://localhost:3999'; window.FORLAB_GUARD = false; });
  const l = await ctx.newPage();
  await l.goto(BASE, { waitUntil: 'load' });
  await signIn(l, s);
  for (const c of Object.keys(decks)) {
    await l.goto(BASE + 'lecture-' + c + '/', { waitUntil: 'load' });
    await l.waitForTimeout(1500);
    ok(`lecture ${c}: links to its summary (contents and end card)`, (await l.locator('.toc .tsp a[href="summary/"]').count()) === 1 && (await l.locator('.sp-entry a[href="summary/"]').count()) === 1);
  }
  console.log(errs.length ? 'PAGE ERRORS ' + errs.join(' | ') : 'no page errors');
  console.log(pass + ' passed, ' + fail + ' failed');
  await b.close();
})();
