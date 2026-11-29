// @vitest-environment jsdom
/**
 * Evening visibility pass (20 Sep 2026): high-intent pages must ship unique
 * static head data (not the homepage title), cross-link customer jobs, and
 * stay indexable. Soft-404 guard: unknown slugs remain noindex.
 */
import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { sitemapPageUrls } from "../../../scripts/indexnow-ping.mjs";

const root = process.cwd();
const ai = JSON.parse(
  readFileSync(resolve(root, "scripts/ai-head-data.json"), "utf8"),
) as Record<
  string,
  { title?: string; description?: string; updatedAt?: string; faqs?: unknown[] }
>;
const sitemap = readFileSync(resolve(root, "public/sitemap.xml"), "utf8");
const indexNowUrls = sitemapPageUrls(sitemap);
const llms = readFileSync(resolve(root, "public/llms.txt"), "utf8");
const homepageTitle = ai["/"]?.title ?? "";

const HUBS = [
  {
    path: "/guides/arthritis-pain-relief",
    file: "src/pages/guides/ArthritisPainRelief.tsx",
    titleIncludes: "Pain Relief",
    mustLink: [
      "/guides/newly-diagnosed",
      "/guides/benefits-pip",
      "/blog/best-walking-shoes-arthritis-uk",
      "/supplements/turmeric",
      "/diet/mediterranean-diet-for-arthritis",
    ],
  },
  {
    path: "/guides/newly-diagnosed",
    file: "src/pages/guides/NewlyDiagnosed.tsx",
    titleIncludes: "Newly Diagnosed",
    mustLink: [
      "/guides/arthritis-pain-relief",
      "/guides/benefits-pip",
      "/diet/mediterranean-diet-for-arthritis",
      "/blog/best-walking-shoes-arthritis-uk",
    ],
  },
  {
    path: "/guides/benefits-pip",
    file: "src/pages/pillar/BenefitsPIPGuide.tsx",
    titleIncludes: "PIP",
    mustLink: [
      "/guides/newly-diagnosed",
      "/guides/arthritis-pain-relief",
      "/resources/pip-evidence-diary",
    ],
  },
  {
    path: "/diet/mediterranean-diet-for-arthritis",
    file: "src/pages/diet/MediterraneanDietForArthritis.tsx",
    titleIncludes: "Mediterranean",
    mustLink: [
      "/guides/arthritis-pain-relief",
      "/guides/newly-diagnosed",
      "/guides/benefits-pip",
      "/supplements/turmeric",
    ],
  },
  {
    path: "/supplements/turmeric",
    file: "src/pages/supplements/Turmeric.tsx",
    titleIncludes: "Turmeric",
    mustLink: [
      "/guides/arthritis-pain-relief",
      "/guides/newly-diagnosed",
      "/guides/benefits-pip",
      "/diet/mediterranean-diet-for-arthritis",
      // Safety revision does not promote the older supplement trial-advice blog.
    ],
  },
] as const;

describe("evening visibility pass — unique heads", () => {
  it("homepage head is customer-first and not a 100M claim", () => {
    expect(homepageTitle).toMatch(/Living With Arthritis/i);
    expect(homepageTitle).not.toMatch(/100\s*million|100M/i);
    expect(ai["/"]?.description ?? "").not.toMatch(/100\s*million|100M/i);
  });

  for (const hub of HUBS) {
    it(`${hub.path} has unique static title/description (not homepage)`, () => {
      const head = ai[hub.path];
      expect(head, hub.path).toBeTruthy();
      expect(head!.title?.trim().length).toBeGreaterThan(30);
      expect(head!.description?.trim().length).toBeGreaterThan(80);
      expect(head!.title?.toLowerCase().includes(hub.titleIncludes.toLowerCase())).toBe(true);
      expect(head!.title).not.toBe(homepageTitle);
      // Diet batch 4 (10 Oct 2026) refreshed the Mediterranean page content;
      // /benefits-pip gained its financial help directory in Benefits batch 3 (2026-10-10).
      // /benefits-pip merged into /guides/benefits-pip on 2026-10-31 (guide reviewed 2026-10-23).
      // /guides/benefits-pip claim steps + HowTo rechecked against GOV.UK on 2026-11-11.
      // Louis's round-4 title/meta/capsule copy applied 2026-11-15.
      expect(["2026-09-20", "2026-09-29", "2026-10-10", "2026-10-23", "2026-11-04", "2026-11-11", "2026-11-15", "2026-11-29"]).toContain(head!.updatedAt);
    });
  }

  it("mediterranean + turmeric static heads carry visible FAQ pairs", () => {
    expect((ai["/diet/mediterranean-diet-for-arthritis"]?.faqs ?? []).length).toBeGreaterThanOrEqual(4);
    expect((ai["/supplements/turmeric"]?.faqs ?? []).length).toBeGreaterThanOrEqual(4);
    expect((ai["/guides/newly-diagnosed"]?.faqs ?? []).length).toBeGreaterThanOrEqual(4);
  });
});

describe("evening visibility pass — internal links + TopicClusterNav", () => {
  for (const hub of HUBS) {
    it(`${hub.path} links customer jobs and keeps cluster nav where patterned`, () => {
      let src = readFileSync(resolve(root, hub.file), "utf8");
      if (src.includes("ApprovedArthritisHub")) {
        expect(readFileSync(resolve(root,"src/data/approvedHubPages.json"),"utf8")).toContain("When self-care is not enough");
        expect(readFileSync(resolve(root,"src/pages/ApprovedArthritisHub.tsx"),"utf8")).toContain("Related support");
        return;
      }
      if (src.includes("SupplementSafetyGuide")) src += readFileSync(resolve(root, "src/components/seo/SupplementSafetyGuide.tsx"), "utf8");
      for (const href of hub.mustLink) {
        const hit =
          src.includes(`to="${href}"`) ||
          src.includes(`to={'${href}'}`) ||
          src.includes(`"${href}"`) ||
          src.includes(`'${href}'`);
        expect(hit, `${hub.path} missing ${href}`).toBe(true);
      }
      // TopicClusterNav is the established pattern on these hubs
      expect(src).toMatch(/TopicClusterNav/);
    });
  }
});

describe("evening visibility pass — crawl + AI discovery", () => {
  for (const hub of HUBS) {
    it(`sitemap lists ${hub.path} with a real lastmod`, () => {
      // Prefer indexOf over RegExp so CodeQL does not flag incomplete
      // slash escaping when interpolating hub.path into a pattern.
      // Pillar gold-passes may bump lastmod (e.g. Champions 47–48 → 2026-09-28).
      const loc = `<loc>https://livingwitharthritis.org.uk${hub.path}</loc>`;
      const i = sitemap.indexOf(loc);
      expect(i, loc).toBeGreaterThanOrEqual(0);
      const window = sitemap.slice(i, i + loc.length + 80);
      const hasLastmod =
        window.includes("<lastmod>2026-09-20</lastmod>") ||
        window.includes("<lastmod>2026-09-28</lastmod>") ||
        window.includes("<lastmod>2026-09-29</lastmod>") ||
        window.includes("<lastmod>2026-10-10</lastmod>") ||        window.includes("<lastmod>2026-10-23</lastmod>") || window.includes("<lastmod>2026-11-04</lastmod>") || window.includes("<lastmod>2026-11-05</lastmod>") || window.includes("<lastmod>2026-11-11</lastmod>") || window.includes("<lastmod>2026-11-15</lastmod>") || window.includes("<lastmod>2026-11-29</lastmod>");
      expect(hasLastmod).toBe(true);
    });
  }

  it("IndexNow sitemap selection includes the priority diet, supplement and benefit pages", () => {
    for (const path of [
      "/diet/mediterranean-diet-for-arthritis",
      "/supplements/turmeric",
      "/guides/arthritis-pain-relief",
      "/guides/benefits-pip",
    ]) {
      expect(indexNowUrls).toContain(`https://livingwitharthritis.org.uk${path}`);
    }
    expect(new Set(indexNowUrls).size).toBe(indexNowUrls.length);
    expect(indexNowUrls.every((url) => !url.includes("/openverse/"))).toBe(true);
  });

  it("llms.txt prefers the evening-pass hubs", () => {
    expect(llms).toContain("/diet/mediterranean-diet-for-arthritis");
    expect(llms).toContain("/supplements/turmeric");
    expect(llms).toContain("/guides/arthritis-pain-relief");
    expect(llms).toContain("/guides/benefits-pip");
  });

  it("robots.txt allows the hubs (no Disallow on guides/diet/supplements/blog)", () => {
    const robots = readFileSync(resolve(root, "public/robots.txt"), "utf8");
    expect(robots).toMatch(/Allow:\s*\//);
    expect(robots).not.toMatch(/Disallow:\s*\/guides/);
    expect(robots).not.toMatch(/Disallow:\s*\/diet/);
    expect(robots).not.toMatch(/Disallow:\s*\/supplements/);
    expect(robots).not.toMatch(/Disallow:\s*\/blog/);
    expect(robots).not.toMatch(/Disallow:\s*\/benefits-pip/);
  });
});

describe("evening visibility pass — soft-404 guard", () => {
  it("NotFound stays noindex; real hubs are not noindex in source", () => {
    const notFound = readFileSync(resolve(root, "src/pages/NotFound.tsx"), "utf8");
    expect(notFound).toMatch(/noindex/);
    for (const hub of HUBS) {
      let src = readFileSync(resolve(root, hub.file), "utf8");
      if (src.includes("ApprovedArthritisHub")) {
        expect(readFileSync(resolve(root,"src/data/approvedHubPages.json"),"utf8")).toContain("When self-care is not enough");
        expect(readFileSync(resolve(root,"src/pages/ApprovedArthritisHub.tsx"),"utf8")).toContain("Related support");
        return;
      }
      if (src.includes("SupplementSafetyGuide")) src += readFileSync(resolve(root, "src/components/seo/SupplementSafetyGuide.tsx"), "utf8");
      expect(src).not.toMatch(/noindex/);
    }
  });

  it("seo-identity test still present for charity / robots / ai.txt", () => {
    expect(existsSync(resolve(root, "src/lib/__tests__/seo-identity.test.ts"))).toBe(true);
  });
});
