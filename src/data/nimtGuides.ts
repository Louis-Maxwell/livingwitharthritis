/**
 * Answer-first guides from the AI-search content plan (29 November 2026).
 *
 * Same pattern as answerGuides.ts: one source drives the visible answer box,
 * the visible FAQ, the FAQPage JSON-LD and (via scripts/sync-support-head.ts)
 * the static crawler head.
 *
 * Fact rules: health statements come only from the NHS or NICE pages listed
 * in `sources`. Benefit rules come only from GOV.UK (and mygov.scot or
 * nidirect for Scotland and Northern Ireland). Other organisations' phone
 * numbers and hours were read on their own websites on 29 November 2026.
 * Do not add statistics or claims without a source.
 */
import type { AnswerGuideCopy } from "@/data/answerGuides";

const CHECKED = "2026-11-29";

export const GOV_PIP = { name: "GOV.UK: Personal Independence Payment (PIP)", url: "https://www.gov.uk/pip" };
export const GOV_PIP_AFTER = { name: "GOV.UK: PIP, after you've applied", url: "https://www.gov.uk/pip/after-youve-applied" };
export const GOV_PIP_GUIDE_1 = {
  name: "GOV.UK: PIP assessment guide part 1, the assessment process",
  url: "https://www.gov.uk/government/publications/personal-independence-payment-assessment-guide-for-assessment-providers/pip-assessment-guide-part-1-the-assessment-process",
};
export const GOV_PIP_GUIDE_2 = {
  name: "GOV.UK: PIP assessment guide part 2, the assessment criteria",
  url: "https://www.gov.uk/government/publications/personal-independence-payment-assessment-guide-for-assessment-providers/pip-assessment-guide-part-2-the-assessment-criteria",
};
export const GOV_MR = { name: "GOV.UK: Mandatory reconsideration", url: "https://www.gov.uk/mandatory-reconsideration" };

export const PIP_ASSESSMENT_PAGE: AnswerGuideCopy = {
  path: "/guides/pip-assessment-arthritis",
  title: "How Does the PIP Assessment Work for Arthritis? (UK)",
  h1: "How does the PIP assessment work for arthritis?",
  breadcrumb: "PIP assessment and arthritis",
  description: "How the PIP assessment works if you have arthritis: the 12 activities, how points add up, the 'reliably' test, what happens on the day and explaining flares.",
  answer: "After you send the 'How your disability affects you' form, DWP may ask a health professional to assess you by phone, video, at home or at a centre, usually for about an hour. They score 12 activities. 8 points gets the standard rate and 12 the enhanced rate of each part. You must be able to do each task reliably.",
  updatedAt: CHECKED,
  sourceLabel: "GOV.UK pages",
  sources: [GOV_PIP, GOV_PIP_AFTER, GOV_PIP_GUIDE_1, GOV_PIP_GUIDE_2, GOV_MR],
  faqs: [
    {
      question: "How long does a PIP assessment take?",
      answer: "GOV.UK says the assessment usually takes 1 hour. It can be at an assessment centre, at your home, over the phone or by video call.",
    },
    {
      question: "How many points do you need for PIP?",
      answer: "PIP has a daily living part and a mobility part, scored separately. In each part, 8 points gets the standard rate and 12 points gets the enhanced rate. Points come from the descriptor chosen for each activity.",
    },
    {
      question: "What does 'reliably' mean in a PIP assessment?",
      answer: "DWP's assessment guide says you must be able to do an activity safely, to an acceptable standard, as often as you reasonably need to, and in no more than twice the time a person without your condition would usually take. If you cannot, a higher-scoring descriptor should be considered.",
    },
    {
      question: "My arthritis is worse on some days. How is that assessed?",
      answer: "A descriptor applies if it fits you on more than 50% of days over a 12-month period. If no single descriptor does, the one that applies on the most days is chosen. Explain how often you have bad days, what you cannot do on them and how long they last.",
    },
    {
      question: "Do painkillers affect my PIP score?",
      answer: "DWP's guide says if medicine lets you do a task reliably when you need to, you would not score for that task. If you have to wait a long time for it to work, for example 2 hours before you can get washed and dressed, that delay should be considered.",
    },
    {
      question: "Can someone come with me to my PIP assessment?",
      answer: "Yes. GOV.UK says you can have someone with you, for example a friend or support worker. The audio of the assessment is recorded; if you do not want it recorded, contact the assessment provider using the details in your invitation letter.",
    },
    {
      question: "What if I disagree with my PIP decision?",
      answer: "You can ask DWP to look at the decision again. This is called mandatory reconsideration. GOV.UK says you usually need to ask within one month of the date on your decision letter.",
    },
  ],
};

export const NIMT_GUIDES: AnswerGuideCopy[] = [PIP_ASSESSMENT_PAGE];
