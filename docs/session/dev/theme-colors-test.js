// the summary keeps its week's colour whatever site theme or accent the reader chose, stays readable in the dark
// themes, and 3.1's layers are a stack drawn from the bottom up (hardware 1 at the bottom, user 6 on top)
const { chromium } = require('playwright');
let pass = 0, fail = 0;
const ok = (n, c, x) => { if (c) pass++; else { fail++; console.log('FAIL:', n, x === undefined ? '' : JSON.stringify(x).slice(0, 500)); } };
const API = 'http://localhost:3999', BASE = 'http://localhost:8765/subjects/1904102/';
const post = (p, b) => fetch(API + p, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(b) }).then((r) => r.json());
const signIn = (p, s) => p.evaluate((s) => { document.cookie = 'forlab_session=' + encodeURIComponent(JSON.stringify({ token: s.token, username: s.username, role: s.role, mark: s.mark, ref: s.ref })) + '; path=/'; }, s);
const WEEK = { 1: 'rgb(29, 106, 80)', 2: 'rgb(15, 108, 126)', 3: 'rgb(90, 63, 208)', 4: 'rgb(31, 63, 214)' };
const THEMES = [
  ['original', { theme: 'original', accent: '', size: 'normal' }], ['original + Rose', { theme: 'original', accent: '#e0457b', size: 'normal' }],
  ['sepia + Rose', { theme: 'sepia', accent: '#e0457b', size: 'normal' }], ['light', { theme: 'light', accent: '', size: 'normal' }],
  ['dark', { theme: 'dark', accent: '', size: 'normal' }], ['midnight + Teal', { theme: 'midnight', accent: '#0f9d8a', size: 'normal' }]
];
(async () => {
  await post('/api/account/register', { username: 'themecolors', password: 'password123' });
  const s = await post('/api/account/login', { username: 'themecolors', password: 'password123' });
  const b = await chromium.launch();
  const errs = [];
  const ctx = await b.newContext({ viewport: { width: 1100, height: 900 } });
  await ctx.addInitScript(() => { window.FORLAB_API = 'http://localhost:3999'; window.FORLAB_GUARD = false; });
  const p = await ctx.newPage();
  p.on('pageerror', (e) => errs.push(e.message));
  await p.emulateMedia({ reducedMotion: 'reduce' });
  await p.goto(BASE, { waitUntil: 'load' });
  await signIn(p, s);
  for (const code of ['1-2', '2-1', '3-1', '4-1']) {
    await p.goto(BASE + 'lecture-' + code + '/summary/', { waitUntil: 'load' });
    await p.waitForTimeout(1500);
    for (const [name, pref] of THEMES) {
      const tag = `${code} ${name}`;
      await p.evaluate((pref) => window.ForlabTheme.set(pref), pref);
      await p.waitForTimeout(150);
      const r = await p.evaluate(() => {
        const lum = (c) => { let m = c.match(/[\d.]+/g).map(Number); if (/^color\(srgb/.test(c)) m = m.map((v, i) => i < 3 ? v * 255 : v); const f = (v) => { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }; return .2126 * f(m[0]) + .7152 * f(m[1]) + .0722 * f(m[2]); };
        const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };
        const point = document.querySelector('.point'), body = getComputedStyle(document.body).backgroundColor;
        const cardBg = getComputedStyle(point).backgroundColor, cardInk = getComputedStyle(point).color;
        const kicker = document.querySelector('.sx .kicker'), em = document.querySelector('.sx h2 em');
        return {
          dot: getComputedStyle(point, '::before').backgroundColor,
          kicker: ratio(getComputedStyle(kicker).color, body), em: ratio(getComputedStyle(em).color, body),
          card: ratio(cardInk, cardBg), page: ratio(getComputedStyle(document.querySelector('.intro')).color, body)
        };
      });
      ok(`${tag}: the summary keeps its week's colour`, r.dot === WEEK[code[0]], r);
      ok(`${tag}: headings' coloured words and kickers read on the page (3:1+), card text 4.5:1+, page text 4.5:1+`, r.kicker >= 3 && r.em >= 3 && r.card >= 4.5 && r.page >= 4.5, r);
    }
  }
  /* 3.1: the layers, drawn from the bottom up */
  await p.evaluate(() => window.ForlabTheme.set({ theme: 'original', accent: '', size: 'normal' }));
  await p.goto(BASE + 'lecture-3-1/summary/', { waitUntil: 'load' });
  await p.waitForTimeout(1500);
  const st = await p.evaluate(() => {
    const ol = document.querySelector('.sx-steps .steps');
    const lis = [...ol.querySelectorAll('li')].map((li) => ({ n: li.querySelector('.sn').textContent, t: li.querySelector('.st').textContent, top: li.getBoundingClientRect().top }));
    const visual = lis.slice().sort((a, b) => a.top - b.top).map((x) => x.n + ' ' + x.t);
    /* each joining line runs from a layer up to the one above it */
    const lines = [...ol.querySelectorAll('li')].slice(0, -1).map((li) => { const cs = getComputedStyle(li, '::after'); return cs.content !== 'none' && Math.abs(parseFloat(cs.bottom) - li.getBoundingClientRect().height / 2) < .05 && parseFloat(cs.top) < 0; });
    return { up: ol.classList.contains('up'), visual, lines };
  });
  ok('3.1: the layers are a stack: User on top, Hardware (1) at the bottom', st.up && JSON.stringify(st.visual) === JSON.stringify(['6 User', '5 Applications', '4 Operating system', '3 Drivers and utilities', '2 Firmware', '1 Hardware']), st);
  ok('3.1: the line joins each layer to the one above it', st.lines.length === 5 && st.lines.every(Boolean), st.lines);
  /* it lights from the bottom: the first lit layer is Hardware */
  const ctx2 = await b.newContext({ viewport: { width: 390, height: 844 } });
  await ctx2.addInitScript(() => { window.FORLAB_API = 'http://localhost:3999'; window.FORLAB_GUARD = false; });
  const q = await ctx2.newPage();
  await q.emulateMedia({ reducedMotion: 'no-preference' });
  await q.goto(BASE, { waitUntil: 'load' });
  await signIn(q, s);
  await q.goto(BASE + 'lecture-3-1/summary/', { waitUntil: 'load' });
  await q.waitForTimeout(1200);
  await q.evaluate(() => { const o = document.querySelector('.sx-steps .steps'); scrollTo(0, o.getBoundingClientRect().top + scrollY - 150); });
  await q.waitForTimeout(900);
  const lit = await q.evaluate(() => [...document.querySelectorAll('.sx-steps .steps li.on .st')].map((x) => x.textContent));
  ok('3.1: it lights from the bottom up (Hardware first)', lit.length >= 1 && lit.length < 6 && lit[0] === 'Hardware', lit);
  await q.waitForTimeout(2500);
  const all = await q.evaluate(() => document.querySelectorAll('.sx-steps .steps li.on').length);
  ok('3.1: then every layer is lit', all === 6, all);
  /* the other step lists still read top-down */
  await p.goto(BASE + 'lecture-2-1/summary/', { waitUntil: 'load' });
  await p.waitForTimeout(1500);
  const down = await p.evaluate(() => { const ol = document.querySelector('.sx-steps .steps'); return { up: ol.classList.contains('up'), first: [...ol.querySelectorAll('li')].sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top)[0].querySelector('.sn').textContent }; });
  ok('2.1: an ordinary step list still starts with 1 at the top', !down.up && down.first === '1', down);
  console.log(errs.length ? 'PAGE ERRORS ' + errs.join(' | ') : 'no page errors');
  console.log(pass + ' passed, ' + fail + ' failed');
  await b.close();
})();
