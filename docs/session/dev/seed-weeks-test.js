// each week's opening: the dot appears on the centre thing's light, the thing grows from there, the dark screen is
// gone afterwards, every letter (and, in week 1, every typed letter) is shown, and the reduced-motion page is still
const { chromium } = require('playwright');
let pass = 0, fail = 0;
const ok = (n, c, x) => { if (c) pass++; else { fail++; console.log('FAIL:', n, x === undefined ? '' : JSON.stringify(x).slice(0, 500)); } };
const codes = (process.argv[2] || '1-1,1-2,1-3,2-1,2-2,2-3,3-1,3-2,3-3,4-1').split(',');
(async () => {
  const b = await chromium.launch();
  const errs = [];
  for (const vp of [{ width: 1440, height: 900 }, { width: 390, height: 844 }]) {
    for (const c of codes) {
      const tag = `${vp.width}px ${c}`;
      const ctx = await b.newContext({ viewport: vp });
      await ctx.addInitScript(() => { window.FORLAB_API = 'http://localhost:3999'; window.FORLAB_GUARD = false; });
      const p = await ctx.newPage();
      p.on('pageerror', (e) => errs.push(c + ' ' + e.message));
      await p.emulateMedia({ reducedMotion: 'no-preference' });
      await p.goto('http://localhost:8765/subjects/1904102/lecture-' + c + '/summary/', { waitUntil: 'load' });
      const week = await p.evaluate(() => document.documentElement.dataset.week);
      ok(`${tag}: the page has its week's scene`, week === c[0], week);
      await p.waitForFunction(() => document.getElementById('hero').classList.contains('play'));
      await p.waitForTimeout(1000);
      const early = await p.evaluate(() => {
        const s = document.getElementById('seed'), t = document.getElementById('terminal'), led = t.dataset.led.split(',').map(Number);
        const r = s.getBoundingClientRect(), h = document.getElementById('hero').getBoundingClientRect();
        return { sx: r.left + r.width / 2 - h.left, sy: r.top + r.height / 2 - h.top, lx: t.offsetLeft + t.offsetWidth * led[0] / 200, ly: t.offsetTop + t.offsetHeight * led[1] / 420, op: +getComputedStyle(s).opacity, origin: getComputedStyle(t).transformOrigin, ox: t.offsetWidth * led[0] / 200, oy: t.offsetHeight * led[1] / 420 };
      });
      ok(`${tag}: the dot shows where the light will be`, Math.abs(early.sx - early.lx) < 1.5 && Math.abs(early.sy - early.ly) < 1.5 && early.op > .5, early);
      const [ox, oy] = early.origin.split(' ').map(parseFloat);
      ok(`${tag}: the centre thing grows from the light`, Math.abs(ox - early.ox) < 1 && Math.abs(oy - early.oy) < 1, early);
      await p.waitForTimeout(2050); /* about 3.1s in: everything has grown, nothing hovers yet */
      const mid = await p.evaluate(() => {
        const s = document.getElementById('seed'), l = document.getElementById('led').getBoundingClientRect(), h = document.getElementById('hero').getBoundingClientRect();
        return { sx: parseFloat(s.style.left), sy: parseFloat(s.style.top), lx: l.left + l.width / 2 - h.left, ly: l.top + l.height / 2 - h.top, seed: getComputedStyle(s).display };
      });
      ok(`${tag}: the light is exactly where the dot was`, Math.abs(mid.sx - mid.lx) < 1.5 && Math.abs(mid.sy - mid.ly) < 1.5 && mid.seed === 'none', mid);
      await p.waitForTimeout(2600);
      const end = await p.evaluate(() => ({
        cover: getComputedStyle(document.querySelector('.cover')).visibility,
        letters: [...document.querySelectorAll('.ch')].every((c) => getComputedStyle(c).opacity === '1'),
        typed: [...document.querySelectorAll('.typed tspan')].map((t) => getComputedStyle(t).opacity),
        layers: [...document.querySelectorAll('.layer')].every((l) => getComputedStyle(l).opacity === '1'),
        decor: getComputedStyle(document.querySelector('.decor')).opacity,
        over: document.documentElement.scrollWidth - innerWidth
      }));
      ok(`${tag}: after the opening: the dark screen is gone, every letter, thing and the wall's decor are shown`, end.cover === 'hidden' && end.letters && end.layers && end.decor === '1' && end.over <= 0, end);
      if (c[0] === '1') ok(`${tag}: every letter is typed on the paper`, end.typed.length > 5 && end.typed.every((o) => o === '1'), end.typed);
      await ctx.close();
      /* reduced motion: the scene is simply there */
      const ctx2 = await b.newContext({ viewport: vp });
      await ctx2.addInitScript(() => { window.FORLAB_API = 'http://localhost:3999'; window.FORLAB_GUARD = false; });
      const q = await ctx2.newPage();
      await q.emulateMedia({ reducedMotion: 'reduce' });
      await q.goto('http://localhost:8765/subjects/1904102/lecture-' + c + '/summary/', { waitUntil: 'load' });
      await q.waitForTimeout(300);
      const still = await q.evaluate(() => {
        const moving = [...document.querySelectorAll('.hero *')].filter((e) => { const cs = getComputedStyle(e); return cs.animationName !== 'none' && !e.classList.contains('blink'); }).map((e) => e.getAttribute('class') || e.tagName);
        return { cover: getComputedStyle(document.querySelector('.cover')).display, moving, typed: [...document.querySelectorAll('.typed tspan')].every((t) => getComputedStyle(t).opacity === '1'), seed: getComputedStyle(document.getElementById('seed')).display };
      });
      ok(`${tag}: reduced motion: no dark screen, nothing moving, the lines are all there`, still.cover === 'none' && !still.moving.length && still.typed && still.seed === 'none', still);
      await ctx2.close();
    }
  }
  console.log(errs.length ? 'PAGE ERRORS ' + errs.join(' | ') : 'no page errors');
  console.log(pass + ' passed, ' + fail + ' failed');
  await b.close();
})();
