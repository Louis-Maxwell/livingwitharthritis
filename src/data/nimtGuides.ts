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
      answer: "Your GP is the first contact for health concerns. Age UK's free Advice Line is 0800 678 1602, open 8am to 7pm every day of the year. Our helpline is 07760 512 084, Monday to Friday, 10am to 4pm, for advice about arthritis and benefits.",
    },
  ],
};

export const SRC_ARTHRITIS_UK = { name: "Arthritis UK: Get help", url: "https://www.arthritis-uk.org/get-help/" };
export const SRC_NRAS = { name: "NRAS: Get support", url: "https://nras.org.uk/get-support/" };
export const SRC_CARERS_UK = { name: "Carers UK: Helpline and other support", url: "https://www.carersuk.org/help-and-advice/helpline-and-other-support/" };
export const SRC_AGE_UK = { name: "Age UK Advice Line", url: "https://www.ageuk.org.uk/services/age-uk-advice-line/" };
export const SRC_CITIZENS_ADVICE = { name: "Citizens Advice: Contact us", url: "https://www.citizensadvice.org.uk/about-us/contact-us/contact-us/contact-us/" };
export const SRC_CITIZENS_ADVICE_WALES = { name: "Citizens Advice Cymru: Contact us", url: "https://www.citizensadvice.org.uk/wales/about-us/contact-us/contact-us/contact-us/" };

export const HELPLINES_COMPARED_PAGE: AnswerGuideCopy = {
  path: "/guides/uk-arthritis-helplines-and-support",
  title: "UK Arthritis Helplines Compared: Who to Call (UK guide)",
  h1: "UK arthritis helplines and support: who to call",
  breadcrumb: "UK arthritis helplines compared",
  description: "Which free UK helpline to call about arthritis: Arthritis UK, NRAS, Living With Arthritis, Carers UK, Citizens Advice and Age UK, with numbers and hours.",
  answer: "For general arthritis information, Arthritis UK's free helpline is 0800 5200 520. For rheumatoid arthritis, NRAS is on 0800 298 7650. Our helpline is 07760 512 084, Monday to Friday, 10am to 4pm. Carers UK, Citizens Advice and Age UK help with caring, benefits and later life. For urgent medical advice, contact NHS 111.",
  updatedAt: CHECKED,
  sourceLabel: "organisations' own websites",
  sources: [SRC_ARTHRITIS_UK, SRC_NRAS, SRC_CARERS_UK, SRC_AGE_UK, SRC_CITIZENS_ADVICE, SRC_CITIZENS_ADVICE_WALES],
  faqs: [
    {
      question: "Which arthritis helpline should I call?",
      answer: "It depends on what you need. Arthritis UK (0800 5200 520) gives information on over 200 conditions. NRAS (0800 298 7650) specialises in rheumatoid arthritis. Our helpline (07760 512 084) helps with your diagnosis, benefits such as PIP, and finding information. None of these helplines gives individual medical advice.",
    },
    {
      question: "Are arthritis helplines free to call?",
      answer: "Arthritis UK says calls to its 0800 number are free from within the UK. Age UK says its Advice Line is free, Citizens Advice says calls to Adviceline are free from mobiles and landlines, and the NHS describes the NRAS helpline as free. Our helpline is a UK mobile number, so your provider's usual charge for calling a mobile applies.",
    },
    {
      question: "What are the helpline opening hours?",
      answer: "As listed on each organisation's website on 29 November 2026: Arthritis UK Monday to Friday, 9am to 6pm; NRAS Monday to Friday, 9.30am to 4.30pm; Living With Arthritis Monday to Friday, 10am to 4pm; Carers UK Monday to Friday, 9am to 6pm; Age UK Advice Line 8am to 7pm every day. Hours can change.",
    },
    {
      question: "Is there an arthritis helpline open at weekends?",
      answer: "Of the helplines on this page, the Age UK Advice Line (0800 678 1602) is open 8am to 7pm every day of the year, for older people and their families, friends and carers. Citizens Advice's Advicelink in Wales (0800 702 2020) is also open 9am to 1pm on Saturdays. For urgent medical advice at any time, contact NHS 111.",
    },
    {
      question: "Can a helpline give me medical advice?",
      answer: "No. Arthritis UK says its advisers are not medically trained and cannot give individual medical advice, and we do not advise on medicines. Speak to your GP or pharmacist, contact NHS 111 for urgent advice and call 999 in an emergency.",
    },
  ],
};

export const GOV_CARERS_ALLOWANCE = { name: "GOV.UK: Carer's Allowance", url: "https://www.gov.uk/carers-allowance" };
export const GOV_CARERS_CREDIT = { name: "GOV.UK: Carer's Credit", url: "https://www.gov.uk/carers-credit" };
export const GOV_CARERS_LEAVE = { name: "GOV.UK: Carer's leave", url: "https://www.gov.uk/carers-leave" };
export const SCOT_CSP = { name: "mygov.scot: Carer Support Payment", url: "https://www.mygov.scot/carer-support-payment" };
export const NI_CA = { name: "nidirect: Carer's Allowance", url: "https://www.nidirect.gov.uk/articles/carers-allowance" };
export const NHS_CARER_ASSESSMENT = { name: "NHS: Carer's assessments", url: "https://www.nhs.uk/social-care-and-support/support-and-benefits-for-carers/carer-assessments/" };

export const CARER_SUPPORT_PAGE: AnswerGuideCopy = {
  path: "/guides/carer-support-arthritis-uk",
  title: "Support for Carers of Someone With Arthritis (UK guide)",
  h1: "Support for you as a carer of someone with arthritis",
  breadcrumb: "Support for carers",
  description: "Help for you as a carer of someone with arthritis: Carer's Allowance (Carer Support Payment in Scotland), Carer's Credit, assessments, leave and helplines.",
  answer: "If you care for someone with arthritis for at least 35 hours a week, you may get Carer's Allowance (Carer Support Payment in Scotland), up to £86.45 a week. Carer's Credit can protect your State Pension if you care for 20 hours or more. A free carer's assessment from your council can lead to breaks and practical help.",
  updatedAt: CHECKED,
  sourceLabel: "GOV.UK, mygov.scot, nidirect and NHS pages",
  sources: [GOV_CARERS_ALLOWANCE, SCOT_CSP, NI_CA, GOV_CARERS_CREDIT, GOV_CARERS_LEAVE, NHS_CARER_ASSESSMENT],
  faqs: [
    {
      question: "Can I get paid for caring for someone with arthritis?",
      answer: "You may get Carer's Allowance if you are 16 or over, care for someone for at least 35 hours a week, are not in full-time education and earn £204 or less a week after tax, National Insurance and expenses. The person you care for must get a qualifying benefit. GOV.UK lists £86.45 a week.",
    },
    {
      question: "Is it different in Scotland, Wales or Northern Ireland?",
      answer: "In Scotland, you apply for Carer Support Payment from Social Security Scotland instead of Carer's Allowance; mygov.scot lists up to £86.45 a week plus the Scottish Carer Supplement. In England and Wales you apply on GOV.UK. In Northern Ireland, nidirect explains how to claim Carer's Allowance there.",
    },
    {
      question: "What is Carer's Credit?",
      answer: "GOV.UK says Carer's Credit is a National Insurance credit that helps fill gaps in your National Insurance record, which your State Pension is based on, if you care for someone for at least 20 hours a week. Your income and savings do not affect whether you can get it.",
    },
    {
      question: "How do I get a carer's assessment?",
      answer: "Contact adult social services at your local council and ask for one. The NHS says a carer's assessment is free and anyone over 18 can ask for one. It looks at how caring affects your health, work, free time and relationships, and can recommend help such as breaks from caring.",
    },
    {
      question: "Can I take time off work to care?",
      answer: "GOV.UK says employees are entitled to up to one week of unpaid carer's leave every 12 months to give or arrange care for a dependant, from their first day with an employer. You can take it as a whole week or as individual days or half days.",
    },
    {
      question: "Who can I talk to as a carer?",
      answer: "Carers UK's helpline is 0808 808 7777, Monday to Friday, 9am to 6pm. Age UK's Advice Line is 0800 678 1602, 8am to 7pm every day. Our helpline is 07760 512 084, Monday to Friday, 10am to 4pm, for arthritis and benefits questions.",
    },
  ],
};

export const NIMT_GUIDES: AnswerGuideCopy[] = [PIP_ASSESSMENT_PAGE, JOINT_PAIN_OVER_50_PAGE, FRAILTY_ARTHRITIS_PAGE, HELPLINES_COMPARED_PAGE, CARER_SUPPORT_PAGE];
