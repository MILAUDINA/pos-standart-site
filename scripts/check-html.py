#!/usr/bin/env python3
"""Быстрая проверка HTML: ссылки на ключевые ассеты и обязательные meta."""
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
REQUIRED_SNIPPETS = [
    "device-accelerator.js",
    "cherry-visual.css",
    "viewport",
]
errors = []

for path in sorted(ROOT.rglob("*.html")):
    text = path.read_text(encoding="utf-8")
    for snippet in REQUIRED_SNIPPETS:
        if snippet not in text:
            errors.append(f"{path.relative_to(ROOT)}: missing {snippet}")

if errors:
    print("\n".join(errors))
    sys.exit(1)

print(f"OK: {len(list(ROOT.rglob('*.html')))} HTML files checked")