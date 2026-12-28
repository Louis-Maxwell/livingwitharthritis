import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const read = (path: string) => readFileSync(path, "utf8");

describe("city hub visible FAQ parity and mobile targets", () => {
  const city = read("src/pages/CityArthritisPage.tsx");

  it("derives FAQPage schema and the visible FAQ from one list", () => {
    expect(city).toContain("const faqs = [");
    expect(city).toContain("mainEntity: faqs.map");
    expect(city).toContain("faqs.map((f) => (");
    expect(city).toContain('aria-labelledby="city-faq-heading"');
  });

  it("does not name a local trust for non-pilot cities", () => {
    expect(city).toContain("pilot ? `${cityData.name} patients are typically referred");
    expect(city).not.toContain("How to Get an GP Referral");
  });

  it("keeps 44px touch targets and helpline/internal links", () => {
    expect(city).toContain("inline-flex min-h-11 items-center text-sm px-4 py-2");
    expect(city).toContain('to="/helpline"');
    expect(city).toContain('to="/guides/newly-diagnosed"');
    expect(city).toContain("https://www.nhs.uk/conditions/arthritis/");
    expect(city).toContain("https://www.nice.org.uk/guidance/ng226");
  });

  it("enforces the Twitter description like the other descriptions", () => {
    expect(city).toContain(
      '<meta name="twitter:description" content={enforceDescription(cityData.description',
    );
  });

  it("support index has one twitter image, alt text and a labelled search", () => {
    const index = read("src/pages/ArthritisSupportIndex.tsx");
    expect(index.match(/name="twitter:image"/g)).toHaveLength(1);
    expect(index).toContain('name="twitter:image:alt"');
    expect(index).toContain('aria-label="Search by city or region"');
    expect(index).toContain("inline-flex min-h-11 items-center px-4 py-2");
  });

  it("library hub carries social image parity", () => {
    const library = read("src/pages/Library.tsx");
    expect(library).toContain('property="og:image"');
    expect(library).toContain('name="twitter:image:alt"');
    expect(library).toContain('property="og:site_name" content="Living With Arthritis"');
  });
});
