/**
 * Answer-first guides for unbranded questions (29 November 2026).
 *
 * One source drives the visible answer box, the visible FAQ, the runtime
 * FAQPage JSON-LD and (via scripts/sync-support-head.ts) the static crawler
 * head in scripts/ai-head-data.json, so the schema cannot drift from the page.
 *
 * Fact rules: every health statement is taken from the NHS or NICE page listed
 * in `sources` for that guide (read on 29 November 2026). Phone numbers for
 * other charities are the ones already published on our free-resources page.
 * Do not add statistics, percentages or new clinical claims without a source.
 */
import type { SupportPageCopy } from "@/data/supportPages";

export interface AnswerGuideSource {
  name: string;
  url: string;
}

export interface AnswerGuideCopy extends SupportPageCopy {
  /** Short breadcrumb label. */
  breadcrumb: string;
  /** Official pages every health statement on the guide comes from. */
  sources: AnswerGuideSource[];
  /** How the source list is described in the review line. Defaults to "NHS and NICE pages". */
  sourceLabel?: string;
}

const CHECKED = "2026-11-29";

/** Props for links to official sources (new tab, no referrer). */
export const EXTERNAL_LINK = { rel: "noopener noreferrer", target: "_blank" } as const;

export const NHS_JOINT_PAIN = { name: "NHS: Joint pain", url: "https://www.nhs.uk/symptoms/joint-pain/" };
export const NHS_ARTHRITIS = { name: "NHS: Arthritis", url: "https://www.nhs.uk/conditions/arthritis/" };
export const NHS_OA = { name: "NHS: Osteoarthritis", url: "https://www.nhs.uk/conditions/osteoarthritis/" };
export const NHS_RA = { name: "NHS: Rheumatoid arthritis", url: "https://www.nhs.uk/conditions/rheumatoid-arthritis/" };
export const NHS_GOUT = { name: "NHS: Gout", url: "https://www.nhs.uk/conditions/gout/" };
export const NHS_ACTIVITY_ADULTS = { name: "NHS: Physical activity guidelines for adults aged 19 to 64", url: "https://www.nhs.uk/live-well/exercise/exercise-guidelines/physical-activity-guidelines-for-adults-aged-19-to-64/" };
export const NICE_NG100 = { name: "NICE NG100: Rheumatoid arthritis in adults (recommendations)", url: "https://www.nice.org.uk/guidance/ng100/chapter/Recommendations" };

export const JOINT_PAIN_CAUSES_PAGE: AnswerGuideCopy = {
  path: "/guides/what-causes-joint-pain",
  title: "What Causes Joint Pain? Causes and When to Get Help",
  h1: "What causes joint pain?",
  breadcrumb: "What causes joint pain?",
  description: "What causes joint pain? Common causes, from strains to osteoarthritis, rheumatoid arthritis and gout, how to ease it at home and when to see a GP, based on NHS advice.",
  answer: "Joint pain is common, especially as you get older. The NHS lists injuries such as sprains and strains, and longer-lasting problems such as osteoarthritis, rheumatoid arthritis, gout and bursitis, as common causes. Perimenopause and menopause can also cause aching joints. A hot, swollen joint with a high temperature can mean an infection and needs urgent advice.",
  updatedAt: CHECKED,
  sources: [NHS_JOINT_PAIN, NHS_ARTHRITIS, NHS_OA],
  faqs: [
    {
      question: "What are the most common causes of joint pain?",
      answer: "The NHS lists sprains and strains, osteoarthritis, bursitis, rheumatoid arthritis, gout and joint infection (septic arthritis) as possible causes. Perimenopause and menopause can also cause aching, painful joints because of lower oestrogen levels. Do not self-diagnose: see a GP if you are worried.",
    },
    {
      question: "How do I know if my joint pain is arthritis?",
      answer: "Only a GP or other health professional can tell you. The NHS says a GP may suspect osteoarthritis if you are 45 or older, your pain gets worse the more you use the joint, and any morning stiffness lasts less than 30 minutes. Longer stiffness in the morning can be a sign of rheumatoid arthritis.",
    },
    {
      question: "When should I see a GP about joint pain?",
      answer: "The NHS says see a GP if joint pain stops you doing normal activities or affects your sleep, the pain or swelling is getting worse or keeps coming back, it has not improved after 2 weeks of treating it at home, or your joints are stiff for more than 30 minutes after waking up.",
    },
    {
      question: "When is joint pain an emergency?",
      answer: "Ask for an urgent GP appointment or contact NHS 111 if the joint is swollen and the skin feels hot, or you feel unwell, have a high temperature or feel hot, cold or shivery. Go to A&E or call 999 for very bad pain after a fall or injury, if you cannot walk or put weight on the joint, or the joint has moved out of place.",
    },
    {
      question: "How can I ease joint pain at home?",
      answer: "The NHS suggests resting the joint if you can, using an ice pack wrapped in a towel for up to 20 minutes every 2 to 3 hours, asking a pharmacist or GP which painkiller to take, losing weight if you are overweight, and eating a healthy diet and exercising regularly. Do not stop moving the joint completely, and do not smoke.",
    },
  ],
};

export const PREVENT_ARTHRITIS_PAGE: AnswerGuideCopy = {
  path: "/guides/can-arthritis-be-prevented",
  title: "Can Arthritis Be Prevented? What Lowers Your Risk",
  h1: "Can arthritis be prevented?",
  breadcrumb: "Can arthritis be prevented?",
  description: "Can you prevent arthritis? What the NHS says about lowering your risk of osteoarthritis, rheumatoid arthritis and gout, which risks you cannot change, and how to stop it getting worse.",
  answer: "Not completely. The NHS says osteoarthritis cannot be prevented altogether, but you may lower your risk by avoiding joint injury, staying active and keeping to a healthy weight. Smoking increases the risk of rheumatoid arthritis. Some risks, such as age, family history and being a woman, cannot be changed. Healthy lifestyle choices can reduce further gout attacks.",
  updatedAt: CHECKED,
  sources: [NHS_OA, NHS_RA, NHS_GOUT, NHS_ARTHRITIS, NICE_NG100, NHS_ACTIVITY_ADULTS],
  faqs: [
    {
      question: "Can you prevent osteoarthritis?",
      answer: "Not altogether, says the NHS, but you may lower your risk by avoiding injury and living a healthy lifestyle: regular exercise, good posture, not staying in one position for too long, and losing weight if you are overweight. The NHS suggests at least 150 minutes of moderate aerobic activity a week, plus strength exercises on 2 or more days.",
    },
    {
      question: "What increases the risk of osteoarthritis?",
      answer: "The NHS lists joint injury, other joint conditions such as rheumatoid arthritis or gout, getting older, family history, obesity and being a woman. Exercise or a job that puts frequent strain on your joints can also increase the risk.",
    },
    {
      question: "Can you prevent rheumatoid arthritis?",
      answer: "The NHS does not describe a way to prevent it. Rheumatoid arthritis is an autoimmune condition, and the NHS says it is not clear what triggers it. Your risk is higher if you are a woman, have a family history of it, or smoke. Early diagnosis and treatment can stop it getting worse and reduce the risk of joint damage.",
    },
    {
      question: "Can you prevent gout attacks?",
      answer: "Healthy lifestyle choices may stop or reduce further attacks. The NHS suggests losing weight if you are overweight (avoiding crash diets), having alcohol-free days and no more than 14 units a week, drinking plenty of fluids, exercising regularly, trying to quit smoking and cutting down on sugary drinks and snacks.",
    },
    {
      question: "Can you stop arthritis getting worse?",
      answer: "Treatment and self-care can help. The NHS says osteoarthritis does not necessarily get worse over time and can sometimes improve, and regular exercise, losing weight if needed and suitable footwear can help. For rheumatoid arthritis, NICE recommends starting a disease-modifying medicine as soon as possible, ideally within 3 months of persistent symptoms.",
    },
  ],
};

export const NEWLY_DIAGNOSED_RA_PAGE: AnswerGuideCopy = {
  path: "/guides/newly-diagnosed-rheumatoid-arthritis",
  title: "Newly Diagnosed With Rheumatoid Arthritis: What to Do",
  h1: "Newly diagnosed with rheumatoid arthritis: what to do",
  breadcrumb: "Newly diagnosed with rheumatoid arthritis",
  description: "Just diagnosed with rheumatoid arthritis in the UK? First steps, the treatment NICE recommends, who can help and questions to ask your rheumatology team, with NHS and NICE links.",
  answer: "If you have just been diagnosed with rheumatoid arthritis, start the treatment your rheumatology team offers as soon as you can. NICE recommends a first disease-modifying medicine (DMARD), such as methotrexate, ideally within 3 months of persistent symptoms starting. Ask who your named contact is, how to get help in a flare and how your medicines will be monitored.",
  updatedAt: CHECKED,
  sources: [NHS_RA, { name: "NHS: Rheumatoid arthritis treatment", url: "https://www.nhs.uk/conditions/rheumatoid-arthritis/treatment/" }, NICE_NG100],
  faqs: [
    {
      question: "What should I do first after a rheumatoid arthritis diagnosis?",
      answer: "Start the treatment your rheumatology team offers, ask them to explain the risks and benefits of each option, and find out who your named contact is. NICE says you should have rapid access to specialist care in a flare, information on how to get it, and ongoing monitoring of your medicines.",
    },
    {
      question: "What treatment will I be offered first?",
      answer: "NICE recommends one conventional disease-modifying medicine (cDMARD), usually methotrexate, leflunomide or sulfasalazine, as soon as possible and ideally within 3 months of persistent symptoms. Hydroxychloroquine may be considered for mild disease. A short course of steroids may be used while the DMARD starts to work.",
    },
    {
      question: "What is the aim of treatment?",
      answer: "NICE calls it treat-to-target: the aim is remission, or low disease activity if remission cannot be reached. Your team may check blood tests (CRP) and a disease activity score monthly until you reach the target, and may try other medicines, one after another, if the first does not work well enough.",
    },
    {
      question: "Who else can help me?",
      answer: "NICE says adults with rheumatoid arthritis should have access to a multidisciplinary team, including specialist physiotherapy, occupational therapy if daily tasks or hand function are difficult, a podiatrist for foot problems, and psychological support to help you adjust. You can also ask about self-management education.",
    },
    {
      question: "Will changing my diet help rheumatoid arthritis?",
      answer: "NICE says there is no strong evidence that changing your diet will help your arthritis, but you could follow the principles of a Mediterranean diet: more bread, fruit, vegetables and fish, less meat, and plant-oil products instead of butter and cheese.",
    },
    {
      question: "Can I keep working with rheumatoid arthritis?",
      answer: "Many people can. The NHS says early diagnosis and the right treatment let many people go months or even years between flares, which can help them lead full lives and continue regular employment.",
    },
  ],
};

export const ANSWER_GUIDES = [JOINT_PAIN_CAUSES_PAGE, PREVENT_ARTHRITIS_PAGE, NEWLY_DIAGNOSED_RA_PAGE];

/** Added to /guides/newly-diagnosed: the "what support is available" prompt. */
export const NEWLY_DIAGNOSED_SUPPORT_FAQ = {
  question: "What support is available when you are newly diagnosed with arthritis?",
  answer: "Your GP, and your rheumatology team if you have been referred, are your first contacts. In many areas you can refer yourself to NHS musculoskeletal (MSK) services for physiotherapy. Our free charity helpline is 07760 512 084 (Monday to Friday, 10am to 4pm, for diagnosis and benefits questions). Living With Arthritis is an independent registered charity (1218461) and is not part of any other arthritis organisation.",
};
