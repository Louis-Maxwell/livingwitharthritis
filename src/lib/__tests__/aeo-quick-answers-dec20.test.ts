import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { PAGE_AEO } from "@/data/page-aeo";
import { OSTEOARTHRITIS_FAQS } from "@/data/osteoarthritisFaqs";
import { headDataFor as headDataForRaw } from "../../../scripts/inject-canonicals.mjs";
import { buildStaticArticleInner as buildStaticArticleInnerRaw } from "../../../scripts/static-article-html.mjs";

type HeadData = {
  answer: string;
  question?: string;
  faqs?: { q: string; a: string }[];
};
const headDataFor = headDataForRaw as (route: string) => HeadData;
const buildStaticArticleInner = buildStaticArticleInnerRaw as (data: HeadData) => string;

const words = (s: string) => s.trim().split(/\s+/).filter(Boolean).length;
const read = (path: string) => readFileSync(path, "utf8");
const post = (slug: string) =>
  JSON.parse(read(`src/content/blog/posts/${slug}.json`)) as {
    direct_answer: string;
    content: string;
  };

describe("AEO Quick Answers (20 Dec 2026 workstream B)", () => {
  it("painkillers guide: 45-65 word Quick Answer, identical visible and static, no review claim", () => {
    const aeo = PAGE_AEO["/guides/painkillers-and-nsaids"];
    expect(aeo.question).toBe("What is the best painkiller for arthritis?");
    expect(words(aeo.answer)).toBeGreaterThanOrEqual(45);
    expect(words(aeo.answer)).toBeLessThanOrEqual(65);
    expect(aeo.reviewer).toBeUndefined();
    const data = headDataFor("/guides/painkillers-and-nsaids");
    expect(data.answer).toBe(aeo.answer);
    expect(data.question).toBe(aeo.question);
    expect(data.faqs).toEqual(aeo.faqs);
    const raw = buildStaticArticleInner(data);
    expect(raw).toContain(aeo.answer);
    for (const faq of aeo.faqs ?? []) {
      expect(raw).toContain(faq.q);
      expect(raw).toContain(faq.a);
    }
    const page = read("src/pages/pillar/PainkillersNsaidsGuide.tsx");
    expect(page).toContain('AeoEnhancement route="/guides/painkillers-and-nsaids"');
    // FAQ set withdrawn pending clinical review (aeo-visible-faq-citations guard)
    expect(page).not.toContain("ArticleFaqSection");
    expect(aeo.faqs ?? []).toEqual([]);
    expect(page).not.toContain("<AnswerBox");
  });

  it("flare plan builder: visible Quick Answer matches the static answer", () => {
    const data = headDataFor("/tools/flare-plan-builder");
    expect(words(data.answer)).toBeGreaterThanOrEqual(45);
    expect(words(data.answer)).toBeLessThanOrEqual(65);
    expect(buildStaticArticleInner(data)).toContain(data.answer);
    const page = read("src/pages/tools/FlarePlanBuilderPage.tsx");
    expect(page).toContain('question="How do I make an arthritis flare plan?"');
    expect(page).toContain("Answer eight plain-English questions");
    expect(page).toContain("not a diagnosis or a personal treatment plan");
  });

  it("osteoarthritis: one Quick Answer wording across PAGE_AEO, visible page and static HTML", () => {
    const aeo = PAGE_AEO["/conditions/osteoarthritis"];
    expect(words(aeo.answer)).toBeGreaterThanOrEqual(45);
    expect(words(aeo.answer)).toBeLessThanOrEqual(65);
    const data = headDataFor("/conditions/osteoarthritis");
    expect(data.answer).toBe(aeo.answer);
    expect(data.faqs).toEqual(OSTEOARTHRITIS_FAQS);
    expect(buildStaticArticleInner(data)).toContain(aeo.answer);
    const page = read("src/pages/conditions/Osteoarthritis.tsx");
    expect(page).toContain(aeo.answer);
    expect(page).toContain("OSTEOARTHRITIS_FAQS.map");
  });

  it("painkiller and PIP blog Quick Answers stay within 45-65 words", () => {
    for (const slug of [
      "painkillers-older-adults-arthritis-caution-uk",
      "nsaids-and-arthritis-benefits-risks-and-safer-use",
      "pip-for-arthritis-uk",
    ]) {
      const answer = post(slug).direct_answer;
      expect(words(answer), slug).toBeGreaterThanOrEqual(45);
      expect(words(answer), slug).toBeLessThanOrEqual(65);
    }
  });

  it("PIP blog points thresholds are a semantic table restating the page text", () => {
    const { content } = post("pip-for-arthritis-uk");
    expect(content).toContain("<caption>PIP points thresholds for each part</caption>");
    expect(content).toContain('<th scope="col">Standard rate</th>');
    expect(content).toContain('<th scope="row">Daily living</th><td>8 to 11 points</td><td>12 or more points</td>');
    expect(content).toContain('<th scope="row">Mobility</th><td>8 to 11 points</td><td>12 or more points</td>');
  });

  it("audited pages already in range keep their Quick Answers", () => {
    for (const route of [
      "/blog/pip-for-arthritis-uk",
      "/guides/benefits-pip",
      "/conditions/arthritis",
      "/conditions/rheumatoid-arthritis",
    ]) {
      const data = headDataFor(route);
      expect(words(data.answer), route).toBeGreaterThanOrEqual(45);
      expect(words(data.answer), route).toBeLessThanOrEqual(route === "/guides/benefits-pip" ? 75 : 65);
      expect(buildStaticArticleInner(data), route).toContain(data.answer.slice(0, 80));
    }
  });
});
