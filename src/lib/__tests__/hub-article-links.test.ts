import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import {
  ARCHIVE_GUIDE_LINKS,
  FRAILTY_ARTICLE_LINKS,
} from "@/data/hubArticleLinks";
import { BLOG_SLUG_REDIRECTS } from "@/data/blogRedirects";
import { dailyTips } from "@/data/dailyTips";

// Indexing batch 4 (12 Dec 2026 GSC triage): daily-tips pages and
// archive/frailty posts sat in not-indexed buckets with weak hub linking.
// These guards keep the hub sections pointing at real, published,
// non-redirecting posts with descriptive (title) anchors.

const seoRedirects = readFileSync(resolve("src/lib/seoRedirects.ts"), "utf8");
const guidesHub = readFileSync(resolve("src/pages/GuidesHub.tsx"), "utf8");
const blogArchive = readFileSync(resolve("src/pages/BlogArchive.tsx"), "utf8");
const frailtyHub = readFileSync(
  resolve("src/pages/guides/FrailtyManagementHub.tsx"),
  "utf8",
);

function expectPublishedExactTitle(slug: string, title: string) {
  const path = resolve(`src/content/blog/posts/${slug}.json`);
  expect(existsSync(path), slug).toBe(true);
  const post = JSON.parse(readFileSync(path, "utf8"));
  expect(post.is_published, slug).not.toBe(false);
  expect(post.title, slug).toBe(title);
  expect(BLOG_SLUG_REDIRECTS[slug], slug).toBeUndefined();
  expect(seoRedirects, slug).not.toContain(`"/blog/${slug}":`);
}

describe("hub article links (indexing batch 4)", () => {
  it("renamed archive guide links are published, exact-title, non-redirecting", () => {
    expect(ARCHIVE_GUIDE_LINKS.length).toBeGreaterThanOrEqual(30);
    const slugs = ARCHIVE_GUIDE_LINKS.map((l) => l.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const link of ARCHIVE_GUIDE_LINKS) {
      expect(link.slug, link.slug).not.toMatch(/^lwa-archive-/); // renamed 28 Dec 2026 (thin-tail batch 1)
      expectPublishedExactTitle(link.slug, link.title);
    }
    expect(blogArchive).toContain('aria-labelledby="archive-guides-heading"');
    expect(blogArchive).toContain("ARCHIVE_GUIDE_LINKS.map");
  });

  it("frailty article links are published, exact-title, non-redirecting", () => {
    expect(FRAILTY_ARTICLE_LINKS.length).toBeGreaterThanOrEqual(40);
    const slugs = FRAILTY_ARTICLE_LINKS.map((l) => l.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const link of FRAILTY_ARTICLE_LINKS) {
      expectPublishedExactTitle(link.slug, link.title);
    }
    expect(frailtyHub).toContain('aria-labelledby="frailty-articles-heading"');
    expect(frailtyHub).toContain("FRAILTY_ARTICLE_LINKS.map");
  });

  it("guides hub links every daily tip plus the three overview pages", () => {
    expect(guidesHub).toContain('aria-labelledby="daily-tips-heading"');
    for (const path of [
      "/daily-tips/overview",
      "/daily-tips/daily-living",
      "/daily-tips/health-tips",
    ]) {
      expect(guidesHub).toContain(`to="${path}"`);
    }
    expect(dailyTips.length).toBe(6);
    expect(guidesHub).toContain("dailyTips.map");
    expect(guidesHub).toContain("`/daily-tips/${tip.slug}`");
  });
});
