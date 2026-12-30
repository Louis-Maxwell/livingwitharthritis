import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { getBlogCatalog } from "@/lib/blog/catalog";
import { coverFromFile, pickArticleImages, visualsFromArticle } from "@/lib/articleImagePicks";
import { articleCoverPath } from "@/lib/articleCoverPath";
import { coverImage, getArticleImages } from "@/lib/articleImages";

type HeadEntry = { article?: { slug?: string; cover?: string | null } };

describe("article page cover parity", () => {
  const catalog = getBlogCatalog();

  it("the guide's own cover file gives the same cover and gallery as the listing map", () => {
    expect(catalog.length).toBeGreaterThan(0);
    for (const row of catalog) {
      const fromFile = coverFromFile(row.cover);
      expect(articleCoverPath(row.title, row.slug), row.slug).toBe(fromFile.src);
      expect(visualsFromArticle(row.cover, row.slug), row.slug).toEqual({
        cover: fromFile,
        gallery: pickArticleImages(fromFile, row.category, row.title, row.slug, row.keywords).slice(1),
      });
      expect(fromFile, row.slug).toEqual(coverImage(row.category, row.title, row.slug));
      expect(pickArticleImages(fromFile, row.category, row.title, row.slug, row.keywords), row.slug).toEqual(
        getArticleImages(row.category, row.title, row.slug, row.keywords),
      );
    }
  });

  it("keeps a deterministic local cover for an unmapped title or slug", () => {
    expect(articleCoverPath("Unknown article", "unknown-slug")).toBe(coverImage("", "Unknown article", "unknown-slug").src);
    expect(articleCoverPath("Unknown article", "")).toBe(coverImage("", "Unknown article", "").src);
    expect(articleCoverPath("", "")).toBe(coverImage("", "", "").src);
  });

  it("the article embedded in static HTML carries its cover file", () => {
    const headData = JSON.parse(
      readFileSync(resolve(process.cwd(), "scripts/blog-head-data.json"), "utf8"),
    ) as Record<string, HeadEntry>;
    const entries = Object.values(headData).filter((e) => e?.article?.slug);
    expect(entries.length).toBe(catalog.length);
    const coverBySlug = new Map(catalog.map((row) => [row.slug, row.cover]));
    for (const entry of entries) {
      expect(entry.article?.cover, entry.article?.slug).toBe(coverBySlug.get(entry.article!.slug!));
    }
  });
});
