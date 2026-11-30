import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const read = (p: string) => readFileSync(p, "utf8");

describe("retired Zakat appeal", () => {
  it("has no links or promotions in shell, sitemap or static head data", () => {
    for (const f of ["index.html", "public/sitemap.xml", "src/components/Header.tsx", "src/pages/Donate.tsx", "src/pages/Index.tsx", "scripts/ai-head-data.json"]) {
      expect(read(f), f).not.toMatch(/zakat|gaza/i);
    }
  });
  it("redirects both legacy URLs to /donate", () => {
    const r = read("public/_redirects");
    expect(r).toContain("/zakat /donate 301");
    expect(r).toContain("/zakat-appeal /donate 301");
  });
});
