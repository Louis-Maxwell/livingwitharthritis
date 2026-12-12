import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const page = readFileSync("src/pages/Index.tsx", "utf8");

describe("homepage composition", () => {
  it("keeps only above-the-fold sections as static imports", () => {
    for (const eager of ["OAHero", "MotivationMarquee", "HomeTrustStrip"]) {
      expect(page).toMatch(new RegExp(`^import ${eager} from`, "m"));
    }
    for (const lazy of ["InteractiveStartPath", "HomeAnswerSummary", "JointExerciseSection", "Footer"]) {
      expect(page).not.toMatch(new RegExp(`^import ${lazy} from`, "m"));
      expect(page).toMatch(new RegExp(`const ${lazy} = (?:lazy|lazyWithRetry)\\(`));
    }
  });

  it("reserves height for every viewport-gated section so it cannot shift the page", () => {
    const gates = page.match(/<ViewportSection[^>]*>/g) ?? [];
    expect(gates.length).toBeGreaterThanOrEqual(5);
    for (const gate of gates.filter((g) => g.includes("fallback="))) {
      expect(gate).toMatch(/fallback=\{<(?:div className="(?:h-|min-h-)[^"]+"|SectionFallback)/);
    }
  });

  it("links to the blog without mounting individual article previews on the homepage", () => {
    expect(page).toContain('to="/blog"');
    expect(page).not.toMatch(/HomeGuidesShowcase|LatestGrid/);
    const blog = readFileSync("src/pages/BlogIndex.tsx", "utf8");
    expect(blog).toContain('to="/blog/archive"');
  });

  it("moves both help grids from the homepage to Blogs after browsing and listings", () => {
    const blog = readFileSync("src/pages/BlogIndex.tsx", "utf8");
    for (const section of ["HomeJobRouter", "HomeTopicGuides"]) {
      expect(page).not.toContain(section);
      expect(blog.split(`<${section} />`)).toHaveLength(2);
    }
    expect(blog).toMatch(/\{!initialCategory && \(\s*<>\s*<HomeJobRouter \/>\s*<HomeTopicGuides \/>/);
    expect(blog.indexOf('id="all-heading"')).toBeGreaterThan(-1);
    expect(blog.indexOf('id="all-heading"')).toBeLessThan(blog.indexOf("<HomeJobRouter />"));
  });

  it("renders the document head from HomeHead", () => {
    expect(page).toContain("<HomeHead />");
    expect(page).not.toContain("<Helmet>");
    expect(readFileSync("src/components/landing/HomeHead.tsx", "utf8")).toContain("<title>");
  });
});
