/**
 * Round-4 answer-first guides (2 December 2026), built from the NIMT
 * zero-visibility prompts and the Searchable topic gaps that rounds 1-3 did
 * not cover: hand exercises, a hip home-exercise guide, peer support groups
 * for joint pain, and practical support for carers (Charity & Peer Support
 * was at 10% visibility and Exercise & Mobility at 7%). One source drives
 * the visible answer box, the visible FAQ, the FAQPage JSON-LD and (via
 * scripts/sync-support-head.ts) the static crawler head in
 * scripts/ai-head-data.json, so the schema cannot drift from the page.
 *
 * Fact rules: health statements follow the NHS and NICE pages listed in
 * `sources` and the wording already used on this site's exercise and carer
 * pages. Contact details are only the ones already published on this site
 * (our helpline and the Carers UK helpline, as printed on
 * /guides/caring-for-someone-with-arthritis). Details of other charities'
 * peer support are as published on their own websites and checked on
 * 28 November 2026 for the Connect Groups page. Do not add statistics,
 * percentages or new clinical claims without a source.
 *
 * These guides ship WITHOUT a clinical-review record: Louis Maxwell
 * reviews new guides himself before the "Clinically reviewed" line is
 * added (see src/data/reviewRecords.json). The shell prints the
 * pending-review line until then.
 */
import type { AnswerGuideCopy } from "@/data/answerGuides";
import { NHS_ARTHRITIS, NHS_OA, NHS_RA, NHS_ACTIVITY_ADULTS } from "@/data/answerGuides";
import { NICE_NG226 } from "@/data/exerciseGuides";
import { NHS_CARER_ASSESSMENT, SRC_ARTHRITIS_UK, SRC_CARERS_UK, SRC_NRAS } from "@/data/nimtGuides";
import type { HowToStepInput } from "@/lib/jsonLd";

const CHECKED = "2026-12-02";

export const NHS_HAND_PAIN = { name: "NHS: Hand pain", url: "https://www.nhs.uk/symptoms/hand-pain/" };
export const NHS_OA_LIVING_WITH = { name: "NHS: Living with osteoarthritis", url: "https://www.nhs.uk/conditions/osteoarthritis/living-with/" };
export const NHS_RA_LIVING_WITH = { name: "NHS: Living with rheumatoid arthritis", url: "https://www.nhs.uk/conditions/rheumatoid-arthritis/living-with/" };

export const HAND_EXERCISES_PAGE: AnswerGuideCopy = {
  path: "/guides/hand-exercises-arthritis",
  title: "Hand Exercises for Arthritis: Gentle Hand and Finger Exercises",
  h1: "Hand exercises for arthritis",
  breadcrumb: "Hand exercises for arthritis",
  description: "Gentle hand and finger exercises for arthritis you can do at home: a simple routine, how to exercise during a flare, and when to get help.",
  answer: "Gentle hand exercises keep arthritic fingers and thumbs moving and help maintain grip. Warm your hands first, then practise slow finger bends, fist shapes, thumb touches and spreads, little and often. Stop if an exercise causes sharp pain, and keep movements smaller during a flare.",
  updatedAt: CHECKED,
  sources: [NHS_HAND_PAIN, NHS_OA, NHS_RA],
  faqs: [
    {
      question: "What are the best hand exercises for arthritis?",
      answer: "Gentle mobility exercises suit most arthritic hands: slowly bending and straightening each finger, making fist shapes, touching your thumb to each fingertip, and spreading your fingers wide on a table. Warm your hands first in warm water or with a wheat bag. Little and often works better than one long session.",
    },
    {
      question: "How often should I do hand exercises?",
      answer: "Little and often through the day is a good pattern: a few minutes of gentle movement several times a day, rather than one long session. Build up gradually as your hands allow, and keep going on good days and bad days, with smaller movements when your hands are sore.",
    },
    {
      question: "Should I exercise my hands during a flare?",
      answer: "During a flare, rest your hands briefly and use a cold pack if a joint is hot and swollen, but keep some gentle movement so your fingers do not stiffen up. Make the movements smaller and stop anything that causes sharp pain. If a joint is very hot and swollen and you have a high temperature or feel unwell, get urgent medical advice the same day.",
    },
    {
      question: "Is it normal for hand exercises to hurt?",
      answer: "A mild ache while you exercise is common and usually settles quickly. Sharp pain is a signal to stop or make the movement smaller. If your hands are clearly worse the next day, do less next time. Pain that keeps building, or a joint that stays hot and swollen, needs medical advice.",
    },
    {
      question: "Can hand exercises help my grip?",
      answer: "Yes. Gentle grip practice, such as squeezing a soft ball or a sponge and holding for a few seconds before releasing, helps the hand muscles keep working. Avoid hard gripping during a flare, and stop if squeezing causes sharp pain. A physiotherapist or hand therapist can tailor grip work to your hands.",
    },
    {
      question: "When should I get help about my hands?",
      answer: "Get urgent same-day advice for a hot, swollen joint with a high temperature, a finger or thumb you suddenly cannot move, or new numbness. See your GP if pain is not settling, your hands keep swelling, or exercises are not helping after a few weeks. You may be referred to a physiotherapist, occupational therapist or hand therapist.",
    },
  ],
};

/** Visible routine steps for the hand guide; also its HowTo JSON-LD. */
export const HAND_EXERCISE_STEPS: HowToStepInput[] = [
  {
    name: "Warm your hands first",
    text: "Soak your hands in warm water for a few minutes, or hold a warm wheat bag. Warmth makes stiff joints more comfortable to move. Do not use heat on a joint that is hot and swollen from a flare.",
  },
  {
    name: "Finger bends and fist shapes",
    text: "Slowly bend each finger joint in turn, then make a hook fist (fingertips touching the top of your palm), then a full fist, and open your hand flat between each shape. Repeat a few times, moving only as far as is comfortable.",
  },
  {
    name: "Thumb touches",
    text: "Touch the tip of your thumb to the tip of each finger in turn, making a round 'O' shape each time, then open your hand wide. This keeps the thumb joint, often affected by arthritis, moving.",
  },
  {
    name: "Finger spreads and table slides",
    text: "Place your hand flat on a table and spread your fingers wide apart, then bring them back together. Then slide each finger sideways towards your thumb one at a time, keeping your palm on the table.",
  },
  {
    name: "Wrist movements",
    text: "Rest your forearm on a table with your hand over the edge. Slowly bend your wrist up and down, then make slow circles in both directions. Support your forearm so only the wrist moves.",
  },
  {
    name: "Gentle grip practice",
    text: "Squeeze a soft ball or a sponge slowly, hold for a few seconds, then release and open your hand wide. Skip this step during a flare, and stop if it causes sharp pain.",
  },
  {
    name: "Check how your hands feel",
    text: "Finish by opening and closing your hands a few times. A mild ache that settles is fine. If your hands are worse later in the day or the next day, do fewer repetitions or smaller movements next time.",
  },
];

export const HIP_EXERCISES_PAGE: AnswerGuideCopy = {
  path: "/guides/hip-exercises-arthritis",
  title: "Hip Exercises for Arthritis: A Gentle Home Exercise Guide",
  h1: "Hip exercises for arthritis at home",
  breadcrumb: "Hip exercises for arthritis",
  description: "Gentle hip exercises for arthritis to do at home: strengthening and mobility moves, how to progress safely, walking aids, and when to get help.",
  answer: "The best hip exercises for arthritis strengthen the buttock and thigh muscles and keep the joint moving: bridges, sit-to-stands, side leg lifts and supported standing exercises, done little and often at home. Use a chair or worktop for balance, build up gradually, and keep pain at a manageable level.",
  updatedAt: CHECKED,
  sources: [NHS_OA, NICE_NG226, NHS_ACTIVITY_ADULTS],
  faqs: [
    {
      question: "What are the best hip exercises for arthritis?",
      answer: "Exercises that strengthen the buttock and thigh muscles, such as bridges, sit-to-stands, side leg lifts and supported standing knee lifts, combined with gentle mobility work and regular aerobic activity like walking, cycling or swimming. NICE recommends tailored strengthening and aerobic exercise as a core treatment for osteoarthritis.",
    },
    {
      question: "How often should I do hip exercises at home?",
      answer: "Do the strengthening routine 2 or 3 times a week on non-consecutive days, with gentle movement most days. Start with a few repetitions of each exercise and build up over several weeks. Aerobic activity on other days helps you build towards the activity levels the NHS recommends.",
    },
    {
      question: "Is it normal for my hip to ache after exercise?",
      answer: "Mild aching up to about 4 out of 10 that settles within 24 hours is common, especially when you start, and is not a sign of harm. If pain is higher, lasts into the next day, or you are limping more, make the exercises smaller or do fewer repetitions next time.",
    },
    {
      question: "Can I exercise during a hip flare?",
      answer: "Yes, gently. Keep moving with smaller, easier movements and reduce how much you do, then build back up as the flare settles. Avoid anything that causes sharp pain. If a flare is not settling, or the joint is hot and swollen and you feel unwell, get medical advice.",
    },
    {
      question: "Is walking good for an arthritic hip?",
      answer: "Yes, for most people. Walking builds general fitness and keeps the hip moving. Start with short walks on flat ground, wear supportive shoes, and consider a walking stick held in the opposite hand if you limp. If walking is very painful, cycling or exercise in water are good alternatives.",
    },
    {
      question: "When should I get help about hip pain?",
      answer: "Get urgent advice if you cannot bear weight on the leg, have had a fall or injury, or a joint is hot and swollen with a high temperature. See your GP or a physiotherapist if pain is not improving or is limiting your daily life. After a hip replacement, follow your surgical team's advice on exercises and positions to avoid.",
    },
  ],
};

/** Visible routine steps for the hip guide; also its HowTo JSON-LD. */
export const HIP_EXERCISE_STEPS: HowToStepInput[] = [
  {
    name: "Set up somewhere safe",
    text: "Use a sturdy chair or kitchen worktop you can hold for balance, wear supportive shoes, and clear the floor around you. Have a chair close by so you can sit down whenever you need to.",
  },
  {
    name: "Warm up gently",
    text: "Holding your support, march on the spot slowly for a minute or two, lifting your feet only a little. Or lie on your back and slide each heel along the bed or floor, bending and straightening the knee.",
  },
  {
    name: "Bridges",
    text: "Lie on your back with knees bent and feet flat. Tighten your buttocks and lift your hips until your body makes a straight line from shoulders to knees, hold for a few seconds, then lower slowly. Repeat a few times.",
  },
  {
    name: "Sit-to-stands",
    text: "Sit on a firm chair with your feet flat. Lean slightly forwards and stand up slowly, using your hands on the chair only if you need to, then sit back down with control. Repeat a few times.",
  },
  {
    name: "Side leg lifts",
    text: "Stand holding your support. Keeping your leg straight and your toes pointing forwards, move one leg out to the side as far as is comfortable, then bring it back slowly. Repeat on both sides. You can also do this lying on your side.",
  },
  {
    name: "Standing knee lifts",
    text: "Holding your support, lift one knee up in front of you as high as is comfortable, then lower it slowly. Keep your back straight and your standing leg slightly soft at the knee. Repeat on both sides.",
  },
  {
    name: "Cool down and check how it felt",
    text: "Finish with a short walk around the room or gentle marching. A mild ache that settles within a day is fine. If you are worse the next day, do fewer repetitions next time rather than stopping altogether.",
  },
];

export const PEER_SUPPORT_PAGE: AnswerGuideCopy = {
  path: "/guides/arthritis-peer-support",
  title: "Arthritis Peer Support: Finding a Support Group in the UK",
  h1: "Arthritis peer support groups: how to find and join one",
  breadcrumb: "Arthritis peer support",
  description: "How to find and join arthritis peer support groups in the UK: local groups, online communities and one-to-one support, what to expect, and how our Connect Groups work.",
  answer: "Peer support means talking to people who also live with arthritis, in a local group, an online community or one to one. Our Connect Groups are free and run by a physiotherapist, and Arthritis UK, NRAS and Arthritis Action run groups too. The NHS says many people find it helps.",
  updatedAt: CHECKED,
  sourceLabel: "the NHS pages and organisations' own websites listed below",
  sources: [NHS_OA_LIVING_WITH, NHS_RA_LIVING_WITH, SRC_ARTHRITIS_UK, SRC_NRAS],
  faqs: [
    {
      question: "What is a peer support group for arthritis?",
      answer: "A peer support group brings together people who live with arthritis to talk, share experiences and swap practical tips about things like flares, pacing and treatment side effects. Groups are not clinics: no individual medical advice is given, and they sit alongside your GP and care team rather than replacing them.",
    },
    {
      question: "How do I join a local peer support group for joint pain?",
      answer: "For our Connect Groups, use the contact form on the Connect Groups page and tell us whether you want online or in-person support, and your area if relevant. Arthritis UK and NRAS list local groups on their websites. You can also ask your GP practice about social prescribing: a link worker can connect you with local groups.",
    },
    {
      question: "Are arthritis peer support groups free?",
      answer: "Our Connect Groups are free to join, and the online communities run by Arthritis UK and the groups run by NRAS and Arthritis Action listed on this page are free too. If anyone asks you to pay to join a support group, check the organisation's own website first to make sure it is genuine.",
    },
    {
      question: "What happens at a peer support group?",
      answer: "Mostly, people talk: what is working for them, what is hard at the moment, and practical questions about daily life with arthritis. Our Connect Groups have up to 30 people and are run by a physiotherapist. You do not have to share your medical history, and you can just listen until you feel ready to join in.",
    },
    {
      question: "Is arthritis peer support available online?",
      answer: "Yes. Arthritis UK runs Arthritis Connect, a free online community and app. NRAS runs JoinTogether online groups for people with rheumatoid arthritis. Arthritis Action runs online groups as part of its self-management support, and our Connect Groups include online options. Online groups suit people who find travelling hard or prefer to join from home.",
    },
    {
      question: "Can peer support help if I have just been diagnosed?",
      answer: "Yes. Talking to people further along the same road can make a new diagnosis feel less overwhelming, and groups are a good place to ask the everyday questions that do not fit into a short appointment. Our newly diagnosed guide sets out the first steps, and a group can help you put them into practice.",
    },
  ],
};

export const CARER_PRACTICAL_PAGE: AnswerGuideCopy = {
  path: "/guides/supporting-someone-with-arthritis",
  title: "Supporting Someone With Arthritis: Practical Help for Carers",
  h1: "Supporting someone with arthritis: practical help at home",
  breadcrumb: "Supporting someone with arthritis",
  description: "Practical ways to support someone with arthritis at home: helping with pain relief and flares, medicines, moving around safely, bad-day plans, and who to call for advice.",
  answer: "Practical support means helping with the things pain and stiffness make hard: pain relief routines agreed with their pharmacist or GP, pacing daily tasks, help during flares, and keeping the home safe to move around. Our helpline (07760 512 084, Monday to Friday 9am to 5pm) and Carers UK can advise you too.",
  updatedAt: CHECKED,
  sourceLabel: "the NHS pages and organisations' own websites listed below",
  sources: [NHS_CARER_ASSESSMENT, SRC_CARERS_UK, NHS_OA_LIVING_WITH],
  faqs: [
    {
      question: "How can I help someone with arthritis manage pain at home?",
      answer: "Help them keep to the pain relief plan agreed with their GP or pharmacist, and ask the pharmacist what is safe alongside their other medicines. Heat can ease stiff joints and a cold pack can calm a hot, swollen one. Pacing helps too: spreading tasks through the day with rest breaks, rather than doing everything on a good day and paying for it afterwards.",
    },
    {
      question: "What should I do when the person I care for has a flare?",
      answer: "During a flare, take over the heavy tasks, encourage rest with some gentle movement so joints do not seize up, and help with their usual pain relief. Most flares settle in a few days. Get urgent advice from NHS 111 if a joint is suddenly hot, red and swollen and they have a high temperature or feel very unwell, as this can be a joint infection.",
    },
    {
      question: "How can I help them move around the home safely?",
      answer: "Keep walkways and stairs clear, make sure lighting is good, and put everyday things within easy reach so they do not have to stretch or climb. Aids such as tap turners, grab rails and a raised chair can help. An occupational therapist can assess the home: ask their GP or your local council's adult social services how to arrange this.",
    },
    {
      question: "How do I help with medicines safely?",
      answer: "You can organise medicines, set reminders and keep a list of what they take and when, which is also useful at appointments. Never change a dose or stop a medicine yourself: if side effects or the routine are a problem, ask their pharmacist or GP for a medicines review. A pharmacist can also check new over-the-counter products are safe with their prescriptions.",
    },
    {
      question: "Who can I contact for practical support as a carer?",
      answer: "Our helpline on 07760 512 084 (Monday to Friday, 9am to 5pm) offers advice about diagnosis and benefits. Carers UK's free helpline is 0808 808 7777. Your local council can give you a free carer's assessment, which looks at what would help you in your caring role. For medical or pain relief questions, their GP or pharmacist is the right contact, and NHS 111 gives urgent advice.",
    },
    {
      question: "How do I look after myself as a carer?",
      answer: "Caring is tiring, and your health matters too. A carer's assessment from your local council can recommend a break from caring, help at home or local support groups for carers. Tell your own GP that you are a carer, accept offers of help from family and friends, and look at the money and rights guides on this site: Carer's Allowance and carer's leave may apply to you.",
    },
  ],
};

export const ROUND4_GUIDES: AnswerGuideCopy[] = [HAND_EXERCISES_PAGE, HIP_EXERCISES_PAGE, PEER_SUPPORT_PAGE, CARER_PRACTICAL_PAGE];
