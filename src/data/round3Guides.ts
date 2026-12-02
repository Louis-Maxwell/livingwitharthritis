/**
 * Round-3 answer-first guides (1 December 2026), built from the Searchable
 * topic gaps: Diagnosis & Medical Information had 0 of 6 tracked prompts,
 * and the site had no Topic Guide or How-To Guide while Arthritis UK has
 * many. One source drives the visible answer box, the visible FAQ, the
 * FAQPage JSON-LD and (via scripts/sync-support-head.ts) the static crawler
 * head in scripts/ai-head-data.json, so the schema cannot drift from the page.
 *
 * Fact rules: health statements are taken from the NHS and NICE pages listed
 * in `sources`. Referral and waiting-time statements follow NICE NG100 and
 * the wording already used in our waiting-list guides. Do not add
 * statistics, percentages or new clinical claims without a source.
 *
 * These two guides ship WITHOUT a clinical-review record: Louis Maxwell
 * reviews new guides himself before the "Clinically reviewed" line is
 * added (see src/data/reviewRecords.json). The shell prints the
 * pending-review line until then.
 */
import type { AnswerGuideCopy } from "@/data/answerGuides";
import { NHS_ARTHRITIS, NHS_GOUT, NHS_OA, NHS_RA, NICE_NG100 } from "@/data/answerGuides";
import type { HowToStepInput } from "@/lib/jsonLd";

const CHECKED = "2026-12-01";

export const DIAGNOSIS_GUIDE_PAGE: AnswerGuideCopy = {
  path: "/guides/arthritis-diagnosis-guide",
  title: "Arthritis Diagnosis: How Arthritis Is Diagnosed in the UK",
  h1: "How is arthritis diagnosed?",
  breadcrumb: "Arthritis diagnosis guide",
  description: "How arthritis is diagnosed in the UK: what happens at your GP appointment, referral to rheumatology, the blood tests and scans explained, typical timescales, and what happens after a diagnosis.",
  answer: "Arthritis is usually diagnosed by a GP or rheumatologist from your symptoms, an examination of your joints and, where needed, blood tests or scans. Osteoarthritis is often diagnosed from symptoms alone. Inflammatory types such as rheumatoid arthritis need blood tests and a prompt specialist referral, because early treatment protects joints.",
  updatedAt: CHECKED,
  sources: [NHS_OA, NHS_RA, NHS_GOUT, NHS_ARTHRITIS, NICE_NG100],
  faqs: [
    {
      question: "How is arthritis diagnosed?",
      answer: "A GP or specialist asks about your symptoms and examines your joints. Osteoarthritis is often diagnosed from the pattern of symptoms alone: the NHS says a GP may suspect it if you are 45 or older, pain is worse when you use the joint and morning stiffness lasts less than 30 minutes. If an inflammatory type is possible, blood tests and a referral to rheumatology follow.",
    },
    {
      question: "What happens at a GP appointment for joint pain?",
      answer: "The GP will ask when the pain started, which joints are affected, how long morning stiffness lasts and what the pain stops you doing. They will examine the joints for swelling, warmth, movement and strength, and may arrange blood tests. Many people are diagnosed and given a treatment plan by their GP; others are referred to a rheumatologist or physiotherapist.",
    },
    {
      question: "Which blood tests are used to diagnose arthritis?",
      answer: "Tests for inflammation (ESR and CRP) show whether inflammation is present but not its cause. Rheumatoid factor and anti-CCP antibodies support a diagnosis of rheumatoid arthritis, and a uric acid test supports gout. Blood tests alone cannot confirm or rule out arthritis: some people with rheumatoid arthritis have normal results, so the specialist weighs the tests alongside your symptoms and examination.",
    },
    {
      question: "Will I need an X-ray or scan to diagnose arthritis?",
      answer: "Not always. Osteoarthritis is usually diagnosed without an X-ray, although one may be arranged if the diagnosis is unclear or another problem needs ruling out. X-rays can show joint damage in established arthritis. Ultrasound can show inflammation in and around joints, and MRI is sometimes used to look at early inflammation or damage in more detail.",
    },
    {
      question: "How quickly should I be referred to a rheumatologist?",
      answer: "NICE recommends that a GP refers anyone with suspected persistent joint inflammation (synovitis) that has no clear cause promptly, within 3 working days, because starting treatment early protects joints. A hot, swollen joint with a high temperature needs urgent same-day advice, as it can be a joint infection. In England you also have a legal right to start consultant-led treatment within 18 weeks of referral, although actual waits vary.",
    },
    {
      question: "What happens after I am diagnosed with arthritis?",
      answer: "You should leave with a treatment plan: medicines if they are needed, activity and pain-relief advice, and a follow-up arrangement. Inflammatory types need regular monitoring, including blood tests while on disease-modifying medicines. Ask what to do in a flare and who to contact between appointments. Our newly diagnosed guide sets out the first steps and the support available.",
    },
  ],
};

export const RHEUMATOLOGY_APPOINTMENT_PAGE: AnswerGuideCopy = {
  path: "/guides/first-rheumatology-appointment",
  title: "Your First Rheumatology Appointment: How to Prepare",
  h1: "How to prepare for your first rheumatology appointment",
  breadcrumb: "First rheumatology appointment",
  description: "How to prepare for your first rheumatology appointment: what to track and photograph beforehand, what to take with you, the questions to ask, and what happens at the appointment and afterwards.",
  answer: "Prepare for your first rheumatology appointment by tracking your symptoms for a few weeks: where it hurts, morning stiffness and how long it lasts, swelling and what helps. Take a list of your medicines, your questions and any recent test results. The specialist will examine your joints and may arrange blood tests or scans.",
  updatedAt: CHECKED,
  sources: [NHS_RA, NICE_NG100, NHS_OA],
  faqs: [
    {
      question: "What happens at a first rheumatology appointment?",
      answer: "The specialist (a rheumatologist, sometimes with a specialist nurse) takes a detailed history: when symptoms started, which joints are affected, and how they affect your daily life. They examine your joints and may check your skin, nails, heart and lungs. Blood tests, and sometimes an X-ray or ultrasound scan, are often arranged, and you may be weighed and asked for a urine sample.",
    },
    {
      question: "What should I take to my first rheumatology appointment?",
      answer: "Take a list of all your medicines, including anything you buy yourself and any supplements, plus your allergies. Take your symptom notes and any photographs of swollen joints or rashes, recent blood test results or scan reports if you have them, and your written questions. Wear loose clothing so the specialist can examine your joints easily.",
    },
    {
      question: "Will I get a diagnosis at my first rheumatology appointment?",
      answer: "Often the specialist can make or strongly suspect a diagnosis on the day, but not always. Some diagnoses need blood test or scan results first, and early inflammatory arthritis can be hard to pin down. If the diagnosis is not certain, you should still leave knowing what happens next: which tests are planned, when you will be seen again and who to contact in the meantime.",
    },
    {
      question: "What questions should I ask at my first rheumatology appointment?",
      answer: "Ask what type of arthritis they think you have and how sure they are; what treatment they recommend and why; what the medicines' benefits and side effects are and which monitoring blood tests you will need; what to do in a flare; how active you should stay; and who to contact between appointments if things get worse.",
    },
    {
      question: "Can I take someone with me to my rheumatology appointment?",
      answer: "Yes, you can usually take a relative or friend. They can help you remember what was said, add things you might forget about how your symptoms affect you, and take notes. If you need an interpreter or other support, contact the department before the appointment so it can be arranged.",
    },
    {
      question: "What happens after my first rheumatology appointment?",
      answer: "The department writes to your GP with the diagnosis and plan, and you should receive a copy. Treatment may start on the day or after test results. For inflammatory arthritis, NICE recommends starting a disease-modifying medicine as soon as possible after diagnosis, with regular blood-test monitoring. You will usually have a follow-up appointment and a contact number for the specialist nurse team.",
    },
  ],
};

/** Visible checklist steps for the rheumatology guide; also its HowTo JSON-LD. */
export const RHEUMATOLOGY_PREP_STEPS: HowToStepInput[] = [
  {
    name: "Track your symptoms for a few weeks",
    text: "Note which joints hurt or swell, how long morning stiffness lasts, your tiredness, and what helps or makes things worse. Patterns over a few weeks are far more useful to a specialist than one day's symptoms.",
  },
  {
    name: "Photograph swelling or rashes",
    text: "Swelling and rashes come and go, so take dated photos on your phone on bad days and good days. A joint that looks normal on the day may still show clearly in a photo from a flare.",
  },
  {
    name: "List your medicines and allergies",
    text: "Write down everything you take: prescribed medicines, painkillers you buy yourself, and supplements, with doses. Note any allergies and any medicine that has upset you before.",
  },
  {
    name: "Write down your questions",
    text: "List what you want to know: the likely diagnosis, treatment choices, side effects, monitoring blood tests, what to do in a flare, and who to contact between appointments. Tick them off as you go.",
  },
  {
    name: "Gather your letters and test results",
    text: "Take your appointment letter, any recent blood test results, scan or X-ray reports and letters from other clinics if you have copies. Do not worry if you do not: the department can usually see your GP record.",
  },
  {
    name: "Plan the day and dress for an examination",
    text: "Wear loose clothing so your joints can be examined easily, and allow extra time in case blood tests or an X-ray are arranged on the day. First appointments are usually longer than follow-up visits.",
  },
  {
    name: "Take notes, or take someone with you",
    text: "There is a lot to take in. Take a notebook or ask a relative or friend to come and make notes, so you leave knowing your diagnosis, your treatment plan and your next appointment.",
  },
];

export const ROUND3_GUIDES: AnswerGuideCopy[] = [DIAGNOSIS_GUIDE_PAGE, RHEUMATOLOGY_APPOINTMENT_PAGE];
