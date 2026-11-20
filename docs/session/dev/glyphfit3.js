// every summary page, many screen sizes, the scene standing still: the title's ink and the lecture number keep clear
// of what is drawn in each of the three things, of the header, and nothing scrolls sideways
const { chromium } = require('playwright');
const codes = (process.argv[2] || '1-1,1-2,1-3,2-1,2-2,2-3,3-1,3-2,3-3,4-1').split(',');
const sizes = [[1920, 1080], [1440, 900], [1366, 768], [1280, 720], [1280, 600], [1024, 768], [900, 1100], [820, 1180], [768, 1024], [700, 900], [600, 900], [430, 932], [390, 844], [360, 640], [320, 568]];
(async () => {
  const b = await chromium.launch(); let bad = 0, n = 0;
  for (const [w, h] of sizes) {
    const ctx = await b.newContext({ viewport: { width: w, height: h } });
    const p = await ctx.newPage(); await p.emulateMedia({ reducedMotion: 'reduce' });
    await p.addInitScript(() => { window.FORLAB_API = 'http://localhost:3999'; window.FORLAB_GUARD = false; });
    for (const c of codes) {
      await p.goto('http://localhost:8765/subjects/1904102/lecture-' + c + '/summary/', { waitUntil: 'load' }); await p.waitForTimeout(250);
      const m = await p.evaluate(() => {
        const chs = [...document.querySelectorAll('.ch')].map((c) => c.getBoundingClientRect());
        const fs = parseFloat(getComputedStyle(document.querySelector('.word')).fontSize);
        const base = Math.max(...chs.map((r) => r.bottom)) - fs * .08;
        const ink = { left: Math.min(...chs.map((r) => r.left)), right: Math.max(...chs.map((r) => r.right)), top: base - fs * .72, bottom: base };
        const s = document.querySelector('.sfx').getBoundingClientRect();
        const sfx = { left: s.left, right: s.right, top: s.top + 8, bottom: s.bottom - 8 };
        /* what is drawn in a layer: the union of its drawing's parts (not its box) */
        const drawn = (sel) => {
          const rs = [...document.querySelector(sel + ' svg').children].filter((e) => e.tagName !== 'defs').map((e) => e.getBoundingClientRect()).filter((r) => r.width && r.height);
          return { left: Math.min(...rs.map((r) => r.left)), right: Math.max(...rs.map((r) => r.right)), top: Math.min(...rs.map((r) => r.top)), bottom: Math.max(...rs.map((r) => r.bottom)) };
        };
        const hit = (a, b2) => Math.min(a.right, b2.right) - Math.max(a.left, b2.left) > 0 && Math.min(a.bottom, b2.bottom) - Math.max(a.top, b2.top) > 0;
        const L = { stool: drawn('.stool'), terminal: drawn('.terminal'), lamp: drawn('.lamp') };
        const hits = [];
        for (const [k, r] of Object.entries(L)) { if (hit(ink, r)) hits.push('word/' + k); if (hit(sfx, r)) hits.push('number/' + k); }
        const hd = document.querySelector('body > header').getBoundingClientRect();
        const floorTop = document.querySelector('.floor').getBoundingClientRect().top;
        return {
          gapToCentre: Math.round(L.terminal.top - Math.max(ink.bottom, sfx.bottom)), hits, headerClear: Math.round(ink.top - hd.bottom),
          over: document.documentElement.scrollWidth - innerWidth,
          /* the centre thing stands on (or floats over) the floor, not above the wall's middle */
          centreBottomOverFloor: Math.round(L.terminal.bottom - floorTop)
        };
      });
      n++;
      const ok = m.gapToCentre >= 12 && !m.hits.length && m.headerClear >= 8 && m.over <= 0;
      if (!ok) { bad++; console.log('FAIL', c, w + 'x' + h, JSON.stringify(m)); }
    }
    await ctx.close();
  }
  console.log(n - bad + ' passed, ' + bad + ' failed');
  await b.close();
})();
