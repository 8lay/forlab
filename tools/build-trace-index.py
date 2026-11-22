#!/usr/bin/env python3
"""Generate content/1904102/trace-index.json directly from the live lecture.js DOM.

Ensures 100% parity with 02-marks.js markTargets() indices (i), section numbers (s),
inter-word gap counts (c), and exact target text (t) across every lecture.
"""
import glob
import json
import os
import re
import threading
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from playwright.sync_api import sync_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CONTENT_DIR = os.path.join(ROOT, "content", "1904102")
SITE_DIR = os.path.abspath(os.path.join(ROOT, os.environ.get("FORLAB_SITE", "../forlab-interactive")))


def main():
    files = sorted(glob.glob(os.path.join(CONTENT_DIR, "lecture-*.js")))
    sources = {}
    for f in files:
        m = re.search(r"lecture-(\d+)-(\d+)\.js$", f)
        if m:
            code = f"{m.group(1)}.{m.group(2)}"
            sources[code] = open(f, "r", encoding="utf-8").read()
    codes = sorted(sources.keys(), key=lambda c: [int(n) for n in c.split(".")])

    class Handler(SimpleHTTPRequestHandler):
        def __init__(self, *a, **kw):
            super().__init__(*a, directory=SITE_DIR, **kw)

        def log_message(self, *a):
            pass

    srv = ThreadingHTTPServer(("127.0.0.1", 0), Handler)
    port = srv.server_address[1]
    threading.Thread(target=srv.serve_forever, daemon=True).start()

    index = {}
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True, args=["--disable-dev-shm-usage", "--disable-gpu"])
        page = browser.new_page(viewport={"width": 1280, "height": 900})
        page.add_init_script("window.FORLAB_GATE = false;")

        def handle_api(route):
            url = route.request.url
            m = re.search(r"/api/lectures/\d+/(\d+\.\d+)$", url)
            if m and m.group(1) in sources:
                route.fulfill(
                    status=200,
                    content_type="application/json",
                    body=json.dumps({"source": sources[m.group(1)]}),
                )
                return
            route.fulfill(status=200, content_type="application/json", body="{}")

        page.route("**/*azurewebsites.net/**", handle_api)

        for code in codes:
            slug = "lecture-" + code.replace(".", "-")
            page.goto(f"http://127.0.0.1:{port}/subjects/1904102/{slug}/", wait_until="networkidle")
            page.wait_for_selector(".scene", state="attached", timeout=10000)
            items = page.evaluate("""() => {
                const WIDE = "\\u2004", MIN_GAPS = 6;
                const targets = Array.from(document.querySelectorAll(".scene p, .scene li"))
                    .filter(e => !(e.tagName === "LI" && e.querySelector("p")));
                const out = [];
                targets.forEach((e, idx) => {
                    const w = document.createTreeWalker(e, NodeFilter.SHOW_TEXT, null);
                    let n, full = "";
                    while ((n = w.nextNode())) full += n.nodeValue;
                    const list = [];
                    for (let i = 1; i < full.length - 1; i++) {
                        const c = full.charAt(i);
                        if ((c === " " || c === WIDE) && /\\S/.test(full.charAt(i - 1)) && /\\S/.test(full.charAt(i + 1))) list.push(i);
                    }
                    if (list.length >= MIN_GAPS) {
                        const scene = e.closest(".scene");
                        const sec = scene ? Number(scene.dataset.i) + 1 : 0;
                        out.push({ i: idx, s: sec, c: list.length, t: full.replace(/\\u2004/g, " ") });
                    }
                });
                return out;
            }""")
            index[code] = items
            print(f"Lecture {code}: {len(items)} markable targets")
        browser.close()

    out_path = os.path.join(CONTENT_DIR, "trace-index.json")
    with open(out_path, "w", encoding="utf-8") as f:
        json.dump(index, f, ensure_ascii=False, separators=(",", ":"))
    print(f"Wrote {out_path} ({os.path.getsize(out_path):,} bytes, {sum(len(v) for v in index.values())} total targets)")


if __name__ == "__main__":
    main()
