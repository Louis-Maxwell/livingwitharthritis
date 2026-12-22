#!/usr/bin/env bun
/**
 * Writes the static crawler head entries (scripts/ai-head-data.json) for the
 * helpline, Connect Groups and carers pages, plus the free-resources FAQ,
 * from the same copy the pages render. Run after editing that copy:
 *   bun scripts/sync-support-head.ts
 * src/lib/__tests__/support-pages.test.ts fails if this has not been run.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { SUPPORT_PAGES } from "../src/data/supportPages";
import { FREE_RESOURCES_FAQS } from "../src/data/freeResourcesFaqs";
import { ANSWER_GUIDES } from "../src/data/answerGuides";
import { NIMT_GUIDES } from "../src/data/nimtGuides";
import { EXERCISE_GUIDES } from "../src/data/exerciseGuides";
import { ROUND2_GUIDES } from "../src/data/round2Guides";
import { ROUND3_GUIDES } from "../src/data/round3Guides";
import { ROUND4_GUIDES } from "../src/data/round4Guides";
import { fitSeoTitle, fitSeoDescription } from "../src/lib/technicalSeo.mjs";
const REVIEWED = (JSON.parse(readFileSync("src/data/reviewRecords.json", "utf8")) as { pages: Record<string, string> }).pages;

const PATH = "scripts/ai-head-data.json";
const data = JSON.parse(readFileSync(PATH, "utf8")) as Record<string, Record<string, unknown>>;

const SOURCES: Record<string, { name: string; url: string }[]> = {
  "/helpline": [
    { name: "Living With Arthritis: About us", url: "https://livingwitharthritis.org.uk/about" },
    { name: "Arthritis UK: Get help", url: "https://www.arthritis-uk.org/get-help/" },
    { name: "NRAS: Get support", url: "https://nras.org.uk/get-support/" },
    { name: "Carers UK: Helpline and other support", url: "https://www.carersuk.org/help-and-advice/helpline-and-other-support/" },
    { name: "Age UK Advice Line", url: "https://www.ageuk.org.uk/services/age-uk-advice-line/" },
    { name: "Citizens Advice: Contact us", url: "https://www.citizensadvice.org.uk/about-us/contact-us/contact-us/contact-us/" },
  ],
  "/community/connect-groups": [
    { name: "NHS: Living with osteoarthritis", url: "https://www.nhs.uk/conditions/osteoarthritis/living-with/" },
    { name: "NHS: Living with rheumatoid arthritis", url: "https://www.nhs.uk/conditions/rheumatoid-arthritis/living-with/" },
    { name: "Arthritis UK: Online community", url: "https://www.arthritis-uk.org/information-and-support/support-and-resources/online-community/" },
    { name: "NRAS: Get support", url: "https://nras.org.uk/get-support/" },
  ],
  "/guides/caring-for-someone-with-arthritis": [
    { name: "GOV.UK: Carer's Allowance", url: "https://www.gov.uk/carers-allowance" },
    { name: "GOV.UK: Carer's Allowance eligibility", url: "https://www.gov.uk/carers-allowance/eligibility" },
    { name: "GOV.UK: Attendance Allowance", url: "https://www.gov.uk/attendance-allowance" },
    { name: "NHS: Carer's assessments", url: "https://www.nhs.uk/social-care-and-support/support-and-benefits-for-carers/carer-assessments/" },
    { name: "mygov.scot: Carer Support Payment", url: "https://www.mygov.scot/carer-support-payment" },
  ],
};
const BREADCRUMB: Record<string, string> = {
  "/helpline": "Helpline",
  "/community/connect-groups": "Connect Groups",
  "/guides/caring-for-someone-with-arthritis": "Caring for someone with arthritis",
};

for (const page of SUPPORT_PAGES) {
  data[page.path] = {
    title: fitSeoTitle(`${page.title} | Living With Arthritis`, { brand: false }),
    description: fitSeoDescription(page.description),
    question: page.h1,
    answer: page.answer,
    updatedAt: page.updatedAt,
    breadcrumb: BREADCRUMB[page.path],
    sources: SOURCES[page.path],
    faqs: page.faqs.map((f) => ({ q: f.question, a: f.answer })),
  };
}
for (const page of [...ANSWER_GUIDES, ...NIMT_GUIDES, ...EXERCISE_GUIDES, ...ROUND2_GUIDES, ...ROUND3_GUIDES, ...ROUND4_GUIDES]) {
  data[page.path] = {
    title: fitSeoTitle(`${page.title} | Living With Arthritis`, { brand: false }),
    description: fitSeoDescription(page.description),
    question: page.h1,
    answer: page.answer,
    updatedAt: page.updatedAt,
    breadcrumb: page.breadcrumb,
    sources: page.sources,
    faqs: page.faqs.map((f) => ({ q: f.question, a: f.answer })),
    ...(REVIEWED[page.path]
      ? { reviewedBy: "Louis Maxwell", reviewerCredentials: "HCPC PH128483", lastReviewed: REVIEWED[page.path] }
      : {}),
  };
}
const free = data["/guides/free-arthritis-resources-uk"];
free.faqs = FREE_RESOURCES_FAQS.map((f) => ({ q: f.question, a: f.answer }));

writeFileSync(PATH, JSON.stringify(data, null, 2) + "\n");
console.log(`[support-head] synced ${SUPPORT_PAGES.length + ANSWER_GUIDES.length + NIMT_GUIDES.length + EXERCISE_GUIDES.length + ROUND2_GUIDES.length + ROUND3_GUIDES.length + ROUND4_GUIDES.length + 1} routes`);
