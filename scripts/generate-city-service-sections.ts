/**
 * Flattens the city×service sections (src/data/city-services.ts) into JSON so
 * the plain-node static writers can render the same sections the React city
 * hub renders. The four /uk/:city/:service pages were merged into their hubs
 * on 29 Dec 2026, so this content now ships inside each city hub document.
 *
 * Only the city-agnostic summary, the practical tips and the national guide
 * link are carried over. The per-city provider lists in city-services.ts were
 * never verified, so they are deliberately not republished on the hub.
 */
import { writeFileSync } from "node:fs";
import { resolve } from "node:path";
import {
  CITY_SERVICE_SLUGS,
  getCityService,
  serviceLabel,
  services,
} from "../src/data/city-services.ts";

type Section = {
  label: string;
  summary: string;
  tips: string[];
  ctaPath: string;
  ctaLabel: string;
};

const out: Record<string, Record<string, Section>> = {};

for (const city of CITY_SERVICE_SLUGS) {
  out[city] = {};
  for (const service of services) {
    const data = getCityService(city, service);
    if (!data) continue;
    out[city][service] = {
      label: serviceLabel[service],
      summary: data.content.summary,
      tips: data.content.tips.slice(0, 3),
      ctaPath: data.content.ctaPath,
      ctaLabel: data.content.ctaLabel,
    };
  }
}

const target = resolve("scripts/data/city-service-sections.json");
writeFileSync(target, `${JSON.stringify(out, null, 2)}\n`);
console.log(
  `[city-service-sections] wrote ${Object.keys(out).length} cities × ${services.length} services to ${target}`,
);
