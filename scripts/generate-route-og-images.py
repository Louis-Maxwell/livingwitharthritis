#!/usr/bin/env python3
"""Generate unique 1200x630 branded OG images for /guides, /conditions and /exercises."""
from __future__ import annotations

import json
import sys
import textwrap
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "og"
FONT = "/usr/share/fonts/truetype/sand-box/google/Inter/Inter-VariableFont_opsz,wght.ttf"
FALLBACK_FONT = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
RED = (214, 0, 0)
W, H = 1200, 630
FORCE = "--force" in sys.argv

HEAD_FILES = [
    "scripts/condition-head-data.json",
    "scripts/hub-guide-head-data.json",
    "scripts/editorial-head-data.json",
    "scripts/ai-head-data.json",
    "scripts/library-head-data.json",
    "scripts/route-head-curated.json",
    "scripts/clinical-head-overrides.json",
]


def font(size: int, bold: bool = True):
    try:
        f = ImageFont.truetype(FONT, size)
        try:
            f.set_variation_by_name("Bold" if bold else "Regular")
        except Exception:
            pass
        return f
    except OSError:
        return ImageFont.truetype(FALLBACK_FONT if bold else FALLBACK_FONT, size)


def titles() -> dict[str, str]:
    found: dict[str, str] = {}
    for rel in HEAD_FILES:
        path = ROOT / rel
        if not path.exists():
            continue
        data = json.loads(path.read_text())
        if not isinstance(data, dict):
            continue
        for route, row in data.items():
            if isinstance(row, dict) and isinstance(row.get("title"), str) and route not in found:
                found[route] = row["title"]
    return found


def humanize(route: str) -> str:
    slug = route.strip("/").split("/")[-1].replace("-", " ")
    return slug[:1].upper() + slug[1:] if slug else "Living With Arthritis"


def category_label(route: str) -> str:
    if route.startswith("/conditions/"):
        return "Condition guide"
    if route.startswith("/exercises/"):
        return "Exercise guide"
    if route.startswith("/guides/"):
        return "Guide"
    return "Living With Arthritis"


def render(title: str, category: str, dest: Path) -> None:
    im = Image.new("RGB", (W, H), (255, 255, 255))
    d = ImageDraw.Draw(im)
    d.rectangle([0, 0, 28, H], fill=RED)
    for cx, cy, r, col in ((1080, 90, 200, (253, 228, 228)), (1160, 520, 150, (250, 210, 210))):
        d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=col)
    d.text((80, 70), category.upper(), font=font(28), fill=RED)
    size = 68
    lines = textwrap.wrap(title, 26)
    while len(lines) > 4 and size > 44:
        size -= 4
        lines = textwrap.wrap(title, int(26 * 68 / size))
    y = 140
    f = font(size)
    for line in lines[:4]:
        d.text((80, y), line, font=f, fill=(0, 0, 0))
        y += int(size * 1.18)
    d.text((80, H - 90), "Living With Arthritis", font=font(32), fill=RED)
    d.text((80, H - 50), "Registered charity 1218461", font=font(22, False), fill=(90, 90, 90))
    dest.parent.mkdir(parents=True, exist_ok=True)
    im.save(dest, "PNG", optimize=True)


def main() -> None:
    routes = json.loads((ROOT / "src/data/prerender-routes.generated.json").read_text())
    wanted = [
        r
        for r in routes
        if isinstance(r, str)
        and (r.startswith("/guides/") or r.startswith("/conditions/") or r.startswith("/exercises/"))
    ]
    head = titles()
    written = skipped = 0
    for route in wanted:
        slug = route.strip("/").replace("/", "-")
        dest = OUT / f"{slug}.png"
        if dest.exists() and not FORCE:
            skipped += 1
            continue
        title = head.get(route) or humanize(route)
        # Never append UK to the brand; strip a trailing brand suffix from titles.
        title = title.replace(" | Living With Arthritis", "").strip()
        render(title, category_label(route), dest)
        written += 1
    print(f"[route-og] wrote {written} images, skipped {skipped} existing ({len(wanted)} routes)")


if __name__ == "__main__":
    main()
