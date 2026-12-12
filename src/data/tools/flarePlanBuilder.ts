/**
 * Content data for the My Flare Plan builder (/tools/flare-plan-builder).
 *
 * Source: 100,000 Backlinks Plan, Flare-Plan Builder draft (28 Nov 2026),
 * which is itself a guided, interactive version of the charity's existing
 * printable flare action plan (/resources/flare-action-plan) and pain-relief
 * guide (/guides/arthritis-pain-relief). Exercise and core-treatment content
 * is aligned to NICE NG226 and NG100; NG226 gives no heat/cold timing, so the
 * heat/cold figures below follow the charity's flare-specific guidance.
 *
 * Guardrails: every line below is taken from, or is consistent with, those
 * sources. Nothing here is new medical advice. The tool never suggests a
 * medicine, a dose, a timescale, a diagnosis, or a flare severity rating.
 *
 * Review status: clinically reviewed by Louis Maxwell, Band 8 Advanced
 * Physiotherapy Practitioner (HCPC PH128483), on 12 December 2026 — see
 * FlarePlanBuilderPage.tsx for the recorded review.
 */

import { FLARE_HOT_JOINT_ADVICE } from "@/data/resources/flareActionPlanContent";
import { UK_URGENT_CARE } from "@/data/reviewedPublicCopy";

export const FLARE_BUILDER_PATH = "/tools/flare-plan-builder";
export const FLARE_BUILDER_URL = `https://livingwitharthritis.org.uk${FLARE_BUILDER_PATH}`;

export const FLARE_BUILDER_TITLE = "My Flare Plan Builder";export const FLARE_BUILDER_DESCRIPTION =
  "Make your free, printable arthritis flare plan in about 5 minutes: 8 plain-English questions, green, amber and red zones, agreed medicines, contacts and red flags.";

/** No medicine, dose or product name is ever suggested by this tool. */
export const FORBIDDEN_MEDICINE_WORDS = [
  "paracetamol",
  "ibuprofen",
  "naproxen",
  "diclofenac",
  "methotrexate",
  "prednisolone",
  "steroid",
  "biologic",
  "celecoxib",
  "etoricoxib",
  "codeine",
  "tramadol",
  "morphine",
] as const;

export interface FlareBuilderOption {
  value: string;
  label: string;
  /** Guidance shown under the option. Never a recommendation for this person. */
  guidance?: string;
}

export interface FlareBuilderQuestion {
  id: string;
  title: string;
  help: string;
  kind: "single" | "multi" | "text" | "medicines" | "contacts" | "pacing";
  options?: FlareBuilderOption[];
  allowPreferNotToSay?: boolean;
}

export const ARTHRITIS_TYPES: FlareBuilderOption[] = [
  { value: "osteoarthritis", label: "Osteoarthritis" },
  { value: "rheumatoid-arthritis", label: "Rheumatoid arthritis" },
  { value: "psoriatic-arthritis", label: "Psoriatic arthritis" },
  { value: "gout", label: "Gout" },
  {
    value: "ankylosing-spondylitis",
    label: "Ankylosing spondylitis / axial spondyloarthritis",
  },
  { value: "other", label: "Another type (write it in)" },
  { value: "not-sure", label: "Not sure yet / no diagnosis yet" },
];

export const JOINT_OPTIONS: FlareBuilderOption[] = [
  { value: "hands", label: "Hands" },
  { value: "wrists", label: "Wrists" },
  { value: "knees", label: "Knees" },
  { value: "hips", label: "Hips" },
  { value: "feet-ankles", label: "Feet / ankles" },
  { value: "shoulders", label: "Shoulders" },
  { value: "elbows", label: "Elbows" },
  { value: "neck", label: "Neck" },
  { value: "back", label: "Back" },
  { value: "jaw", label: "Jaw" },
];

export const FLARE_SIGN_OPTIONS: FlareBuilderOption[] = [
  { value: "more-pain", label: "More pain than usual" },
  { value: "more-stiffness", label: "More stiffness" },
  { value: "swelling", label: "Swelling" },
  { value: "warmth", label: "Warmth in a joint" },
  { value: "more-tired", label: "More tired than usual" },
  { value: "poor-sleep", label: "Poor sleep" },
  { value: "harder-tasks", label: "Harder to do everyday tasks" },
];

/**
 * Heat/cold guidance [FLARE]. Flare-specific figures are printed:
 * cold around 10–15 minutes, warmth around 15–20 minutes (Option A,
 * clinically reviewed by Louis Maxwell on 12 December 2026). The printed
 * safety line (FLARE_HEAT_COLD_SAFETY) uses the same split. Note the
 * pain-relief guide [PAIN] still says heat or cold "up to about 20 minutes
 * at a time" generally — aligning that guide is a separate follow-up.
 */
export const HELPS_OPTIONS: FlareBuilderOption[] = [
  {
    value: "warmth",
    label: "Warmth (warm shower, wheat bag, hot water bottle in a cover)",
    guidance:
      "Warmth for stiff joints. A warm shower, wheat bag or hot water bottle in a cover, for around 15 to 20 minutes. Check your skin often and never use heat on numb skin or a hot, swollen joint.",
  },
  {
    value: "cold",
    label: "Cold (cold pack or frozen peas wrapped in a tea towel)",
    guidance:
      "Cold for hot joints. A bag of frozen peas or a cold pack wrapped in a tea towel, for around 10 to 15 minutes at a time. Avoid cold on numb skin.",
  },
  {
    value: "gentle-movement",
    label: "Gentle movement",
    guidance:
      "Small, gentle movements through a comfortable range every hour or so while awake usually help. Long periods without moving tend to increase stiffness and weakness.",
  },
  {
    value: "short-rest",
    label: "Short rest, then moving again",
    guidance:
      "Resting a very painful joint for a short time is reasonable, but long periods without moving tend to increase stiffness and weakness.",
  },
  {
    value: "rest-positions",
    label: "Comfortable rest positions and pillows",
  },
  {
    value: "splint-brace-aid",
    label: "A splint, brace or walking aid I have been given",
    guidance:
      "Only if you have been given one. The tool never suggests starting one.",
  },
  {
    value: "relaxation",
    label: "Relaxation or breathing",
  },
  { value: "other", label: "Something else (write it in)" },
];

export const PACING_OPTIONS: FlareBuilderOption[] = [
  { value: "cancel-postpone", label: "Cancel or postpone non-essential tasks" },
  { value: "ask-help", label: "Ask for help with something" },
  { value: "break-jobs", label: "Break big jobs into smaller pieces" },
  { value: "rest-before-pain", label: "Rest before pain builds" },
  { value: "spread-week", label: "Plan heavier jobs across the week" },
  {
    value: "work",
    label: "Work — tell my manager / use my flare plan at work",
  },
];

export const CONTACT_FIELDS = [
  { id: "gp", label: "GP surgery" },
  { id: "rheumatology", label: "Rheumatology advice line (if I have one)" },
  { id: "pharmacy", label: "Community pharmacy" },
  { id: "physiotherapist", label: "Physiotherapist" },
  { id: "family", label: "Family member, friend or carer" },
] as const;

export const MEDICINE_COLUMNS = [
  "Medicine",
  "Dose and how often",
  "Maximum per day",
  "For how many days",
  "Agreed by and date",
] as const;

export const FLARE_QUESTIONS: FlareBuilderQuestion[] = [
  {
    id: "arthritisType",
    title: "What type of arthritis have you been told you have?",
    help: "Use the type your clinician gave you. If you have never been given a diagnosis for your joint pain, book a GP appointment — this tool cannot diagnose you.",
    kind: "single",
    options: ARTHRITIS_TYPES,
    allowPreferNotToSay: true,
  },
  {
    id: "joints",
    title: "Which joints are usually affected?",
    help: "Tick all that apply. This helps you describe what your flares usually look like.",
    kind: "multi",
    options: JOINT_OPTIONS,
  },
  {
    id: "flareSigns",
    title: "What does a flare usually look like for you?",
    help: "A flare is a period when pain and stiffness are worse than usual. Describe what your flares usually look like — which joints, what the pain feels like, whether there is swelling, warmth, stiffness or tiredness. This helps you tell a flare from an ordinary bad day.",
    kind: "multi",
    options: FLARE_SIGN_OPTIONS,
  },
  {
    id: "helps",
    title: "What usually helps you during a flare?",
    help: "Tick everything that has helped you before. These are things you already use — the tool does not recommend anything new for you.",
    kind: "multi",
    options: HELPS_OPTIONS,
  },
  {
    id: "medicines",
    title:
      "What medicines have your GP, pharmacist or rheumatology team already agreed you can use during a flare?",
    help: "Only fill this in with your GP, pharmacist or rheumatology team. Leave blank if nothing extra has been agreed. Do not fill this in from memory or from the internet. Medicines are the part of the plan you should never improvise. What is safe depends on your age, kidneys, stomach, heart, blood pressure, other medicines and type of arthritis. Never stop or change a prescribed medicine yourself. Never stop steroid tablets suddenly unless a clinician tells you to.",
    kind: "medicines",
  },
  {
    id: "contacts",
    title: "Who should you contact, and who can help?",
    help: "For inflammatory arthritis, your rheumatology advice line; for other arthritis, your GP or physiotherapist. NICE guidance on rheumatoid arthritis (NG100) also says people should have access to a named contact in their specialist team and rapid access to advice when symptoms flare.",
    kind: "contacts",
  },
  {
    id: "pacing",
    title: "What will you pause, share or ask for help with during a flare?",
    help: "Pacing means spreading activity out so you avoid overdoing it on good days and paying for it afterwards. Break big jobs into smaller ones and rest before pain builds. Plan your week so heavier jobs are spread out. Find your baseline — what you can manage on a bad day — and build up slowly. During a flare, reduce how much you do rather than stopping altogether, then build back up slowly.",
    kind: "pacing",
    options: PACING_OPTIONS,
  },
  {
    id: "timescale",
    title: "How long will you manage a flare at home before asking for advice?",
    help: "Your plan should say what you will do and, importantly, how long you will manage it yourself before asking for advice. Ask your clinician what that timescale should be for you, because it depends on your type of arthritis and treatment. A flare lasting more than a few days or that keeps coming back needs the flare-up guide and the printable plan — and, by implication, clinical advice. Contact your GP or rheumatology team if a flare is not settling in the time agreed with your clinician or you are struggling to cope.",
    kind: "text",
  },
];

/**
 * Red flags, printed in full and unchanged from the draft (§2.3 Part 5),
 * which mirrors the existing printable plan [FLARE] [PAIN]. Safety
 * information — do not paraphrase it down.
 */
export interface RedFlag {
  sign: string;
  action: string;
}

export const FLARE_RED_FLAGS: RedFlag[] = [
  {
    sign: "Sudden severe joint pain or other possible signs of infection",
    action: FLARE_HOT_JOINT_ADVICE,
  },
  {
    sign: "Chest pain, severe breathlessness, signs of a stroke, or collapse",
    action: "Call 999.",
  },
  {
    sign: "Signs of infection while taking methotrexate, biologics or other immune-suppressing medicines (fever, sore throat, chills, new cough)",
    action:
      "Contact my GP or rheumatology team urgently. If they are unavailable, use the urgent-care service for my part of the UK, listed in Part 6.",
  },
  {
    sign: "New headache, scalp tenderness, jaw pain when chewing or any change in vision (especially if over 50)",
    action:
      "Seek urgent medical advice. Vision problems need same-day hospital eye assessment. Sudden loss of vision or sudden severe eye pain: go to A&E or call 999.",
  },
  {
    sign: "Back pain with new neurological warning signs",
    action: UK_URGENT_CARE[1].a,
  },
  {
    sign: "Unable to walk or put weight on a joint; very bad joint pain after a fall or injury; a joint out of place; or tingling or loss of feeling around a joint after injury",
    action: "Go to A&E or call 999. Do not drive yourself.",
  },
  {
    sign: "Flare not settling within the time my clinician told me, or I am struggling to cope",
    action: "Contact my GP surgery or rheumatology advice line.",
  },
];

export const FLARE_RED_FLAGS_CHECK_FIRST =
  "Check for red flags (Part 5) first. If any apply, get help first.";

export const FLARE_URGENT_CHECK_BOX =
  "Call NHS 111 or your GP for a same-day appointment if: one joint suddenly becomes hot, red, swollen and very painful, especially with a fever or feeling unwell; you take medicines that lower your immunity and you have a fever or signs of infection; a joint is very painful after a fall or injury, or you cannot put weight on a leg. Call 999 or go to A&E if you have back pain with numbness around your bottom or genitals, new problems controlling your bladder or bowels, or weakness in both legs; chest pain; or a fall with a suspected broken hip or a head injury.";

export const FLARE_URGENT_CARE_TEXT = UK_URGENT_CARE[4].a;

export const FLARE_HEAT_COLD_SAFETY =
  "Always wrap packs in cloth. Use warmth for around 15 to 20 minutes and cold for around 10 to 15 minutes at a time. Check your skin, do not use them on numb or broken skin, never use heat on a hot, swollen joint, and never fall asleep with a heat pack.";

export const FLARE_MOVEMENT_TEXT =
  "Reduce intensity and duration — do gentle range-of-motion exercises rather than strengthening or aerobic work. Focus on affected joints — gentle stretching and movement to prevent stiffness. Listen to your body — if pain is much worse the next day, you have done too much; do less next time. Avoid complete rest — prolonged inactivity during flares leads to muscle wasting and longer recovery times. NICE recommends exercise, including muscle strengthening and general fitness, as a core treatment for osteoarthritis. Regular activity also helps people with inflammatory arthritis. Some aching when you start is normal and should settle; pain that lasts into the next day means do a bit less next time.";

export const FLARE_AFTER_FLARE_TEXT =
  "When things settle, spend ten minutes looking back. What started it, if you can tell? What helped most? Did anything make it worse? How long did it last? Did you need help sooner than you thought? Update your plan, and bring your tracking table to your next appointment. If flares are becoming more frequent, longer or more severe, that is worth discussing with your GP or specialist team, because your treatment may need reviewing. After a long flare, it is common to feel weaker and less fit. Build activity back up gradually rather than jumping straight back to your old routine.";

export const FLARE_INTRO_TEXT =
  "A flare is a period when pain and stiffness are worse than usual. This tool helps you write a short plan while you feel reasonably well, so you are not trying to make decisions when pain is at its worst. It takes about 5 minutes. It asks 8 questions and gives you a one-page plan you can print, save as a PDF, or keep on your phone. There is no sign-up, and nothing you type is sent to us or stored — your answers stay in your own browser until you print or save them.";

export const FLARE_PRIVACY_TEXT =
  "No sign-up, no account, no email address. Your answers are used only to fill in your own plan. They stay in your browser and are never sent to a server, never stored by the charity, and never shared with anyone. Close this tab and they are gone. The printed plan belongs to you — the charity keeps no copy.";

export const FLARE_EMBED_SNIPPET = `<!-- My Flare Plan — Living With Arthritis (charity no. 1218461) -->
<!-- Free to embed on health, charity, clinic and community pages. -->
<!-- No sign-up. No data is collected or sent to Living With Arthritis. -->
<!-- Please keep the credit line below the tool. -->
<iframe
  src="${FLARE_BUILDER_URL}"
  title="My Flare Plan — make a free, printable arthritis flare plan"
  width="100%"
  height="640"
  style="border: 1px solid #ddd; border-radius: 8px; max-width: 760px;"
  loading="lazy">
</iframe>
<p style="font-size: 0.9rem;">
  <a href="${FLARE_BUILDER_URL}">My Flare Plan</a>
  — a free, printable arthritis flare plan from
  <a href="https://livingwitharthritis.org.uk/">Living With Arthritis</a>.
</p>`;

export const FLARE_EMBED_RULES: string[] = [
  "Free to embed on health, charity, clinic, education and community pages. Not for commercial resale, and not behind a paywall.",
  "Do not change the tool's medical content, remove the red-flags section, or remove the credit link. The credit link is a normal link in the paragraph below the tool — it is not a forced footer and it is not hidden.",
  "Do not present the tool as your own, and do not add your own medical advice inside it. If you want a local version (for example, different urgent-care numbers for a devolved nation), ask — do not edit the tool yourself.",
  "The tool is educational information only, not a diagnosis or personal treatment plan — the host page must not describe it otherwise.",
  "If the tool is updated, the embed updates automatically because it loads from livingwitharthritis.org.uk. Hosts do not need to do anything.",
  "Links in the credit line: an unpaid embed credit is a normal editorial link. No anchor-text requirement is imposed on hosts — “My Flare Plan” and “Living With Arthritis” as written above are the suggested anchors, not a demand.",
  "Accessibility: the iframe must carry a title, keyboard order must work, and the printed plan must print cleanly from inside the embed.",
  "The host may link to the builder instead of embedding it. A plain link is equally welcome.",
];

/** Answers held only in React state in the browser tab — never stored or sent. */
export interface FlareMedicineRow {
  medicine: string;
  dose: string;
  maxPerDay: string;
  days: string;
  agreedBy: string;
}

export interface FlarePlanAnswers {
  name: string;
  arthritisType: string;
  arthritisTypeOther: string;
  joints: string[];
  jointsOther: string;
  flareSigns: string[];
  flareSignsOther: string;
  helps: string[];
  helpsOther: string;
  medicines: FlareMedicineRow[];
  contacts: Record<string, string>;
  pacing: string[];
  pacingHelpWith: string;
  pacingWorkSay: string;
  timescale: string;
  otherConditions: string;
  allergies: string;
  regularMedicines: string;
  steroidCard: string;
  painScore: string;
  stiffnessMinutes: string;
}

export const EMPTY_FLARE_ANSWERS: FlarePlanAnswers = {
  name: "",
  arthritisType: "",
  arthritisTypeOther: "",
  joints: [],
  jointsOther: "",
  flareSigns: [],
  flareSignsOther: "",
  helps: [],
  helpsOther: "",
  medicines: [
    { medicine: "", dose: "", maxPerDay: "", days: "", agreedBy: "" },
    { medicine: "", dose: "", maxPerDay: "", days: "", agreedBy: "" },
    { medicine: "", dose: "", maxPerDay: "", days: "", agreedBy: "" },
  ],
  contacts: { gp: "", rheumatology: "", pharmacy: "", physiotherapist: "", family: "" },
  pacing: [],
  pacingHelpWith: "",
  pacingWorkSay: "",
  timescale: "",
  otherConditions: "",
  allergies: "",
  regularMedicines: "",
  steroidCard: "",
  painScore: "",
  stiffnessMinutes: "",
};
