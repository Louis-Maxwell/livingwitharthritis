import { describe, expect, it } from "vitest";
// @ts-expect-error untyped build-script module
import { reviewRecordFor, nextReviewDate } from "../../../scripts/lib/review-records.mjs";

describe("static clinical review records", () => {
  it("uses 2026-11-05 for osteoarthritis", () => {
    expect(reviewRecordFor("/conditions/osteoarthritis")?.lastReviewed).toBe("2026-11-05");
  });
  it("records the 27 December review on the conflicting-date condition pages", () => {
    for (const r of ["/conditions/hip-arthritis", "/conditions/rheumatoid-arthritis",
      "/conditions/knee-arthritis", "/conditions/hand-arthritis", "/conditions/gout"]) {
      expect(reviewRecordFor(r)?.lastReviewed).toBe("2026-12-27");
    }
  });
  it("records the 27 December review on the exercise matrix pages", () => {
    expect(reviewRecordFor("/exercises/walking-for-knee-arthritis")?.lastReviewed).toBe("2026-12-27");
  });
  it("next review is 12 months after last review", () => {
    expect(nextReviewDate("2026-11-05")).toBe("2027-11-05");
  });
});
