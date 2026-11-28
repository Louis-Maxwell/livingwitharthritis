import { readFileSync, readdirSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { fitSeoDescription, fitSeoTitle, shortenTitle, SEO_DESCRIPTION_MAX, SEO_TITLE_MAX } from "../technicalSeo.mjs";
// @ts-expect-error plain ESM build helper without types
import { normalizeStaticMeta } from "../../../scripts/lib/meta-lengths.mjs";

const HEAD_FILES = ["ai-head-data", "blog-head-data", "condition-head-data", "editorial-head-data", "hub-guide-head-data", "library-head-data"];
const entries = HEAD_FILES.flatMap((name) => Object.entries(JSON.parse(readFileSync(resolve(`scripts/${name}.json`), "utf8")) as Record<string, { title?: string; description?: string }>)
  .map(([route, data]) => ({ route, data })));

describe("search title and description limits", () => {
  it("fitSeoTitle keeps the brand only when it fits and never exceeds 60", () => {
    expect(fitSeoTitle("Knee Pain")).toBe("Knee Pain | Living With Arthritis");
    expect(fitSeoTitle("Tai Chi for Arthritis: Safe UK Beginner's Guide | Living With Arthritis")).toBe("Tai Chi for Arthritis: Safe UK Beginner's Guide");
    expect(fitSeoTitle("Living With Arthritis UK guide")).not.toMatch(/Living With Arthritis UK/);
    const long = "Asking for a GP home visit when arthritis and frailty keep you indoors (UK)";
    expect(fitSeoTitle(long).length).toBeLessThanOrEqual(SEO_TITLE_MAX);
  });

  it("shortens at a clause break before falling back to an ellipsis", () => {
    expect(shortenTitle("Supporting a Partner With Arthritis: Practical and Emotional Strategies")).toBe("Supporting a Partner With Arthritis");
    expect(shortenTitle("Cycling for Arthritis: Benefits, Tips and Getting Started Again (UK)")).toBe("Cycling for Arthritis: Benefits");
    expect(shortenTitle("Morning stiffness and frailty: a slower start that still starts in the morning")).toBe("Morning stiffness and frailty");
  });

  it("caps descriptions at 155 on a word boundary", () => {
    const out = fitSeoDescription("word ".repeat(60));
    expect(out.length).toBeLessThanOrEqual(SEO_DESCRIPTION_MAX);
  });

  it("every static head entry fits once normalised, with no double brand", () => {
    const over: string[] = [];
    for (const { route, data } of entries) {
      if (!data?.title) continue;
      const out = normalizeStaticMeta(data);
      if (out.title.length > SEO_TITLE_MAX) over.push(`${route}: title ${out.title.length}`);
      if ((out.description || "").length > SEO_DESCRIPTION_MAX) over.push(`${route}: description ${out.description.length}`);
      if (/Living With Arthritis.*Living With Arthritis/.test(out.title)) over.push(`${route}: double brand`);
    }
    expect(over).toEqual([]);
    expect(entries.length).toBeGreaterThan(900);
  });

  it("no published blog search title is cut with an ellipsis", () => {
    const blog = JSON.parse(readFileSync(resolve("scripts/blog-head-data.json"), "utf8")) as Record<string, { title: string }>;
    const clipped = Object.entries(blog).filter(([, d]) => normalizeStaticMeta(d).title.endsWith("…")).map(([r]) => r);
    expect(clipped).toEqual([]);
    expect(readdirSync(resolve("src/content/blog/posts")).length).toBeGreaterThan(500);
  });
});
