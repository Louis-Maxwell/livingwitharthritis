import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import PET_ARTICLES from "@/data/pets-arthritis.generated";

/**
 * Pet guides carry veterinary advice. Maxwell's physiotherapy review credit must
 * not appear on them until a named vet has reviewed the text, so no pet route may
 * hold a recorded review (the review blocks and the disclaimer box both render
 * only where reviewRecords.json holds one). Added 2 January 2027 after the served
 * HTML was still stamping the physio credit on all eight pet routes and the dog
 * supplements guide.
 */
const records = JSON.parse(readFileSync("src/data/reviewRecords.json", "utf8")) as { pages: Record<string, string> };
const routes = [
  "/pets",
  ...PET_ARTICLES.map((a) => `/pets/${a.slug}`),
  "/guides/dog-arthritis-supplements-vs-prescription",
];

describe("pet routes carry no clinical review credit", () => {
  it("no pet route holds a recorded review", () => {
    const stamped = routes.filter((r) => Object.prototype.hasOwnProperty.call(records.pages, r));
    expect(stamped).toEqual([]);
  });

  it("covers every published pet guide", () => {
    expect(PET_ARTICLES.length).toBeGreaterThanOrEqual(8);
  });
});
