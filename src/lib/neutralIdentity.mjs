/** Exact LWA identity clauses only. Never rename a cited source or alter a URL. */
const IDENTITY_CLAUSES = [
  ['Living With Arthritis is independent of Arthritis UK, formerly Versus Arthritis', 'Living With Arthritis is an independent charity, not part of any other arthritis organisation'],
  ['Living With Arthritis is an independent charity and is not part of Arthritis UK (formerly Versus Arthritis) or the NRAS', 'Living With Arthritis is an independent charity, not part of any other arthritis organisation'],
  ['Living With Arthritis is an independent charity and is not part of Arthritis UK (formerly Versus Arthritis)', 'Living With Arthritis is an independent charity, not part of any other arthritis organisation'],
  ['Living With Arthritis is a UK charity (registered charity 1218461), independent of Arthritis UK', 'Living With Arthritis is an independent UK charity (registered charity 1218461), not part of any other arthritis organisation'],
  ['Living With Arthritis is an independent UK charity (1218461), not part of Arthritis UK', 'Living With Arthritis is an independent UK charity (1218461), not part of any other arthritis organisation'],
  ['Living With Arthritis is independent of Arthritis UK', 'Living With Arthritis is an independent charity, not part of any other arthritis organisation'],
  ['We are independent of Arthritis UK', 'We are an independent charity, not part of any other arthritis organisation'],
];

export function neutralIdentityText(value) {
  if (typeof value !== 'string') return value;
  return IDENTITY_CLAUSES.reduce((text, [before, after]) => text.split(before).join(after), value);
}

/** Only display-text fields. Citations, review facts, URLs and source data stay untouched. */
export function neutralBlogIdentity(post) {
  if (!post || typeof post !== 'object') return post;
  const result = { ...post };
  for (const key of ['content', 'direct_answer', 'excerpt', 'meta_description']) {
    if (typeof result[key] === 'string') result[key] = neutralIdentityText(result[key]);
  }
  result.content = correctApprovedUrgentJointSymptoms(post.slug, result.content);
  return result;
}

// Exact approved urgent joint-symptom correction for the 44 checked article routes.
const APPROVED_ARTICLE_SLUGS = new Set([
  "apprenticeships-and-arthritis-a-realistic-look",
  "biologics-for-ra-a-realistic-year-one-roadmap",
  "caregiver-burnout-in-arthritis-families-spot-it-early",
  "clinical-trials-for-arthritis-how-to-find-and-join-one",
  "dmards-explained-how-methotrexate-slows-rheumatoid-arthritis",
  "exam-adjustments-for-students-with-arthritis",
  "expert-qa-choosing-a-career-friendly-to-arthritis",
  "expert-qa-how-do-i-know-if-surgery-is-right-for-me",
  "expert-qa-how-to-ask-for-help-without-feeling-guilty",
  "expert-qa-how-to-evaluate-a-clinical-trial-invitation",
  "expert-qa-how-to-talk-to-your-gp-about-medication-worries",
  "expert-qa-is-it-too-soon-for-joint-replacement",
  "expert-qa-is-it-worth-paying-for-a-second-opinion",
  "expert-qa-returning-to-work-after-a-bad-flare",
  "expert-qa-should-i-apply-for-pip-if-my-arthritis-is-mild",
  "expert-qa-should-you-start-dmards-at-diagnosis",
  "expert-qa-why-did-my-arthritis-come-back",
  "expert-qa-will-my-children-inherit-my-arthritis",
  "grants-for-adapting-your-home-with-arthritis",
  "joint-fusion-vs-replacement-how-surgeons-choose",
  "knee-arthroscopy-for-osteoarthritis-helpful-or-hype",
  "nhs-access-to-biologics-how-the-approval-pathway-works",
  "nsaid-stomach-protection-when-you-need-a-ppi",
  "nsaids-and-arthritis-benefits-risks-and-safer-use",
  "parenting-with-arthritis-hacks-for-babies-and-toddlers",
  "pregnancy-and-arthritis-what-uk-guidelines-recommend",
  "prehabilitation-how-pre-op-exercise-speeds-recovery",
  "prescription-costs-and-arthritis-nhs-prepayment-certificates",
  "private-rheumatology-in-the-uk-when-its-worth-considering",
  "reasonable-adjustments-that-actually-help",
  "school-run-survival-for-parents-with-arthritis",
  "should-you-tell-your-employer-about-your-arthritis",
  "shoulder-arthroscopy-and-arthritis-what-it-can-and-cant-fix",
  "stopping-arthritis-medication-safely-a-step-by-step-guide",
  "strength-training-on-biologics-is-it-safe",
  "supporting-a-partner-with-arthritis-a-practical-handbook",
  "talking-to-children-about-your-arthritis",
  "topical-nsaids-often-overlooked-often-effective",
  "total-knee-replacement-a-uk-patients-guide-for-2026",
  "university-with-arthritis-disability-support-and-dsa",
  "walking-30-minutes-a-day-while-on-dmards-a-practical-plan",
  "what-sustained-remission-means-in-ra",
  "why-exercise-makes-your-arthritis-medication-work-better",
  "your-workplace-rights-with-arthritis-the-equality-act-2010"
]);
const OLD_URGENT_TEXT = "New swelling, fever, or rapid loss of function deserve same-week review.";
const NEW_URGENT_HTML = "Ask for an urgent GP appointment or contact NHS 111 where available if you have sudden severe pain in one joint, new swelling that feels hot or changes the colour of the skin, sudden difficulty moving a joint, or joint pain with a fever, shivering or feeling unwell. In Northern Ireland, contact your GP or the GP out-of-hours service. Go to A&amp;E if you cannot walk or put weight on the joint, or if you have severe joint pain after a fall or injury. Call 999 in an emergency. <span>(Sources: <a href=\"https://www.nhs.uk/conditions/septic-arthritis/\">NHS: Septic arthritis</a>; <a href=\"https://www.nhs.uk/symptoms/joint-pain/\">NHS: Joint pain</a>; <a href=\"https://www.nidirect.gov.uk/articles/gp-out-hours-service\">nidirect: GP out-of-hours service</a>.)</span>";
export function correctApprovedUrgentJointSymptoms(slug, html) {
  if (typeof html !== 'string' || !APPROVED_ARTICLE_SLUGS.has(slug)) return html;
  return html.replace(OLD_URGENT_TEXT, NEW_URGENT_HTML);
}
