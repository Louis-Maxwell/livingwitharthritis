/// <reference types="node" />
import { readFileSync } from "node:fs";
import { fitSeoDescription } from "../technicalSeo.mjs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { EXERCISE_GUIDES } from "@/data/exerciseGuides";

const read = (p: string) => readFileSync(resolve(process.cwd(), p), "utf8");
const head = JSON.parse(read("scripts/ai-head-data.json")) as Record<string, { faqs?: { q: string; a: string }[]; answer?: string; description?: string }>;
const words = (s: string) => s.split(/\s+/).filter(Boolean).length;

describe("exercise guides (30 Nov 2026)", () => {
  it("static head matches the visible answer and FAQ exactly (run bun scripts/sync-support-head.ts)", () => {
    for (const page of EXERCISE_GUIDES) {
      expect(head[page.path]?.answer, page.path).toBe(page.answer);
      expect(head[page.path]?.description).toBe(fitSeoDescription(page.description));
      expect(head[page.path]?.faqs).toEqual(page.faqs.map((f) => ({ q: f.question, a: f.answer })));
    }
  });

  it("opens with a 40-60 word answer and cites only NHS or NICE pages", () => {
    for (const page of EXERCISE_GUIDES) {
      expect(words(page.answer), page.path).toBeGreaterThanOrEqual(40);
      expect(words(page.answer), page.path).toBeLessThanOrEqual(60);
      for (const s of page.sources) expect(s.url).toMatch(/^https:\/\/www\.(nhs\.uk|nice\.org\.uk)\//);
    }
  });

  it("makes no invented claims and avoids other-charity naming", () => {
    const all = JSON.stringify(EXERCISE_GUIDES) + read("src/pages/guides/HomeExercisesForArthritis.tsx") + read("src/pages/guides/OsteoarthritisExerciseOlderAdults.tsx");
    expect(all).not.toMatch(/Living With Arthritis UK|\d+\s?%|\[CONFIRM|cures?\b/);
  });

  it("is routed, prerendered, in the sitemap and in the AI discovery files", () => {
    const app = read("src/App.tsx");
    const sitemap = read("public/sitemap.xml");
    const prerender = read("src/data/prerender-routes.generated.json");
    const llms = read("public/llms-full.txt");
    for (const page of EXERCISE_GUIDES) {
      expect(app).toContain(`"${page.path}"`);
      expect(sitemap).toContain(`https://livingwitharthritis.org.uk${page.path}</loc>`);
      expect(prerender).toContain(`"${page.path}"`);
      expect(llms).toContain(`https://livingwitharthritis.org.uk${page.path}`);
    }
  });
});
