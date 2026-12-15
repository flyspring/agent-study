"""Read-only structural QA, no external libraries. Run from repository root."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit
import re, subprocess, sys, json
lock = json.loads(Path("source-lock.json").read_text(encoding="utf-8-sig"))

class Review(HTMLParser):
    def __init__(self):
        super().__init__()
        self.links, self.ids, self.tests, self.code = [], [], [], None
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if "id" in a:
            self.ids.append(a["id"])
        for key in ("href", "src"):
            if key in a:
                self.links.append(a[key])
        if tag == "pre" and a.get("class") == "code":
            self.code = []
    def handle_data(self, data):
        if self.code is not None:
            self.code.append(data)
    def handle_endtag(self, tag):
        if tag == "pre" and self.code is not None:
            snippet = "".join(self.code)
            if snippet.startswith("import sqlite3"):
                self.tests.append(snippet)
            self.code = None

root = Path("lessons/deep")
for name in ("loop", "memory", "personal", "data", "coding"):
    page = root / (name + ".html")
    raw = page.read_text(encoding="utf-8-sig")
    r = Review()
    r.feed(raw)
    assert len(r.ids) == len(set(r.ids))
    for href in r.links:
        parts = urlsplit(href)
        if parts.scheme:
            assert parts.scheme == "https"
            if parts.netloc == "github.com":
                assert href.split("#")[0] in lock, href
                assert re.search(r"/blob/[0-9a-f]{40}/.+#L[1-9]\d*-L\d+", href), href
        elif parts.path:
            assert (root / parts.path).is_file(), href
        else:
            assert parts.fragment in r.ids, href
    assert "experiment" in r.ids and len(r.tests) == 1 and "<svg" in raw
    compile(r.tests[0], str(page), "exec")
    print(name, "PASS", len(r.links), "links", raw.count("<svg"), "diagrams")
subprocess.run([sys.executable, str(root / "contracts.py")], check=True)
