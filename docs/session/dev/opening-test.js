// The lecture openings (forlab-interactive assets/lecture/09-opening.js): every lecture's title sequence plays once
// its stage is on screen and the loading screen has gone, keeps the title's line breaks, stays out of Find, does not
// move a reader who lands on a section or the quiz, rests while scrolled away, and plays again from its button.
// Run from this folder with the static server on 8765 and the fake API on 3999 (see HANDOFF.md, "Local testing").
const { chromium } = require('playwright');
let pass = 0, fail = 0;
const ok = (n, c, x) => { if (c) pass++; else { fail++; console.log('FAIL:', n, x === undefined ? '' : JSON.stringify(x).slice(0, 400)); } };
const BASE = 'http://localhost:8765/subjects/1904102/';
const codes = ['1-1', '1-2', '1-3', '2-1', '2-2', '2-3', '3-1', '3-2', '3-3', '4-1', '4-2'];
const scenes = { '1-1': 'screen', '1-2': 'keys', '1-3': 'badges', '2-1': 'board', '2-2': 'blueprint', '2-3': 'flaps', '3-1': 'stack', '3-2': 'gui', '3-3': 'install', '4-1': 'binary', '4-2': 'byte' };
const setup = () => { window.FORLAB_API = 'http://localhost:3999'; window.FORLAB_GUARD = false; window.FORLAB_GATE = false; window.FORLAB_LECTURES_FROM = 'http://localhost:3999/debug/lectures/'; };
(async () => {
  const b = await chromium.launch(); const errs = [];
  for (const vp of [{ width: 1280, height: 860 }, { width: 390, height: 844 }]) {
    const ctx = await b.newContext({ viewport: vp });
    await ctx.addInitScript(setup);
    const p = await ctx.newPage();
    p.on('pageerror', (e) => errs.push(vp.width + ' ' + e.message));
    p.on('console', (m) => { if (m.type() === 'error' && !/favicon/.test(m.text())) errs.push(vp.width + ' console: ' + m.text()); });
    for (const c of codes) {
      const tag = `${vp.width}px ${c}`;
      await p.goto(BASE + 'lecture-' + c + '/', { waitUntil: 'load' });
      await p.waitForSelector('.op', { timeout: 10000 });
      /* it waits for the loading screen, then plays */
      const early = await p.evaluate(() => { const l = document.getElementById('forlab-loader'); return { loader: !!(l && !l.classList.contains('fl-out')), play: document.querySelector('.op').classList.contains('play') }; });
      ok(`${tag}: it does not play behind the loading screen`, !(early.loader && early.play), early);
      await p.waitForSelector('.op.play', { timeout: 8000 });
      const st = await p.evaluate(() => {
        const op = document.querySelector('.op'), hero = document.querySelector('.hero'), h1 = hero.querySelector('h1');
        const words = (window.LECTURE.words || []).slice(0, 8);
        /* what the stage shows once it has played: a flap or a bit shows its last letter; a prefix and its root are joined */
        const copy = op.querySelector('.op-words').cloneNode(true);
        copy.querySelectorAll('.op-fc').forEach((f) => { const l = f.querySelector('span:last-child'); f.replaceWith(l ? l.textContent : ' '); });
        copy.querySelectorAll('.op-dots, .op-j1, .op-j2').forEach((e) => e.remove());
        const bits = [...op.querySelectorAll('.op-bit')].map((x) => x.querySelector('i > span:last-child').textContent).join('') + (op.querySelector('.op-base2') ? '₂' : '');
        const shown = copy.textContent + ' ' + bits + ' ' + [...op.querySelectorAll('svg text')].map((t) => t.textContent).join(' ');
        /* the title's line breaks and height are the same as plain text's, at the same width */
        const plain = h1.cloneNode(false); plain.textContent = h1.textContent;
        plain.style.cssText = 'position:absolute;visibility:hidden;left:0;top:0;width:' + h1.getBoundingClientRect().width + 'px';
        h1.parentNode.appendChild(plain); const hp = plain.getBoundingClientRect().height; plain.remove();
        return { scene: op.dataset.scene, week: op.dataset.week, aria: op.getAttribute('aria-hidden'), words, missing: words.filter((w) => shown.indexOf(w.replace(/\s*\+\s*/g, '')) === -1),
          title: h1.textContent === window.LECTURE.title, h1h: Math.round(h1.getBoundingClientRect().height), hp: Math.round(hp),
          code: shown.indexOf(window.LECTURE.code) !== -1 || !!op.querySelector('.op-sg.on'), first: hero.firstElementChild.className };
      });
      ok(`${tag}: its own scene (${scenes[c]}) in week ${c[0]}'s colours`, st.scene === scenes[c] && st.week === c[0], st);
      ok(`${tag}: the stage is hidden from screen readers and sits at the top of the hero`, st.aria === 'true' && st.first === 'op-box', st);
      ok(`${tag}: all of the lecture's words are on the stage`, st.words.length >= 6 && st.missing.length === 0, st);
      ok(`${tag}: the lecture's number is on the stage`, st.code, st);
      ok(`${tag}: the title reads the same and keeps its line breaks`, st.title && Math.abs(st.h1h - st.hp) <= 1, st);
      await p.waitForTimeout(4200);
      const done = await p.evaluate(() => {
        const hero = document.querySelector('.hero');
        const hidden = [...hero.querySelectorAll('.eyebrow, h1 .op-wd > span, .intro, .facts li, .cta .btn')].filter((e) => getComputedStyle(e).opacity !== '1').length;
        return { done: document.querySelector('.op-box').classList.contains('done'), hidden, wait: /op-wait/.test(hero.className), sx: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth };
      });
      ok(`${tag}: after it, the title, introduction, facts and buttons are all shown and the replay button is ready`, done.done && done.hidden === 0 && !done.wait, done);
    }
    /* Find leaves the stage alone: every match is outside it */
    await p.goto(BASE + 'lecture-1-1/', { waitUntil: 'load' }); await p.waitForSelector('.op.play'); await p.waitForTimeout(3600);
    await p.keyboard.press('/'); await p.waitForTimeout(200);
    await p.fill('#findBox input', 'Settings'); await p.waitForTimeout(700);
    const f = await p.evaluate(() => ({ hits: document.querySelectorAll('mark.find-hit').length, inStage: document.querySelectorAll('.op mark.find-hit').length }));
    ok(`${vp.width}px: Find finds "Settings" in the lecture but not on the stage`, f.hits > 0 && f.inStage === 0, f);
    await p.keyboard.press('Escape');
    /* the title can still be found, across its word spans */
    await p.keyboard.press('/'); await p.fill('#findBox input', 'role of English'); await p.waitForTimeout(700);
    const t = await p.evaluate(() => ({ hits: [...document.querySelectorAll('mark.find-hit')].filter((m) => m.closest('h1')).length }));
    ok(`${vp.width}px: Find still finds words of the title`, t.hits >= 1, t);
    await p.keyboard.press('Escape'); await p.waitForTimeout(200);
    /* replay */
    const before = await p.evaluate(() => Math.max(...document.getAnimations().filter((a) => a.animationName === 'op-dolly').map((a) => a.currentTime || 0), 0));
    await p.click('.op-replay'); await p.waitForTimeout(150);
    const after = await p.evaluate(() => ({ t: document.getAnimations().filter((a) => a.animationName === 'op-dolly').map((a) => Math.round(a.currentTime || 0)), done: document.querySelector('.op-box').classList.contains('done') }));
    ok(`${vp.width}px: the replay button plays it again from the start`, after.t.length === 1 && after.t[0] < 400 && !after.done, { before, after });
    /* it rests while scrolled away */
    await p.evaluate(() => window.scrollTo(0, document.getElementById('s5').offsetTop)); await p.waitForTimeout(500);
    const away = await p.evaluate(() => { const o = document.querySelector('.op'); return { away: o.classList.contains('away'), paused: getComputedStyle(o.querySelector('.op-w')).animationPlayState }; });
    ok(`${vp.width}px: scrolled away, its motion rests`, away.away && /paused/.test(away.paused), away);
    /* landing on a section: the reader stays there, the opening waits, and plays when they go back up */
    await p.goto(BASE + 'lecture-2-1/#s4', { waitUntil: 'load' }); await p.waitForTimeout(1600);
    const s4a = await p.evaluate(() => ({ top: Math.round(document.getElementById('s4').getBoundingClientRect().top), play: document.querySelector('.op').classList.contains('play') }));
    await p.waitForTimeout(2000);
    const s4b = await p.evaluate(() => ({ top: Math.round(document.getElementById('s4').getBoundingClientRect().top) }));
    ok(`${vp.width}px: #s4 still lands on section 4 and stays there`, s4a.top >= 40 && s4a.top <= 130 && Math.abs(s4b.top - s4a.top) <= 2, [s4a, s4b]);
    ok(`${vp.width}px: the opening waits while the reader is lower down`, !s4a.play, s4a);
    await p.evaluate(() => window.scrollTo(0, 0)); await p.waitForTimeout(900);
    ok(`${vp.width}px: back at the top, it plays`, await p.evaluate(() => document.querySelector('.op').classList.contains('play')));
    /* a refresh keeps the reader's place */
    await p.goto(BASE + 'lecture-3-3/', { waitUntil: 'load' }); await p.waitForSelector('.op'); await p.waitForTimeout(800);
    await p.evaluate(() => window.scrollTo(0, document.getElementById('s6').offsetTop + 40)); await p.waitForTimeout(600);
    const r0 = await p.evaluate(() => Math.round(document.getElementById('s6').getBoundingClientRect().top));
    await p.reload({ waitUntil: 'load' }); await p.waitForSelector('.op'); await p.waitForTimeout(2500);
    const r1 = await p.evaluate(() => Math.round(document.getElementById('s6').getBoundingClientRect().top));
    ok(`${vp.width}px: a refresh opens at the same place`, Math.abs(r1 - r0) <= 3, [r0, r1]);
    /* the quiz link */
    await p.goto(BASE + 'lecture-4-1/#quiz', { waitUntil: 'load' }); await p.waitForTimeout(1600);
    const q = await p.evaluate(() => Math.round(document.getElementById('quiz').getBoundingClientRect().top));
    await p.waitForTimeout(2500);
    const q2 = await p.evaluate(() => Math.round(document.getElementById('quiz').getBoundingClientRect().top));
    ok(`${vp.width}px: #quiz lands on the quiz and stays`, q >= 40 && q <= 130 && Math.abs(q2 - q) <= 2, [q, q2]);
    await ctx.close();
  }
  /* less motion: the finished scene at once, nothing hidden, no animation on the stage, no replay button */
  const rctx = await b.newContext({ viewport: { width: 1280, height: 860 }, reducedMotion: 'reduce' });
  await rctx.addInitScript(setup);
  const rp = await rctx.newPage(); rp.on('pageerror', (e) => errs.push('reduced ' + e.message));
  for (const c of codes) {
    await rp.goto(BASE + 'lecture-' + c + '/', { waitUntil: 'load' }); await rp.waitForSelector('.op'); await rp.waitForTimeout(1200);
    const r = await rp.evaluate(() => {
      const op = document.querySelector('.op'), hero = document.querySelector('.hero');
      return { cls: op.className + '|' + hero.className, running: document.getAnimations().filter((a) => a.playState === 'running' && op.contains(a.effect && a.effect.target)).length,
        hidden: [...hero.querySelectorAll('.eyebrow, h1 .op-wd > span, .intro, .facts li, .cta .btn')].filter((e) => getComputedStyle(e).opacity !== '1').length,
        replay: getComputedStyle(document.querySelector('.op-replay')).display };
    });
    ok(`reduced motion ${c}: the finished scene, still, everything shown, no replay`, !/play|op-wait/.test(r.cls) && r.running === 0 && r.hidden === 0 && r.replay === 'none', r);
  }
  await rctx.close();
  console.log(errs.length ? 'PAGE ERRORS ' + errs.join(' | ') : 'no page errors');
  console.log(pass + ' passed, ' + fail + ' failed');
  await b.close();
})();
