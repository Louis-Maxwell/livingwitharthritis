import { readFileSync, readdirSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const ROOT = resolve(process.cwd());

function denylistedNames(): Set<string> {
  const data = JSON.parse(
    readFileSync(resolve(ROOT, "src/data/guide-image-denylist.json"), "utf8"),
  ) as { files: string[] };
  return new Set((data.files || []).map((file) => file.split("/").pop() as string));
}

function fileName(src: string): string {
  return String(src || "").split("/").pop() || "";
}

describe("guide image safety", () => {
  const denied = denylistedNames();

  it("lists denylisted graphic or identifiable image files", () => {
    expect(denied.has("arthritis-03-khaleda-zia-hand-development-due-to-arthritis.webp")).toBe(true);
    expect(denied.has("arthritis-01-arthritic-hands-in-pain.webp")).toBe(true);
    expect(denied.size).toBeGreaterThan(5);
  });

  it("does not use denylisted files as published covers or mid-article figures", () => {
    const reviewed = JSON.parse(
      readFileSync(resolve(ROOT, "src/data/blog-reviewed-images.json"), "utf8"),
    ) as Record<string, { src?: string }[]>;
    const coverHits: string[] = [];
    const midHits: string[] = [];
    const postsDir = resolve(ROOT, "src/content/blog/posts");
    for (const file of readdirSync(postsDir)) {
      if (!file.endsWith(".json")) continue;
      const post = JSON.parse(readFileSync(resolve(postsDir, file), "utf8")) as {
        slug?: string;
        is_published?: boolean;
        cover?: string;
      };
      if (!post.is_published) continue;
      const slug = post.slug || file.replace(/\.json$/, "");
      if (denied.has(fileName(post.cover || ""))) {
        coverHits.push(`${slug}:${post.cover}`);
      }
      for (const image of reviewed[slug] || []) {
        const name = fileName(image?.src || "");
        if (denied.has(name)) midHits.push(`${slug}:${name}`);
      }
    }
    expect(coverHits, coverHits.join(", ")).toEqual([]);
    expect(midHits, midHits.join(", ")).toEqual([]);
  });
});
