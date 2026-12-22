#!/usr/bin/env python3
"""Audit published guides for the Semrush-standard upgrade programme.

Writes docs/guide-upgrade-audit.json and refreshes summary stats used by
docs/guide-upgrade-plan.md (the plan is hand-maintained; re-run this after
each batch to refresh the machine-readable audit).
"""
from __future__ import annotations

import json
import re
from collections import Counter
from datetime import date
from html.parser import HTMLParser
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
POSTS = ROOT / "src/content/blog/posts"
OUT_JSON = ROOT / "docs/guide-upgrade-audit.json"
DENYLIST_PATH = ROOT / "src/data/guide-image-denylist.json"

# 14-day visits cited in the 28 Oct–11 Nov 2026 analytics baseline
# (host dashboard). Semrush/Ahrefs were unavailable when this audit ran.
TRAFFIC_14D = {
    "hip-replacement-recovery-week-by-week": 274,
    "pip-for-arthritis-uk": 122,
    "best-supplements-arthritis-uk": 120,
    "knee-exercises-for-osteoarthritis": 120,  # /guides/ page, not a blog post
}

GEO_TOP_PATHS = {
    "/blog/hip-replacement-recovery-week-by-week",
    "/blog/best-supplements-arthritis-uk",
    "/guides/knee-exercises-for-osteoarthritis",
    "/guides/benefits-pip",
    "/blog/pip-for-arthritis-uk",
    "/conditions/polymyalgia-rheumatica/symptoms",
}

# High-intent topics always prioritised even without a visit count.
CORE_SLUG_RE = re.compile(
    r"(pip|benefits|osteoarthritis|rheumatoid|psoriatic|polymyalgia|gout|"
    r"exercise|hip-replacement|knee-replacement|supplement|flare|"
    r"plantar|swimming|sleep|fatigue|methotrexate|nsaid|steroid|"
    r"septic-arthritis|giant-cell|early-sign|warning)",
    re.I,
)

CURATED_P0_SLUGS = [
    # Known 14-day traffic + GEO_TOP blog URLs, then core PIP, exercise,
    # symptom, surgery and safety pages (published slugs only).
    "hip-replacement-recovery-week-by-week",
    "pip-for-arthritis-uk",
    "best-supplements-arthritis-uk",
    "how-to-claim-pip-for-arthritis",
    "pip-for-arthritis-eligibility",
    "pip-for-arthritis-how-to-build-a-strong-application",
    "hip-replacement-arthritis-uk",
    "knee-exercises-for-arthritis",
    "best-plantar-fasciitis-shoes-women-uk",
    "swimming-exercises-hip-osteoarthritis",
    "arthritis-flare-up-what-to-do",
    "managing-arthritis-flare-ups-at-home",
    "septic-arthritis-hot-swollen-joint-emergency",
    "giant-cell-arteritis-headache-warning-signs",
    "signs-rheumatoid-arthritis-early-stages",
    "how-to-sleep-with-arthritis-uk",
    "best-sleep-positions-joint-pain",
    "walking-with-arthritis-start-build-up-keep-going",
    "arthritis-fatigue-management-uk",
    "foods-to-avoid-with-arthritis",
    "knee-replacement-arthritis-uk",
    "best-walking-shoes-arthritis-uk",
    "turmeric-for-arthritis",
    "what-is-arthritis",
]

STANDALONE_P0_PATHS = [
    "/guides/knee-exercises-for-osteoarthritis",
    "/guides/benefits-pip",
    "/guides/can-exercise-make-osteoarthritis-worse",
    "/guides/hip-exercises-for-osteoarthritis",
    "/conditions/polymyalgia-rheumatica/symptoms",
    "/conditions/osteoarthritis",
    "/conditions/knee-arthritis",
    "/conditions/hip-arthritis",
    "/conditions/rheumatoid-arthritis",
]

CATEGORY_WEIGHT = {

    "Conditions": 35,
    "Benefits, PIP & work": 40,
    "Exercise & movement": 35,
    "Exercise": 35,
    "Pain & flares": 30,
    "Treatments & medicines": 25,
    "Surgery & recovery": 25,
    "Diet & lifestyle": 15,
    "Mental health & fatigue": 15,
    "Carers & family": 10,
}


def text_words(html: str) -> int:
    text = re.sub(r"<script[\s\S]*?</script>", " ", html, flags=re.I)
    text = re.sub(r"<style[\s\S]*?</style>", " ", text, flags=re.I)
    text = re.sub(r"<[^>]+>", " ", text)
    text = re.sub(r"&[a-zA-Z]+;", " ", text)
    return len(re.findall(r"[A-Za-z0-9']+", text))


def html_text(html: str) -> str:
    return re.sub(r"\s+", " ", re.sub(r"<[^>]+>", " ", html)).strip()


def faq_count(html: str) -> int:
    heading_re = re.compile(
        r"<h[23][^>]*>([\s\S]*?)</h[23]>([\s\S]*?)(?=<h[23][^>]*>|$)", re.I
    )
    n = 0
    for m in heading_re.finditer(html or ""):
        q = html_text(m.group(1))
        a = html_text(m.group(2))
        if q.endswith("?") and len(a) > 30:
            n += 1
    return n


def question_h2_count(html: str) -> int:
    h2s = re.findall(r"<h2[^>]*>([\s\S]*?)</h2>", html or "", flags=re.I)
    return sum(1 for h in h2s if "?" in html_text(h))


def load_denylist() -> set[str]:
    if not DENYLIST_PATH.exists():
        return set()
    data = json.loads(DENYLIST_PATH.read_text())
    files = data.get("files") if isinstance(data, dict) else data
    return {str(x).split("/")[-1] for x in files}


def load_gsc_champions() -> set[str]:
    slugs: set[str] = set()
    tests = ROOT / "src/lib/__tests__"
    if not tests.exists():
        return slugs
    for p in list(tests.glob("gsc-champions*.ts")) + list(tests.glob("gsc-blog-gold*.ts")):
        text = p.read_text()
        slugs.update(re.findall(r"/blog/([a-z0-9-]+)", text))
        slugs.update(re.findall(r"slug:\s*['\"]([a-z0-9-]+)['\"]", text))
    return slugs


def load_reviewed_images() -> dict:
    p = ROOT / "src/data/blog-reviewed-images.json"
    return json.loads(p.read_text()) if p.exists() else {}


def image_kind(cover: str) -> str:
    if not cover:
        return "missing"
    if cover.startswith("lwa-title-"):
        return "branded-title-card"
    if cover.startswith("lwa-"):
        return "lwa-custom"
    if cover.startswith("cover-"):
        return "openverse-cover-stock"
    if cover.startswith("commons-"):
        return "wikimedia-commons"
    return "other-photo"


def score_row(row: dict) -> int:
    score = 0
    visits = row.get("visits_14d") or 0
    score += int(visits)
    if row.get("is_geo_top"):
        score += 200
    if row.get("is_gsc_champion"):
        score += 80
    score += CATEGORY_WEIGHT.get(row.get("category") or "", 5)
    wc = row["word_count"]
    if wc < 400:
        score += 50
    elif wc < 800:
        score += 20
    cites = row["citation_count"]
    if cites == 0:
        score += 40
    elif cites < 5:
        score += 25
    if row["faq_count"] == 0:
        score += 15
    if row["key_takeaway_count"] == 0:
        score += 10
    da = row["direct_answer_words"]
    if da < 40 or da > 60:
        score += 8
    if row.get("image_risk"):
        score += 25
    if CORE_SLUG_RE.search(row["slug"] or "") or CORE_SLUG_RE.search(row["title"] or ""):
        score += 30
    return score


def priority_band(score: int, row: dict) -> str:
    if row.get("visits_14d") or row.get("is_geo_top") or score >= 200:
        return "P0"
    if score >= 140:
        return "P1"
    if row["citation_count"] < 5 or row["faq_count"] < 3 or row["word_count"] < 400 or row.get("image_risk"):
        return "P2"
    return "P3"


def main() -> None:
    denylist = load_denylist()
    champions = load_gsc_champions()
    reviewed = load_reviewed_images()
    rows = []
    for path in sorted(POSTS.glob("*.json")):
        post = json.loads(path.read_text())
        if not post.get("is_published"):
            continue
        slug = post["slug"]
        content = post.get("content") or ""
        cites = post.get("citations") or []
        da = post.get("direct_answer") or ""
        cover = post.get("cover") or ""
        cover_file = cover.split("/")[-1]
        mid = reviewed.get(slug) or reviewed.get(f"/blog/{slug}") or []
        mid_files = []
        for img in mid:
            src = (img.get("src") if isinstance(img, dict) else str(img)) or ""
            mid_files.append(src.split("/")[-1])
        risky = []
        if cover_file in denylist:
            risky.append(f"cover:{cover_file}")
        for f in mid_files:
            if f in denylist:
                risky.append(f"mid:{f}")
        meta_title = post.get("meta_title") or post.get("title") or ""
        meta_desc = post.get("meta_description") or ""
        row = {
            "slug": slug,
            "path": f"/blog/{slug}",
            "title": post.get("title"),
            "category": post.get("category"),
            "word_count": text_words(content),
            "citation_count": len(cites) if isinstance(cites, list) else 0,
            "has_direct_answer": bool(str(da).strip()),
            "direct_answer_words": len(re.findall(r"[A-Za-z0-9']+", da)) if da else 0,
            "key_takeaway_count": len(post.get("key_takeaways") or []),
            "faq_count": faq_count(content),
            "question_h2_count": question_h2_count(content),
            "h2_count": len(re.findall(r"<h2\b", content, flags=re.I)),
            "meta_title_len": len(meta_title),
            "meta_description_len": len(meta_desc),
            "cover": cover_file,
            "cover_kind": image_kind(cover_file),
            "in_content_img_count": len(re.findall(r"<img\b", content, flags=re.I)),
            "mid_article_images": mid_files,
            "image_risk": risky,
            "has_review_record": bool(post.get("reviewed_by") and post.get("last_reviewed")),
            "visits_14d": TRAFFIC_14D.get(slug),
            "is_geo_top": f"/blog/{slug}" in GEO_TOP_PATHS,
            "is_gsc_champion": slug in champions,
        }
        row["score"] = score_row(row)
        if slug in CURATED_P0_SLUGS:
            row["priority"] = "P0"
            row["score"] = max(row["score"], 400)
        else:
            row["priority"] = priority_band(row["score"], row)
        rows.append(row)

    rows.sort(key=lambda r: (-r["score"], r["word_count"], r["slug"]))

    # Standalone guide / condition / exercise pages (not blog JSON).
    prerender = json.loads((ROOT / "src/data/prerender-routes.generated.json").read_text())
    standalone = [
        p
        for p in prerender
        if isinstance(p, str)
        and (
            p.startswith("/guides/")
            or p.startswith("/conditions/")
            or p.startswith("/exercises/")
        )
    ]

    bands = Counter(r["priority"] for r in rows)
    cite_hist = Counter(r["citation_count"] for r in rows)
    words = Counter()
    for r in rows:
        wc = r["word_count"]
        if wc < 400:
            words["under_400"] += 1
        elif wc < 800:
            words["w400_799"] += 1
        elif wc < 1400:
            words["w800_1399"] += 1
        else:
            words["w1400_plus"] += 1

    batch_size = 25
    curated = [s for s in CURATED_P0_SLUGS if any(r["slug"] == s for r in rows)]
    rest = [r["slug"] for r in rows if r["slug"] not in set(curated)]
    ordered = curated + rest
    batches = []
    for i in range(0, len(ordered), batch_size):
        chunk = ordered[i : i + batch_size]
        batches.append(
            {
                "batch": i // batch_size + 1,
                "slugs": chunk,
                "priorities": Counter(
                    r["priority"] for r in rows if r["slug"] in chunk
                ),
            }
        )
    # Make priorities JSON-safe
    for b in batches:
        b["priorities"] = dict(b["priorities"])

    audit = {
        "generated_on": date.today().isoformat(),
        "traffic_source": (
            "14-day host-dashboard visits 28 Oct–11 Nov 2026 for four known URLs; "
            "GEO_TOP_PAGES; GSC champion test slugs. Semrush MCP had no API units; "
            "Ahrefs top-pages returned Insufficient plan."
        ),
        "totals": {
            "published_guides": len(rows),
            "json_post_files": len(list(POSTS.glob('*.json'))),
            "citations_below_5": sum(1 for r in rows if r["citation_count"] < 5),
            "citations_5_to_8": sum(1 for r in rows if 5 <= r["citation_count"] <= 8),
            "citations_above_8": sum(1 for r in rows if r["citation_count"] > 8),
            "citations_zero": sum(1 for r in rows if r["citation_count"] == 0),
            "direct_answer_40_60": sum(1 for r in rows if 40 <= r["direct_answer_words"] <= 60),
            "faq_at_least_3": sum(1 for r in rows if r["faq_count"] >= 3),
            "faq_zero": sum(1 for r in rows if r["faq_count"] == 0),
            "key_takeaways_present": sum(1 for r in rows if r["key_takeaway_count"] > 0),
            "unique_covers": len({r["cover"] for r in rows if r["cover"]}),
            "branded_title_covers": sum(1 for r in rows if r["cover_kind"] == "branded-title-card"),
            "photo_covers": sum(1 for r in rows if r["cover_kind"] != "branded-title-card"),
            "image_risk_guides": sum(1 for r in rows if r["image_risk"]),
            "meta_title_over_60": sum(1 for r in rows if r["meta_title_len"] > 60),
            "meta_description_over_155": sum(1 for r in rows if r["meta_description_len"] > 155),
            "word_count_buckets": dict(words),
            "priority_bands": dict(bands),
            "standalone_guide_condition_exercise_pages": len(standalone),
        },
        "citation_histogram": {str(k): cite_hist[k] for k in sorted(cite_hist)},
        "proposed_batches": [{"batch": b["batch"], "count": len(b["slugs"]), "priorities": b["priorities"], "slugs": b["slugs"]} for b in batches],
        "standalone_pages": standalone,
        "guides": rows,
    }
    OUT_JSON.parent.mkdir(parents=True, exist_ok=True)
    OUT_JSON.write_text(json.dumps(audit, ensure_ascii=False, indent=2) + "\n")
    print(f"Wrote {OUT_JSON} ({len(rows)} published guides, {len(batches)} batches of ~{batch_size})")
    print("priority bands", dict(bands))
    print("citations <5", audit["totals"]["citations_below_5"], "image risk", audit["totals"]["image_risk_guides"])
    print("first batch:", ", ".join(batches[0]["slugs"][:12]), "...")


if __name__ == "__main__":
    main()
