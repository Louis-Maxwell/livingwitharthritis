// @vitest-environment jsdom
/// <reference types="node" />
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import {
  assertSafeBlogInventory,
  isValidCitySupportRoute,
} from "@/lib/seoBuildSafety";
import {
  GENERIC_HOME_TITLE,
  isPrerenderDocumentReady,
} from "@/lib/prerenderReady";
import {
  BLOG_CATEGORY_KEYS,
  canonicalBlogCategoryKey,
} from "@/data/blogCategories";

describe("SEO build safety", () => {
  it("blocks unexplained canonical blog inventory loss above five percent", () => {
    expect(() => assertSafeBlogInventory(237, 224, false)).toThrow(
      /refusing to reduce canonical blog inventory/,
    );
    expect(() => assertSafeBlogInventory(237, 226, false)).not.toThrow();
    expect(() => assertSafeBlogInventory(237, 0, true)).not.toThrow();
  });

  it("does not prerender invalid regional routes that navigate over the homepage", () => {
    const source = readFileSync(
      resolve(process.cwd(), "scripts/prerender-routes.mjs"),
      "utf8",
    );

    expect(source).not.toContain('"/regions/england"');
    expect(source).not.toContain('"/regions/northern-ireland"');
    expect(source).toContain('"/regions/scotland"');
    expect(source).toContain('"/regions/wales"');
  });

  it("protects the Search Console cycling URL from a client-side redirect", () => {
    const redirects = readFileSync(
      resolve(process.cwd(), "src/data/blogRedirects.ts"),
      "utf8",
    );

    expect(redirects).not.toContain(
      '"arthritis-and-cycling-uk": "cycling-with-arthritis"',
    );
  });

  it("excludes generated city routes without real city content", () => {
    const cities = new Set(["belfast", "bristol"]);
    const conditions = new Set(["osteoarthritis", "rheumatoid-arthritis"]);

    expect(
      isValidCitySupportRoute(
        "/arthritis-support/belfast/osteoarthritis",
        cities,
        conditions,
      ),
    ).toBe(true);
    expect(
      isValidCitySupportRoute("/arthritis-support/oswestry", cities, conditions),
    ).toBe(false);
    expect(
      isValidCitySupportRoute(
        "/arthritis-support/bristol/not-a-condition",
        cities,
        conditions,
      ),
    ).toBe(false);
  });

  it("does not publish a fabricated regional office or telephone", () => {
    const regionSource = readFileSync(
      resolve(process.cwd(), "src/pages/regions/RegionHub.tsx"),
      "utf8",
    );

    expect(regionSource).not.toContain('"@type": "LocalBusiness"');
    expect(regionSource).not.toContain("+44 20 1234 5678");
  });

  it("keeps the knee consolidation destination evidence-led", () => {
    const kneeSource = readFileSync(
      resolve(
        process.cwd(),
        "src/pages/blog/KneeOsteoarthritisExercises.tsx",
      ),
      "utf8",
    );

    expect(kneeSource).toContain(
      "Knee Arthritis Exercises: Safe Exercises for Pain, Strength & Mobility",
    );
    expect(kneeSource).toContain("https://www.nice.org.uk/guidance/ng226");
    expect(kneeSource).toContain(
      "https://www.nhs.uk/conditions/osteoarthritis/treatment/",
    );
    expect(kneeSource).not.toContain("reduce stress on the knee joint by 20–40%");
    expect(kneeSource).not.toContain("Buoyancy reduces joint stress by 80%");
    expect(kneeSource).not.toContain("Often eases pain within 1–2 sessions");
  });

  it("keeps blog category pages in the prerender inventory", () => {
    const sitemapSource = readFileSync(
      resolve(process.cwd(), "scripts/generate-sitemap.ts"),
      "utf8",
    );

    expect(sitemapSource).toContain('p.startsWith("/blog/category/")');
  });

  it("bakes unique blog and condition bodies into the first HTML response", () => {
    const inject = readFileSync(
      resolve(process.cwd(), "scripts/inject-canonicals.mjs"),
      "utf8",
    );
    const blogHead = readFileSync(
      resolve(process.cwd(), "scripts/generate-blog-head-data.mjs"),
      "utf8",
    );

    expect(inject).toContain("replaceSeoFallback");
    expect(inject).toContain("condition-head-data.json");
    expect(inject).toContain("htmlHasFullArticle");
    expect(blogHead).toContain("article:");
    expect(blogHead).toContain("content: row.content");
    expect(blogHead).toContain("local JSON only");
  });

  it("does not auto-prefix the current path into empty locale stubs", () => {
    const source = readFileSync(
      resolve(process.cwd(), "src/components/LanguageSwitcherMenu.tsx"),
      "utf8",
    );
    expect(source).toContain("TRANSLATED_BASE_PATHS");
    expect(source).not.toContain("First-visit browser language auto-redirect");
    expect(source).not.toContain("navigate(buildLangUrl(browser, basePath)");
  });

  it("prerenders but does not advertise city×service and exercise×condition URLs (GSC 24 Dec)", () => {
    const sitemapSource = readFileSync(
      resolve(process.cwd(), "scripts/generate-sitemap.ts"),
      "utf8",
    );

    expect(sitemapSource).not.toContain("`/arthritis-support/${c}/${cond}`");
    // City×service was merged into the city hubs on 29 Dec 2026, so the
    // sitemap generator no longer synthesises or filters those paths.
    expect(sitemapSource).not.toContain("`/uk/${city}/${service}`");
    expect(sitemapSource).toContain("`/exercises/${joint}/for/${cond}`");
    expect(sitemapSource).toContain("/^\\/uk\\/[^/]+\\/[^/]+$/");
    expect(sitemapSource).toContain("`/conditions/${c}/${s}`");
    expect(sitemapSource).toContain("src/data/conditionSubpages.ts");
    expect(sitemapSource).toContain("src/data/faqArticles.ts");
    expect(sitemapSource).toContain("src/data/healthTopics.ts");
    expect(sitemapSource).toContain("`/faq/${slug}`");
    expect(sitemapSource).toContain("`/library/${slug}`");
  });

  it("lists city hubs but not thin combinatorial city×condition URLs", () => {
    const htmlSitemap = readFileSync(
      resolve(process.cwd(), "src/pages/Sitemap.tsx"),
      "utf8",
    );
    const cityHub = readFileSync(
      resolve(process.cwd(), "src/pages/CityArthritisPage.tsx"),
      "utf8",
    );
    const xml = readFileSync(
      resolve(process.cwd(), "public/sitemap.xml"),
      "utf8",
    );

    expect(htmlSitemap).not.toContain("`/exercises/${j}/for/${condSlug}`");
    expect(htmlSitemap).not.toContain("`/uk/${c}/${sSlug}`");
    expect(htmlSitemap).not.toContain("`/arthritis-support/${c.slug}/${condSlug}`");
    expect(htmlSitemap).toContain('href: "/chat"');
    expect(cityHub).not.toContain("`/arthritis-support/${cityData.slug}/${c.slug}`");
    expect(xml).not.toContain("/arthritis-support/stockport");
    expect(xml).not.toContain("/blog/mindfulness-meditation-chronic-pain");
    expect(xml).toContain("/blog/mindfulness-chronic-pain-arthritis-guide");
    expect(xml).not.toMatch(/\/arthritis-support\/[^/<]+\/[^/<]+</);
    expect(xml).toContain("/arthritis-support/london</loc>");
    expect(xml).toContain("/arthritis-support/birmingham</loc>");
    expect(xml).not.toContain("/arthritis-support/oswestry");
    expect(xml).toContain("/arthritis-support</loc>");
    expect(xml).toContain("/library/fibromyalgia");
    expect(xml).toContain("/conditions/gout/symptoms");
    expect(xml).toContain("/faq/arthritis-and-cold-weather");
    // GSC 24 Dec 2026: templated matrices + category/archive listings are
    // pruned from the sitemap (pages stay live/prerendered).
    expect(xml).not.toContain("/uk/london/physiotherapy</loc>");
    expect(xml).not.toContain("/exercises/knee/for/osteoarthritis</loc>");
    expect(xml).not.toMatch(/\/blog\/category\/[^/<]+<\/loc>/);
    expect(xml).not.toContain("/blog/archive</loc>");
    expect(xml).not.toMatch(/https:\/\/livingwitharthritis\.org\.uk\/(es|fr|de|pt)(\/|<)/);
    expect(xml).toContain("/donate");
    expect(xml).toContain("/community");
    expect(xml).toContain("/chat");
    expect(xml).toContain("/about");
    expect(xml).toContain("/conditions/fibromyalgia/exercises");
    // Consolidated into the parent page 14 Dec 2026: retired subpages
    // must stay out of the sitemap.
    expect(xml).not.toContain("/conditions/polymyalgia-rheumatica/diet");
    expect(xml).not.toContain("/conditions/elbow-arthritis/exercises");
    expect(xml).not.toContain("/conditions/elbow-arthritis/diet");
    expect(xml).toContain("/conditions/polymyalgia-rheumatica</loc>");
    expect(xml).toContain("/conditions/elbow-arthritis</loc>");
    expect(xml).toContain("/conditions/shoulder-arthritis");
    expect(xml).toContain("/conditions/gout/diet");
    expect(xml).toContain("/conditions/knee-arthritis/treatment");
    expect(xml).toContain("/faq/can-arthritis-cause-fatigue");
    expect(xml).toContain("/library/fibromyalgia");
  });

  it("consolidates database category variants onto canonical hubs", () => {
    expect(canonicalBlogCategoryKey("Exercise Guides")).toBe("exercise");
    expect(canonicalBlogCategoryKey("Treatments")).toBe("treatments");
    expect(canonicalBlogCategoryKey("Family & Relationships")).toBe("carers-family");
    expect(canonicalBlogCategoryKey("Expert Q&A")).toBe("conditions");
    expect(new Set(BLOG_CATEGORY_KEYS).size).toBe(BLOG_CATEGORY_KEYS.length);
  });

  it("maps legacy category slugs (old /blog/category URLs) onto the new hubs", () => {
    expect(canonicalBlogCategoryKey("frailty")).toBe("exercise");
    expect(canonicalBlogCategoryKey("Prevention & Longevity")).toBe("exercise");
    expect(canonicalBlogCategoryKey("Treatment Guides")).toBe("treatments");
    expect(canonicalBlogCategoryKey("Surgery & Recovery")).toBe("surgery-recovery");
    expect(canonicalBlogCategoryKey("health")).toBe("conditions");
    expect(BLOG_CATEGORY_KEYS).toHaveLength(9);
  });

  it("waits for route-specific prerender content and metadata", () => {
    document.title = GENERIC_HOME_TITLE;
    document.body.innerHTML = "<main><h1>Anti-Inflammatory Diet</h1></main>";

    expect(
      isPrerenderDocumentReady(document, "/blog/anti-inflammatory-diet"),
    ).toBe(false);

    document.title = "Anti-Inflammatory Diet for Arthritis";
    expect(
      isPrerenderDocumentReady(document, "/blog/anti-inflammatory-diet"),
    ).toBe(true);

    document.body.innerHTML = "<main><div>Loading</div></main>";
    expect(
      isPrerenderDocumentReady(document, "/blog/anti-inflammatory-diet"),
    ).toBe(false);
  });

  it("hard-404s unknown /uk and /arthritis-support paths (no homepage soft-404)", () => {
    const generate404 = readFileSync(
      resolve(process.cwd(), "scripts/generate-404.mjs"),
      "utf8",
    );
    expect(generate404).toContain("'/uk'");
    expect(generate404).toContain("'/arthritis-support'");
    expect(generate404).toContain("'/blog'");
    expect(generate404).toMatch(/HARD_404_PREFIXES[\s\S]*'\/uk'/);
  });

});
