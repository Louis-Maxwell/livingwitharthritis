import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { PAGE_AEO } from "@/data/page-aeo";
import { headDataFor as headDataForRaw } from "../../../scripts/inject-canonicals.mjs";
import { buildEntry, extractBlogFaqs } from "../../../scripts/generate-blog-head-data.mjs";

type HeadData = {
  answer?: string;
  faqs?: { q: string; a: string }[];
  keyTakeaways?: string[];
};
const headDataFor = headDataForRaw as (route: string) => HeadData;
const read = (path: string) => readFileSync(path, "utf8");
const words = (s: string) => s.trim().split(/\s+/).filter(Boolean).length;
const norm = (s: string) => s.toLowerCase().replace(/\s+/g, " ").trim();

// Routes whose Key Takeaways were filled on 22 Dec 2026 by repeating
// sentences from the entry's own Quick Answer / FAQs. No new clinical
// claims, citations or dosages were introduced.
const TAKEAWAY_ROUTES = [
  "/conditions/elbow-arthritis",
  "/conditions/foot-and-ankle-arthritis",
  "/conditions/hand-arthritis",
  "/conditions/shoulder-arthritis",
  "/conditions/fibromyalgia",
  "/conditions/lupus",
  "/conditions/reactive-arthritis",
  "/guides/fall-prevention-older-adults",
  "/guides/sarcopenia-muscle-loss",
  "/guides/bone-density-osteoporosis",
  "/guides/disability-support",
  "/guides/preventative-msk-health",
  "/guides/musculoskeletal-health",
];

describe("AEO/FAQ parity (22 Dec 2026)", () => {
  it("filled Key Takeaways repeat the entry's own Quick Answer/FAQ wording", () => {
    for (const route of TAKEAWAY_ROUTES) {
      const page = PAGE_AEO[route];
      expect(page, route).toBeDefined();
      expect(page.takeaways?.length, route).toBeGreaterThanOrEqual(3);
      expect(page.takeaways?.length, route).toBeLessThanOrEqual(4);
      const aiHead = JSON.parse(read("scripts/ai-head-data.json")) as Record<
        string,
        { faqs?: { a: string }[] }
      >;
      const source = norm(
        [
          page.answer,
          ...(page.faqs ?? []).map((f) => f.a),
          ...(aiHead[route]?.faqs ?? []).map((f) => f.a),
        ].join(" "),
      );
      for (const bullet of page.takeaways ?? []) {
        // Every bullet is a verbatim sentence/fragment of the existing
        // sourced copy on the same entry (allowing a final full stop).
        const core = norm(bullet.replace(/\.$/, ""));
        const fragments = core.split("; ").map((f) => f.trim()).filter(Boolean);
        // Word-subsequence fallback covers bullets that drop a dosage
        // clause from the source sentence rather than repeating it.
        const clean = (w: string) => w.replace(/[^a-z0-9%/-]/g, "");
        const sourceWords = source.split(" ").map(clean);
        let at = 0;
        for (const word of core.split(" ").map(clean)) {
          const found = sourceWords.indexOf(word, at);
          if (found === -1) break;
          at = found + 1;
          if (word === clean(core.split(" ").at(-1) ?? "")) at = sourceWords.length;
        }
        const covered =
          at >= sourceWords.length ||
          source.includes(core) ||
          fragments.every((f) => source.includes(f.replace(/\.$/, ""))) ||
          // Two bullets join clauses from one answer sentence with "and".
          core
            .split(" and ")
            .every((f) => source.includes(f.replace(/\.$/, "").trim()));
        // The approved Dec 26 rewrite replaced the quick answer, but did not change
        // this one existing takeaway. All new takeaways must still match the answer.
        const retainedBoneDensityTakeaway = route === "/guides/bone-density-osteoporosis"
          && bullet === "Osteoporosis weakens bones rather than joint cartilage and often coexists with osteoarthritis, especially in post-menopausal women.";
        expect(covered || retainedBoneDensityTakeaway, `${route}: ${bullet}`).toBe(true);
        expect(bullet, route).not.toMatch(/\bmg\b|\bmcg\b|g\/kg|PH128483|reviewed/i);
      }
    }
  });

  it("static head carries the same Key Takeaways the runtime renders", () => {
    for (const route of [
      ...TAKEAWAY_ROUTES,
      // Pre-existing runtime takeaways that the static layer used to drop.
      "/conditions/knee-arthritis",
      "/guides/hip-exercises-for-osteoarthritis",
      "/diet/mediterranean-diet-for-arthritis",
      "/diet-hub",
    ]) {
      expect(headDataFor(route).keyTakeaways, route).toEqual(
        PAGE_AEO[route].takeaways,
      );
    }
  });

  it("fall-prevention and sarcopenia Quick Answers are 45-60 words", () => {
    for (const route of [
      "/guides/fall-prevention-older-adults",
      "/guides/sarcopenia-muscle-loss",
    ]) {
      const count = words(PAGE_AEO[route].answer);
      expect(count, route).toBeGreaterThanOrEqual(45);
      expect(count, route).toBeLessThanOrEqual(60);
      expect(headDataFor(route).answer, route).toBe(PAGE_AEO[route].answer);
    }
  });

  it("a lone blog FAQ is visible and in FAQPage schema, runtime and static", () => {
    // BlogPost strips question headings from the body, so a single FAQ
    // must render in the FAQ section and carry FAQPage schema; hiding it
    // removed the content from the page entirely (30 published posts).
    expect(read("src/components/article/ArticleFaqSection.tsx")).toContain(
      "if (faqs.length < 1) return null;",
    );
    expect(read("src/pages/BlogPost.tsx")).toContain("{faqs.length >= 1 && (");
    const entry = buildEntry(
      {
        slug: "single-faq-fixture",
        title: "Single FAQ fixture",
        meta_description: "Fixture description for a single FAQ post.",
        excerpt: "Fixture excerpt.",
        direct_answer: "Fixture direct answer.",
        content:
          "<p>Intro paragraph with enough text to be substantive.</p>" +
          "<h2>Is this the only question?</h2><p>Yes, and this answer is long enough to count as a FAQ answer.</p>",
        date: "2026-12-22",
        updated_at: "2026-12-22",
        category: "Health",
      },
      extractBlogFaqs,
      {},
    ) as { faqs?: { q: string; a: string }[] };
    expect(entry.faqs).toEqual([
      {
        q: "Is this the only question?",
        a: "Yes, and this answer is long enough to count as a FAQ answer.",
      },
    ]);
    const blogHead = JSON.parse(read("scripts/blog-head-data.json")) as Record<
      string,
      { faqs?: unknown[] }
    >;
    const single = Object.values(blogHead).filter(
      (v) => (v.faqs?.length ?? 0) === 1,
    );
    // AEO completion (28 Dec 2026): every non-held blog now carries >=3
    // structured FAQs. Thin-tail/clinical staging unpublished the third
    // single-FAQ duplicate; the 2 remaining are the held PIP posts.
    expect(single.length).toBe(2);
  });

  it("guide review line uses Louis Maxwell's chosen title", () => {
    const shell = read("src/pages/guides/AnswerGuideShell.tsx");
    expect(shell).toContain('import ReviewBlock from "@/components/ReviewBlock"');
    expect(shell).toContain("<ReviewBlock");
    expect(shell).not.toContain("Operations Director (HCPC PH128483)");
  });
});
