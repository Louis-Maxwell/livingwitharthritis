import { describe, expect, it } from "vitest";
// @ts-expect-error plain ESM build helper without types
import { reviewRecordFor } from "../../../scripts/lib/review-records.mjs";
import { recordedRouteReview, revisedSinceReview } from "../routeSchema";

describe("pages revised after their review record", () => {
  it.each(["/exercises", "/guides/benefits-pip"])("%s does not claim review of the new Quick Answer", (route) => {
    expect(revisedSinceReview(route)).toBe("2026-12-28");
    expect(recordedRouteReview(route)).toBeUndefined();
    expect(reviewRecordFor(route)).toBeNull();
  });
  const revised = ["/conditions/polymyalgia-rheumatica/symptoms", "/conditions/juvenile-arthritis/symptoms"];
  it.each(revised)("%s carries the 27 December record now that revisedSinceReview is cleared", (route) => {
    expect(revisedSinceReview(route)).toBeUndefined();
    expect(recordedRouteReview(route)).toBe("2026-12-27");
    expect(reviewRecordFor(route)?.lastReviewed).toBe("2026-12-27");
  });
  it("leaves unrevised condition subpages on their review record", () => {
    expect(revisedSinceReview("/conditions/polymyalgia-rheumatica/treatment")).toBeUndefined();
    expect(reviewRecordFor("/conditions/polymyalgia-rheumatica/treatment")).not.toBeNull();
  });
});
