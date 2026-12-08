/* Browser test for the exam portal (admin/examportal/) and the exam app on the website (exam/, forlab.me/exam).
   Needs the fake API with the exam demo: EXAM_DEMO=1 node docs/session/dev/fake-api.mjs 3999
   The pages are served from the repository by Playwright itself (http://localhost:8766/..., answered by Playwright from the repository; no server).
   Screenshots go to docs/session/dev/shots/exam/. */
const { chromium } = require("playwright");
const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "../../..");
const SHOTS = path.join(__dirname, "shots", "exam");
const API = "http://localhost:3999";
const SITE = "http://localhost:8766"; /* never actually served: Playwright answers from the repository */
fs.mkdirSync(SHOTS, { recursive: true });
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".woff2": "font/woff2", ".png": "image/png", ".ico": "image/x-icon", ".json": "application/json" };

let failures = 0, checks = 0;
const check = (cond, msg) => { checks++; if (!cond) { failures++; console.log("FAIL:", msg); } else console.log("ok:", msg); };

async function page(browser, { width = 1280, height = 760, admin = false } = {}) {
  const ctx = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 1 });
  await ctx.route(SITE + "/**", async (route) => {
    let p = decodeURIComponent(new URL(route.request().url()).pathname);
    /* the API on the same address, passed through to the fake API */
    if (p.startsWith("/api/")) {
      const u = new URL(route.request().url());
      const resp = await route.fetch({ url: API + u.pathname + u.search });
      return route.fulfill({ response: resp });
    }
    if (p.endsWith("/")) p += "index.html";
    const file = path.join(ROOT, p);
    if (!file.startsWith(ROOT) || !fs.existsSync(file)) return route.fulfill({ status: 404, body: "" });
    route.fulfill({ status: 200, contentType: TYPES[path.extname(file)] || "application/octet-stream", body: fs.readFileSync(file) });
  });
  await ctx.addInitScript(({ api, admin }) => {
    window.FORLAB_API = api; window.FORLAB_GUARD = false;
    if (admin) sessionStorage.setItem("forlab_admin_token", "admin-token");
  }, { api: SITE, admin });
  const pg = await ctx.newPage();
  const errors = [];
  pg.on("pageerror", (e) => errors.push(e.message));
  pg.on("console", (m) => { if (m.type() === "error" && !/Failed to load resource/.test(m.text())) errors.push(m.text()); });
  pg.on("dialog", (d) => d.accept(d.type() === "prompt" ? "test" : undefined));
  return { pg, ctx, errors };
}
const wideOf = (pg) => pg.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);

(async () => {
  const browser = await chromium.launch();

  /* ================= the exam portal ================= */
  {
    const { pg, errors } = await page(browser, { admin: true });
    await pg.goto(SITE + "/admin/examportal/#subjects");
    await pg.waitForSelector("#subject-list button");
    check((await pg.locator("#subject-list button").count()) === 3, "three demo subjects are listed");
    await pg.locator("#subject-list button", { hasText: "English for Computing" }).click();
    await pg.waitForSelector("#units .unit");
    check((await pg.locator("#units .unit").count()) === 6, "English for Computing has six units");
    const tags = await pg.locator("#units .unit").first().locator("[data-tag]:checked").count();
    check(tags === 2, "week 1 is tagged Midterm and Final");
    await pg.selectOption("#draw-choice", { label: "Final exam" });
    await pg.click("#draw-go");
    await pg.waitForSelector("#draw-out .unit");
    const quotas = await pg.$$eval("#draw-out .unit .head .mono", (els) => els.map((e) => Number(e.textContent.split(" ")[0])));
    check(quotas.length === 6 && quotas.reduce((a, b) => a + b, 0) === 30, "the Final draw shares 30 over six weeks: " + quotas);
    await pg.screenshot({ path: path.join(SHOTS, "portal-subjects.png"), fullPage: true });

    /* the server restarting (after an update): a draw is tried again; a save is not, and says so plainly */
    {
      let calls = 0, down = 1;
      const hit = async (route) => { calls++; if (down-- > 0) return route.abort("connectionrefused"); return route.fallback(); };
      await pg.route("**/draw-preview", hit);
      await pg.evaluate(() => { document.querySelector("#draw-out").replaceChildren(); document.querySelector("#draw-status").textContent = ""; });
      await pg.click("#draw-go");
      await pg.waitForSelector("#draw-out .unit", { timeout: 15000 });
      check(calls === 2, "a draw that could not reach the server is tried again and works: " + calls + " requests");
      calls = 0; down = 99;
      await pg.click("#draw-go");
      await pg.waitForFunction(() => /Could not reach the server/.test(document.querySelector("#draw-status").textContent), null, { timeout: 15000 });
      check(calls === 3, "a draw is tried three times in all, then says the server could not be reached: " + calls + " requests");
      await pg.unroute("**/draw-preview", hit);
      let saves = 0;
      const saveHit = (route) => { saves++; return route.abort("connectionrefused"); };
      await pg.route("**/api/admin/exams/subjects/1904102", saveHit);
      await pg.evaluate(() => (document.querySelector("#save-status").textContent = ""));
      await pg.click("#save-subject");
      await pg.waitForFunction(() => /Could not reach the server/.test(document.querySelector("#save-status").textContent), null, { timeout: 15000 });
      check(saves === 1, "a save that could not reach the server is not sent again: " + saves + " request");
      await pg.unroute("**/api/admin/exams/subjects/1904102", saveHit);
    }

    /* each exam chooses how many questions (empty: all of them) and the marks for each question */
    const finalRow = pg.locator("#tiers .tier").nth(1);
    check((await finalRow.locator("[data-k=size]").inputValue()) === "30" && (await finalRow.locator("[data-k=marks]").getAttribute("placeholder")) === "Own", "each exam has Questions and Marks each");
    await finalRow.locator("[data-k=size]").fill("");
    await finalRow.locator("[data-k=marks]").fill("2");
    await pg.evaluate(() => (document.querySelector("#save-status").textContent = ""));
    await pg.click("#save-subject");
    await pg.waitForFunction(() => /Saved/.test(document.querySelector("#save-status").textContent));
    await pg.selectOption("#draw-choice", { label: "Final exam" });
    await pg.evaluate(() => (document.querySelector("#draw-status").textContent = ""));
    await pg.click("#draw-go");
    await pg.waitForFunction(() => /marks/.test(document.querySelector("#draw-status").textContent));
    const drawSay = await pg.textContent("#draw-status");
    const drawN = Number(drawSay.split(" ")[0]);
    check(drawN > 30 && drawSay.includes(`${drawN * 2} marks (2 for each question)`), "an empty Questions box draws every question, 2 marks each: " + drawSay);
    await pg.fill("#ue-size", "100");
    await pg.evaluate(() => (document.querySelector("#save-status").textContent = ""));
    await pg.click("#save-subject");
    await pg.waitForFunction(() => /Saved/.test(document.querySelector("#save-status").textContent));
    await pg.selectOption("#draw-choice", { index: 2 }); /* week 1's own exam */
    await pg.evaluate(() => (document.querySelector("#draw-status").textContent = ""));
    await pg.click("#draw-go");
    await pg.waitForFunction(() => /marks/.test(document.querySelector("#draw-status").textContent));
    const shortSay = await pg.textContent("#draw-status");
    check(/set to 100, but its units have only \d+, so it uses all of them/.test(shortSay), "more than the bank holds: the exam uses all it has: " + shortSay);
    await pg.screenshot({ path: path.join(SHOTS, "portal-exam-size.png"), fullPage: true });
    /* put the demo back */
    await finalRow.locator("[data-k=size]").fill("30"); await finalRow.locator("[data-k=marks]").fill("");
    await pg.fill("#ue-size", "30");
    await pg.evaluate(() => (document.querySelector("#save-status").textContent = ""));
    await pg.click("#save-subject");
    await pg.waitForFunction(() => /Saved/.test(document.querySelector("#save-status").textContent));

    /* a new subject with the First + Second + Final preset */
    await pg.selectOption("#new-subject", "");
    await pg.fill("#new-id", "demo-new");
    await pg.click("#new-go");
    await pg.fill("#s-name", "Demo subject");
    check((await pg.locator("#units .unit [data-k=title]").first().inputValue()) === "", "a new unit starts with no title (it is already called Unit 1)");
    await pg.locator("#units").screenshot({ path: path.join(SHOTS, "portal-new-unit.png") });
    await pg.click("[data-preset=fsf]");
    check((await pg.locator("#tiers .tier").count()) === 3, "the preset gives First, Second and Final");
    await pg.locator("#units .unit [data-tag]").first().check();
    await pg.locator("#units .topic input").first().fill("Demo topic");
    await pg.click("#save-subject");
    await pg.waitForFunction(() => /Saved/.test(document.querySelector("#save-status").textContent));
    check((await pg.locator("#subject-list button").count()) === 4, "the new subject is saved and listed");
    check(!/Unit (\d+): Unit \1\b/.test(await pg.evaluate(() => document.body.innerText + [...document.querySelectorAll("option")].map((o) => o.text).join("\n"))), "no unit is named twice (\"Unit 1: Unit 1\")");

    /* the question bank: cascade filters, authoring, keyword search, edit, delete, import */
    await pg.click("[data-tab=bank]");
    await pg.selectOption("#f-subject", "discrete-math");
    await pg.waitForFunction(() => document.querySelectorAll("#q-list tr").length > 5);
    const all = await pg.textContent("#q-total");
    await pg.selectOption("#f-unit", { index: 2 });
    await pg.waitForTimeout(300);
    check((await pg.textContent("#q-total")) !== all && !(await pg.isDisabled("#f-topic")), "choosing a unit narrows the list and opens the topics: " + (await pg.textContent("#q-total")));
    await pg.fill("#q-text", "Browser test question?");
    const chs = pg.locator("#q-choices .ch input[type=text]");
    await chs.nth(0).fill("first"); await chs.nth(1).fill("second"); await chs.nth(2).fill("third"); await chs.nth(3).fill("fourth");
    await pg.locator("#q-choices .ch input[type=radio]").nth(2).check();
    const unitBefore = await pg.inputValue("#q-unit"), topicBefore = await pg.inputValue("#q-topic");
    await pg.click("#q-save-next");
    await pg.waitForFunction(() => /Added/.test(document.querySelector("#q-status").textContent));
    check((await pg.inputValue("#q-unit")) === unitBefore && (await pg.inputValue("#q-topic")) === topicBefore && (await pg.inputValue("#q-text")) === "", "Save and add another keeps the unit and topic, and clears the question");
    await pg.fill("#f-q", "browser test");
    await pg.waitForFunction(() => /\(1\)/.test(document.querySelector("#q-total").textContent));
    check((await pg.locator("#q-list .right").textContent()) === "third", "keyword search finds it, with the right answer marked");
    await pg.click("#q-list button:has-text('Edit')");
    await pg.fill("#q-text", "Browser test question, edited?");
    await pg.click("#q-save");
    await pg.waitForFunction(() => /edited/.test(document.querySelector("#q-list").textContent));
    check(true, "editing a question saves it");
    await pg.click("#q-list button:has-text('Delete')");
    await pg.waitForFunction(() => /\(0\)/.test(document.querySelector("#q-total").textContent));
    check(true, "deleting a question removes it");
    await pg.fill("#f-q", "");
    await pg.fill("#imp-text", "unit,topic,question,choice1,choice2,correct\n9,nope,Q?,a,b,1\n");
    await pg.click("#imp-go");
    await pg.waitForSelector("#imp-status li");
    check(/Nothing was imported/.test(await pg.textContent("#imp-status")), "a bad import shows its problems and imports nothing");
    /* Export: downloads the whole bank as a file the import takes back */
    for (const format of ["csv", "json"]) {
      await pg.selectOption("#exp-format", format);
      const [dl] = await Promise.all([pg.waitForEvent("download"), pg.click("#exp-go")]);
      const file = fs.readFileSync(await dl.path(), "utf8");
      const n = Number((await pg.textContent("#exp-status")).match(/Downloaded (\d+)/)[1]);
      check(dl.suggestedFilename().startsWith("question-bank-discrete-math-") && dl.suggestedFilename().endsWith("." + format), `the ${format} export downloads as ${dl.suggestedFilename()}`);
      check(format === "csv" ? file.startsWith("\uFEFFunit,topic,question,choice1") && file.trim().split("\r\n").length >= n + 1 : JSON.parse(file).length === n, `the ${format} file holds all ${n} questions`);
    }
    await pg.selectOption("#f-subject", "3400100");
    await pg.waitForFunction(() => document.querySelectorAll("#q-list tr").length > 1);
    const [ncDl] = await Promise.all([pg.waitForEvent("download"), pg.click("#exp-go")]);
    check(/[\u0600-\u06FF]/.test(fs.readFileSync(await ncDl.path(), "utf8")), "the National Culture export keeps its Arabic text");
    /* an import into a topic the unit does not have yet offers to add it */
    await pg.selectOption("#imp-format", "csv");
    await pg.fill("#imp-text", "unit,topic,question,choice1,choice2,correct\n4,موضوع تجريبي جديد,سؤال تجريبي أول؟,أ,ب,1\n4,موضوع تجريبي جديد,سؤال تجريبي ثانٍ؟,ج,د,2\n");
    await pg.click("#imp-go");
    await pg.waitForSelector("#imp-add-go");
    check(/Add this topic and import/.test(await pg.textContent("#imp-add-go")) && /Unit 4: موضوع تجريبي جديد/.test(await pg.textContent(".imp-add")), "a missing topic is named, with a button to add it");
    await pg.screenshot({ path: path.join(SHOTS, "portal-import-new-topic.png"), clip: await pg.locator("#imp-status").boundingBox() });
    await pg.click("#imp-add-go");
    await pg.waitForFunction(() => /Imported 2 questions/.test(document.querySelector("#imp-status").textContent));
    check(/Added the topic: موضوع تجريبي جديد \(unit 4\)/.test(await pg.textContent("#imp-status")), "the topic is added and both questions imported");
    check(await pg.locator("#f-subject").inputValue() === "3400100", "the bank still shows National Culture afterwards");
    await pg.selectOption("#f-unit", { label: "Unit 4" }).catch(async () => pg.selectOption("#f-unit", { index: 1 }));
    check((await pg.$$eval("#f-topic option", (o) => o.map((x) => x.textContent))).includes("موضوع تجريبي جديد"), "the new topic is in the topic filter at once");
    await pg.selectOption("#f-subject", "discrete-math");
    await pg.waitForFunction(() => document.querySelectorAll("#q-list tr").length > 5);
    await pg.screenshot({ path: path.join(SHOTS, "portal-bank.png"), fullPage: true });

    /* security: simulate (test mode), the timeout shows, lift it */
    await pg.click("[data-tab=security]");
    await pg.waitForSelector("#set-test");
    check(await pg.isChecked("#set-test"), "test mode is on in the demo");
    await pg.fill("#sim-user", "demo_one");
    await pg.selectOption("#sim-cat", "recording");
    await pg.check("#sim-signals input[value=capture-api-active]");
    await pg.check("#sim-signals input[value=gamebar-installed]");
    await pg.click("#sim-go");
    await pg.waitForFunction(() => /Logged only/.test(document.querySelector("#sim-status").textContent));
    check(true, "one real signal plus an installed program: logged only");
    await pg.check("#sim-signals input[value=recorder-capturing]");
    await pg.click("#sim-go");
    await pg.waitForFunction(() => /Counted/.test(document.querySelector("#sim-status").textContent));
    await pg.waitForSelector("#people .pill.warn");
    check(/Timeout/.test(await pg.textContent("#people")), "two real signals: counted, and the timeout shows");
    await pg.screenshot({ path: path.join(SHOTS, "portal-security.png"), fullPage: true });
    await pg.click("#people button:has-text('Lift timeout')");
    await pg.waitForFunction(() => /Lifted/.test(document.querySelector("#people-status").textContent));
    check(!(await pg.locator("#people .pill.warn").count()), "Lift timeout clears it");
    await pg.locator("#incidents button:has-text('Dismiss')").first().click();
    await pg.waitForFunction(() => /Dismissed/.test(document.querySelector("#people-status").textContent));
    check(true, "an incident can be dismissed");
    check(errors.length === 0, "no page errors in the portal: " + errors.join(" | "));

    /* phone width */
    await pg.setViewportSize({ width: 390, height: 800 });
    for (const t of ["subjects", "bank", "results", "security"]) {
      await pg.click(`[data-tab=${t}]`); await pg.waitForTimeout(250);
      check((await wideOf(pg)) <= 0, `no sideways scrolling on a phone (${t})`);
    }
    await pg.click("[data-tab=results]"); await pg.waitForTimeout(300);
    await pg.screenshot({ path: path.join(SHOTS, "portal-phone.png"), fullPage: false });
  }

  /* ================= the exam app on the website ================= */
  async function signIn(pg, user) {
    await pg.fill("#in-user", user); await pg.fill("input[name=password]", "demo-pass-1"); await pg.click("#login-go");
  }
  {
    const { pg, errors } = await page(browser);
    await pg.goto(SITE + "/exam/");
    const bar = await pg.evaluate(() => ({ title: document.title, text: document.querySelector(".titlebar").textContent, buttons: document.querySelectorAll(".titlebar button.w").length }));
    check(bar.title === "Forlab exam" && !/preview/i.test(bar.text) && bar.buttons === 3, "it looks like the app: its own title bar, icon and three window buttons, no 'preview': " + JSON.stringify(bar));
    await pg.screenshot({ path: path.join(SHOTS, "client-1-login.png") });
    await signIn(pg, "demo_none");
    await pg.waitForSelector("#s-subjects.on");
    check(/not registered/.test(await pg.textContent("#subject-list")), "a student with no subjects sees none");
    check(errors.length === 0, "no page errors: " + errors.join(" | "));
  }
  {
    const { pg, errors } = await page(browser);
    await pg.goto(SITE + "/exam/");
    await signIn(pg, "demo_paid");
    await pg.waitForSelector("#s-subjects.on");
    check((await pg.locator("#subject-list button").count()) === 3, "a registered student sees their three subjects");
    check((await pg.textContent("#s-subjects .r")) === "demo_paid", "the username is shown top right");
    await pg.screenshot({ path: path.join(SHOTS, "client-2-subjects.png") });
    await pg.click("#subject-list button:has-text('English for Computing')");
    await pg.waitForSelector("#s-mode.on");
    check((await pg.locator("#modes .sq").count()) === 6, "Chapter/Unit boxes 1 to 6");
    check(JSON.stringify(await pg.$$eval("#modes .bar:not(.units)", (b) => b.map((x) => x.textContent))) === '["Midterm exam","Final exam"]', "the exams come from the subject's setup");
    check(await pg.isDisabled("#confirm"), "تأكيد waits for a choice");
    await pg.click("#modes .bar:has-text('Midterm exam')");
    await pg.screenshot({ path: path.join(SHOTS, "client-3-mode.png") });
    await pg.click("#confirm");
    await pg.waitForSelector("#s-exam.on .tile");
    check(/^\d+$/.test(await pg.textContent("#s-exam [data-timer]")) && (await pg.textContent("#s-exam .timer")).includes("الوقت المتبقي:") && !/دقائق|minute/i.test(await pg.textContent("#s-exam .timer")), "the timer shows only a number of minutes, with no unit word");
    check((await pg.textContent("#s-exam [data-subject]")) === "English for Computing", "the subject is the title");
    const qx = await pg.locator("#qbox").boundingBox(), cx = await pg.locator("#choices").boundingBox();
    check(qx.x < cx.x && Math.abs(qx.height - cx.height) < 3, "English: the question on the left, choices on the right, equal heights");
    await pg.locator(".tile").nth(1).click();
    await pg.waitForTimeout(250);
    check((await pg.locator(".tile[aria-checked=true]").count()) === 1, "clicking a tile selects it");
    await pg.screenshot({ path: path.join(SHOTS, "client-4-exam.png") });
    /* the last answer box ends level with the bottom of the question box */
    const lastTile = await pg.locator(".tile").last().boundingBox(), qbx = await pg.locator("#qbox").boundingBox();
    check(Math.abs((lastTile.y + lastTile.height) - (qbx.y + qbx.height)) < 2, "the answer boxes end level with the question box: " + Math.round(lastTile.y + lastTile.height) + " vs " + Math.round(qbx.y + qbx.height));
    /* answer boxes alternate: 1st and 3rd #0078D7, 2nd and 4th a lighter blue */
    const bgs = await pg.$$eval(".tile", (ts) => ts.map((t) => getComputedStyle(t).backgroundColor));
    check(bgs[0] === "rgb(0, 120, 215)" && bgs[2] === bgs[0] && bgs[1] === "rgb(30, 136, 221)" && bgs[3] === bgs[1], "answer boxes alternate dark and light blue: " + bgs.join(" "));
    /* the Windows 10 radio button: 13px, #333 ring, white; the chosen one has a dark dot; blue ring under the mouse */
    await pg.mouse.move(2, 2); await pg.waitForTimeout(200);
    const rb = await pg.$$eval(".tile .rb", (rs) => rs.map((r) => ({ w: r.getBoundingClientRect().width, round: getComputedStyle(r).borderTopLeftRadius === "50%", ring: getComputedStyle(r).borderTopColor, dot: getComputedStyle(r.firstElementChild).backgroundColor })));
    check(rb.every((r) => r.w === 13 && r.round && r.ring === "rgb(51, 51, 51)"), "radio buttons are round, 13px, with a #333 ring: " + JSON.stringify(rb[0]));
    check(rb[1].dot === "rgb(51, 51, 51)" && rb[0].dot === "rgba(0, 0, 0, 0)", "only the chosen radio button has the dark dot");
    await pg.locator(".tile").nth(2).hover(); await pg.waitForTimeout(250);
    check(await pg.locator(".tile").nth(2).locator(".rb").evaluate((r) => getComputedStyle(r).borderTopColor) === "rgb(0, 84, 153)", "under the mouse the ring turns Windows dark blue, visible on the blue box");
    await pg.screenshot({ path: path.join(SHOTS, "client-4c-radio-hover.png"), clip: await pg.locator("#choices").boundingBox(), scale: "device" });
    await pg.mouse.move(2, 2);
    /* the counter has no box of its own: the page's grey shows through */
    check(await pg.$eval("#qnum", (e) => getComputedStyle(e).backgroundColor === "rgba(0, 0, 0, 0)"), "the 1 / N counter has no white box");
    /* dragging over the question highlights it, with no real selection (so no browser popup) and no menu */
    const qb = await pg.locator("#qtext").boundingBox();
    await pg.mouse.move(qb.x + 4, qb.y + 8); await pg.mouse.down();
    await pg.mouse.move(qb.x + Math.min(qb.width - 4, 260), qb.y + 8, { steps: 8 }); await pg.mouse.up();
    const hl = await pg.evaluate(() => { const h = CSS.highlights.get("exam-q"); const r = h && [...h][0]; return { text: r ? r.toString() : "", sel: String(getSelection()) }; });
    check(hl.text.length > 3 && hl.sel === "", "dragging highlights part of the question, with no browser selection: " + JSON.stringify(hl));
    await pg.screenshot({ path: path.join(SHOTS, "client-4b-highlight.png") });
    await pg.mouse.click(5, 5);
    check(await pg.evaluate(() => !CSS.highlights.has("exam-q")), "a click elsewhere clears the highlight");
    await pg.click("#next"); await pg.waitForFunction(() => /^2 \/ \d+$/.test(document.querySelector("#qnum").textContent));
    await pg.click("#mark");
    check((await pg.getAttribute("#mark", "aria-checked")) === "true", "Mark this question ticks its check box at once, without waiting for the server");
    await pg.waitForTimeout(300);
    check((await pg.getAttribute("#mark", "aria-checked")) === "true", "the mark stays once saved");
    const nav = await pg.evaluate(() => { const b = document.querySelector(".nav").getBoundingClientRect(), p = document.querySelector("#prev").getBoundingClientRect(), x = document.querySelector("#next").getBoundingClientRect();
      return { dx: Math.abs((p.left + x.right) / 2 - (b.left + b.right) / 2), dy: Math.abs((p.top + p.bottom) / 2 - (b.top + b.bottom) / 2) }; });
    check(await pg.$eval(".nav", (e) => ["Top", "Right", "Bottom", "Left"].every((sd) => getComputedStyle(e)["border" + sd + "Width"] === "1px" && getComputedStyle(e)["border" + sd + "Color"] === "rgb(122, 122, 122)")), "the Previous / Next box has the same border as the question box");
    check(nav.dx < 4 && nav.dy < 6, "Previous and Next sit in the middle of their box: " + JSON.stringify(nav));
    await pg.click("#prev"); await pg.waitForFunction(() => /^1 \/ \d+$/.test(document.querySelector("#qnum").textContent));
    check((await pg.locator(".tile[aria-checked=true]").count()) === 1, "the answer is still there after moving away and back");
    /* layout: the counter in its own column beside the question; no frame round the timer; a 13px check box */
    const lay = await pg.evaluate(() => { const c = document.querySelector("#qnum").getBoundingClientRect(), q = document.querySelector("#qs").getBoundingClientRect(), p = document.querySelector(".qpanel");
      return { side: c.right <= q.left + 1, top: c.top < q.top + 60, panelBorder: getComputedStyle(p).borderTopWidth + " " + getComputedStyle(p).borderTopColor, timerBorder: getComputedStyle(document.querySelector("#s-exam .timer")).borderTopWidth,
        box: document.querySelector("#mark .box").getBoundingClientRect().width }; });
    check(lay.side && lay.top, "English: the 1 / N counter is at the top of its own column, left of the question");
    check(lay.panelBorder === "1px rgb(122, 122, 122)", "the question panel has a Windows text box border: " + lay.panelBorder);
    check(lay.timerBorder === "0px" && lay.box === 13, "no frame round the time left; Mark this question is a 13px check box");
    /* Exam report: hidden until the last question is reached */
    check(await pg.locator("#to-report").isHidden(), "Exam report is hidden before the last question");
    for (let i = 0; i < 29; i++) await pg.click("#next");
    await pg.waitForFunction(() => /^30 \/ 30$/.test(document.querySelector("#qnum").textContent));
    check(await pg.locator("#to-report").isVisible() && !(await pg.isDisabled("#to-report")), "Exam report appears, ready, at the last question");
    await pg.screenshot({ path: path.join(SHOTS, "client-4d-last.png") });
    await pg.click("#to-report");
    await pg.waitForSelector("#s-report.on .cell");
    const cells = await pg.$$eval("#qgrid .cell", (cs) => cs.map((c) => ({ u: c.querySelector(".u").textContent, marked: c.querySelector("button").classList.contains("marked"), x: c.getBoundingClientRect().x })));
    check(cells.length === 30 && cells[0].u === "" && cells[1].u === "U" && cells[1].marked && cells.filter((c) => c.u === "U").length === 29, "the report: 1 answered, U beside the other 29, question 2 marked");
    check(new Set(cells.map((c) => Math.round(c.x))).size === 2 && cells[14].x < cells[15].x, "two columns: 1-15 and 16-30");
    /* a short window: no scroll bar; the boxes that don't fit go on in a new column, all in sight */
    const noScroll = () => pg.evaluate(() => { const g = document.querySelector("#qgrid"), gb = g.getBoundingClientRect(), cs = [...g.querySelectorAll(".cell")].map((c) => c.getBoundingClientRect());
      return { scroll: g.scrollHeight > g.clientHeight + 1 || getComputedStyle(g).overflowY === "auto" || getComputedStyle(g).overflowY === "scroll", inside: cs.every((c) => c.bottom <= gb.bottom + 1 && c.right <= innerWidth),
        cols: new Set(cs.map((c) => Math.round(c.x))).size, rows: getComputedStyle(g).gridTemplateRows.split(" ").length, firstOfCol2: cs.findIndex((c, i) => i > 0 && c.x > cs[0].x) + 1 }; });
    await pg.evaluate(() => document.fullscreenElement && document.exitFullscreen().catch(() => {})); await pg.waitForTimeout(200);
    await pg.setViewportSize({ width: 1280, height: 560 }); await pg.waitForTimeout(300);
    const short = await noScroll();
    check(!short.scroll && short.inside && short.cols >= 3 && short.rows < 15 && short.firstOfCol2 === short.rows + 1, "a short window: no scroll bar, every box in sight, the rest in new columns: " + JSON.stringify(short));
    await pg.screenshot({ path: path.join(SHOTS, "client-5-report-short.png") });
    await pg.setViewportSize({ width: 1280, height: 760 }); await pg.waitForTimeout(300);
    const tall = await noScroll();
    check(!tall.scroll && tall.inside && tall.cols === 2 && tall.rows === 15, "a tall window: back to 15 a column: " + JSON.stringify(tall));
    await pg.screenshot({ path: path.join(SHOTS, "client-5-report.png") });
    await pg.click("#qgrid .cell:nth-child(5) button");
    await pg.waitForFunction(() => /^5 \/ \d+$/.test(document.querySelector("#qnum").textContent));
    check(true, "a box in the report jumps to that question");
    check(await pg.locator("#to-report").isVisible() && (await pg.isDisabled("#to-report")), "back from the report, Exam report is greyed out");
    for (let i = 0; i < 24; i++) await pg.click("#next");
    await pg.waitForFunction(() => /^29 \/ 30$/.test(document.querySelector("#qnum").textContent));
    check(await pg.isDisabled("#to-report"), "still greyed out one question before the end");
    await pg.click("#next"); await pg.waitForFunction(() => /^30 \/ 30$/.test(document.querySelector("#qnum").textContent));
    check(!(await pg.isDisabled("#to-report")), "ready again at the last question");
    await pg.click("#to-report"); await pg.waitForSelector("#s-report.on");
    const eb = await pg.locator("#end-exam").boundingBox(), vp = pg.viewportSize();
    check(eb.x < 40 && eb.y + eb.height > vp.height - 40, "End exam is in the bottom left corner: " + JSON.stringify(eb));
    check(await pg.$eval("#end-exam", (b) => getComputedStyle(b.parentElement).borderTopWidth === "0px"), "End exam has no frame round it");
    await pg.click("#end-exam");
    await pg.waitForSelector("#ask-end.on");
    await pg.screenshot({ path: path.join(SHOTS, "client-5-end.png") });
    await pg.click("#end-no");
    check(!(await pg.locator("#ask-end.on").count()), "No keeps the exam open");
    await pg.click("#end-exam"); await pg.click("#end-yes");
    await pg.waitForSelector("#s-ended.on");
    const res = await pg.evaluate(() => ({ h: document.querySelector("#res-h").textContent, score: document.querySelector("#res-score").textContent, total: document.querySelector("#res-total").textContent, closed: document.body.classList.contains("closed") && getComputedStyle(document.querySelector(".titlebar")).visibility === "hidden" }));
    check(res.h === "نتيجتك هي:" && /^\d+(\.\d+)?$/.test(res.score) && res.total === "30" && res.closed, "Yes closes the exam window and shows the result window: " + JSON.stringify(res));
    await pg.screenshot({ path: path.join(SHOTS, "client-6-result.png") });
    await pg.click("#ended-ok");
    await pg.waitForSelector("#s-subjects.on");
    check(!(await pg.evaluate(() => document.body.classList.contains("closed"))) && (await pg.locator("#subject-list button").count()) > 0, "Ok goes back to the main window, still signed in, to choose a subject");
    await pg.waitForSelector("#s-subjects.on");

    /* the Arabic subject: right to left */
    await pg.click("#subject-list button:has-text('الثقافة الوطنية')");
    await pg.waitForSelector("#s-mode.on");
    check((await pg.$$eval("#modes .sq", (b) => b.map((x) => x.textContent))).join() === "4", "National Culture offers only unit 4 (the only one in the bank)");
    await pg.click("#modes .bar:has-text('الامتحان الثاني')"); await pg.click("#confirm");
    await pg.waitForFunction(() => /No units/.test(document.querySelector("#mode-err").textContent));
    check(true, "an exam with no units shows the server's message instead of starting");
    await pg.click("#modes .sq"); await pg.click("#confirm");
    await pg.waitForSelector("#s-exam.on .tile");
    const q2 = await pg.locator("#qbox").boundingBox(), c2 = await pg.locator("#choices").boundingBox();
    check(q2.x > c2.x, "Arabic: the question on the right, choices on the left");
    const tile = await pg.locator(".tile").first().evaluate((t) => { const rb = t.querySelector(".rb").getBoundingClientRect(), tx = t.querySelector(".tx").getBoundingClientRect(); return { rb: rb.x, tx: tx.x, dir: getComputedStyle(t.querySelector(".tx")).direction }; });
    check(tile.rb > tile.tx && tile.dir === "rtl", "Arabic: the radio button near the right edge, the text to its left");
    await pg.locator(".tile").nth(2).click(); await pg.waitForTimeout(200);
    await pg.screenshot({ path: path.join(SHOTS, "client-4-exam-arabic.png") });

    /* Print Screen during the exam: only a warning (the owner's rule), and the exam goes on */
    await pg.keyboard.press("PrintScreen");
    await pg.waitForSelector("#alert.on");
    check(/warning only/.test(await pg.textContent("#alert-text")), "Print Screen in an exam shows a warning");
    await pg.screenshot({ path: path.join(SHOTS, "client-7-print-screen.png") });
    await pg.click("#alert-ok");
    check((await pg.locator("#s-exam.on .tile").count()) > 0, "and the exam goes on");
    const incs = await (await fetch(API + "/debug/exams/incidents")).json();
    const lastInc = incs.filter((i) => i.username === "demo_paid").pop();
    check(lastInc && lastInc.status === "warned" && !lastInc.penalty, "the server records a warning, with no timeout: " + (lastInc && lastInc.status));
    check(await pg.evaluate(() => !document.dispatchEvent(new Event("copy", { cancelable: true }))), "copying is blocked during the exam");

    /* a violation during the exam, as the Windows app would report it: the exam stops, a timeout follows */
    const reported = await pg.evaluate(async ({ api }) => {
      /* the page keeps its token in memory; sign in again here to send the report */
      const login = await (await fetch(api + "/api/account/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ username: "demo_paid", password: "demo-pass-1" }) })).json();
      const me = await (await fetch(api + "/api/exam/me", { headers: { Authorization: "Bearer " + login.token } })).json();
      const r = await fetch(api + "/api/exam/violations", { method: "POST", headers: { "Content-Type": "application/json", Authorization: "Bearer " + login.token }, body: JSON.stringify({ sessionId: me.activeSession, category: "screenshot", confidence: "verified", reasonCode: "snip", signals: [{ code: "snip-hotkey" }, { code: "clipboard-image-new" }], client: { version: "browser-test" } }) });
      return r.json();
    }, { api: SITE });
    check(reported.counted && reported.standing.timeout, "a verified screenshot report counts and gives a timeout");
    await pg.click("#next");
    await pg.waitForSelector("#s-ended.on");
    check(/stopped because of a violation/.test(await pg.textContent("#ended-body")), "the open exam is stopped");
    await pg.click("#ended-ok");
    await pg.waitForSelector("#s-login.on #sanction:not([hidden])");
    check(/timeout/.test(await pg.textContent("#sanction")), "the sign-in screen shows the timeout countdown");
    await pg.screenshot({ path: path.join(SHOTS, "client-1-timeout.png") });
    await pg.waitForTimeout(2600);
    check(/over/.test(await pg.textContent("#sanction")), "the countdown ends (2 seconds in test mode)");
    check(errors.length === 0, "no page errors in the exam app: " + errors.join(" | "));
  }
  /* the end-of-time path, and narrow windows */
  {
    const { pg, errors } = await page(browser, { width: 1024, height: 640 });
    await pg.goto(SITE + "/exam/");
    await signIn(pg, "demo_one");
    await pg.waitForSelector("#s-subjects.on");
    check((await pg.locator("#subject-list button").count()) === 1, "registered for one subject: one");
    await pg.click("#subject-list button"); await pg.click("#modes .sq >> nth=0"); await pg.click("#confirm");
    await pg.waitForSelector("#s-exam.on .tile");
    check((await wideOf(pg)) <= 0, "no sideways scrolling at 1024px");
    await pg.screenshot({ path: path.join(SHOTS, "client-4-exam-1024.png") });
    check(errors.length === 0, "no page errors: " + errors.join(" | "));
  }

  await browser.close();
  console.log(`\n${checks - failures} of ${checks} checks passed.`);
  process.exit(failures ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
