// Five-city pilot enriched from the named NHS service pages in city-pilot.json.
// Checked 14 December 2026. Facts are limited to what those pages state;
// no population, prevalence or waiting-time figures are shown.
import pilotData from "./city-pilot.json";

export interface CityPilot {
  checkedAt: string;
  heading: string;
  paragraphs: string[];
  referralNote: string;
  sources: Array<{ name: string; url: string }>;
}

export const CITY_PILOT = pilotData as Record<string, CityPilot>;
export const CITY_PILOT_SLUGS = Object.keys(CITY_PILOT);
