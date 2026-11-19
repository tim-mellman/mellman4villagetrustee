"""Bundle the site into one self-contained preview.html (CSS, JS, fonts and
images inlined) that can be opened directly from a phone or computer.

Usage: python3 scripts/build_preview.py
"""
import base64, re
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
ROOT = REPO / "site"  # the published website files
MIME = {".woff2": "font/woff2", ".jpg": "image/jpeg", ".svg": "image/svg+xml", ".webp": "image/webp"}


def data_uri(path: Path) -> str:
    return f"data:{MIME[path.suffix]};base64," + base64.b64encode(path.read_bytes()).decode()


html = (ROOT / "index.html").read_text()

# Inline CSS, with its font URLs turned into data URIs (skipping any missing font files).
css = (ROOT / "css/styles.css").read_text()
def font(m):
    p = (ROOT / "css" / m.group(1)).resolve()
    return f'url("{data_uri(p)}")' if p.exists() else m.group(0)
css = re.sub(r'url\("(\.\./fonts/[^"]+)"\)', font, css)
html = re.sub(r'<link rel="stylesheet" href="css/styles.css">', lambda _: f"<style>\n{css}\n</style>", html)
html = re.sub(r'\s*<link rel="preload"[^>]*>', "", html)

# Inline scripts.
for name in ("js/head.js", "js/site-data.js", "js/main.js"):
    js = (ROOT / name).read_text()
    html = html.replace(f'<script src="{name}"></script>', f"<script>\n{js}\n</script>")

# Images: drop srcset and point each src at the largest version, inlined.
html = re.sub(r'\s*srcset="[^"]*"', "", html)
html = re.sub(r'\s*sizes="[^"]*"', "", html)
html = html.replace("images/nate-600.jpg", "images/nate-1000.jpg").replace("images/family-800.jpg", "images/family-1400.jpg").replace("images/yard-sign-700.webp", "images/yard-sign-1200.webp")
html = re.sub(r'(src|href)="(images/[^"]+)"', lambda m: f'{m.group(1)}="{data_uri(ROOT / m.group(2))}"', html)

out = REPO / "preview.html"
out.write_text(html)
print(f"Wrote {out} ({out.stat().st_size // 1024} KB)")
