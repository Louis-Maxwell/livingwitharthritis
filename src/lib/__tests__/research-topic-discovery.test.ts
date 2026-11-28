import { describe, it, expect } from "vitest";
import { RESEARCH_TOPIC_ITEMS, RESEARCH_TOPIC_LINKS } from "@/lib/researchTopicDiscovery";
import { getSiteSearchCatalog } from "@/lib/siteSearchCatalog";
import { filterSearchCatalog } from "@/lib/siteSearchFilters";

describe("research topic discovery", () => {
  it("finds an existing destination for every supplied topic", () => {
    const catalog = getSiteSearchCatalog();
    expect(RESEARCH_TOPIC_LINKS).toHaveLength(11);
    for (const { label, href } of RESEARCH_TOPIC_LINKS) {
      expect(filterSearchCatalog(catalog, { query: label }).some((x) => x.href === href), label).toBe(true);
      expect(catalog.filter((x) => x.href === href), href).toHaveLength(1);
    }
  });
  it("keeps related-article destinations honest and respects topic filters", () => {
    expect(RESEARCH_TOPIC_ITEMS.find((x) => x.title === "Core exercises")?.href).toBe("/blog/spinal-arthritis-back-pain-uk");
    const catalog = getSiteSearchCatalog();
    expect(filterSearchCatalog(catalog, { query: "lower back exercises", topic: "Exercise" }).length).toBeGreaterThan(0);
    expect(filterSearchCatalog(catalog, { query: "naproxen", topic: "Exercise" }).every((x) => x.topic === "Exercise")).toBe(true);
  });
});
