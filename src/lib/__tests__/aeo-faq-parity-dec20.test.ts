import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { PAGE_AEO } from "@/data/page-aeo";
import { htmlToPlainText } from "@/lib/sanitize";
import hubPages from "@/data/approvedHubPages.json";
import { PIP_GUIDE_ANSWER } from "@/data/benefitsGuides/pipGuideContent";
import { pipGuideVisibleFaqs } from "@/data/benefitsGuides/pipGuideHead";
import { headDataFor as headDataForRaw } from "../../../scripts/inject-canonicals.mjs";
import { buildStaticArticleInner as buildStaticArticleInnerRaw } from "../../../scripts/static-article-html.mjs";
import { extractBlogFaqs, buildEntry } from "../../../scripts/generate-blog-head-data.mjs";
import { buildLibraryHeadData } from "../../../scripts/generate-library-head-data.ts";

type HeadData = {
  answer: string;
  question?: string;
  faqs?: { q: string; a: string }[];
  summaryReviewNote?: string;
};
const headDataFor = headDataForRaw as (route: string) => HeadData;
const buildStaticArticleInner = buildStaticArticleInnerRaw as (data: HeadData) => string;

const words = (s: string) => s.trim().split(/\s+/).filter(Boolean).length;
const read = (path: string) => readFileSync(path, "utf8");
const textOf = (html: string) => htmlToPlainText(html);
const hubs = hubPages as unknown as Record<
  string,
  {
    note: string;
    quickAnswer?: { question: string; answer: string };
    faqs: { q: string; a: string }[];
  }
>;

describe("AEO FAQ parity (20 Dec 2026 workstream 2)", () => {
  it("symptoms hub: 45-65 word Quick Answer, recorded review block retained", () => {
    const hub = hubs["/symptoms"];
    expect(hub.quickAnswer?.question).toBe("What are the symptoms of arthritis?");
    expect(words(hub.quickAnswer!.answer)).toBeGreaterThanOrEqual(45);
    expect(words(hub.quickAnswer!.answer)).toBeLessThanOrEqual(65);
    expect(hub.note).toContain("Reviewed by Louis Maxwell");
    const data = headDataFor("/symptoms");
    expect(data.question).toBe(hub.quickAnswer!.question);
    expect(data.answer).toBe(hub.quickAnswer!.answer);
    expect(data.faqs).toEqual(hub.faqs);
    expect(data.summaryReviewNote).toBe(hub.note);
    const raw = buildStaticArticleInner(data);
    expect(raw).toContain(hub.quickAnswer!.answer);
    for (const faq of hub.faqs) expect(textOf(raw)).toContain(faq.a);
    // Visible React renders the same AnswerBox with no reviewer prop.
    const page = read("src/pages/ApprovedArthritisHub.tsx");
    expect(page).toContain("<AnswerBox question={page.quickAnswer.question}>");
    expect(page).not.toContain("reviewer=");
  });

  it("exercises and pain-relief hubs: Quick Answer visible = static = page-aeo", () => {
    for (const route of ["/exercises", "/guides/arthritis-pain-relief"]) {
      const hub = hubs[route];
      const aeo = PAGE_AEO[route];
      expect(hub.quickAnswer, route).toBeDefined();
      expect(words(hub.quickAnswer!.answer), route).toBeGreaterThanOrEqual(45);
      expect(words(hub.quickAnswer!.answer), route).toBeLessThanOrEqual(route === "/exercises" ? 55 : 65);
      expect(hub.quickAnswer!.question, route).toBe(aeo.question);
      expect(hub.quickAnswer!.answer, route).toBe(aeo.answer);
      expect(hub.note, route).toContain(route === "/exercises" ? "awaiting clinical review" : "Reviewed by Louis Maxwell");
      const data = headDataFor(route);
      expect(data.question, route).toBe(hub.quickAnswer!.question);
      expect(data.answer, route).toBe(hub.quickAnswer!.answer);
      // FAQPage schema is the visible hub FAQ set, not the page-aeo set.
      expect(data.faqs, route).toEqual(hub.faqs);
      const raw = buildStaticArticleInner(data);
      expect(raw, route).toContain(hub.quickAnswer!.answer);
      for (const faq of hub.faqs) expect(textOf(raw), route).toContain(faq.a);
    }
    // Inline hub links render as links in static HTML, not raw markdown.
    const exercises = buildStaticArticleInner(headDataFor("/exercises"));
    expect(exercises).not.toContain("[swimming](");
    expect(exercises).toContain(
      '<a href="/blog/swimming-exercises-hip-osteoarthritis">swimming</a>',
    );
  });

  it("benefits-pip: 40–55 word Quick Answer identical visible and static, FAQs match visible set", () => {
    const aeo = PAGE_AEO["/guides/benefits-pip"];
    expect(words(aeo.answer)).toBeGreaterThanOrEqual(40);
    expect(words(aeo.answer)).toBeLessThanOrEqual(55);
    expect(aeo.answer).toBe(PIP_GUIDE_ANSWER);
    const data = headDataFor("/guides/benefits-pip");
    expect(data.answer).toBe(aeo.answer);
    expect(data.question).toBe(aeo.question);
    expect(data.faqs).toEqual(
      pipGuideVisibleFaqs().map((f) => ({ q: f.question, a: f.answer })),
    );
    const raw = buildStaticArticleInner(data);
    expect(raw).toContain(aeo.answer);
  });

  it("page-aeo FAQ answers aligned to visible page wording", () => {
    const foot = PAGE_AEO["/conditions/foot-and-ankle-arthritis"].faqs!;
    const footPage = read("src/pages/conditions/FootAndAnkleArthritis.tsx");
    for (const faq of foot) {
      expect(footPage, faq.q).toContain(faq.q);
      expect(footPage, faq.q).toContain(faq.a);
    }
    const about = PAGE_AEO["/about"].faqs![0];
    expect(about.a).toContain(
      "Our educational guides and downloadable tools are free to read and use.",
    );
    expect(about.a).toContain("Each page shows its clinical-review status.");
    const working = PAGE_AEO["/blog/working-with-arthritis-uk-rights"].faqs![0];
    const post = JSON.parse(
      read("src/content/blog/posts/working-with-arthritis-uk-rights.json"),
    ) as { content: string };
    expect(post.content).toContain(working.a);
  });

  it("blog FAQ extraction keeps visible citations and link labels only", () => {
    const faqs = extractBlogFaqs(
      [
        "Intro.",
        "",
        "### What does a flare feel like?",
        "",
        "Pain starts quickly. See [crystal arthritis](/blog/pseudogout), not a photograph. [1, 2, 3]",
        "",
        "### What can help day to day?",
        "",
        "Care focuses on symptoms.",
        "- Keep moving in ways you can manage.",
        "- Ask about physiotherapy.",
        "",
        '<img src="/openverse/x.webp" alt="Illustration">',
      ].join("\n"),
    );
    expect(faqs[0].a).toBe(
      "Pain starts quickly. See crystal arthritis, not a photograph. [1, 2, 3]",
    );
    expect(faqs[1].a).toBe(
      "Care focuses on symptoms. Keep moving in ways you can manage. Ask about physiotherapy.",
    );
  });

  it("blog FAQ answers drop the duplicated direct-answer prefix", () => {
    const entry = buildEntry(
      {
        slug: "example",
        title: "Example",
        direct_answer: "Direct answer sentence.",
        meta_description: "Example description for the guide.",
        content:
          "<h2>Quick Answer: Why?</h2><p>Direct answer sentence.</p><ul><li>First visible point with enough detail.</li><li>Second visible point with enough detail.</li></ul><h2>What next?</h2><p>Another answer with enough detail to count as a FAQ answer here.</p>",
      },
      extractBlogFaqs,
      {},
    );
    expect(entry.faqs![0].a).toBe(
      "First visible point with enough detail. Second visible point with enough detail.",
    );
  });

  it("library static body mirrors the visible FAQ section", () => {
    const data = buildLibraryHeadData()["/library/access-to-work"];
    expect(data.faqs?.length).toBeGreaterThan(0);
    for (const faq of data.faqs!) {
      expect(data.bodyHtml).toContain(faq.q);
      expect(textOf(data.bodyHtml)).toContain(faq.a);
    }
  });
});
