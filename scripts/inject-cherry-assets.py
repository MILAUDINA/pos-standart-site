#!/usr/bin/env python3
"""Добавляет cherry-visual и device-accelerator во все HTML-страницы."""
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
MARKER = "cherry-visual.css"
ACCEL = '<script src="/device-accelerator.js"></script>'
CHERRY_CSS = '<link rel="stylesheet" href="/cherry-visual.css?v=20261223">'
CHERRY_JS = '<script defer src="/cherry-visual.js?v=20261223"></script>'
THEME = '<meta name="theme-color" content="#102638">'


def patch(html: str) -> str:
    if MARKER in html:
        return html
    if '<meta name="viewport"' in html and ACCEL not in html:
        html = html.replace(
            '<meta name="viewport" content="width=device-width,initial-scale=1">',
            '<meta name="viewport" content="width=device-width,initial-scale=1">\n' + THEME + "\n" + ACCEL,
            1,
        )
    if "</head>" in html and CHERRY_CSS not in html:
        html = html.replace("</head>", CHERRY_CSS + "\n" + CHERRY_JS + "\n</head>", 1)
    return html


def main() -> None:
    for path in ROOT.rglob("*.html"):
        text = path.read_text(encoding="utf-8")
        updated = patch(text)
        if updated != text:
            path.write_text(updated, encoding="utf-8")
            print("patched", path.relative_to(ROOT))


if __name__ == "__main__":
    main()