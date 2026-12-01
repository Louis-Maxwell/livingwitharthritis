/**
 * Round-2 answer-first guides (1 December 2026), built from the Searchable
 * and NIMT topic gaps: a comparison of PIP guidance sources and a
 * self-management guide. Same contract as the answer and NIMT guides: one
 * source drives the visible answer box, the visible FAQ, the FAQPage
 * JSON-LD and (via scripts/sync-support-head.ts) the static crawler head
 * in scripts/ai-head-data.json, so the schema cannot drift from the page.
 *
 * Fact rules: benefit-process statements are taken from the GOV.UK pages
 * and the DWP assessment guide already cited by our PIP guides; health
 * statements are taken from the NHS pages listed in `sources`. Helpline
 * numbers are the ones already published on our own helpline pages.
 * Do not add statistics, percentages or new clinical claims without a source.
 */
import type { AnswerGuideCopy } from "@/data/answerGuides";
import { GOV_PIP } from "@/data/nimtGuides";

const CHECKED = "2026-12-01";

export const CITIZENS_ADVICE_PIP = {
  name: "Citizens Advice: Personal Independence Payment (PIP)",
  url: "https://www.citizensadvice.org.uk/benefits/sick-or-disabled-people-and-carers/pip/",
};
export const ARTHRITIS_UK_HELP = { name: "Arthritis UK: Get help", url: "https://www.arthritis-uk.org/get-help/" };
export const TURN2US = { name: "Turn2us: Benefits calculator and grants search", url: "https://www.turn2us.org.uk/" };
export const DISABILITY_RIGHTS_UK = { name: "Disability Rights UK: PIP guidance", url: "https://www.disabilityrightsuk.org/" };

export const PIP_RESOURCES_PAGE: AnswerGuideCopy = {
  path: "/guides/pip-resources-compared",
  title: "PIP Help Compared: Where to Get PIP Guidance in the UK",
  h1: "PIP help compared: where to get guidance",
  breadcrumb: "PIP help compared",
  description: "Compare the main sources of free PIP guidance in the UK: Living With Arthritis, Citizens Advice, Arthritis UK, Turn2us and Disability Rights UK, plus how the PIP assessment process works for arthritis.",
  answer: "Most PIP guidance in the UK is free. Citizens Advice covers the whole claim, including challenging a decision. Arthritis charities such as Living With Arthritis and Arthritis UK explain how assessors look at daily living and mobility when you have arthritis. Turn2us checks wider benefit entitlement, and Disability Rights UK publishes detailed factsheets.",
  updatedAt: CHECKED,
  sourceLabel: "GOV.UK and charity pages",
  sources: [GOV_PIP, CITIZENS_ADVICE_PIP, ARTHRITIS_UK_HELP, TURN2US, DISABILITY_RIGHTS_UK],
  faqs: [
    {
      question: "Where can I get free help with a PIP claim?",
      answer: "Citizens Advice gives free, independent help with eligibility, the claim form, assessments and challenging a decision, online, by phone and in person. Local advice services and disability charities can also help. Our helpline can talk through how arthritis affects daily living and mobility, and our PIP guide explains each stage of the claim.",
    },
    {
      question: "Which PIP guidance is best for arthritis?",
      answer: "There is no single best source; they do different jobs. GOV.UK states the current rules and rates. Citizens Advice is strongest on the process and on challenging a decision. Arthritis-specific guides, such as ours and Arthritis UK's, explain how pain, stiffness and fatigue are looked at against the 12 PIP activities.",
    },
    {
      question: "How does the PIP assessment process work?",
      answer: "You start a claim, complete the 'How your disability affects you' form, and may then be invited to an assessment with a health professional. They suggest how you score against 12 activities; a DWP case manager decides. Eight points gives the standard rate of a part and 12 points the enhanced rate. Our assessment guide explains each step.",
    },
    {
      question: "Can you get PIP for osteoarthritis?",
      answer: "PIP is not awarded for a diagnosis label. It is based on how your condition affects your daily living and mobility on most days, and whether you can do each activity reliably: safely, to an acceptable standard, repeatedly and in a reasonable time. Osteoarthritis can score points where pain, stiffness or fatigue limit activities in that way.",
    },
    {
      question: "What evidence helps a PIP claim for arthritis?",
      answer: "Evidence that shows how you manage on most days: a diary of daily living and mobility over a few weeks, prescription lists, care plans, and letters or reports from your GP, physiotherapist or rheumatology team. Describe bad days as well as good ones, and how long tasks take. Our free PIP evidence diary is a simple way to record this.",
    },
    {
      question: "What if my PIP claim is turned down?",
      answer: "You can ask the DWP to look at the decision again. This is called mandatory reconsideration, and you usually have one month from the date on your decision letter. Citizens Advice gives free help with reconsiderations and with appeals to a tribunal if the decision does not change.",
    },
  ],
};

export const NHS_OA_LIVING = { name: "NHS: Living with osteoarthritis", url: "https://www.nhs.uk/conditions/osteoarthritis/living-with/" };
export const NHS_RA_LIVING = { name: "NHS: Living with rheumatoid arthritis", url: "https://www.nhs.uk/conditions/rheumatoid-arthritis/living-with/" };
export const NHS_ARTHRITIS_PAGE = { name: "NHS: Arthritis", url: "https://www.nhs.uk/conditions/arthritis/" };
export const NHS_GOUT_PAGE = { name: "NHS: Gout", url: "https://www.nhs.uk/conditions/gout/" };

export const SELF_MANAGEMENT_PAGE: AnswerGuideCopy = {
  path: "/guides/self-management-arthritis",
  title: "Self-Management for Arthritis: Techniques That Help Day to Day",
  h1: "Self-management for arthritis: what helps day to day",
  breadcrumb: "Self-management for arthritis",
  description: "Self-management techniques for living with different types of arthritis: keeping active, pacing, managing pain, weight, sleep and planning for flares, based on NHS advice.",
  answer: "Self-management means the things you do yourself, alongside your treatment, to live well with arthritis. The NHS advises keeping active, keeping to a healthy weight, pacing activities and using pain relief sensibly. The mix differs by type: exercise and weight matter most in osteoarthritis, while prescribed medicines control inflammation in rheumatoid arthritis.",
  updatedAt: CHECKED,
  sources: [NHS_OA_LIVING, NHS_RA_LIVING, NHS_ARTHRITIS_PAGE, NHS_GOUT_PAGE],
  faqs: [
    {
      question: "What does self-management mean for arthritis?",
      answer: "It means the everyday steps you take yourself, alongside your medical treatment: staying active, pacing tasks, managing pain, looking after your weight, sleep and mood, and knowing what to do in a flare. It does not mean managing without help; your GP, physiotherapist and care team stay part of the plan.",
    },
    {
      question: "Can self-management replace my arthritis medication?",
      answer: "No. For inflammatory types such as rheumatoid arthritis, NICE recommends starting a disease-modifying medicine as soon as possible, because it controls the inflammation that damages joints. Self-management sits alongside prescribed treatment and can make it work better. Never stop a prescribed medicine without talking to your care team.",
    },
    {
      question: "What self-management helps osteoarthritis most?",
      answer: "The NHS says regular exercise, losing weight if you are overweight and wearing suitable footwear can help osteoarthritis, and that it does not necessarily get worse over time. Strengthening the muscles around a joint supports it, and a physiotherapist can help you build up activity gradually and safely.",
    },
    {
      question: "How do I pace myself with arthritis?",
      answer: "Break bigger jobs into smaller parts, spread demanding tasks through the day or week, and plan rest breaks before you are exhausted rather than after. Many people keep a simple diary of activity, pain and fatigue for a few weeks to spot the pattern of good and bad days, then plan around it.",
    },
    {
      question: "What should I do when my arthritis flares?",
      answer: "Ease off the affected joint without stopping movement completely, use the pain relief your GP or pharmacist has advised, and follow any flare plan you have agreed with your care team. Contact your GP or NHS 111 if a joint is hot and swollen, you have a temperature, or a flare is much worse than usual or does not settle.",
    },
    {
      question: "Does self-management differ by type of arthritis?",
      answer: "Yes. In osteoarthritis, activity, muscle strength and weight are central. In rheumatoid arthritis and other inflammatory types, taking disease-modifying medicines as prescribed and keeping monitoring blood tests matters most, with activity and pacing on top. In gout, long-term urate-lowering treatment and lifestyle changes reduce further attacks. Your care team can advise on your type.",
    },
  ],
};

export const ROUND2_GUIDES: AnswerGuideCopy[] = [PIP_RESOURCES_PAGE, SELF_MANAGEMENT_PAGE];
