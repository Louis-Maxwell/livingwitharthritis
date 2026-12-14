import { describe, expect, it } from "vitest";
import fs from "node:fs";
import { ukCities } from "@/data/ukCities";
import { CITY_PILOT, CITY_PILOT_SLUGS } from "@/data/city-pilot";
import routeNoindex from "@/data/route-noindex.json";

describe("city pilot", () => {
  it("keeps only the five pilot cities indexable", () => {
    expect(CITY_PILOT_SLUGS.sort()).toEqual(
      ["birmingham", "glasgow", "leeds", "london", "manchester"].sort(),
    );
    for (const city of ukCities) {
      const noindexed = routeNoindex.includes(`/arthritis-support/${city.slug}`);
      expect(noindexed).toBe(!CITY_PILOT_SLUGS.includes(city.slug));
    }
  });

  it("sources every pilot city and shows no unsourced figures", () => {
    for (const slug of CITY_PILOT_SLUGS) {
      const pilot = CITY_PILOT[slug];
      expect(pilot.sources.length).toBeGreaterThan(0);
      for (const source of pilot.sources) {
        expect(new URL(source.url).hostname).toMatch(/nhs\.uk$|nhsggc\.scot$|nhsinform\.scot$/);
      }
      const text = [...pilot.paragraphs, pilot.referralNote].join(" ");
      expect(text).not.toMatch(/population|prevalence|1 in 6/i);
    }
    const services = fs.readFileSync("src/data/city-services.ts", "utf8");
    expect(services).not.toMatch(/population|1 in 6 adults|17% of adults|25% of adults/);
    const sitemap = fs.readFileSync("public/sitemap.xml", "utf8");
    for (const city of ukCities) {
      const inSitemap = sitemap.includes(`/arthritis-support/${city.slug}<`);
      expect(inSitemap).toBe(CITY_PILOT_SLUGS.includes(city.slug));
    }
  });
});
