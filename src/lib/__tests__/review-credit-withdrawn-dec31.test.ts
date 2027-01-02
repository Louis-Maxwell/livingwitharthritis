import { readFileSync } from "node:fs";
import { describe, it, expect } from "vitest";
import { hasWithdrawnReviewCredit } from "@/lib/blog/review";

// Maxwell had not confirmed reading these 14 guides by 20:00 GMT on 31 December 2026,
// so the 31 December review credit came off them and their article footer must not
// name a reviewer, credentials or a next review date. The editorial note stays.
const WITHDRAWN = [
  "remote-gp-apps-arthritis-frailty-uk",
  "community-strength-classes-frail-oa-uk",
  "soft-foods-jaw-arthritis-frailty-uk",
  "podiatry-footcare-arthritis-frailty-uk",
  "short-breaks-accessible-arthritis-frailty-uk",
  "orthotics-insoles-arthritis-frailty-uk",
  "shoulder-osteoarthritis-frailty-washing-dressing-uk",
  "longevity-habits-arthritis-patients",
  "tai-chi-balance-arthritis-frailty-uk",
  "pmr-frailty-morning-stiffness-uk",
  "prehabilitation-frail-arthritis-before-surgery-uk",
  "knee-oa-frailty-stairs-banisters-uk",
  "hospital-stay-arthritis-frailty-what-to-pack-uk",
  "speech-swallowing-meals-arthritis-frailty-uk",
];

describe("review credit withdrawn on 31 December 2026", () => {
  it("suppresses the footer credit for the 14 replaced guides and no others", () => {
    for (const slug of WITHDRAWN) expect(hasWithdrawnReviewCredit(slug), slug).toBe(true);
    for (const slug of ["pip-for-arthritis-uk", "tai-chi-for-arthritis-uk", "what-is-arthritis"]) {
      expect(hasWithdrawnReviewCredit(slug), slug).toBe(false);
    }
    expect(hasWithdrawnReviewCredit(null)).toBe(false);
    expect(hasWithdrawnReviewCredit(undefined)).toBe(false);
  });

  it("the 14 posts carry no reviewer, no review date and the replacement note", () => {
    for (const slug of WITHDRAWN) {
      const post = JSON.parse(readFileSync(`src/content/blog/posts/${slug}.json`, "utf8"));
      expect(post.reviewed_by, slug).toBeNull();
      expect(post.reviewer_credentials, slug).toBeNull();
      expect(post.last_reviewed, slug).toBeUndefined();
      expect(post.editorial_review_note, slug).toContain(
        "Full article text replaced on 31 December 2026",
      );
    }
  });

  it("the article footer hides the reviewer line and the next review date behind the guard", () => {
    const src = readFileSync("src/pages/BlogPost.tsx", "utf8");
    expect(src).toContain("hasWithdrawnReviewCredit");
    expect(src.match(/!reviewCreditWithdrawn/g)?.length).toBe(2);
    expect(src).toContain("{editorialReviewNote && <aside");
  });
});
