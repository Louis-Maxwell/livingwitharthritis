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

export const NHS_JOINT_PAIN_50 = { name: "NHS: Joint pain", url: "https://www.nhs.uk/symptoms/joint-pain/" };
export const NHS_OA_50 = { name: "NHS: Osteoarthritis", url: "https://www.nhs.uk/conditions/osteoarthritis/" };
export const NHS_PMR = { name: "NHS: Polymyalgia rheumatica", url: "https://www.nhs.uk/conditions/polymyalgia-rheumatica/" };
export const NHS_GOUT_50 = { name: "NHS: Gout", url: "https://www.nhs.uk/conditions/gout/" };
export const NHS_RA_50 = { name: "NHS: Rheumatoid arthritis", url: "https://www.nhs.uk/conditions/rheumatoid-arthritis/" };

export const JOINT_PAIN_OVER_50_PAGE: AnswerGuideCopy = {
  path: "/guides/causes-of-joint-pain-over-50",
  title: "Causes of Joint Pain Over 50: When to See a GP (UK)",
  h1: "What causes joint pain over 50?",
  breadcrumb: "Joint pain over 50",
  description: "Common causes of joint pain after 50, from osteoarthritis to polymyalgia rheumatica, gout and rheumatoid arthritis, and NHS advice on when to see a GP.",
  answer: "Joint pain is common as you get older. Osteoarthritis is the most common type of arthritis in the UK, and a GP may suspect it from age 45. Polymyalgia rheumatica is rare under 50. Gout, rheumatoid arthritis, bursitis and menopause can also cause joint pain. See a GP if pain stops normal activities or lasts more than 2 weeks.",
  updatedAt: CHECKED,
  sources: [NHS_JOINT_PAIN_50, NHS_OA_50, NHS_PMR, NHS_GOUT_50, NHS_RA_50],
  faqs: [
    {
      question: "Is joint pain normal after 50?",
      answer: "The NHS says joint pain is common, especially as you get older, but it is not something you have to put up with. See a GP if it stops you doing normal activities or affects your sleep, keeps getting worse or coming back, or has not improved after 2 weeks of treating it at home.",
    },
    {
      question: "What is the most common cause of joint pain over 50?",
      answer: "Osteoarthritis is the most common type of arthritis in the UK, says the NHS. It most often affects the knees, hips and small joints of the hands. A GP may suspect it if you are 45 or older, your pain gets worse the more you use the joint, and any morning stiffness lasts less than 30 minutes.",
    },
    {
      question: "What is polymyalgia rheumatica?",
      answer: "Polymyalgia rheumatica (PMR) causes pain, stiffness and inflammation in the muscles around the shoulders, neck and hips. The NHS says the main symptom is morning stiffness lasting longer than 45 minutes. Most people diagnosed are over 65, and it is very rare under 50. See a GP if you have pain and stiffness for more than a week.",
    },
    {
      question: "Could morning stiffness be rheumatoid arthritis?",
      answer: "It could. The NHS says stiffness that lasts a long time in the morning can be a sign of rheumatoid arthritis, which usually affects the hands, feet and wrists, often on both sides. Early diagnosis matters because early treatment can stop it getting worse, so see a GP.",
    },
    {
      question: "When is joint pain an emergency?",
      answer: "Ask for an urgent GP appointment or contact NHS 111 if the joint is swollen and the skin feels hot, or you feel unwell or have a high temperature. With PMR, contact a GP or NHS 111 straight away if you get a new headache, jaw pain when eating or problems with your sight. Call 999 for very bad pain after a fall or injury.",
    },
  ],
};

export const NHSE_FRAILTY = { name: "NHS England: Supporting people living with frailty", url: "https://www.england.nhs.uk/ourwork/clinical-policy/older-people/frailty/" };
export const NHS_FALLS = { name: "NHS: Falls", url: "https://www.nhs.uk/conditions/falls/" };
export const NHS_ACTIVITY_65 = { name: "NHS: Physical activity guidelines for older adults", url: "https://www.nhs.uk/live-well/exercise/exercise-guidelines/physical-activity-guidelines-older-adults/" };
export const NHS_BALANCE = { name: "NHS: Balance exercises", url: "https://www.nhs.uk/live-well/exercise/strength-and-flexibility-exercises/balance-exercises/" };

export const FRAILTY_ARTHRITIS_PAGE: AnswerGuideCopy = {
  path: "/guides/frailty-and-arthritis",
  title: "Frailty and Arthritis: Staying Strong and Steady (UK)",
  h1: "Frailty and arthritis: how to stay strong and steady",
  breadcrumb: "Frailty and arthritis",
  description: "What frailty is, how arthritis pain and stiffness can add to it, and NHS advice on strength, balance, preventing falls and getting help, plus free UK support.",
  answer: "NHS England describes frailty as losing your in-built reserves, so a minor illness or a fall can have a big effect. It is more common with age, and arthritis can make staying active harder. The NHS advises being active every day, doing strength and balance activities on at least 2 days a week, and seeing a GP after a fall.",
  updatedAt: CHECKED,
  sources: [NHSE_FRAILTY, NHS_FALLS, NHS_ACTIVITY_65, NHS_BALANCE, NHS_OA_50],
  faqs: [
    {
      question: "What is frailty?",
      answer: "NHS England describes frailty as a condition where people lose their in-built reserves and become more likely to be affected by illness. It is more common with age but can happen in younger people. A minor problem, such as an infection, a change in medicines or surgery, can then have a long-term effect on health and independence.",
    },
    {
      question: "Can frailty be prevented or improved?",
      answer: "NHS England says spotting frailty, or the risk of it, early means steps can be taken to maintain health, reduce vulnerability and delay loss of independence. The NHS advises older adults to be active every day and do activities that improve strength, balance and flexibility on at least 2 days a week.",
    },
    {
      question: "Is exercise safe if I have arthritis and feel frail?",
      answer: "The NHS says speak to a GP first if you have not exercised for some time or have medical conditions or concerns, and make sure activity suits your fitness. Even light activity, such as getting up to make a cup of tea or moving around your home, counts. Build up slowly, and do balance exercises near a wall or stable chair.",
    },
    {
      question: "What should I do after a fall?",
      answer: "Call 999 if someone may have injured their head, back, neck or hip, or cannot get up. Contact NHS 111 if they may be in pain, injured or unwell. See a GP if you have had a fall or are worried about your balance: they may refer you to a falls service for strength and balance training, a home check and a medicines review.",
    },
    {
      question: "Who can I call for help and advice?",
      answer: "Your GP is the first contact for health concerns. Age UK's free Advice Line is 0800 678 1602, open 8am to 7pm every day of the year. Our helpline is 07760 512 084, Monday to Friday, 9am to 5pm, for advice about arthritis and benefits.",
    },
  ],
};

export const NIMT_GUIDES: AnswerGuideCopy[] = [PIP_ASSESSMENT_PAGE, JOINT_PAIN_OVER_50_PAGE, FRAILTY_ARTHRITIS_PAGE];
