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
// Separately approved gardening and cooking copy. Retain all other article advice.
const APPROVED_DAILY_LIVING_WARNINGS = new Map(Object.entries({
  "arthritis-and-gardening-uk": {
    "before": "Get urgent advice the same day from your GP or NHS 111 if a joint becomes hot, swollen and very painful, especially with a fever, or if a cut becomes red, hot, swollen or painful, or you are unsure about your tetanus protection.",
    "after": "Ask for an urgent GP appointment or contact NHS 111 where available if severe pain starts suddenly in one joint, a painful joint becomes hot and swollen, or the skin around the joint changes colour. Get urgent advice if you suddenly find it hard to move the joint, or if you have joint pain and feel unwell, feverish or shivery. Do not wait for a fever. In Northern Ireland, contact your GP or the GP out-of-hours service. Go to A&amp;E if you cannot walk or put weight on the joint, or have severe joint pain after a fall or injury. Call 999 in an emergency. <span>(Sources: <a href=\"https://www.nhs.uk/conditions/septic-arthritis/\">NHS: Septic arthritis</a>; <a href=\"https://www.nhs.uk/symptoms/joint-pain/\">NHS: Joint pain</a>; <a href=\"https://www.nidirect.gov.uk/articles/gp-out-hours-service\">nidirect: GP out-of-hours service</a>.)</span> Get urgent advice the same day from your GP or NHS 111 if a cut becomes red, hot, swollen or painful, or you are unsure about your tetanus protection."
  },
  "cooking-with-arthritis-uk": {
    "before": "See a GP the same day if a joint becomes hot, swollen and very painful, especially with a fever.",
    "after": "Ask for an urgent GP appointment or contact NHS 111 where available if severe pain starts suddenly in one joint, a painful joint becomes hot and swollen, or the skin around the joint changes colour. Get urgent advice if you suddenly find it hard to move the joint, or if you have joint pain and feel unwell, feverish or shivery. Do not wait for a fever. In Northern Ireland, contact your GP or the GP out-of-hours service. Go to A&amp;E if you cannot walk or put weight on the joint, or have severe joint pain after a fall or injury. Call 999 in an emergency. <span>(Sources: <a href=\"https://www.nhs.uk/conditions/septic-arthritis/\">NHS: Septic arthritis</a>; <a href=\"https://www.nhs.uk/symptoms/joint-pain/\">NHS: Joint pain</a>; <a href=\"https://www.nidirect.gov.uk/articles/gp-out-hours-service\">nidirect: GP out-of-hours service</a>.)</span>"
  }
}));

// Two exact text replacements approved for this single planner article.
const APPROVED_DAILY_PLANNER_WARNINGS = [
  [
    "Speak to your GP or specialist team if fatigue, pain or stiffness is getting worse, your plan is no longer manageable, or you are struggling with daily tasks. Get same-day help from your GP or NHS 111 if a joint becomes hot and swollen and you feel unwell or have a temperature. Call 999 in an emergency.",
    "Speak to your GP or specialist team if fatigue, pain or stiffness is getting worse, your plan is no longer manageable, or you are struggling with daily tasks. Ask for an urgent GP appointment or contact NHS 111 where available if severe pain starts suddenly in one joint, a painful joint becomes hot and swollen, the skin around a painful joint changes colour, or the joint suddenly becomes hard to move. Get urgent advice if you have joint pain and feel unwell, feverish or shivery. Do not wait for a fever. In Northern Ireland, contact your GP or the GP out-of-hours service. Go to A&amp;E if you cannot walk or put weight on the joint, or if you have severe joint pain after a fall or injury. Call 999 in a life-threatening emergency. <span>(Sources: <a href=\"https://www.nice.org.uk/guidance/ng219/chapter/recommendations\">NICE NG219: recommendations 1.1.3–1.1.4</a>; <a href=\"https://www.nhs.uk/conditions/septic-arthritis/\">NHS: Septic arthritis</a>; <a href=\"https://www.nhs.uk/symptoms/joint-pain/\">NHS: Joint pain</a>; <a href=\"https://www.nidirect.gov.uk/articles/gp-out-hours-service\">nidirect: GP out-of-hours service</a>; <a href=\"https://www.nhs.uk/nhs-services/urgent-and-emergency-care-services/when-to-call-999/\">NHS: When to call 999</a>.)</span>"
  ],
  [
    "If you feel very unwell, call 999 or go to A&amp;E. For urgent advice, contact NHS 111.",
    "Call 999 in a life-threatening emergency. For urgent advice, contact your GP or NHS 111 where available. In Northern Ireland, contact your GP or the GP out-of-hours service."
  ]
];

export function correctApprovedUrgentJointSymptoms(slug, html) {
  if (typeof html !== 'string') return html;
  if (slug === 'daily-arthritis-planner-printable') {
    return APPROVED_DAILY_PLANNER_WARNINGS.reduce((body, [before, after]) => body.replace(before, after), html);
  }
  const dailyLiving = APPROVED_DAILY_LIVING_WARNINGS.get(slug);
  if (dailyLiving) return html.replace(dailyLiving.before, dailyLiving.after);
  if (!APPROVED_ARTICLE_SLUGS.has(slug)) return html;
  return html.replace(OLD_URGENT_TEXT, NEW_URGENT_HTML);
}

/** Apply the approved body correction without changing any other article field. */
export function correctApprovedUrgentJointSymptomsArticle(article) {
  const content = correctApprovedUrgentJointSymptoms(article?.slug, article?.content);
  return content === article?.content ? article : { ...article, content };
}
