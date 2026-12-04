#!/usr/bin/env python3
"""Generate content/<subject>/trace-index.json directly from the live lecture pages' DOM.

    python3 tools/build-trace-index.py                 every subject in content/ that has lectures
    python3 tools/build-trace-index.py 3400100         one subject (1904102, 3400100, discrete-math …)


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
SITE_DIR = os.path.abspath(os.path.join(ROOT, os.environ.get("FORLAB_SITE", "../forlab-interactive")))


def subjects():
    """the subjects to index: those named on the command line, or every one in content/ with lectures"""
    import sys
    named = sys.argv[1:]
    if named:
        return named
    out = []
    for d in sorted(os.listdir(os.path.join(ROOT, "content"))):
        if glob.glob(os.path.join(ROOT, "content", d, "lecture-*.js")):
            out.append(d)
    return out


def main():
    for subject in subjects():
        build(subject)


def build(subject):
    CONTENT_DIR = os.path.join(ROOT, "content", subject)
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

        def do_GET(self):
            if self.path.startswith("/__src/"):
                # English for Computing and Discrete Mathematics ask for /__src/<code>; other subjects for /__src/<subject>/<code>
                code = self.path[len("/__src/"):].split("?")[0].split("/")[-1]
                if code in sources:
                    body = sources[code].encode("utf-8")
                    self.send_response(200)
                    self.send_header("Content-Type", "application/javascript; charset=utf-8")
                    self.send_header("Content-Length", str(len(body)))
                    self.end_headers()
                    self.wfile.write(body)
                    return
                self.send_error(404)
                return
            super().do_GET()

        def log_message(self, *a):
            pass

    srv = ThreadingHTTPServer(("127.0.0.1", 0), Handler)
    port = srv.server_address[1]
    threading.Thread(target=srv.serve_forever, daemon=True).start()

    index = {}
    launch_args = ["--disable-dev-shm-usage", "--disable-gpu", "--no-sandbox"]
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True, args=launch_args, executable_path=os.environ.get("FORLAB_CHROMIUM") or None)
        for code in codes:
            slug = "lecture-" + code.replace(".", "-")
            for attempt in range(2):
                ctx = None
                try:
                    ctx = browser.new_context(viewport={"width": 1280, "height": 900}, reduced_motion="reduce")
                    page = ctx.new_page()
                    page.add_init_script("window.FORLAB_GATE = false; window.FORLAB_LECTURES_FROM = '/__src/';")
                    page.route("**/*", lambda route: route.continue_() if route.request.url.startswith(f"http://127.0.0.1:{port}/") else route.abort())
                    page.goto(f"http://127.0.0.1:{port}/subjects/{subject}/{slug}/", wait_until="domcontentloaded")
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
                    print(f"{subject} lecture {code}: {len(items)} markable targets")
                    ctx.close()
                    break
                except Exception:
                    if ctx:
                        try:
                            ctx.close()
                        except Exception:
                            pass
                    if attempt == 1:
                        raise
                    try:
                        browser.close()
                    except Exception:
                        pass
                    browser = p.chromium.launch(headless=True, args=launch_args, executable_path=os.environ.get("FORLAB_CHROMIUM") or None)
        browser.close()

    srv.shutdown()
    out_path = os.path.join(CONTENT_DIR, "trace-index.json")
    with open(out_path, "w", encoding="utf-8") as f:
        json.dump(index, f, ensure_ascii=False, separators=(",", ":"))
    print(f"Wrote {out_path} ({os.path.getsize(out_path):,} bytes, {sum(len(v) for v in index.values())} total targets)")


if __name__ == "__main__":
    main()
