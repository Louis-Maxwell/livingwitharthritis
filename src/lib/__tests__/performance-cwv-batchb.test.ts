import { describe, expect, it } from "vitest";
import { existsSync, readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { join } from "node:path";
import { coverSrcSet } from "@/lib/coverSrcSet";
import { PEOPLE_PHOTOS } from "@/components/landing/peoplePhotos";
import coverVariants from "@/content/blog/cover-variants.generated.json";

const ROOT = process.cwd();
const read = (rel: string) => readFileSync(join(ROOT, rel), "utf8");

describe("coverSrcSet (Batch B performance)", () => {
  const manifest = coverVariants as Record<
    string,
    { w: number; v640: boolean; v960: boolean }
  >;
  const withBoth = Object.entries(manifest).find(([, v]) => v.v640 && v.v960)?.[0];
  const with640Only = Object.entries(manifest).find(([, v]) => v.v640 && !v.v960)?.[0];
  const withoutVariant = Object.entries(manifest).find(([, v]) => !v.v640)?.[0];

  it("serves committed 640w/960w variants plus the original width", () => {
    expect(withBoth).toBeTruthy();
    const set = coverSrcSet(`/openverse/${withBoth}`);
    expect(set).toContain(`/openverse/variants/640/${withBoth} 640w`);
    expect(set).toContain(`/openverse/variants/960/${withBoth} 960w`);
    expect(set).toContain(`/openverse/${withBoth} ${manifest[withBoth!].w}w`);
    // Every URL in the srcset must exist on disk (no 404 variants).
    for (const part of set!.split(", ")) {
      const url = part.split(" ")[0];
      expect(existsSync(join(ROOT, "public", url)), url).toBe(true);
    }
  });

  it("omits the 960w entry when only a 640w variant exists", () => {
    expect(with640Only).toBeTruthy();
    const set = coverSrcSet(`/openverse/${with640Only}`);
    expect(set).toContain("640w");
    expect(set).not.toContain("960w");
  });

  it("returns undefined for small covers and non-openverse sources", () => {
    expect(withoutVariant).toBeTruthy();
    expect(coverSrcSet(`/openverse/${withoutVariant}`)).toBeUndefined();
    expect(coverSrcSet("/images/people/happy-couple-kyahvconby.webp")).toBeUndefined();
    expect(coverSrcSet("https://example.com/cover.webp")).toBeUndefined();
    expect(coverSrcSet("")).toBeUndefined();
    expect(coverSrcSet(null)).toBeUndefined();
    expect(coverSrcSet(undefined)).toBeUndefined();
  });

  it("is used by the article hero, related cards and blog cards", () => {
    for (const rel of [
      "src/pages/BlogPost.tsx",
      "src/components/RelatedArticles.tsx",
      "src/components/article/EndNextArticleCard.tsx",
      "src/components/ConditionBlogStrip.tsx",
      "src/components/blog/BlogCard.tsx",
    ]) {
      expect(read(rel), rel).toContain("coverSrcSet(");
    }
    // Related article figures must declare sizes, not default to 100vw.
    const blogPost = read("src/pages/BlogPost.tsx");
    expect(blogPost.match(/sizes="\(min-width: 800px\) 760px, 100vw"/g)?.length).toBe(3);
  });
});

const peopleData = JSON.parse(read("scripts/data/people-photos.json")) as Record<string, { sha256: string; base64: string }>;

describe("homepage people photos stay external (Batch B performance)", () => {
  it("references static files that exist, never base64 data URIs", () => {
    expect(PEOPLE_PHOTOS).toHaveLength(10);
    for (const photo of PEOPLE_PHOTOS) {
      expect(photo.src.startsWith("/images/people/")).toBe(true);
      expect(photo.src).not.toContain("data:");
      const name = photo.src.split("/").pop()!;
      const entry = peopleData[name];
      expect(entry, photo.src).toBeTruthy();
      const bytes = Buffer.from(entry.base64, "base64");
      expect(bytes.subarray(0, 4).toString()).toBe("RIFF");
      expect(bytes.subarray(8, 12).toString()).toBe("WEBP");
      expect(createHash("sha256").update(bytes).digest("hex")).toBe(entry.sha256);
      // Credit/licence metadata must survive externalisation.
      expect(photo.alt.length).toBeGreaterThan(0);
      expect(photo.creator.length).toBeGreaterThan(0);
      expect(photo.source).toContain("stocksnap.io");
    }
    expect(read("src/components/landing/peoplePhotos.ts")).not.toContain("data:image");
  });
});

describe("44px touch targets (Batch B mobile)", () => {
  it("keeps select, breadcrumb ellipsis and toast controls at 44px", () => {
    expect(read("src/components/ui/select.tsx")).toContain("h-11 min-h-11");
    expect(read("src/components/ui/breadcrumb.tsx")).toContain(
      "h-11 w-11 min-h-11 min-w-11",
    );
    const toast = read("src/components/ui/toast.tsx");
    expect(toast).toContain("h-11 min-h-11 shrink-0"); // ToastAction
    expect(toast).toContain("h-11 w-11 min-h-11 min-w-11"); // ToastClose
    expect(read("src/components/ui/input.tsx")).toContain("h-11 min-h-11");
  });
});
