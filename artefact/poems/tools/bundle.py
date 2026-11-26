#!/usr/bin/env python3
"""Stitch the page back into one self-contained HTML file (for sending, offline use, or pasting into a chat).

    python3 tools/bundle.py [out.html]        default: ./poems-in-ink.html

The stylesheet and every <script src> listed in index.html are inlined in the same order, each script in its own
<script> tag, so the bundle runs exactly like the split page. Fonts still come from Google Fonts when online; the
small font of rare characters (fonts/) is carried inside the file.
"""
import base64, pathlib, re, sys

root = pathlib.Path(__file__).resolve().parent.parent
out = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else 'poems-in-ink.html')
html = (root / 'index.html').read_text(encoding='utf-8')

def css(m):
    """a stylesheet, with the files it names (the font of rare characters) carried inside it"""
    sheet = root / m.group(1)
    def carried(u):
        f = sheet.parent / u.group(1)
        kind = {'.woff2': 'font/woff2', '.woff': 'font/woff', '.png': 'image/png', '.svg': 'image/svg+xml'}.get(f.suffix, 'application/octet-stream')
        return f'url(data:{kind};base64,{base64.b64encode(f.read_bytes()).decode()})'
    return '<style>\n' + re.sub(r'url\((?!data:|https?:)["\']?([^)"\']+)["\']?\)', carried, sheet.read_text(encoding='utf-8')) + '</style>'

def js(m):
    src = (root / m.group(1)).read_text(encoding='utf-8')
    if re.search(r'</script', src, re.I):
        sys.exit(f'{m.group(1)} contains "</script" and cannot be inlined')
    return f'<script>\n// ---- {m.group(1)}\n{src}</script>'

html = html.replace('<script src="voice/index.js"></script>\n', '')   # the bundle is one file: it carries no recordings
html = re.sub(r'<link rel="stylesheet" href="(?!https?:)([^"]+)">', css, html)
html = re.sub(r'<script src="([^"]+)"></script>', js, html)
out.write_text(html, encoding='utf-8')
print(f'wrote {out} ({out.stat().st_size:,} bytes)')
