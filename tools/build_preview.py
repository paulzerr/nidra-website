#!/usr/bin/env python3
"""Build a portable HTML review copy from the website's actual manual and CSS."""

import base64
from html import unescape
import mimetypes
from pathlib import Path
import re
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parents[1]
DOCS = ROOT / "docs"


def main():
    html = (DOCS / "manual.html").read_text(encoding="utf-8")
    css = (DOCS / "style.css").read_text(encoding="utf-8")
    html = html.replace('<link rel="stylesheet" href="style.css">', "<style>\n" + css + "\n</style>")
    html = html.replace("<title>NIDRA manual</title>", "<title>NIDRA website preview</title>")

    def embed_image(match):
        source = unescape(match.group(2))
        url = urlsplit(source)
        if url.scheme or url.netloc:
            return match.group(0)
        path = (DOCS / url.path).resolve()
        if not path.is_relative_to(DOCS.resolve()):
            raise ValueError("Preview images must be inside docs/")
        mime = mimetypes.guess_type(path.name)[0] or "application/octet-stream"
        data = base64.b64encode(path.read_bytes()).decode("ascii")
        return match.group(1) + "data:" + mime + ";base64," + data + match.group(3)

    html = re.sub(r'(<img\b[^>]*\bsrc=")([^"]+)(")', embed_image, html)
    # Review the dated numbers already in the HTML, with no background requests.
    html = html.replace('    <script src="download-stats.js" defer></script>\n', "")
    html = "\n".join(line.rstrip() for line in html.splitlines()).rstrip() + "\n"
    output = ROOT / "previews/website.html"
    output.parent.mkdir(exist_ok=True)
    output.write_text(html, encoding="utf-8")
    print("Preview:", output)
    print("Styles and images are embedded; web fonts use the site's existing Google Fonts link.")


if __name__ == "__main__":
    main()
