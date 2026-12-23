"""Put the fonts and pictures into flyers.html, so that a renderer without network or file access can draw it.

Usage: python3 docs/flyers/embed.py <geist.woff2> <geist-mono.woff2> <output.html>
"""

import base64
import re
import sys
from pathlib import Path

HERE = Path(__file__).parent


def main():
    if len(sys.argv) != 4:
        sys.exit(__doc__)
    geist, mono, output = sys.argv[1:]
    fonts = {"geist.woff2": Path(geist), "geist-mono.woff2": Path(mono)}

    def data_url(match):
        name = match[1]
        path = fonts.get(name, HERE / name)
        kind = "font/woff2" if path.suffix == ".woff2" else "image/webp"
        return f"url(data:{kind};base64,{base64.b64encode(path.read_bytes()).decode()})"

    page = (HERE / "flyers.html").read_text(encoding="utf-8")
    Path(output).write_text(re.sub(r"url\(([^)]+)\)", data_url, page), encoding="utf-8")


if __name__ == "__main__":
    main()
