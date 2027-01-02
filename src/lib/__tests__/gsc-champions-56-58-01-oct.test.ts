/// <reference types="node" />
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { getClusterForPath, TOPIC_CLUSTERS } from "@/data/topicClusters";
import { isDec28Reviewed, DEC28_REVIEWER, DEC28_CREDENTIALS, DEC28_DATE } from "@/lib/__tests__/dec28Review";

const REVIEW = "2026-10-01";

const CARERS_LINKS = [
  "/blog/carers-allowance-help-if-you-care-for-someone",
  "/guides/benefits-pip",
  "/faq/arthritis-disability-benefits-uk",
  "/blog/pip-for-arthritis-uk",
  "/blog/sick-pay-fit-notes-time-off-work-arthritis",
  "/blog/access-to-work-scheme-arthritis-guide",
  "/guides/newly-diagnosed",
  "/guides/arthritis-pain-relief",
];

const PACING_LINKS = [
  "/guides/arthritis-pain-relief",
  "/exercises",
  "/blog/joint-protection-easier-everyday-tasks",
  "/blog/walking-with-arthritis-start-build-up-keep-going",
  "/arthritis-flare-ups",
  "/guides/newly-diagnosed",
  "/blog/access-to-work-scheme-arthritis-guide",
  "/guides/benefits-pip",
];

// Exact approved replacement keeps the benefits hub; older related-link block was replaced.
const WORK_LINKS = ["/guides/benefits-pip"];

describe("GSC Champions 56–58 (1 Oct): carers-assessment + pacing + work", () => {
  const carers = readFileSync(
    resolve(
      process.cwd(),
      "src/content/blog/posts/carers-assessment-arthritis-frailty-uk.json",
    ),
    "utf8",
  );
  const pacing = readFileSync(
    resolve(
      process.cwd(),
      "src/content/blog/posts/energy-management-and-pacing-arthritis.json",
    ),
    "utf8",
  );
  const work = readFileSync(
    resolve(process.cwd(), "src/content/blog/posts/arthritis-and-work-uk.json"),
    "utf8",
  );
  const kb = readFileSync(resolve(process.cwd(), "src/lib/chatbot/knowledgeBase.ts"), "utf8");
  const llms = readFileSync(resolve(process.cwd(), "public/llms-full.txt"), "utf8");

  const carersJson = JSON.parse(carers) as {
    last_reviewed?: string;
    reviewStatus?: string;
    reviewed_by?: string;
    meta_title?: string;
    citations?: Array<{ url: string }>;
    content: string;
  };
  const pacingJson = JSON.parse(pacing) as {
    last_reviewed?: string;
    reviewStatus?: string;
    reviewed_by?: string;
    meta_title?: string;
    citations?: Array<{ url: string }>;
    content: string;
  };
  const workJson = JSON.parse(work) as {
    last_reviewed?: string;
    reviewStatus?: string;
    reviewed_by?: string | null;
    reviewer_credentials?: string | null;
    editorial_review_note?: string;
    meta_title?: string;
    citations?: Array<{ url: string }>;
    content: string;
  };

  it("Carer's assessment blog is clinically reviewed 2026-10-01 with CTR meta and customer-job links", () => {
    expect(carersJson.last_reviewed).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(carersJson.reviewStatus).toBeUndefined();
    expect(carersJson.reviewed_by).toBe("Louis Maxwell");
    expect(carersJson.meta_title).toMatch(/Carer's Assessment UK for Arthritis Care/i);
    const urls = (carersJson.citations || []).map((c) => c.url);
    expect(urls).toEqual(
      expect.arrayContaining([
        "https://www.nhs.uk/social-care-and-support/support-and-benefits-for-carers/carer-assessments/",
        "https://www.gov.uk/carers-allowance",
        "https://www.nhs.uk/social-care-and-support/",
      ]),
    );
    for (const href of CARERS_LINKS) {
      expect(carersJson.content.includes(`href="${href}"`), `Carers assessment missing ${href}`).toBe(
        true,
      );
    }
    expect(carersJson.content).toMatch(/1218461/);
    expect(carersJson.content).toMatch(/HCPC PH128483/);
    expect(carers).not.toMatch(/Oswestry/i);
    expect(carers).not.toMatch(/George Dingley|Crewe CW1/i);
  });

  it("Pacing blog is clinically reviewed 2026-10-01 with CTR meta, NHS/NICE cites and customer-job links", () => {
    expect(pacingJson.last_reviewed).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(pacingJson.reviewStatus).toBeUndefined();
    expect(pacingJson.reviewed_by).toBe("Louis Maxwell");
    expect(pacingJson.meta_title).toMatch(/Pacing & Energy Management for Arthritis Fatigue UK/i);
    const urls = (pacingJson.citations || []).map((c) => c.url);
    expect(urls).toEqual(
      expect.arrayContaining([
        "https://www.nhs.uk/live-well/sleep-and-tiredness/",
        "https://www.nice.org.uk/guidance/ng226",
        "https://www.nhs.uk/tests-and-treatments/occupational-therapy/",
      ]),
    );
    expect(urls.some((u) => /^https:\/\/(?:[a-z0-9-]+\.)*arthritis-uk\.org(?:\/|$)/i.test(u))).toBe(false);
    for (const href of PACING_LINKS) {
      expect(pacingJson.content.includes(`href="${href}"`), `Pacing missing ${href}`).toBe(true);
    }
    expect(pacingJson.content).toMatch(/1218461/);
    expect(pacing).not.toMatch(/Oswestry/i);
  });

  it("Approved revised work guide retains source and link guards without inherited clinical sign-off", () => {
    expect(workJson.last_reviewed).toBe(isDec28Reviewed(workJson)?DEC28_DATE:undefined);
    expect(workJson.reviewStatus).toBeUndefined();
    expect(workJson.reviewed_by).toBe(isDec28Reviewed(workJson)?DEC28_REVIEWER:null);
    expect(workJson.reviewer_credentials).toBe(isDec28Reviewed(workJson)?DEC28_CREDENTIALS:null);
    expect(workJson.editorial_review_note).toBe(isDec28Reviewed(workJson) ? "Editorial source update." : "Editorial source update. This revised article awaits Louis Maxwell's clinical review. No independent clinical review is claimed.");
    expect(workJson.meta_title).toMatch(/Arthritis at Work UK: Rights, Adjustments/i);
    const urls = (workJson.citations || []).map((c) => c.url);
    expect(urls).toEqual(
      expect.arrayContaining([
        "https://www.gov.uk/definition-of-disability-under-equality-act-2010",
        "https://www.gov.uk/access-to-work",
        "https://www.gov.uk/flexible-working",
        "https://www.acas.org.uk/reasonable-adjustments",
      ]),
    );
    for (const href of WORK_LINKS) {
      expect(workJson.content.includes(`href="${href}"`), `Work missing ${href}`).toBe(true);
    }
    expect(workJson.content).toContain("not personal legal, benefits or medical advice");
    expect(workJson.content).toContain("first full day of sickness absence");
    expect(workJson.content).toContain("Northern Ireland has a different legal framework");
    expect(work).not.toMatch(/Oswestry/i);
  });

  it("pip/pain/flare topicClusters front the three champion spokes", () => {
    const pip = TOPIC_CLUSTERS.find((c) => c.id === "pip")!;
    expect(pip.supportingPaths.slice(0, 11)).toEqual(
      expect.arrayContaining([
        "/blog/carers-assessment-arthritis-frailty-uk",
        "/blog/arthritis-and-work-uk",
      ]),
    );
    expect(getClusterForPath("/blog/carers-assessment-arthritis-frailty-uk")?.id).toBe("pip");
    expect(getClusterForPath("/blog/arthritis-and-work-uk")?.id).toBe("pip");
    const pain = TOPIC_CLUSTERS.find((c) => c.id === "pain")!;
    expect(pain.supportingPaths).toEqual(
      expect.arrayContaining(["/blog/energy-management-and-pacing-arthritis"]),
    );
    const flare = TOPIC_CLUSTERS.find((c) => c.id === "flare-ups")!;
    expect(flare.supportingPaths).toEqual(
      expect.arrayContaining(["/blog/energy-management-and-pacing-arthritis"]),
    );
    expect(getClusterForPath("/blog/energy-management-and-pacing-arthritis")?.id).toMatch(
      /pain|flare-ups|symptoms/,
    );
  });

  it("chatbot KB and llms.txt surface the three gold-pass URLs", () => {
    expect(kb).toContain('url: "/blog/carers-assessment-arthritis-frailty-uk"');
    expect(kb).toContain('url: "/blog/energy-management-and-pacing-arthritis"');
    expect(kb).toContain('url: "/blog/arthritis-and-work-uk"');
    expect(llms).toContain(
      "https://livingwitharthritis.org.uk/blog/carers-assessment-arthritis-frailty-uk",
    );
    expect(llms).toContain(
      "https://livingwitharthritis.org.uk/blog/energy-management-and-pacing-arthritis",
    );
    expect(llms).toContain("https://livingwitharthritis.org.uk/blog/arthritis-and-work-uk");
    expect(kb).not.toMatch(/800-1,200\/mo/i);
  });
});
