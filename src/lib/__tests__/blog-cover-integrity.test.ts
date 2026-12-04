// @vitest-environment jsdom
import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { onCoverImgError, GUIDE_IMAGE_FALLBACK } from "../coverFallback";

const catalog = JSON.parse(readFileSync(resolve("src/content/blog/catalog.generated.json"), "utf8")) as Array<{ slug: string; image_url: string; is_published?: boolean }>;

describe("blog cover integrity", () => {
  it("every published catalogue entry points at a committed, valid cover", () => {
    const problems: string[] = [];
    for (const post of catalog) {
      if (post.is_published === false) continue;
      const file = resolve("public", `.${post.image_url}`);
      if (!existsSync(file)) { problems.push(`${post.slug}: missing ${post.image_url}`); continue; }
      if (/\.webp$/i.test(file)) {
        const head = readFileSync(file).subarray(0, 12);
        if (head.subarray(0, 4).toString() !== "RIFF" || head.subarray(8, 12).toString() !== "WEBP") problems.push(`${post.slug}: invalid WebP ${post.image_url}`);
      }
    }
    expect(problems).toEqual([]);
    expect(catalog.length).toBeGreaterThan(500);
  });

  it("the guide fallback image exists on disk", () => {
    expect(existsSync(resolve("public", `.${GUIDE_IMAGE_FALLBACK}`))).toBe(true);
  });

  it("onCoverImgError swaps once to the fallback and drops srcset", () => {
    const img = document.createElement("img");
    img.src = "/openverse/missing.webp";
    img.setAttribute("srcset", "/openverse/variants/640/missing.webp 640w");
    onCoverImgError({ currentTarget: img });
    expect(img.getAttribute("src")).toBe(GUIDE_IMAGE_FALLBACK);
    expect(img.hasAttribute("srcset")).toBe(false);
    img.src = "/other.webp";
    onCoverImgError({ currentTarget: img });
    expect(img.getAttribute("src")).toBe("/other.webp");
  });
});
