/* Forlab Forensic Screenshot Spacing Detector.
   Analyzes uploaded/pasted lecture screenshots pixel-by-pixel to measure inter-character and
   inter-word spacing, calibrates against local IBM Plex Sans glyph sidebearings, matches visible
   paragraphs against the lecture watermark index, and ranks accounts by exact U+2004 mark parity.

   Right-to-left subjects (Arabic, e.g. National Culture 3400100) pass { rtl: true }: words are read right to
   left, paragraph lines line up on their right edge, and word widths and gaps are measured by drawing the words
   in IBM Plex Sans Arabic, the font the lecture pages serve for Arabic letters (spaces and digits stay in
   IBM Plex Sans, as on the page).

   Matches 02-marks.js verbatim:
     gapIndex(seed, code, idx, count) = fnv(seed + "|" + code + "|" + idx) % count
*/
(function (global) {
  "use strict";

  const WIDE = "\u2004";

  /* ---- 1. Exact FNV-1a hash & gap extractor matching 02-marks.js ---- */
  function fnv(str) {
    let x = 2166136261;
    for (let i = 0; i < str.length; i++) {
      x ^= str.charCodeAt(i);
      x = Math.imul(x, 16777619);
    }
    return x >>> 0;
  }

  function gapIndex(seed, code, idx, count) {
    return fnv(seed + "|" + code + "|" + idx) % count;
  }

  function splitTargetWords(text) {
    const positions = [];
    for (let i = 1; i < text.length - 1; i++) {
      const c = text.charAt(i);
      if ((c === " " || c === WIDE) && /\S/.test(text.charAt(i - 1)) && /\S/.test(text.charAt(i + 1))) {
        positions.push(i);
      }
    }
    const words = [];
    let start = 0;
    for (let k = 0; k < positions.length; k++) {
      words.push(text.slice(start, positions[k]).trim());
      start = positions[k] + 1;
    }
    words.push(text.slice(start).trim());
    return { words, positions, count: positions.length };
  }

  function median(arr) {
    if (!arr.length) return 0;
    const s = arr.slice().sort((a, b) => a - b);
    const m = s.length >> 1;
    return s.length & 1 ? s[m] : (s[m - 1] + s[m]) * 0.5;
  }

  /* The Arabic face the lecture pages draw Arabic letters with (theme.js -> ar-hints.js), loaded under a name of
     its own so a copy of Thmanyah Sans installed on the admin's computer can't take its place. */
  const AR_FAMILY = "Forlab Trace Arabic";
  const AR_URL = "/fonts/ibm-plex-sans-arabic-arabic-400-normal.woff2";
  const AR_RANGE = "U+0600-06FF,U+0750-077F,U+08A0-08FF,U+200C-200F,U+FB50-FDFF,U+FE70-FEFF";
  let arFontJob = null;
  function prepareFonts(opts) {
    const jobs = [];
    if (typeof document === "undefined" || !document.fonts) return Promise.resolve();
    if (opts && opts.rtl) {
      if (!arFontJob) {
        arFontJob = (async () => {
          if (typeof FontFace === "function") {
            const face = new FontFace(AR_FAMILY, `url("${AR_URL}") format("woff2")`, { weight: "400", style: "normal", unicodeRange: AR_RANGE });
            document.fonts.add(face);
            await face.load();
          }
        })().catch(() => {});
      }
      jobs.push(arFontJob);
    }
    jobs.push(document.fonts.load('400 64px "IBM Plex Sans"', "ab").catch(() => {}));
    return Promise.all(jobs);
  }

  /* Right-to-left calibrator: every width is the ink of the words drawn whole, because joined Arabic letters
     change shape and a letter's own side bearings say little about the word. */
  function createRtlCalibrator() {
    const SIZE = 64;
    const FONT = `400 ${SIZE}px "${AR_FAMILY}", "IBM Plex Sans", system-ui, sans-serif`;
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    const PAD = SIZE;
    const H = SIZE * 2;

    function measure(str) {
      ctx.font = FONT;
      ctx.direction = "rtl";
      return ctx.measureText(str).width;
    }
    /* ink box of one string: [left, right, top, bottom] in px, or null */
    function ink(str) {
      const w = Math.ceil(measure(str) + PAD * 2);
      if (canvas.width !== w) canvas.width = w;
      if (canvas.height !== H) canvas.height = H;
      ctx.clearRect(0, 0, w, H);
      ctx.font = FONT;
      ctx.direction = "rtl";
      ctx.textAlign = "right";
      ctx.textBaseline = "alphabetic";
      ctx.fillStyle = "#000";
      ctx.fillText(str, w - PAD, Math.round(SIZE * 1.3));
      const data = ctx.getImageData(0, 0, w, H).data;
      const hit = (x) => { for (let y = 0; y < H; y++) if (data[(y * w + x) * 4 + 3] > 64) return true; return false; };
      let l = 0, r = w - 1;
      while (l < w && !hit(l)) l++;
      if (l >= w) return null;
      while (r > l && !hit(r)) r--;
      let t = 0, b = H - 1;
      const rowHit = (y) => { for (let x = l; x <= r; x++) if (data[(y * w + x) * 4 + 3] > 64) return true; return false; };
      while (t < H && !rowHit(t)) t++;
      while (b > t && !rowHit(b)) b--;
      return [l, r + 1, t, b + 1];
    }

    const spaceAdv = measure(" ") / SIZE;
    const wideAdv = measure(WIDE) / SIZE;
    const deltaEm = Math.max(0.05, wideAdv - spaceAdv);

    /* Arabic has no x-height. A first guess at the text size is the height of the line's ink (bandEm, in em);
       the line's own word gaps then refine it (gapEm: the usual gap between two words, in em). */
    const sampleText = "\u0627\u0644\u0623\u0645\u0646 \u0627\u0644\u0648\u0637\u0646\u064a \u0627\u0644\u0623\u0631\u062f\u0646\u064a \u0641\u064a \u0627\u0644\u062f\u0648\u0644\u0629 \u0648\u0627\u0644\u0645\u062c\u062a\u0645\u0639";
    const sampleBox = ink(sampleText);
    const bandEm = sampleBox ? (sampleBox[3] - sampleBox[2]) / SIZE : 1.25;

    const wordCache = new Map();
    function wordOpticalWidth(word) {
      if (!word) return 0;
      let w = wordCache.get(word);
      if (w != null) return w;
      const box = ink(word);
      w = box ? Math.max(0.12, (box[1] - box[0]) / SIZE) : 0.12;
      wordCache.set(word, w);
      return w;
    }
    const gapCache = new Map();
    function inkGap(a, b, sep) {
      const key = a + "\u0000" + sep + "\u0000" + b;
      let g = gapCache.get(key);
      if (g != null) return g;
      const box = ink(a + sep + b);
      g = box ? (box[1] - box[0]) / SIZE - wordOpticalWidth(a) - wordOpticalWidth(b) : spaceAdv;
      gapCache.set(key, g);
      return g;
    }
    const sampleWords = sampleText.split(" ");
    const sampleGaps = [];
    for (let i = 0; i < sampleWords.length - 1; i++) sampleGaps.push(inkGap(sampleWords[i], sampleWords[i + 1], " "));
    const gapEm = Math.max(0.18, median(sampleGaps));
    function expectedGapEm(leftWord, rightWord) {
      if (!leftWord || !rightWord) return { normal: Math.max(0.12, spaceAdv), wide: Math.max(0.18, wideAdv), delta: deltaEm };
      return {
        normal: Math.max(0.12, inkGap(leftWord, rightWord, " ")),
        wide: Math.max(0.18, inkGap(leftWord, rightWord, WIDE)),
        delta: deltaEm
      };
    }
    return { rtl: true, spaceAdv, wideAdv, deltaEm, deltaCap: deltaEm, bandEm, gapEm, wordOpticalWidth, expectedGapEm };
  }

  /* ---- 2. Local IBM Plex Sans optical sidebearing & word-width calibrator ---- */
  function createCalibrator() {
    const SIZE = 64;
    const FONT = `400 ${SIZE}px "IBM Plex Sans", system-ui, -apple-system, "Segoe UI", sans-serif`;
    const canvas = document.createElement("canvas");
    canvas.width = SIZE * 3;
    canvas.height = SIZE * 2;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    ctx.font = FONT;

    const charCache = new Map();
    const wordCache = new Map();
    const spaceAdv = (ctx.measureText("a b").width - ctx.measureText("ab").width) / SIZE;
    const wideAdv = (ctx.measureText("a" + WIDE + "b").width - ctx.measureText("ab").width) / SIZE;
    const deltaEm = Math.max(0.05, wideAdv - spaceAdv);

    function charMetrics(ch) {
      let m = charCache.get(ch);
      if (m) return m;
      ctx.font = FONT;
      const advPx = ctx.measureText(ch).width;
      const pad = Math.ceil(SIZE * 0.5);
      const w = Math.min(canvas.width, Math.max(16, Math.ceil(advPx + pad * 2)));
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "#000";
      ctx.textBaseline = "alphabetic";
      ctx.fillText(ch, pad, Math.round(SIZE * 1.25));
      const data = ctx.getImageData(0, 0, w, h).data;
      let minX = w, maxX = -1;
      for (let x = 0; x < w; x++) {
        for (let y = 0; y < h; y++) {
          if (data[(y * w + x) * 4 + 3] > 64) {
            if (x < minX) minX = x;
            if (x > maxX) maxX = x;
            break;
          }
        }
      }
      const adv = advPx / SIZE;
      if (maxX < minX) {
        m = { adv, leftSB: adv * 0.1, rightSB: adv * 0.1 };
      } else {
        m = {
          adv,
          leftSB: Math.max(-0.08, (minX - pad) / SIZE),
          rightSB: Math.max(-0.08, (pad + advPx - (maxX + 1)) / SIZE)
        };
      }
      charCache.set(ch, m);
      return m;
    }

    function wordOpticalWidth(word) {
      let w = wordCache.get(word);
      if (w != null) return w;
      if (!word) return 0;
      ctx.font = FONT;
      const adv = ctx.measureText(word).width / SIZE;
      const first = charMetrics(word[0]);
      const last = charMetrics(word[word.length - 1]);
      w = Math.max(0.12, adv - first.leftSB - last.rightSB);
      wordCache.set(word, w);
      return w;
    }

    function expectedGapEm(leftWord, rightWord) {
      const rSB = leftWord ? charMetrics(leftWord[leftWord.length - 1]).rightSB : 0.04;
      const lSB = rightWord ? charMetrics(rightWord[0]).leftSB : 0.04;
      return {
        normal: Math.max(0.12, rSB + spaceAdv + lSB),
        wide: Math.max(0.18, rSB + wideAdv + lSB),
        delta: deltaEm
      };
    }

    return { rtl: false, spaceAdv, wideAdv, deltaEm, deltaCap: 0.078, charMetrics, wordOpticalWidth, expectedGapEm };
  }

  /* ---- 3. Pixel-level screenshot line, character & word gap analyzer ---- */
  function computeInkMap(imgData, width, height) {
    const data = imgData.data;
    const lum = new Float32Array(width * height);
    for (let i = 0, p = 0; i < lum.length; i++, p += 4) {
      lum[i] = 0.299 * data[p] + 0.587 * data[p + 1] + 0.114 * data[p + 2];
    }

    /* Tile-local background luminance via quantized mode (handles mixed light/dark panels & cards) */
    const tileW = Math.max(48, Math.min(128, Math.round(width / 10)));
    const tileH = Math.max(24, Math.min(64, Math.round(height / 12)));
    const cols = Math.ceil(width / tileW);
    const rows = Math.ceil(height / tileH);
    const tileBg = new Float32Array(cols * rows);
    const bins = new Int32Array(32);

    for (let ty = 0; ty < rows; ty++) {
      const y0 = ty * tileH, y1 = Math.min(height, y0 + tileH);
      for (let tx = 0; tx < cols; tx++) {
        const x0 = tx * tileW, x1 = Math.min(width, x0 + tileW);
        bins.fill(0);
        const step = (x1 - x0) * (y1 - y0) > 4000 ? 2 : 1;
        for (let y = y0; y < y1; y += step) {
          const off = y * width;
          for (let x = x0; x < x1; x += step) {
            bins[Math.min(31, lum[off + x] >> 3)]++;
          }
        }
        let bestBin = 0, bestCount = -1;
        for (let b = 0; b < 32; b++) {
          if (bins[b] > bestCount) { bestCount = bins[b]; bestBin = b; }
        }
        /* Refine exact mean luminance inside the dominant background bin */
        let sum = 0, cnt = 0;
        const lo = bestBin * 8 - 4, hi = bestBin * 8 + 12;
        for (let y = y0; y < y1; y += step) {
          const off = y * width;
          for (let x = x0; x < x1; x += step) {
            const v = lum[off + x];
            if (v >= lo && v <= hi) { sum += v; cnt++; }
          }
        }
        tileBg[ty * cols + tx] = cnt ? sum / cnt : bestBin * 8 + 4;
      }
    }

    const ink = new Float32Array(width * height);
    for (let y = 0; y < height; y++) {
      const ty = Math.min(rows - 1, Math.floor(y / tileH));
      const off = y * width;
      for (let x = 0; x < width; x++) {
        const tx = Math.min(cols - 1, Math.floor(x / tileW));
        ink[off + x] = Math.abs(lum[off + x] - tileBg[ty * cols + tx]);
      }
    }
    /* No letter is taller than a line, so ink that runs straight down further than any line is a panel's edge or
       border: clear it, or every row beside it looks like text and the lines inside the panel merge into one. */
    const maxRun = 90;
    for (let x = 0; x < width; x++) {
      let start = -1;
      for (let y = 0; y <= height; y++) {
        const on = y < height && ink[y * width + x] > 32;
        if (on && start === -1) start = y;
        else if (!on && start !== -1) {
          if (y - start > maxRun) for (let k = start; k < y; k++) ink[k * width + x] = 0;
          start = -1;
        }
      }
    }
    return { ink, lum, width, height };
  }

  /* Detect major horizontal column panels (e.g. sidebar vs main lecture column, or card columns) */
  function detectPanels(ink, width, height) {
    if (width < 420) return [[0, width]];
    const colInk = new Float32Array(width);
    const yStep = Math.max(1, Math.floor(height / 240));
    let rowsSampled = 0;
    for (let y = 0; y < height; y += yStep) {
      rowsSampled++;
      const off = y * width;
      for (let x = 0; x < width; x++) {
        if (ink[off + x] > 32) colInk[x]++;
      }
    }
    const emptyThresh = Math.max(1, rowsSampled * 0.015);
    const minGutter = Math.max(28, Math.round(width * 0.025));
    const splits = [];
    let runStart = -1;
    for (let x = 0; x < width; x++) {
      if (colInk[x] <= emptyThresh) {
        if (runStart === -1) runStart = x;
      } else {
        if (runStart !== -1 && x - runStart >= minGutter && runStart > 40 && x < width - 40) {
          splits.push(Math.round((runStart + x) * 0.5));
        }
        runStart = -1;
      }
    }
    if (!splits.length) return [[0, width]];
    const panels = [];
    let prev = 0;
    for (const s of splits) {
      if (s - prev >= 120) panels.push([prev, s]);
      prev = s;
    }
    if (width - prev >= 120) panels.push([prev, width]);
    return panels.length ? panels : [[0, width]];
  }

  /* Extract subpixel glyph segments, character gaps, and words from a single text line band */
  function analyzeLineBand(ink, width, px0, px1, y0, y1, cfg) {
    const rtl = !!(cfg && cfg.rtl);
    const bandW = px1 - px0;
    const bandH = y1 - y0;
    const colMax = new Float32Array(bandW);
    const rowInk = new Float32Array(bandH);

    for (let y = y0; y < y1; y++) {
      const off = y * width;
      let rSum = 0;
      for (let x = px0; x < px1; x++) {
        const v = ink[off + x];
        if (v > colMax[x - px0]) colMax[x - px0] = v;
        if (v > 28) rSum++;
      }
      rowInk[y - y0] = rSum;
    }

    /* Estimate x-height from rows with dense horizontal ink (robust to missing ascenders/descenders) */
    let maxRow = 0;
    for (let i = 0; i < bandH; i++) if (rowInk[i] > maxRow) maxRow = rowInk[i];
    if (maxRow < 12) return null;

    let xhTop = bandH, xhBot = -1;
    for (let i = 0; i < bandH; i++) {
      if (rowInk[i] >= maxRow * 0.38) {
        if (i < xhTop) xhTop = i;
        if (i > xhBot) xhBot = i;
      }
    }
    const xHeight = Math.max(rtl ? 2 : 4, xhBot - xhTop + 1);
    const fontSizeEst = rtl ? bandH / Math.max(0.8, cfg.bandEm || 1.25) : xHeight / 0.52;

    /* Compute adaptive glyph edge threshold (36% of 90th-percentile peak ink on this line) */
    const activeVals = [];
    for (let i = 0; i < bandW; i++) if (colMax[i] > 26) activeVals.push(colMax[i]);
    if (activeVals.length < 16) return null;
    activeVals.sort((a, b) => a - b);
    const peakInk = activeVals[Math.floor(activeVals.length * 0.9)] || 120;
    const thresh = Math.max(24, peakInk * 0.36);

    /* Extract subpixel glyph ink clusters */
    const glyphs = [];
    let inRun = false, s = 0;
    for (let i = 0; i <= bandW; i++) {
      const on = i < bandW && colMax[i] >= thresh;
      if (on && !inRun) { inRun = true; s = i; }
      else if (!on && inRun) {
        inRun = false;
        const e = i - 1;
        /* Subpixel linear edge interpolation on both edges of each glyph run */
        let l = s;
        if (s > 0 && colMax[s] > colMax[s - 1]) {
          l = s - (colMax[s] - thresh) / (colMax[s] - colMax[s - 1]);
        }
        let r = e + 1;
        if (e < bandW - 1 && colMax[e] > colMax[e + 1]) {
          r = e + (colMax[e] - thresh) / (colMax[e] - colMax[e + 1]);
        }
        if (r - l >= 0.4) glyphs.push({ l: px0 + l, r: px0 + r, w: r - l });
      }
    }
    if (glyphs.length < 6) return null;

    /* Split into horizontal line segments if there's a huge column/card break (> 1.45 * fontSizeEst) */
    const maxInlineGap = Math.max(12, fontSizeEst * 1.45);
    const segments = [];
    let segStart = 0;
    for (let i = 0; i < glyphs.length - 1; i++) {
      const g = glyphs[i + 1].l - glyphs[i].r;
      if (g > maxInlineGap) {
        segments.push(glyphs.slice(segStart, i + 1));
        segStart = i + 1;
      }
    }
    segments.push(glyphs.slice(segStart));

    const outLines = [];
    for (const seg of segments) {
      if (seg.length < 5) continue;
      const charGaps = [];
      for (let i = 0; i < seg.length - 1; i++) {
        charGaps.push(Math.max(0, seg[i + 1].l - seg[i].r));
      }

      if (rtl) {
        const w = rtlWords(seg, charGaps, fontSizeEst, cfg.gapEm);
        if (w) outLines.push(w);
        continue;
      }
      /* Separate intra-word character kerning from inter-word spaces using 1D valley detection */
      const loBound = fontSizeEst * 0.135;
      const hiBound = fontSizeEst * 0.255;
      let spaceThresh = fontSizeEst * 0.195;
      const sorted = charGaps.filter((g) => g >= fontSizeEst * 0.04 && g <= fontSizeEst * 0.55).sort((a, b) => a - b);
      let bestJump = 0;
      for (let i = 0; i < sorted.length - 1; i++) {
        const mid = (sorted[i] + sorted[i + 1]) * 0.5;
        if (mid >= loBound && mid <= hiBound) {
          const jump = sorted[i + 1] - sorted[i];
          if (jump > bestJump) { bestJump = jump; spaceThresh = mid; }
        }
      }

      /* Build words and inter-word gaps */
      const words = [];
      let wStart = seg[0].l, wEnd = seg[0].r, wGlyphs = 1;
      for (let i = 0; i < charGaps.length; i++) {
        if (charGaps[i] >= spaceThresh) {
          words.push({ l: wStart, r: wEnd, w: wEnd - wStart, glyphs: wGlyphs, gapAfter: charGaps[i] });
          wStart = seg[i + 1].l;
          wEnd = seg[i + 1].r;
          wGlyphs = 1;
        } else {
          wEnd = seg[i + 1].r;
          wGlyphs++;
        }
      }
      words.push({ l: wStart, r: wEnd, w: wEnd - wStart, glyphs: wGlyphs, gapAfter: null });

      if (words.length >= 2) {
        const inlineGaps = words.slice(0, -1).map((w) => w.gapAfter);
        outLines.push({
          y0, y1,
          h: bandH,
          x0: words[0].l,
          x1: words[words.length - 1].r,
          xHeight,
          fontSizeEst,
          spaceThresh,
          medianGap: median(inlineGaps),
          charGaps,
          words
        });
      }
    }
    return outLines;

    /* Arabic line segment -> words, read right to left. Letters that never join the next one (ا د ذ ر ز و) leave
       small gaps inside words, so the word-gap threshold comes from the line's own gaps: the biggest jump between
       sorted gaps, then again once the text size is known from the word gaps. */
    function rtlWords(seg, charGaps, fs0, gapEm) {
      function cut(fs) {
        let t = fs * 0.165, bestJump = fs * 0.07;
        const sorted = charGaps.filter((g) => g >= fs * 0.02 && g <= fs * 0.6).sort((a, b) => a - b);
        for (let i = 0; i < sorted.length - 1; i++) {
          const mid = (sorted[i] + sorted[i + 1]) * 0.5, jump = sorted[i + 1] - sorted[i];
          if (mid >= fs * 0.11 && mid <= fs * 0.24 && jump > bestJump) { bestJump = jump; t = mid; }
        }
        return t;
      }
      let fs = fs0, t = cut(fs);
      const inter = charGaps.filter((g) => g >= t && g <= fs * 0.6);
      if (inter.length >= 3) { fs = median(inter) / gapEm; t = cut(fs); }
      const vis = [];
      let wStart = seg[0].l, wEnd = seg[0].r, wGlyphs = 1;
      for (let i = 0; i < charGaps.length; i++) {
        if (charGaps[i] >= t) {
          vis.push({ l: wStart, r: wEnd, w: wEnd - wStart, glyphs: wGlyphs, gap: charGaps[i] });
          wStart = seg[i + 1].l; wEnd = seg[i + 1].r; wGlyphs = 1;
        } else { wEnd = seg[i + 1].r; wGlyphs++; }
      }
      vis.push({ l: wStart, r: wEnd, w: wEnd - wStart, glyphs: wGlyphs, gap: null });
      if (vis.length < 2) return null;
      /* the gap after a word (in reading order) is the one on its left */
      const words = [];
      for (let k = vis.length - 1; k >= 0; k--) {
        const v = vis[k];
        words.push({ l: v.l, r: v.r, w: v.w, glyphs: v.glyphs, gapAfter: k > 0 ? vis[k - 1].gap : null });
      }
      const inlineGaps = words.slice(0, -1).map((w) => w.gapAfter);
      return {
        y0, y1, h: bandH, x0: vis[0].l, x1: vis[vis.length - 1].r,
        xHeight, fontSizeEst: fs, spaceThresh: t, medianGap: median(inlineGaps), charGaps, words
      };
    }
  }

  /* Extract all text lines and group them into visual paragraph blocks */
  function extractVisualBlocks(canvas, cropRect, cfg) {
    const rtl = !!(cfg && cfg.rtl);
    const sx = cropRect ? Math.max(0, Math.floor(cropRect.x)) : 0;
    const sy = cropRect ? Math.max(0, Math.floor(cropRect.y)) : 0;
    const sw = cropRect ? Math.min(canvas.width - sx, Math.floor(cropRect.w)) : canvas.width;
    const sh = cropRect ? Math.min(canvas.height - sy, Math.floor(cropRect.h)) : canvas.height;
    if (sw < 40 || sh < 12) return { lines: [], blocks: [], offset: { x: sx, y: sy } };

    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    const imgData = ctx.getImageData(sx, sy, sw, sh);
    const { ink } = computeInkMap(imgData, sw, sh);
    const panels = detectPanels(ink, sw, sh);

    const lines = [];
    for (const [px0, px1] of panels) {
      const rowHasInk = new Uint8Array(sh);
      for (let y = 0; y < sh; y++) {
        const off = y * sw;
        let count = 0;
        for (let x = px0; x < px1; x++) if (ink[off + x] > 32) count++;
        if (count >= 4) rowHasInk[y] = 1;
      }
      /* Bridge 1px gaps inside lowercase i/j dots or faint horizontal strokes */
      for (let y = 1; y < sh - 1; y++) {
        if (!rowHasInk[y] && rowHasInk[y - 1] && rowHasInk[y + 1]) rowHasInk[y] = 1;
      }
      let inBand = false, bStart = 0;
      for (let y = 0; y <= sh; y++) {
        const on = y < sh && rowHasInk[y];
        if (on && !inBand) { inBand = true; bStart = y; }
        else if (!on && inBand) {
          inBand = false;
          const bEnd = y;
          const bh = bEnd - bStart;
          if (bh >= 7 && bh <= 84) {
            const found = analyzeLineBand(ink, sw, px0, px1, bStart, bEnd, cfg);
            if (found) {
              for (const ln of found) {
                ln.y0 += sy; ln.y1 += sy; ln.x0 += sx; ln.x1 += sx;
                for (const w of ln.words) { w.l += sx; w.r += sx; }
                lines.push(ln);
              }
            }
          }
        }
      }
    }

    /* Group consecutive lines into paragraph blocks by vertical spacing, left alignment, and font size */
    lines.sort((a, b) => a.y0 - b.y0 || a.x0 - b.x0);
    const blocks = [];
    for (const ln of lines) {
      let bestBlock = null;
      for (let b = blocks.length - 1; b >= 0; b--) {
        const blk = blocks[b];
        const prev = blk.lines[blk.lines.length - 1];
        const vGap = ln.y0 - prev.y1;
        const avgFont = (prev.fontSizeEst + ln.fontSizeEst) * 0.5;
        const sizeRatio = Math.max(prev.fontSizeEst, ln.fontSizeEst) / Math.max(1, Math.min(prev.fontSizeEst, ln.fontSizeEst));
        /* lines of a paragraph start on the same edge: the left one, or the right one in Arabic */
        const lnStart = rtl ? -ln.x1 : ln.x0, prevStart = rtl ? -prev.x1 : prev.x0;
        const leftDiff = Math.abs(lnStart - prevStart);
        const horizOverlap = Math.min(prev.x1, ln.x1) - Math.max(prev.x0, ln.x0);
        /* Same paragraph: consecutive line below, compatible font size, aligned at the start (allowing bullet indent on line 0) */
        if (vGap >= -2 && vGap <= avgFont * 1.15 && sizeRatio <= 1.24 && horizOverlap > avgFont * 2 &&
            (leftDiff <= avgFont * 1.6 || (blk.lines.length === 1 && lnStart >= prevStart - avgFont * 0.5 && lnStart <= prevStart + avgFont * 2.4))) {
          bestBlock = blk;
          break;
        }
      }
      if (bestBlock) {
        bestBlock.lines.push(ln);
      } else {
        blocks.push({ lines: [ln] });
      }
    }

    /* Flatten each block into a word list preserving line indices and bounding box */
    for (const blk of blocks) {
      const words = [];
      let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
      blk.lines.forEach((ln, li) => {
        if (ln.x0 < x0) x0 = ln.x0;
        if (ln.y0 < y0) y0 = ln.y0;
        if (ln.x1 > x1) x1 = ln.x1;
        if (ln.y1 > y1) y1 = ln.y1;
        ln.words.forEach((w, wi) => {
          words.push({
            l: w.l, r: w.r, w: w.w,
            y0: ln.y0, y1: ln.y1,
            lineIdx: li, wordInLine: wi,
            gapAfter: w.gapAfter,
            fontSizeEst: ln.fontSizeEst
          });
        });
      });
      blk.words = words;
      blk.box = { x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
      blk.fontSizeEst = median(blk.lines.map((l) => l.fontSizeEst));
    }

    return { lines, blocks, offset: { x: sx, y: sy } };
  }

  /* ---- 4. Geometric Word-Width Alignment (Matches visual blocks -> exact lecture targets) ---- */
  function prepareTargets(traceSubjects, calibrator, subjectId, lectureFilter) {
    const sub = traceSubjects && traceSubjects[subjectId];
    if (!sub) return [];
    const codes = lectureFilter && sub[lectureFilter] ? [lectureFilter] : Object.keys(sub);
    const out = [];
    for (const code of codes) {
      const arr = sub[code] || [];
      for (const item of arr) {
        const split = splitTargetWords(item.t);
        const refWidths = split.words.map((w) => calibrator.wordOpticalWidth(w));
        out.push({
          code,
          idx: item.i,
          sec: item.s,
          count: item.c,
          text: item.t,
          words: split.words,
          refWidths
        });
      }
    }
    return out;
  }

  /* Score alignment of observed word widths obs[obsOff..obsOff+len-1] against target ref[refOff..refOff+len-1]
     AND verify prose inter-word gap plausibility (rejects sidebar/button/table UI rows with huge gaps). */
  function scoreAlignment(obsWords, obsOff, target, refOff, len, fontSizeHint, calibrator) {
    if (len < 5) return null;
    const ratios = [];
    for (let k = 0; k < len; k++) {
      const rw = target.refWidths[refOff + k];
      if (rw >= 0.72) ratios.push(obsWords[obsOff + k].w / rw);
    }
    if (ratios.length < 3) return null;
    const scale = median(ratios);
    if (scale < 9 || scale > 96) return null;
    if (fontSizeHint && (scale < fontSizeHint * 0.65 || scale > fontSizeHint * 1.42)) return null;

    let errSum = 0, worst = 0;
    for (let k = 0; k < len; k++) {
      const ow = obsWords[obsOff + k].w;
      const rw = target.refWidths[refOff + k] * scale;
      /* Allow minor +7% width allowance for bold words (<b>...</b>) inside paragraphs */
      const eReg = Math.abs(ow - rw) / Math.max(rw, scale * 0.42);
      const eBold = Math.abs(ow - rw * 1.07) / Math.max(rw * 1.07, scale * 0.42);
      const e = Math.min(eReg, eBold);
      errSum += e;
      if (e > worst) worst = e;
    }
    const meanErr = errSum / len;
    const maxAllowedErr = len >= 8 ? 0.048 : len >= 6 ? 0.036 : 0.025;
    if (meanErr > maxAllowedErr || worst > 0.24) return null;

    /* Prose gap plausibility check: real text lines never have 2.3x+ normal word gaps between adjacent words */
    let inlineCount = 0;
    for (let k = 0; k < len - 1; k++) {
      const wA = obsWords[obsOff + k], wB = obsWords[obsOff + k + 1];
      if (wA.lineIdx !== wB.lineIdx || wA.gapAfter == null) continue;
      inlineCount++;
      const exp = calibrator.expectedGapEm(target.words[refOff + k], target.words[refOff + k + 1]);
      const expPx = exp.normal * scale;
      if (wA.gapAfter > expPx * 2.15 || wA.gapAfter < expPx * 0.42) return null;
    }
    if (inlineCount < 3) return null;

    return { scale, meanErr, worst, obsOff, refOff, len, inlineCount };
  }

  function matchWordSeqToTargets(obs, fontSizeEst, targets, textHint, calibrator) {
    if (obs.length < 5) return null;
    const hintNorm = (textHint || "").trim().toLowerCase();

    /* Allow skipping a leading bullet/number token on line 0 (e.g. "•", "1.", "01") */
    const startOffsets = [0];
    if (obs.length >= 6 && obs[0].w < fontSizeEst * 1.45) startOffsets.push(1);

    let best = null;
    for (const target of targets) {
      if (hintNorm && !target.text.toLowerCase().includes(hintNorm)) continue;
      const nRef = target.words.length;
      for (const obsOff of startOffsets) {
        const availObs = obs.length - obsOff;
        if (availObs < 5) continue;

        /* Case A: Full or partial paragraph where observed words fit inside target */
        if (availObs <= nRef) {
          const maxRefOff = nRef - availObs;
          for (let refOff = 0; refOff <= maxRefOff; refOff++) {
            const sc = scoreAlignment(obs, obsOff, target, refOff, availObs, fontSizeEst, calibrator);
            if (!sc) continue;
            const coverage = availObs / nRef;
            /* Require meaningful coverage unless alignment is razor sharp on >= 7 words */
            if (coverage < 0.45 && !(availObs >= 7 && sc.meanErr <= 0.028)) continue;
            const rankScore = sc.meanErr - Math.min(0.03, availObs * 0.0018) - coverage * 0.02;
            if (!best || rankScore < best.rankScore) {
              best = { target, obsWords: obs, ...sc, rankScore };
            }
          }
        }
        /* Case B: Full target contained inside a slightly larger observed block */
        if (nRef >= 7 && availObs > nRef && availObs <= nRef + 6) {
          for (let o = obsOff; o <= obs.length - nRef; o++) {
            const sc = scoreAlignment(obs, o, target, 0, nRef, fontSizeEst, calibrator);
            if (!sc) continue;
            const rankScore = sc.meanErr - Math.min(0.03, nRef * 0.0018) - 0.02;
            if (!best || rankScore < best.rankScore) {
              best = { target, obsWords: obs, ...sc, rankScore };
            }
          }
        }
      }
    }
    return best;
  }

  /* Match a visual block against targets; if a multi-line block doesn't match as one paragraph
     (e.g., tightly stacked <li> steps), split into 1-line and 2-line sub-blocks so every <li> is found! */
  function matchBlockToTargets(block, targets, textHint, calibrator) {
    const whole = matchWordSeqToTargets(block.words, block.fontSizeEst, targets, textHint, calibrator);
    if (whole && whole.meanErr <= 0.032) return [whole];

    const out = [];
    if (block.lines.length >= 2) {
      const usedLines = new Set();
      /* First try 2-line chunks (for wrapped list items) then single lines */
      for (const span of [2, 1]) {
        for (let i = 0; i <= block.lines.length - span; i++) {
          let busy = false;
          for (let j = i; j < i + span; j++) if (usedLines.has(j)) busy = true;
          if (busy) continue;
          const subLines = block.lines.slice(i, i + span);
          const subWords = [];
          let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
          subLines.forEach((ln, li) => {
            if (ln.x0 < x0) x0 = ln.x0;
            if (ln.y0 < y0) y0 = ln.y0;
            if (ln.x1 > x1) x1 = ln.x1;
            if (ln.y1 > y1) y1 = ln.y1;
            ln.words.forEach((w, wi) => {
              subWords.push({
                l: w.l, r: w.r, w: w.w,
                y0: ln.y0, y1: ln.y1,
                lineIdx: li, wordInLine: wi,
                gapAfter: w.gapAfter,
                fontSizeEst: ln.fontSizeEst
              });
            });
          });
          const m = matchWordSeqToTargets(subWords, median(subLines.map((l) => l.fontSizeEst)), targets, textHint, calibrator);
          if (m) {
            m.subBox = { x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
            out.push(m);
            for (let j = i; j < i + span; j++) usedLines.add(j);
          }
        }
      }
    }
    if (out.length) return out;
    return whole ? [whole] : [];
  }

  /* ---- 5. Calibrated Gap Scoring for a Matched Paragraph ---- */
  function measureMatchedParagraph(block, match, calibrator) {
    const { target, obsWords, scale, obsOff, refOff, len } = match;
    const wordsArr = obsWords || block.words;
    const rawGaps = [];
    for (let k = 0; k < len - 1; k++) {
      const wA = wordsArr[obsOff + k];
      const wB = wordsArr[obsOff + k + 1];
      const gIdx = refOff + k;
      /* Skip line-wrap gaps (word A at end of line, word B at start of next line) */
      if (wA.lineIdx !== wB.lineIdx || wA.gapAfter == null) continue;
      const exp = calibrator.expectedGapEm(target.words[gIdx], target.words[gIdx + 1]);
      const expectedNormPx = exp.normal * scale;
      /* Calibrated Skia/browser U+2004 widening (~0.072em in IBM Plex Sans) */
      const expectedDeltaPx = Math.max(0.85, Math.min(exp.delta, calibrator.deltaCap) * scale);
      const measuredPx = wA.gapAfter;
      const rawExcessPx = measuredPx - expectedNormPx;
      rawGaps.push({
        gIdx,
        leftWord: target.words[gIdx],
        rightWord: target.words[gIdx + 1],
        measuredPx,
        expectedNormPx,
        expectedDeltaPx,
        rawExcessPx,
        x: Math.min(wA.r, wB.r),
        y: Math.min(wA.y0, wB.y0),
        w: Math.max(2, Math.max(wA.l, wB.l) - Math.min(wA.r, wB.r)),
        h: Math.max(wA.y1, wB.y1) - Math.min(wA.y0, wB.y0)
      });
    }

    if (rawGaps.length < 3) return null;

    /* Remove line-specific rendering/threshold offset using median excess of normal gaps */
    const bias = median(rawGaps.map((g) => g.rawExcessPx));
    for (const g of rawGaps) {
      g.excessPx = g.rawExcessPx - bias;
      g.score = g.excessPx / g.expectedDeltaPx;
      g.ratio = (g.expectedNormPx + g.excessPx) / Math.max(1, g.expectedNormPx);
    }
    /* A gap more than twice as wide as a wide space is not one: a pill, a highlight or a note icon sits there.
       Leave it out, so it counts for no account. */
    const kept = rawGaps.filter((g) => g.score <= 2.0);
    if (kept.length < 3) return null;
    const ranked = kept.slice().sort((a, b) => b.score - a.score);
    /* Ordinary spaces must measure alike. When they scatter (italic text, a word that wrapped differently), the
       widest one says nothing about the mark, so the paragraph is left out. */
    const rest = ranked.slice(1).map((g) => g.score);
    const mean = rest.reduce((a, b) => a + b, 0) / rest.length;
    const spread = Math.sqrt(rest.reduce((a, b) => a + (b - mean) * (b - mean), 0) / rest.length);
    if (spread > 0.45) return null;
    const gapsByIdx = {};
    for (const g of kept) gapsByIdx[g.gIdx] = g;
    const topGap = ranked[0];
    ranked.forEach((g, idx) => { g.rank = idx + 1; });
    const runnerUp = ranked[1] ? ranked[1].score : 0;
    const separation = topGap ? topGap.score - runnerUp : 0;

    return {
      id: `${target.code}:${target.idx}`,
      code: target.code,
      idx: target.idx,
      sec: target.sec,
      count: target.count,
      text: target.text,
      words: target.words,
      scale,
      meanErr: match.meanErr,
      box: match.subBox || block.box,
      visibleGaps: ranked,
      gapsByIdx,
      topGap,
      separation,
      enabled: true,
      lockedGap: null /* Optional admin click override */
    };
  }

  /* ---- 6. Multi-Paragraph Bayesian Account Scorer ---- */
  function scoreAccounts(matchedParagraphs, markUsers) {
    const active = matchedParagraphs.filter((p) => p.enabled);
    if (!active.length || !markUsers || !markUsers.length) return [];

    const SIGMA_WIDE = 0.34;
    const SIGMA_NORM = 0.22;
    const rows = markUsers.map((u) => {
      let logLR = 0;
      let checked = 0;
      let topHits = 0;
      let wrapped = 0;
      const evidence = [];

      for (const p of active) {
        const pred = gapIndex(u.mark, p.code, p.idx, p.count);
        const pairLabel = `${p.words[pred] || ""} ⟷ ${p.words[pred + 1] || ""}`;

        if (p.lockedGap != null) {
          checked++;
          const ok = pred === p.lockedGap;
          if (ok) { topHits++; logLR += 5.0; } else { logLR -= 8.0; }
          evidence.push({
            paraId: p.id, code: p.code, sec: p.sec, idx: p.idx, pred, pairLabel,
            status: ok ? "locked-hit" : "locked-miss",
            score: ok ? 1 : 0, rank: ok ? 1 : 99
          });
          continue;
        }

        const g = p.gapsByIdx[pred];
        if (!g) {
          wrapped++;
          evidence.push({
            paraId: p.id, code: p.code, sec: p.sec, idx: p.idx, pred, pairLabel,
            status: "wrapped", score: null, rank: null
          });
          continue;
        }

        checked++;
        const clampedScore = Math.max(-0.5, Math.min(1.8, g.score));
        const llWide = -((clampedScore - 0.92) ** 2) / (2 * SIGMA_WIDE * SIGMA_WIDE);
        const llNorm = -((clampedScore - 0.0) ** 2) / (2 * SIGMA_NORM * SIGMA_NORM);
        let ll = Math.max(-5.5, Math.min(6.0, llWide - llNorm));
        const isTop = g.rank === 1 && g.score >= 0.35;
        if (isTop) {
          topHits++;
          ll += Math.min(1.8, Math.max(0.4, p.separation * 1.6));
        }
        logLR += ll;
        evidence.push({
          paraId: p.id, code: p.code, sec: p.sec, idx: p.idx, pred, pairLabel,
          status: isTop ? "hit" : g.score >= 0.3 ? "near" : "miss",
          score: g.score,
          rank: g.rank,
          measuredPx: g.measuredPx,
          expectedNormPx: g.expectedNormPx,
          excessPx: g.excessPx
        });
      }

      return {
        username: u.username,
        mark: u.mark,
        logLR,
        checked,
        topHits,
        wrapped,
        evidence
      };
    });

    rows.sort((a, b) => b.logLR - a.logLR || b.topHits - a.topHits || b.checked - a.checked || a.username.localeCompare(b.username));

    const maxLL = rows[0].logLR;
    let denom = 0;
    for (const r of rows) {
      r._w = Math.exp(Math.max(-40, r.logLR - maxLL));
      denom += r._w;
    }
    for (const r of rows) {
      r.confidence = denom > 0 ? (r._w / denom) * 100 : 0;
      delete r._w;
    }
    return rows;
  }

  /* Keep paragraphs belonging to the coherent section window visible in one screenshot */
  function filterCoherentSections(paras) {
    if (paras.length <= 2) return paras;
    let bestWindow = paras, bestScore = -1;
    for (const anchor of paras) {
      const group = paras.filter((p) => Math.abs(p.sec - anchor.sec) <= 2);
      const sc = group.reduce((s, p) => s + (1 / Math.max(0.008, p.meanErr)), 0);
      if (sc > bestScore) { bestScore = sc; bestWindow = group; }
    }
    return bestWindow;
  }

  /* ---- 7. End-to-End Orchestrator ---- */
  const calibrators = {};
  function getCalibrator(rtl) {
    const key = rtl ? "rtl" : "ltr";
    if (!calibrators[key]) calibrators[key] = rtl ? createRtlCalibrator() : createCalibrator();
    return calibrators[key];
  }

  function analyzeImage(canvas, options) {
    const opts = options || {};
    const calibrator = getCalibrator(!!opts.rtl);
    const cfg = { rtl: !!opts.rtl, bandEm: calibrator.bandEm, gapEm: calibrator.gapEm };
    const { lines, blocks } = extractVisualBlocks(canvas, opts.cropRect || null, cfg);
    const targets = prepareTargets(opts.traceSubjects, calibrator, opts.subjectId || "1904102", opts.lectureCode || "");

    const rawMatches = [];
    for (const blk of blocks) {
      if (blk.words.length < 5) continue;
      const ms = matchBlockToTargets(blk, targets, opts.textHint || "", calibrator);
      for (const m of ms) {
        const measured = measureMatchedParagraph(blk, m, calibrator);
        if (measured) rawMatches.push(measured);
      }
    }

    /* If auto-detecting across all lectures, pick the dominant lecture by sharp fit quality */
    let detectedLecture = opts.lectureCode || "";
    let paragraphs = rawMatches;
    if (!detectedLecture && rawMatches.length) {
      const byLec = new Map();
      for (const p of rawMatches) {
        const cur = byLec.get(p.code) || { score: 0, count: 0 };
        cur.count++;
        cur.score += 1 / Math.max(0.008, p.meanErr);
        byLec.set(p.code, cur);
      }
      let bestLec = "", bestScore = -Infinity;
      for (const [code, info] of byLec.entries()) {
        if (info.score > bestScore) { bestScore = info.score; bestLec = code; }
      }
      detectedLecture = bestLec;
      const lecTargets = prepareTargets(opts.traceSubjects, calibrator, opts.subjectId || "1904102", detectedLecture);
      const refined = [];
      const byId = new Map();
      for (const blk of blocks) {
        if (blk.words.length < 5) continue;
        const ms = matchBlockToTargets(blk, lecTargets, opts.textHint || "", calibrator);
        for (const m of ms) {
          const measured = measureMatchedParagraph(blk, m, calibrator);
          if (measured) {
            const ex = byId.get(measured.id);
            if (!ex || measured.meanErr < ex.meanErr) byId.set(measured.id, measured);
          }
        }
      }
      for (const p of byId.values()) refined.push(p);
      paragraphs = filterCoherentSections(refined);
    } else {
      const byId = new Map();
      for (const p of rawMatches) {
        const ex = byId.get(p.id);
        if (!ex || p.meanErr < ex.meanErr) byId.set(p.id, p);
      }
      paragraphs = filterCoherentSections(Array.from(byId.values()));
    }

    paragraphs.sort((a, b) => a.box.y - b.box.y || a.idx - b.idx);

    /* Compute raw anomaly summary for all lines (even if no lecture paragraph matched yet, so spacing is still visualized!) */
    const rawAnomalies = [];
    for (const ln of lines) {
      const med = ln.medianGap;
      if (med <= 0 || ln.words.length < 4) continue;
      for (let i = 0; i < ln.words.length - 1; i++) {
        const wA = ln.words[i], wB = ln.words[i + 1];
        const ratio = wA.gapAfter / med;
        if (ratio >= 1.18 && ratio <= 2.15) {
          rawAnomalies.push({
            x: Math.min(wA.r, wB.r), y: ln.y0, w: Math.max(2, Math.max(wA.l, wB.l) - Math.min(wA.r, wB.r)), h: ln.h,
            measuredPx: wA.gapAfter, medianPx: med, ratio
          });
        }
      }
    }

    const ranking = scoreAccounts(paragraphs, opts.markUsers || []);
    return {
      detectedLecture,
      lineCount: lines.length,
      blockCount: blocks.length,
      paragraphs,
      rawAnomalies,
      ranking,
      calibrator: { rtl: calibrator.rtl, spaceAdv: calibrator.spaceAdv, wideAdv: calibrator.wideAdv, deltaEm: calibrator.deltaEm }
    };
  }

  global.ForlabTraceDetector = {
    fnv,
    gapIndex,
    splitTargetWords,
    extractVisualBlocks,
    prepareFonts,
    analyzeImage,
    scoreAccounts
  };
})(window);
