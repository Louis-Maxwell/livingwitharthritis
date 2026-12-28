import { stripSupersededBodyReview } from '../blog/recordedReview.mjs';
import {readFileSync} from "node:fs";
import {createHash} from "node:crypto";
import {describe,it,expect} from "vitest";
import {headDataFor,rewriteHead} from "../../../scripts/inject-canonicals.mjs";
const slugs=["rheumatology-waiting-times-uk", "questions-to-ask-your-consultant-arthritis", "hospital-appointments-frailty-arthritis-uk", "expert-qa-how-to-talk-to-your-gp-about-medication-worries", "activity-diary-arthritis-frailty-uk", "arthritis-symptoms-what-to-do-next"];
const baselines: Record<string,{body:string;meta:string}>={"rheumatology-waiting-times-uk": {"body": "a1dc37f487d367e741fe6100bb940dbe5d5d7e6a72d94ebb5a5d8d454945455b", "meta": "d07660ed885eacef19230d20b961b59a97e6294bdce28f40a99c025d7219690c"}, "questions-to-ask-your-consultant-arthritis": {"body": "870ff31559e60df03356befdb82ff60d43cb40fc21b393200328983f3ac3e1aa", "meta": "5022123f4b4fef7791704cef17d39b421c3de6ca794303136425abe3f1741da7"}, "hospital-appointments-frailty-arthritis-uk": {"body": "c0435f5b5c09acc8b9c9035bd48567b36ce48d6da98e8aed98dbd4f1c19b6ddb", "meta": "70701be9ae2021e579ac065e84ebd886bd0b17f664ec3084ad16076959a3b954"}, "expert-qa-how-to-talk-to-your-gp-about-medication-worries": {"body": "4346e0c545e6f25d138e6510173c1b450f85ab719d651478563f688dd0abcfea", "meta": "0521b04479275b4baa7884154c0f0ea5f54087a069c54a12be732300efbdc536"}, "activity-diary-arthritis-frailty-uk": {"body": "fcbf03993d3d3a1d30e9f2c69a793fe4ed1f770274d5c9b2d0b16af207f7333b", "meta": "a6bf504dfd372b8282553bf3b93e7925ac40920a62f6de99b7bbb50ccf44a87e"}, "arthritis-symptoms-what-to-do-next": {"body": "41befea26ca81c90481bafd26c0f83035a7c4d05d86dedbdf2ffec2cc0522da1", "meta": "cf5fbda3ff36493623f768dd2dcce5b9cd516480da18dc0bae188c227958ee51"}};
const hash=(s:string)=>createHash("sha256").update(s).digest("hex");
describe("contextual blank-record link expansion",()=>{
 it.each(slugs)("preserves unchanged guide content or records the later full editorial revision in %s",slug=>{
  const path=`src/content/blog/posts/${slug}.json`;
  const post=JSON.parse(readFileSync(path,"utf8"));
  const clean=post.content.replace(/<section aria-label="Blank printable records">[\s\S]*?<\/section>\n\n/,"");
  if(slug==="hospital-appointments-frailty-arthritis-uk"){
   expect(post.updated_at).toBe("2026-11-18");
   expect(post.last_reviewed).toBeUndefined();
   expect(post.reviewed_by).toBeNull();
   expect(post.editorial_review_note).toContain("not yet had a fresh clinical review");
   expect(post.content).toContain("awaiting separate clinical review");
  }else if(slug==="activity-diary-arthritis-frailty-uk") {
   expect(post.updated_at).toBe("2026-11-25");
   expect(post.content).toContain("There is no automatic weekly increase");
   expect(post.content).toContain("fever is not always present");
   expect(post.last_reviewed).toBeUndefined();
   expect(post.reviewed_by).toBeNull();
   expect(post.editorial_review_note).toContain("not yet had a fresh clinical review");
   expect(post.content).toContain("awaiting separate clinical review");
   expect(post.citations.some((x:{url:string})=>x.url==="https://www.nhs.uk/conditions/confusion/")).toBe(true);
  }else if(slug==="rheumatology-waiting-times-uk") {
   expect(post.reviewed_by).toMatch(/Louis Maxwell/);
   expect(post.last_reviewed).toBe("2026-10-23");
   expect(post.content).toContain("maximum 18-week wait from referral to the start of non-urgent consultant-led treatment");
   expect(post.content).toContain("My Planned Care");
   expect(post.content).not.toContain("6 weeks to over 6 months");
   expect(post.citations.some((x:{url:string})=>x.url==="https://www.nhs.uk/nhs-services/hospitals/guide-to-nhs-waiting-times-in-england/")).toBe(true);
   expect(post.content).toContain("earlier review dates apply to the existing guide, not these sheets");
   expect(post.content).toContain('href="/arthritis-waiting-list-help"');
   expect(post.content).toContain("What can I do while waiting for a rheumatology appointment?");
  }else if(slug==="questions-to-ask-your-consultant-arthritis") {
   expect(post.reviewed_by).toMatch(/Louis Maxwell/);
   expect(post.last_reviewed).toBe("2026-10-23");
   expect(post.content).toContain("what are my options");
   expect(post.content).toContain("earlier review dates apply to the existing guide, not these sheets");
   expect(post.citations.some((x:{url:string})=>x.url==="https://www.nice.org.uk/guidance/ng197/chapter/Recommendations")).toBe(true);
   expect(post.citations.some((x:{url:string})=>x.url==="https://www.healthwatch.co.uk/advice-and-information/2025-09-29/getting-second-opinion-about-your-care")).toBe(false);
  }else if(slug==="expert-qa-how-to-talk-to-your-gp-about-medication-worries") {
   // Citations batch 2026-12-27: sources-only revision. Body gained a
   // "Sources and further reading" section and the citations array; no
   // clinical wording, review badge or review date changed.
   expect(post.reviewed_by).toMatch(/Louis Maxwell/);
   expect(post.last_reviewed).toBe("2026-10-23");
   expect(post.updated_at).toBe("2026-09-05T11:02:30.706Z");
   expect(post.citations).toHaveLength(5);
   for (const url of ["https://www.nice.org.uk/guidance/ng5","https://www.nice.org.uk/guidance/ng197","https://www.nhs.uk/conditions/nsaids/","https://www.nhs.uk/conditions/arthritis/","https://yellowcard.mhra.gov.uk/"]) {
    expect(post.citations.some((x:{url:string})=>x.url===url)).toBe(true);
    expect(post.content).toContain(url);
   }
   expect(post.content).toContain("<h2>Sources and further reading</h2>");
   expect(post.content).toContain("earlier review dates apply to the existing guide, not these sheets");
  }else if(slug==="arthritis-symptoms-what-to-do-next") {
   // AEO completion 2026-12-28: Quick Answer trimmed to 40-55 words
   // (urgent-assessment sentence kept verbatim) and post-specific
   // structured FAQs appended; March review re-bound, no date bump.
   expect(post.direct_answer).toContain("may need urgent medical assessment");
   expect(post.direct_answer.trim().split(/\s+/).length).toBeGreaterThanOrEqual(40);
   expect(post.direct_answer.trim().split(/\s+/).length).toBeLessThanOrEqual(55);
   expect(post.content).toContain("## Frequently asked questions");
   expect(post.content).toContain("earlier review dates apply to the existing guide, not these sheets");
  }else {
  expect(hash(clean)).toBe(baselines[slug].body);
  // All-589 real-photo programme: verified 2026-12-18 that `cover` is the
  // sole field differing from main for both hashed guides (title card ->
  // cover-<slug>.webp). Normalise it back to the baseline title-card name
  // so the preserved meta hash still locks every other metadata field.
  expect(post.cover).toBe(`cover-${slug}.webp`);
  const newMeta={...post,cover:`lwa-title-${slug}.webp`}; delete newMeta.content;
  expect(hash(JSON.stringify(newMeta))).toBe(baselines[slug].meta);
  expect(post.content).toContain("earlier review dates apply to the existing guide, not these sheets");
  }
  expect(post.content).toContain("do not send your entries");
  expect(post.content).toContain("Do not delay medical help");
  const html=rewriteHead('<html><head></head><body><div id="root"></div></body></html>',`/blog/${slug}`);
  expect(html).toContain('href="/resources/symptom-flare-tracker"');
  expect(html).toMatch(/href="\/resources\/(?:gp-appointment-symptom-medication-tracker|flare-up-daily-log)\.pdf"/);
  expect(html).not.toMatch(/<meta[^>]+name="robots"[^>]+content="noindex/);
  if (slug === "rheumatology-waiting-times-uk") {
    expect((headDataFor(`/blog/${slug}`).article as {content:string}).content).toContain('href="/arthritis-waiting-list-help"');
  } else if (slug === "expert-qa-how-to-talk-to-your-gp-about-medication-worries") {
    // Re-attested to the 2026-03-03 edition on 2026-12-27 (March review
    // preserved), so the recorded-review overlay body stripping applies.
    expect((headDataFor(`/blog/${slug}`).article as {content:string}).content).toBe(stripSupersededBodyReview(post.content));
  } else {
    expect((headDataFor(`/blog/${slug}`).article as {content:string}).content).toBe(stripSupersededBodyReview(post.content));
  }
 });
});
