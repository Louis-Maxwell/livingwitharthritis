/**
 * FAQ article cluster — 19 evidence-based answers feeding the
 * "Living With Arthritis" pillar page. Each entry powers a static
 * route at /faq/:slug rendered by src/pages/FaqArticle.tsx.
 */
import REVIEW_RECORDS from "@/data/reviewRecords.json";
export interface FaqSection {
  heading: string;
  content: string;
}

export interface FaqCitation {
  label: string;
  url: string;
  publisher?: string;
}

export interface FaqArticle {
  id: number;
  slug: string;
  title: string;
  question: string;
  quickAnswer: string;
  sections: FaqSection[];
  relatedArticles: string[];
  category: string;
  /** Optional on-page H1 (defaults to question). Use to keep H1s unique. */
  h1?: string;
  /** Optional CTR title for <title>/OG (defaults to question). */
  seoTitle?: string;
  /** Optional meta description (defaults to quickAnswer slice). */
  metaDescription?: string;
  /** ISO date for EducationalDisclaimerBox clinical review. */
  lastReviewed?: string;
  /** Trusted GOV.UK / NHS / NICE cites only. */
  citations?: FaqCitation[];
  /** 'pending' = written, awaiting clinical review; shown like safetyUpdated. */
  reviewStatus?: 'pending';
}

export const faqArticles: FaqArticle[] = [
  {
    id: 1,
    slug: 'can-arthritis-cause-fatigue',
    title: 'Can Arthritis Cause Fatigue?',
    question: 'Can arthritis cause fatigue?',
    quickAnswer:
      "Yes. Arthritis fatigue is real and common. It's caused by inflammation, chronic pain, poor sleep, and the body fighting disease.",
    sections: [
      { heading: 'What Arthritis Fatigue Feels Like', content: "Arthritis fatigue is a persistent, body-wide exhaustion that rest does not fix. Patients describe it as 'wading through treacle' or waking unrefreshed despite a full night in bed. It often arrives in waves, peaking in the afternoon, and is reported by 40-80% of people with inflammatory arthritis. Unlike normal tiredness it can flatten motivation, concentration and short-term memory, and is frequently rated as more disabling than joint pain itself. Recognising it as a genuine symptom — not laziness — is the first step to managing it well." },
      { heading: 'Why the Immune System Drives Tiredness', content: "Inflammatory cytokines such as TNF-alpha, IL-6 and IL-1 cross the blood-brain barrier and trigger 'sickness behaviour' — the same fog you feel during flu. In rheumatoid arthritis, psoriatic arthritis and lupus these chemicals are chronically raised, so the brain receives a constant 'be tired' signal. Anaemia of chronic disease, low iron or low vitamin D often compound the effect. Treating the underlying inflammation with DMARDs or biologics frequently reduces fatigue even when pain scores stay the same." },
      { heading: 'The Pain-Sleep-Fatigue Loop', content: "Night-time joint pain fragments deep sleep, raising morning inflammatory markers and lowering pain tolerance the next day. This three-way loop is one of the strongest predictors of poor quality of life. Our guide to arthritis and sleep covers practical fixes — supportive pillows, pre-bed analgesia, and a cool dark bedroom. Treat sleep as medicine, not a luxury." },
      { heading: 'Movement is the Counter-Intuitive Fix', content: "Trial evidence is consistent: graded aerobic exercise reduces fatigue by 20-30% within 8-12 weeks. Begin with 10 minutes of walking, cycling or pool work most days and build slowly. See our best exercises for arthritis for a safe starting plan. Resistance work twice a week also restores the muscle mass that chronic inflammation strips away." },
      { heading: 'Diet, Hydration and Energy', content: "Anti-inflammatory eating patterns — oily fish, leafy greens, olive oil, nuts and legumes — are linked to lower fatigue scores. Spread protein across meals to support muscle, and keep blood sugar steady with whole grains rather than refined carbohydrates. Mild dehydration alone can drop energy by 10%, so aim for 1.5-2 litres of fluid daily unless your doctor has advised otherwise." },
      { heading: 'Mental Health Matters', content: "Depression and anxiety roughly double in chronic arthritis and amplify fatigue. Cognitive behavioural therapy, mindfulness and peer support all show measurable benefit. Read more in our arthritis and mental health hub. Speak to your GP if low mood lasts more than two weeks — treatment for the mood often lifts the fatigue too." },
      { heading: 'When Fatigue Needs Urgent Review', content: "Book a GP appointment if fatigue is worsening rapidly, accompanied by unexplained fever, weight loss, breathlessness or a new rash, or if you cannot complete basic daily tasks. These can signal a flare, anaemia, thyroid dysfunction or medication side-effect that needs prompt investigation." },
    ],
    relatedArticles: ['arthritis-and-sleep', 'arthritis-and-mental-health'],
    category: 'Symptom Management',
  },
  {
    id: 2,
    slug: 'arthritis-employment-rights-uk',
    title: 'Arthritis and Employment Rights in the UK',
    question: 'What are my employment rights with arthritis in the UK?',
    seoTitle: 'Arthritis at Work: Your Employment Rights (UK)',
    metaDescription:
      'The Equality Act 2010 protects you from discrimination at work and means employers must make reasonable adjustments for arthritis.',
    quickAnswer:
      "The Equality Act 2010 protects you from discrimination and requires employers to make 'reasonable adjustments' for your arthritis.",
    sections: [
      { heading: 'Are You Protected by the Equality Act?', content: "Arthritis counts as a disability under the Equality Act 2010 when it has a 'substantial and long-term adverse effect' on day-to-day activities — meaning symptoms expected to last 12 months or more that affect tasks like typing, walking, lifting or concentrating. Protection applies from day one of employment, including during recruitment. You do not need to label yourself 'disabled' to claim these rights; the legal test is functional, not diagnostic. This protection covers direct and indirect discrimination, harassment and victimisation." },
      { heading: 'Do You Have to Disclose?', content: "There is no legal duty to disclose arthritis to a prospective or current employer, but rights to reasonable adjustments only begin once the employer knows — or could reasonably be expected to know — about your condition. Disclosure can be made to HR or occupational health in confidence, separately from your line manager. Health questions before a job offer are generally unlawful except for specific roles, so any pressure to declare at interview is usually a red flag." },
      { heading: 'What Counts as a Reasonable Adjustment', content: "Common adjustments include flexible or staggered hours, working from home, ergonomic seating and keyboards, voice-activated software, a parking space close to the entrance, lifts or ground-floor relocation, additional rest breaks, modified duties, and phased returns after a flare. 'Reasonable' is judged on the size of the business, cost, practicality and effect on others. Employers cannot charge you for adjustments and cannot use cost alone as a routine refusal." },
      { heading: 'Access to Work — A Government Grant', content: "Access to Work is a UK government scheme that funds equipment, travel-to-work costs, support workers and mental-health support that an employer would otherwise have to provide. Self-employed people are eligible too. Apply online at gov.uk; assessments are usually remote and grants can run to several thousand pounds per year. Many people use it for specialist chairs, dictation software or taxi fares during flares." },
      { heading: 'Occupational Health and Phased Returns', content: "Ask your GP or HR for an occupational health referral. The OH report is independent and carries weight in negotiating adjustments. After a flare or surgery a phased return — reduced hours building back over 4-12 weeks — is standard practice. See our returning to work guide for practical pacing tips." },
      { heading: 'Flexible Working Requests', content: "From April 2024 all employees can request flexible working from day one, twice in any 12-month period. Submit in writing; the employer must respond within two months and can only refuse on one of eight statutory business grounds. Combining a flexible working request with a reasonable-adjustment request strengthens your position." },
      { heading: 'Where to Get Help', content: "ACAS offers free confidential advice on 0300 123 1100. Citizens Advice helps with written requests and grievances. Disability Rights UK runs an advice line and produces detailed factsheets. If discrimination is suspected, raise an internal grievance first, then consider an Employment Tribunal claim within three months less one day of the incident." },
    ],
    relatedArticles: ['arthritis-disability-benefits-uk', 'returning-to-work-arthritis'],
    category: 'Work & Support',
  },
  {
    id: 3,
    slug: 'arthritis-disability-benefits-uk',
    title: 'Arthritis and Disability Benefits in the UK',
    h1: 'What benefits can you claim for arthritis?',
    question: 'What benefits can you claim for arthritis?',
    seoTitle: 'What Benefits Can You Claim for Arthritis? (UK)',
    metaDescription:
      'Arthritis may qualify you for PIP, Attendance Allowance, child DLA or Access to Work, depending on how it affects you. Who each is for and how to start.',
    lastReviewed: REVIEW_RECORDS.faqArticles['arthritis-disability-benefits-uk'],
    quickAnswer:
      'Arthritis is not automatically a disability. Under the Equality Act 2010 it can be, if a physical impairment has a substantial and long-term adverse effect on normal day-to-day activities. PIP is not awarded from the diagnosis alone. This is educational orientation, not legal advice.',
    citations: [
      {
        label: 'Personal Independence Payment (PIP)',
        url: 'https://www.gov.uk/pip',
        publisher: 'GOV.UK',
      },
      {
        label: 'Definition of disability under the Equality Act 2010',
        url: 'https://www.gov.uk/definition-of-disability-under-equality-act-2010',
        publisher: 'GOV.UK',
      },
      {
        label: 'Access to Work',
        url: 'https://www.gov.uk/access-to-work',
        publisher: 'GOV.UK',
      },
      {
        label: 'How to claim PIP',
        url: 'https://www.gov.uk/pip/how-to-claim',
        publisher: 'GOV.UK',
      },
      {
        label: 'Adult Disability Payment (Scotland)',
        url: 'https://www.mygov.scot/adult-disability-payment',
        publisher: 'mygov.scot',
      },
      {
        label: 'Blue Badge scheme',
        url: 'https://www.gov.uk/apply-blue-badge',
        publisher: 'GOV.UK',
      },
    ],

    sections: [
      { heading: 'Is arthritis a disability under the Equality Act?', content: "Not automatically. GOV.UK says you are disabled under the Equality Act 2010 if you have a physical or mental impairment, and that impairment has a substantial and long-term adverse effect on your ability to carry out normal day-to-day activities. Substantial means more than minor or trivial. Long-term means it has lasted, or is likely to last, 12 months or more. Arthritis can meet that test. It depends on the effect, not the diagnosis label. GOV.UK also notes special rules for recurring or fluctuating conditions, such as arthritis, and that the Equality Act 2010 does not apply in Northern Ireland. Read the official definition rather than relying on this page. This is not legal advice." },
      { heading: 'Is arthritis a disability in the UK?', content: "In England, Scotland and Wales the Equality Act test above is the workplace and services test. It is not a benefits decision. A benefits decision looks at the rules for that benefit. Arthritis is not automatically a disability for either purpose. Say what you cannot do, not only the name of the condition." },
      { heading: 'Can you get PIP for arthritis?', content: "You might, and you might not. PIP is not based on the diagnosis. It depends on how your condition affects the daily living and mobility activities, using points. Arthritis, including osteoarthritis or rheumatoid arthritis, does not guarantee an award. Check whether daily living or walking is affected. Start a claim on GOV.UK or by phone so the claim date is logged. Keep a diary of what you cannot do safely, repeatedly, to an acceptable standard, and in a reasonable time. A decision is about points, not the label. See GOV.UK PIP and this site’s PIP guide. This is not a prediction of the result." },
      { heading: 'What does a PIP claim look at?', content: "Daily living activities, such as cooking, washing, dressing, and managing treatment, and mobility, including planning a journey and moving around. You count as able to do an activity only if you can do it reliably: safely, to an acceptable standard, repeatedly, and in a reasonable time. The later sections on this page describe those activities in more detail. They are not a promise of points." },
      { heading: 'Can I claim disability allowance for osteoarthritis in the UK?', content: "There is no separate osteoarthritis allowance. For new claims by adults in England and Wales, the usual route is PIP, not Disability Living Allowance. DLA is mainly for children under 16, or for adults who already have a DLA award. Osteoarthritis does not qualify you by name. PIP still depends on daily living and mobility. People over State Pension age who are not already on PIP usually look at Attendance Allowance instead, which has no mobility part. Confirm the current route on GOV.UK." },
      { heading: 'PIP for osteoarthritis', content: "Osteoarthritis uses the same PIP activities as any other condition. Knee, hip, or spine pain often comes up under moving around, and hand osteoarthritis often comes up under cooking, washing, or dressing. Distance on one good walk is not the whole story if you cannot repeat it safely. There is no osteoarthritis rate and no success rate on this page." },
      { heading: 'Workplace rights are reasonable adjustments, not a guarantee', content: "If arthritis meets the Equality Act test, an employer may have to consider reasonable adjustments, such as hours, equipment, or duties. The diagnosis alone does not force a particular change, and this page cannot say what is reasonable in your job. Workplace detail sits on our employment-rights FAQ. This is not legal advice." },
      { heading: 'Access to Work', content: "Access to Work is a GOV.UK scheme that can help with work costs, such as equipment or travel, if a health condition affects your job. It is not PIP and it is not guaranteed. Apply through the official Access to Work page on GOV.UK. One short note is enough here; check the live rules there." },
      { heading: 'Personal Independence Payment (PIP): who can claim', content: "PIP is for people aged 16 up to State Pension age. It is not means-tested, is not affected by savings, and you can claim it whether you work or not. It is paid because of how arthritis affects you day to day, not because of your diagnosis or your scan results. To qualify you normally need to have had the difficulties for at least three months and expect them to continue for at least a further nine months. In Scotland, PIP has been replaced by Adult Disability Payment, which uses the same points-based tests but is administered by Social Security Scotland." },
      { heading: 'How PIP is scored for arthritis symptoms', content: "PIP has two parts: daily living and mobility. An assessor scores you against ten daily living activities (preparing food, eating, managing medication and therapy, washing and bathing, managing toilet needs, dressing and undressing, communicating, reading, mixing with others, and managing money) and two mobility activities (planning and following a journey, and moving around). Eight points in a part gives the standard rate; twelve points gives the enhanced rate. Hand and wrist arthritis commonly scores under preparing food, dressing and washing — for example, needing an aid such as a jar opener, a perching stool, a long-handled sponge, a shower seat, or a button hook. Knee, hip, foot and spinal arthritis usually score under moving around, which is graded by how far you can walk: less than 20 metres, 20 to 50 metres, 50 to 200 metres, or more than 200 metres." },
      { heading: 'PIP eligibility with hand, wrist and finger arthritis', content: "Hand arthritis is assessed by task, not by grip strength or X-ray changes. The daily living activities it most often affects are preparing food (chopping and peeling), taking nutrition (holding cutlery or a full mug), managing medication (blister packs and bottle tops), washing and bathing (getting in and out, holding a sponge), managing toilet needs, dressing (buttons, zips, bra fastenings, laces) and communicating or reading if you cannot hold a phone, pen or book. Needing an aid — jar opener, kettle tipper, button hook, long-handled sponge, electric toothbrush, adapted cutlery — usually scores two points for that activity, and several two-point scores add up to the eight needed for the standard rate. Needing another person to help, rather than an aid, scores higher. Say clearly if you can manage on a good day but not during a flare, and if hand pain means a task takes far longer or has to be broken into stages." },
      { heading: 'Osteoarthritis and the PIP mobility score', content: "The moving around activity is scored purely on distance walked reliably — safely, repeatedly, in a reasonable time. Standing and then moving more than 200 metres scores zero; more than 50 but no more than 200 metres scores four points; more than 20 but no more than 50 metres scores eight points (standard rate); more than 1 but no more than 20 metres scores twelve points (enhanced rate); and being unable to stand or move more than one metre, even with an aid, scores twelve. Knee, hip, foot and spinal osteoarthritis often means a person can reach 200 metres once, then cannot repeat it that day or needs to stop and rest — that is not walking the distance reliably, so describe the pain level, the stops, the recovery time and what happens on the way back. Using a stick, crutch or scaffolding along the route is relevant and should be stated. The second mobility activity, planning and following a journey, covers anxiety, disorientation or needing someone with you, and is scored separately." },
      { heading: 'The "reliably" rule most arthritis claims turn on', content: "You only count as able to do an activity if you can do it reliably — safely, to an acceptable standard, repeatedly as often as you reasonably need to, and in a reasonable time (broadly no more than twice as long as someone without your condition). This matters enormously in arthritis, where the honest answer is often \"yes, but\". If you can climb into the bath but risk falling, if you can chop vegetables but not twice in a day, if you can walk 100 metres but only once and then need to rest for an hour, or if morning stiffness means dressing takes 45 minutes, say so in exactly those terms. Describe a bad day and a flare as well as a good day, and give the rough proportion of days each applies — the rules say an activity counts if it applies on more than half the days over a year." },

      { heading: 'Evidence that strengthens an arthritis claim', content: "Send what you already have rather than waiting for new letters: rheumatology or orthopaedic clinic letters, X-ray or MRI reports, your repeat prescription list (DMARDs, biologics, steroid injections, opioids), physiotherapy or occupational therapy notes, an OT home assessment, and any Blue Badge or aids and adaptations record. A short diary covering two weeks — how long you took to dress, how far you walked, how many days you could not cook — is often more persuasive than a GP letter, because it maps directly onto the descriptors. Keep a copy of everything you send." },
      { heading: 'Employment and Support Allowance (ESA) and Universal Credit', content: "If arthritis limits your ability to work, new-style ESA is based on your National Insurance record; otherwise the limited capability for work element of Universal Credit does the same job. Both use the Work Capability Assessment, which is a separate test from PIP with its own descriptors — you can be found fit for work and still receive PIP, and vice versa. You will need a fit note from your GP while your assessment is pending." },
      { heading: 'Other benefits and passported help', content: "Attendance Allowance is for people over State Pension age who need help with personal care and has no mobility component. Disability Living Allowance is mainly for children under 16, or for adults who already have a DLA award. New adult claims in England and Wales are PIP, not DLA. Carer's Allowance may be claimable by someone who cares for you for 35 hours or more a week, if you get a qualifying rate of PIP daily living. A PIP award can also passport you to a Blue Badge, a disabled person's railcard or bus pass, Motability (enhanced mobility rate), council tax reductions and reduced water charges. Check these separately — they are not awarded automatically." },
      { heading: 'How to apply, step by step', content: "Start the claim by phoning the DWP PIP new claims line or applying online; the claim date is set when you first make contact, so start it before you gather paperwork. You will then be sent the PIP2 form, \"How your disability affects you\", which you normally have one month to return — ring and ask for extra time if you need it. Use the extra information box, and answer each activity in the language of the reliably rule. Most assessments are now by telephone or video, though face-to-face still happens. Free help with forms is available from Citizens Advice, your local welfare rights service, and hospital rheumatology social workers." },
      { heading: 'If you are refused: mandatory reconsideration and appeal', content: "If you are refused, you can ask for the decision to be looked at again. This page does not quote a success rate. You have one month from the decision letter to ask for a mandatory reconsideration, and it is worth requesting the assessor's report first so you can answer it point by point. If the reconsideration fails, you have one month to appeal to an independent tribunal using form SSCS1. You can attend the hearing in person or by video. Citizens Advice or a welfare rights adviser can represent you free of charge. This page does not quote appeal success rates." },
      { heading: 'Where to check current rates', content: "PIP, ESA and Attendance Allowance rates change each April, so check the current figures on GOV.UK rather than relying on any figure quoted in an article. If you are unsure which benefits apply to your household, a free benefits calculator from Turn2us or entitledto will model your situation in a few minutes. If money worries are affecting your health or mood, talk to your GP as well — financial stress and pain feed each other." },
    ],
    relatedArticles: ['arthritis-employment-rights-uk', 'is-arthritis-a-disability', 'returning-to-work-arthritis'],

    category: 'Support & Benefits',
  },
  {
    id: 4,
    slug: 'best-exercises-arthritis',
    title: 'Best Exercises for Arthritis Sufferers',
    question: 'What are the best exercises for people with arthritis?',
    quickAnswer:
      'Low-impact exercises like walking, swimming, and gentle strength training are ideal. They reduce pain, improve mobility, and strengthen muscles around joints.',
    sections: [
      { heading: 'Low-Impact Cardio', content: 'Walking (30 mins, 5 days/week), swimming, water aerobics, cycling, elliptical trainer. These get your heart rate up without stressing joints.' },
      { heading: 'Strength Training', content: 'Strong muscles support joints. Use light weights, resistance bands, or bodyweight (push-ups against wall, squats). Do 2-3 times/week. Start light and progress gradually.' },
      { heading: 'Flexibility & Stretching', content: 'Yoga (gentle classes), tai chi, daily stretching. Hold stretches 15-30 seconds. This reduces stiffness and improves range of motion.' },
      { heading: 'Tips for Safe Exercise', content: 'Warm up 5 mins first, stop if sharp pain develops (mild discomfort OK), ice after if swollen, rest days between workouts, work with a physiotherapist initially.' },
    ],
    relatedArticles: ['arthritis-pain-management', 'can-arthritis-cause-fatigue'],
    category: 'Exercise & Movement',
  },
  {
    id: 5,
    slug: 'reduce-arthritis-pain-naturally',
    title: 'How to Reduce Arthritis Pain Naturally',
    question: 'How can I reduce arthritis pain naturally?',
    quickAnswer:
      'For osteoarthritis, NICE recommends exercise tailored to your needs and weight management if appropriate. These can help pain and function, but they do not replace medicines or specialist care when needed. Discuss a plan with your healthcare team.',
    sections: [
      { heading: 'Tailored exercise', content: 'NICE recommends local muscle strengthening and aerobic activity for osteoarthritis. Start at a level you can manage. Some discomfort at first is possible; ask a physiotherapist for advice if you are unsure what is suitable.' },
      { heading: 'Weight management where appropriate', content: 'If you have osteoarthritis and are living with overweight or obesity, supported weight loss can reduce pain and improve function. It is not appropriate for everyone, particularly if you are underweight, losing weight unintentionally or at risk of malnutrition.' },
      { heading: 'Keep necessary treatment', content: 'Self-management can sit alongside medicines and other treatment. Do not stop prescribed medicines or replace inflammatory-arthritis treatment with food, supplements or home remedies. Ask a pharmacist or your healthcare team about persistent pain.' },
    ],
    citations: [{ label: 'NICE NG226: osteoarthritis recommendations', url: 'https://www.nice.org.uk/guidance/ng226/chapter/Recommendations' }],
    relatedArticles: ['best-exercises-arthritis', 'arthritis-pain-management'],
    category: 'Pain Management',
  },
  {
    id: 6,
    slug: 'what-is-osteoarthritis',
    title: 'What is Osteoarthritis?',
    question: 'What is osteoarthritis?',
    h1: 'What is osteoarthritis? Quick answer',
    quickAnswer:
      'Osteoarthritis is the most common type of arthritis. Osteoarthritis is a condition of the whole joint, not only thinning of the cartilage. It typically affects the knees, hips, hands, and spine.',
    sections: [
      { heading: 'How Osteoarthritis Develops', content: 'Cartilage (smooth tissue covering bones) gradually wears away, causing pain, stiffness, and inflammation. It usually develops slowly over years. Risk factors: age, female sex, previous injury, obesity, family history.' },
      { heading: 'Symptoms', content: 'Joint pain (especially with activity), stiffness (especially morning), swelling, reduced movement, creaking sounds, pain in bad weather.' },
      { heading: 'Treatment', content: 'Pain relief, anti-inflammatory drugs, injections, exercise, weight management, heat therapy. Surgery for severe cases.' },
      { heading: 'Can It Be Prevented?', content: 'No guaranteed prevention, but manage weight, stay active, protect joints from injury, eat well, and manage related conditions.' },
    ],
    relatedArticles: ['what-is-rheumatoid-arthritis', 'best-exercises-arthritis'],
    category: 'Condition Guides',
  },
  {
    id: 7,
    slug: 'what-is-rheumatoid-arthritis',
    title: 'What is Rheumatoid Arthritis?',
    question: 'What is rheumatoid arthritis?',
    h1: 'What is rheumatoid arthritis? Quick answer',
    quickAnswer:
      'Rheumatoid arthritis is an autoimmune condition where the immune system attacks joints, causing swelling, pain, and fatigue.',
    sections: [
      { heading: 'What Happens in RA', content: "Your immune system mistakenly attacks the joints' protective lining, causing inflammation, swelling, pain, and eventually joint damage. Affects hands, feet, and other joints. More serious than OA." },
      { heading: 'Symptoms', content: 'Joint pain and swelling (usually hands, feet, wrists), morning stiffness (over 30 mins), fatigue, low-grade fever, depression.' },
      { heading: 'Diagnosis & Treatment', content: 'Blood tests (rheumatoid factor, CCP), ultrasound, X-rays. Treatment: DMARDs (disease-modifying drugs), biologics, pain relief, physiotherapy, lifestyle changes.' },
      { heading: 'Living Well with RA', content: 'Early aggressive treatment is key. Most people can achieve remission or low disease activity with modern drugs. Work closely with your rheumatologist.' },
    ],
    relatedArticles: ['what-is-osteoarthritis', 'arthritis-and-mental-health'],
    category: 'Condition Guides',
  },
  {
    id: 8,
    slug: 'what-is-juvenile-arthritis',
    title: 'What is Juvenile Arthritis?',
    question: 'What is juvenile arthritis?',
    h1: 'What is juvenile arthritis? Quick answer',
    quickAnswer:
      'Juvenile arthritis is arthritis in children under 16. Despite the name, it can persist into adulthood and requires early, aggressive treatment.',
    sections: [
      { heading: 'Types of Juvenile Arthritis', content: 'Oligoarticular JA (1-4 joints affected), polyarticular JA (5+ joints), systemic JA (fever, rash, whole-body symptoms). Each requires different treatment.' },
      { heading: 'Impact on Children', content: 'Can affect growth, school attendance, social development, self-esteem. Early diagnosis and treatment are crucial to prevent permanent joint damage.' },
      { heading: 'Treatment', content: 'DMARDs, biologics, physiotherapy, occupational therapy, psychology support. Prognosis has improved dramatically with modern medications.' },
      { heading: 'Support Available', content: 'Specialist paediatric rheumatologists, school support, summer camps for kids with JA, benefits/allowances, family counselling.' },
    ],
    relatedArticles: ['what-is-rheumatoid-arthritis'],
    category: 'Condition Guides',
  },
  {
    id: 9,
    slug: 'can-arthritis-affect-young-people',
    title: 'Can Arthritis Affect Younger People?',
    question: 'Can arthritis affect younger people?',
    quickAnswer:
      "Yes. Arthritis isn't just for older people. Rheumatoid arthritis often develops in people 40-60, but any type can develop at any age, including teenagers.",
    sections: [
      { heading: 'Arthritis in Young Adults', content: 'Rheumatoid arthritis commonly develops in 30-50 year olds (more women). Osteoarthritis can develop in people 30+ with previous injuries. Living with arthritis as a young person brings unique challenges: work, relationships, appearance concerns.' },
      { heading: 'Arthritis in Children', content: "Juvenile arthritis affects about 12,000 UK children. It's an autoimmune condition. Early treatment prevents permanent damage." },
      { heading: 'Impact on Young People', content: 'Young people often feel isolated, struggle with peer relationships, worry about future, face barriers at work, manage medication side effects. Psychological support is important.' },
      { heading: 'Support & Resources', content: "Young people's arthritis services, online support groups, workplace support, school assistance, benefits if eligible." },
    ],
    relatedArticles: ['what-is-juvenile-arthritis', 'arthritis-and-mental-health'],
    category: 'Life with Arthritis',
  },
  {
    id: 10,
    slug: 'is-arthritis-a-disability',
    title: 'Is Arthritis a Disability?',
    question: 'Is arthritis considered a disability?',
    seoTitle: 'Is Arthritis a Disability? UK Rights at Work',
    metaDescription:
      'It can be, under the Equality Act, if it has a substantial, long-term effect on daily life. What that means for rights at work and reasonable adjustments.',
    quickAnswer:
      'Arthritis can be considered a disability when it substantially and over the long term affects normal day-to-day activities. The effect on everyday life matters, not simply the diagnosis. This page explains the legal definition, substantial impact, rights and reasonable adjustments, with links to employment and benefits questions.',
    sections: [
      { heading: 'Is arthritis a disability?', content: 'Under UK law, arthritis can be a disability if it substantially and over the long term limits your ability to carry out normal day-to-day activities. This includes work, self-care, mobility and relationships. The diagnosis on its own is not enough.' },
      { heading: "What 'Substantial' Means", content: "More than minor or trivial impact. If arthritis stops you doing something most people do, it's substantial. Examples: unable to walk far, can't dress yourself, can't work full-time." },
      { heading: 'Your Rights', content: 'If the effect on your day-to-day life is substantial and long-term, you may have protection from discrimination and can ask for reasonable adjustments at work. Benefits are not automatic; they depend on how your condition affects you, not on the diagnosis alone.' },
      { heading: 'Telling People', content: "You don't have to disclose disability to employers unless you need adjustments. Some people worry about stigma, but disclosure often helps." },
    ],
    relatedArticles: ['arthritis-employment-rights-uk', 'arthritis-disability-benefits-uk'],
    category: 'Legal & Support',
  },
  {
    id: 11,
    slug: 'arthritis-and-pregnancy',
    title: 'Arthritis and Pregnancy',
    question: 'How does arthritis affect pregnancy?',
    quickAnswer:
      'Many women find arthritis improves during pregnancy due to immune changes. However, some find it worsens. Plan ahead with your rheumatologist.',
    sections: [
      { heading: 'Can You Have Children With Arthritis?', content: "Yes. Most women with arthritis have safe, healthy pregnancies and healthy babies. The condition itself rarely affects fertility, although some medications can. The key is planning ahead with a rheumatologist who specialises in pregnancy — ideally three to six months before trying to conceive — so disease activity is low and any teratogenic medication has been safely switched. Men with arthritis should also have a preconception review because some drugs (notably methotrexate and leflunomide) need stopping before conception." },
      { heading: 'How Pregnancy Changes Arthritis', content: "Around 60-70% of women with rheumatoid arthritis improve during pregnancy, often dramatically in the second and third trimesters, due to immune-modulating effects of pregnancy hormones. Lupus and axial spondyloarthritis can be less predictable and may flare. Osteoarthritis tends to stay the same or worsen mechanically as weight increases and ligaments soften. Hand and knee pain in late pregnancy are common and usually settle within months of delivery." },
      { heading: 'Medication Safety in Pregnancy', content: "Hydroxychloroquine, sulfasalazine, azathioprine, ciclosporin and most TNF-inhibitor biologics (especially certolizumab) have substantial safety data and can usually continue. Methotrexate, leflunomide, mycophenolate, cyclophosphamide and JAK inhibitors must be stopped before conception. NSAIDs are best avoided after 20 weeks. Low-dose prednisolone, paracetamol and short courses of opioids are generally considered safe. Never stop a DMARD without specialist advice — uncontrolled disease is itself a pregnancy risk." },
      { heading: 'Labour, Delivery and Pain Relief', content: "Most women can plan a vaginal delivery. Hip, knee or spine involvement may need extra positioning support — discuss this in advance with your midwife. Epidural anaesthesia is usually possible but a senior anaesthetic review is wise if the cervical spine, jaw or hips are affected. A short antenatal physiotherapy appointment to practise labour positions is invaluable." },
      { heading: 'The Postpartum Flare', content: "Rheumatoid arthritis flares within three to six months of delivery in roughly half of women, partly driven by falling pregnancy hormones and broken sleep. Restart maintenance DMARDs promptly — most are compatible with breastfeeding, including hydroxychloroquine, sulfasalazine and TNF inhibitors. Arrange extra help with lifting and night feeds, and book a rheumatology review within the first six weeks." },
      { heading: 'Breastfeeding With Arthritis', content: "Breastfeeding is possible for almost all women with arthritis. Side-lying positions and supportive cushions protect sore wrists, elbows and shoulders. Most modern DMARDs and biologics transfer in minimal amounts and are considered compatible. Methotrexate, leflunomide and cyclophosphamide remain contraindicated. The Breastfeeding Network Drugs in Breastmilk service offers free written advice." },
      { heading: 'Emotional Support and Looking Ahead', content: "Postnatal depression is twice as common in mothers with chronic illness. Build a support network early, accept help with childcare, and read our arthritis and mental health guide. With planning, most parents with arthritis raise children safely and confidently — the disease shapes the journey, it does not prevent it." },
    ],
    relatedArticles: ['arthritis-and-mental-health'],
    category: 'Life with Arthritis',
  },
  {
    id: 12,
    slug: 'arthritis-and-sleep',
    title: 'Arthritis and Sleep Problems',
    question: 'Why does arthritis cause sleep problems?',
    quickAnswer:
      'Pain and inflammation keep you awake and reduce sleep quality. Poor sleep worsens arthritis. Breaking this cycle is important.',
    sections: [
      { heading: 'Why Arthritis Disrupts Sleep', content: 'Joint pain wakes you at night, morning stiffness worse with poor sleep, inflammation rises at night, anxiety/depression reduce sleep quality, some medications disrupt sleep.' },
      { heading: 'The Sleep-Arthritis Cycle', content: 'Poor sleep worsens inflammation, which worsens pain, which worsens sleep. Breaking this cycle is crucial.' },
      { heading: 'Sleep Tips for Arthritis', content: 'Take pain relief before bed, use pillows for joint support, keep bedroom cool and dark, try relaxation (meditation, breathing), avoid caffeine after 2pm, establish routine, exercise during day (not evening).' },
      { heading: 'When to Seek Help', content: 'If sleep problems persist, ask GP about sleep aids (short-term), cognitive behavioural therapy for insomnia (CBT-I), review medications, check for sleep apnoea.' },
    ],
    relatedArticles: ['can-arthritis-cause-fatigue', 'reduce-arthritis-pain-naturally'],
    category: 'Symptom Management',
  },
  {
    id: 14,
    slug: 'returning-to-work-arthritis',
    title: 'Returning to Work with Arthritis',
    question: 'How do I return to work after arthritis diagnosis?',
    quickAnswer:
      'Work with occupational health, request reasonable adjustments, plan gradual return, communicate with your manager, and take breaks as needed.',
    sections: [
      { heading: 'Preparing to Return', content: 'Talk to occupational health, plan adjustments needed (equipment, hours, tasks), inform manager/HR (if you choose), get medical support letter, plan gradual return if needed.' },
      { heading: 'Reasonable Adjustments', content: 'Flexible hours, remote working, ergonomic equipment (chair, desk, keyboard), frequent breaks, modified duties, accessible facilities, understanding manager.' },
      { heading: 'Managing Work', content: "Pacing (don't overdo first week back), communicate if struggling, use lunch breaks to rest, don't hide pain (management helps), attend occupational health reviews." },
      { heading: 'Long-Term Work Success', content: 'Build good relationships, maintain open communication, review adjustments regularly, manage stress and workload, think long-term not short-term, consider career development alongside arthritis.' },
    ],
    relatedArticles: ['arthritis-employment-rights-uk', 'arthritis-and-mental-health'],
    category: 'Work & Support',
  },
  {
    id: 15,
    slug: 'arthritis-support-groups-uk',
    title: 'Arthritis Support Groups in the UK',
    question: 'Where can I find arthritis support groups in the UK?',
    quickAnswer:
      'Living With Arthritis runs free Connect Groups, online and in person, each run by a physiotherapist. Local hospital rheumatology services also run groups.',
    sections: [
      { heading: 'Living With Arthritis Connect Groups', content: 'Our Connect Groups are free peer support groups, meeting online or in person, each with up to 30 people and run by a physiotherapist. Living With Arthritis is an independent registered charity (1218461) and is not part of any other arthritis organisation.' },
      { heading: 'Online Communities', content: 'Moderated online communities and patient forums can help you connect with others, including condition-specific communities. Check who runs a group before sharing personal or medical details.' },
      { heading: 'UK healthcare & Hospital Services', content: 'Many rheumatology services run patient support groups, patient education sessions, physiotherapy classes, nurse telephone lines.' },
      { heading: 'Benefits of Support Groups', content: 'Connect with others who understand, share coping strategies, reduce isolation, learn about treatments, emotional support, practical tips.' },
    ],
    relatedArticles: ['arthritis-and-mental-health'],
    category: 'Support & Resources',
  },
  {
    id: 16,
    slug: 'arthritis-pain-management',
    title: 'Pain Management Strategies for Arthritis',
    question: 'What are the best ways to manage arthritis pain?',
    quickAnswer:
      'A combination approach works best: medication, exercise, heat/cold, lifestyle changes, and psychological support.',
    sections: [
      { heading: 'Medication', content: 'Over-the-counter: paracetamol, ibuprofen. Prescription: stronger painkillers, anti-inflammatories, DMARDs for autoimmune types. Discuss with GP.' },
      { heading: 'Physical Methods', content: 'Heat/cold, massage, acupuncture, TENS machines, splints, ergonomic equipment. Different things work for different people.' },
      { heading: 'Movement & Exercise', content: 'Gentle exercise reduces pain long-term more than rest. Walking, swimming, yoga, strength training. Start gently.' },
      { heading: 'Psychological Support', content: 'Pain is partly psychological. Stress increases pain. Meditation, mindfulness, CBT, counselling, support groups all help pain.' },
    ],
    relatedArticles: ['best-exercises-arthritis', 'reduce-arthritis-pain-naturally'],
    category: 'Pain Management',
  },
  {
    id: 17,
    slug: 'arthritis-and-mental-health',
    title: 'Arthritis and Mental Health',
    question: 'How does arthritis affect mental health?',
    quickAnswer:
      'Chronic pain, fatigue, and lifestyle changes often lead to depression and anxiety. These are common, treatable, and important to address.',
    sections: [
      { heading: 'Why Arthritis and Low Mood Travel Together', content: "Chronic pain, fatigue and uncertainty are powerful drivers of depression and anxiety. People with inflammatory arthritis are two to three times more likely to experience clinical depression than the general population, and roughly one in three has significant anxiety. The same inflammatory cytokines that attack joints also act on the brain's mood circuits, which is why mental-health symptoms often track flare activity. Mental-health changes are a feature of the disease — not a personal failing." },
      { heading: 'The Identity Shift', content: "A diagnosis often forces a renegotiation of self-image: the runner who can no longer run, the parent who needs help lifting their child, the senior professional who suddenly needs adjustments. Grief for the pre-arthritis self is normal and predictable. Allowing that grief — rather than pushing through it — speeds psychological adjustment. Many people describe arriving at a new, more compassionate identity within 12-24 months of diagnosis." },
      { heading: 'Spotting Depression and Anxiety Early', content: "Warning signs include persistent low mood for more than two weeks, loss of interest in things you once enjoyed, sleep changes beyond what pain explains, social withdrawal, irritability, panic symptoms, or thoughts that life is not worth living. If any of these are present, contact your GP. UK healthcare Talking Therapies accepts self-referral in most areas and offers CBT specifically adapted for long-term physical conditions." },
      { heading: 'Treatments That Work', content: "Cognitive behavioural therapy, acceptance and commitment therapy, mindfulness-based stress reduction and graded activity scheduling all have strong evidence in arthritis populations. Antidepressants — particularly duloxetine — can reduce both mood symptoms and pain. Treatment usually combines therapy, lifestyle change and, where needed, medication. None of these are 'soft options' — they produce measurable changes in inflammatory markers as well as mood." },
      { heading: 'Movement as Antidepressant', content: "Regular low-impact exercise produces antidepressant effects comparable to mild-to-moderate medication. Pool exercise, walking, yoga and tai chi all qualify. The dose that helps mood is lower than the dose that builds fitness — 20-30 minutes most days is enough. Our best exercises for arthritis guide has safe starting points for stiff or painful joints." },
      { heading: 'Connection Beats Isolation', content: "Loneliness amplifies pain and slows recovery. Peer support — whether a local group, an online forum or a single trusted friend who 'gets it' — lowers depression scores within weeks. Telling one person about a bad day breaks the spiral. Read our full arthritis mental health hub for support directories and self-help tools." },
      { heading: 'When to Seek Urgent Help', content: "If you have thoughts of suicide or self-harm, contact your GP urgently, call 999 or 112, or call Samaritans free on 116 123 any time, day or night. In immediate danger call 999. Asking for help is a clinical step, not a weakness — and it works." },
    ],
    relatedArticles: ['arthritis-support-groups-uk', 'returning-to-work-arthritis'],
    category: 'Mental Health',
  },
  {
    id: 18,
    slug: 'arthritis-medication-explained',
    title: 'Understanding Arthritis Medications',
    question: 'What medications are used to treat arthritis?',
    quickAnswer:
      'Medications range from pain relief to disease-modifying drugs (DMARDs) and biologics. Each works differently and has different benefits/risks.',
    sections: [
      { heading: 'Pain Relief', content: 'Paracetamol (safe, mild), NSAIDs (ibuprofen, naproxen — stronger but side effects), opioids (strong, for severe pain). Start lowest effective dose.' },
      { heading: 'DMARDs (Disease-Modifying Antirheumatic Drugs)', content: 'Used for autoimmune arthritis (RA, PsA). Slow disease progression. Examples: methotrexate, sulfasalazine, leflunomide. Need regular blood tests.' },
      { heading: 'Biologics', content: 'Newer medications targeting immune system. TNF inhibitors, IL-6 inhibitors, JAK inhibitors. Very effective but expensive. Given by injection or infusion.' },
      { heading: 'Steroid Injections', content: "Anti-inflammatory injections into joints. Provide short-term relief. Can't be used too frequently (risks joint damage)." },
    ],
    relatedArticles: ['arthritis-pain-management'],
    category: 'Treatment',
  },
  {
    id: 19,
    slug: 'living-well-arthritis-tips',
    title: '20 Tips for Living Well With Arthritis',
    question: 'What are practical tips for living well with arthritis?',
    quickAnswer:
      'Exercise regularly, manage weight, eat anti-inflammatory foods, pace activities, sleep well, manage stress, maintain relationships, and seek support.',
    sections: [
      { heading: 'Daily Living', content: '1. Exercise gently (swimming, walking). 2. Use heat therapy for stiffness. 3. Take breaks before exhaustion. 4. Use helpful equipment (jar openers, grab bars). 5. Manage weight if needed. 6. Eat anti-inflammatory foods. 7. Sleep 7-9 hours.' },
      { heading: 'Emotional Wellbeing', content: '8. Join support groups. 9. Talk to someone (counsellor, GP). 10. Practise meditation/mindfulness. 11. Maintain hobbies you enjoy. 12. Stay connected with friends. 13. Be kind to yourself. 14. Plan for flares.' },
      { heading: 'Practical Strategies', content: '15. Work with your doctor. 16. Use aids and equipment. 17. Plan ahead for activities. 18. Communicate your needs. 19. Celebrate small wins. 20. Remember: arthritis is a journey — adjustments happen gradually.' },
      { heading: 'Key Takeaway', content: 'Living well with arthritis is possible. It requires self-management, support, and patience. Most people adapt and continue doing meaningful activities.' },
    ],
    relatedArticles: ['arthritis-and-mental-health', 'returning-to-work-arthritis'],
    category: 'Life with Arthritis',
  },
  {
    id: 20,
    slug: 'arthritis-and-cold-weather',
    title: 'Why Cold Weather Worsens Arthritis',
    question: 'Why does arthritis get worse in cold weather?',
    quickAnswer:
      'Cold reduces blood flow, thickens joint fluid, tightens muscles, and lowers activity levels — all of which stiffen joints and amplify pain signals.',
    sections: [
      { heading: 'What the Science Actually Shows', content: "Large weather-tracking studies, including the Cloudy with a Chance of Pain project that followed 13,000 UK patients, found a small but consistent link between low temperature, low pressure, high humidity and increased joint pain. The effect is real but modest — roughly a 20% rise in pain on the worst weather days. It is not 'all in your head': peripheral nerve receptors respond to barometric change long before you notice the weather has turned." },
      { heading: 'Barometric Pressure and Joint Fluid', content: "When atmospheric pressure drops ahead of a cold front, tissues inside the joint capsule expand very slightly. In already-damaged joints this is enough to irritate nerve endings. Synovial fluid also becomes more viscous in the cold, so joints move with more internal drag, which the brain interprets as stiffness and pain." },
      { heading: 'Blood Vessels and Muscles in the Cold', content: "Cold causes peripheral blood vessels to constrict, reducing oxygen delivery to muscles around the joint. Muscles tighten reflexively to conserve heat, pulling on already-sensitive structures. People with Raynaud's — common alongside lupus, scleroderma and rheumatoid arthritis — feel this most sharply in fingers and toes." },
      { heading: 'The Hidden Trigger: Inactivity', content: "Most people simply move less in winter. Daily step counts can drop by 30-40% between July and January in the UK. Reduced movement means stiffer joints, weaker supporting muscles and lower mood — a triple hit that explains a large portion of 'winter arthritis'." },
      { heading: 'Five Practical Cold-Weather Strategies', content: "1. Layer up — thermal base layers, fingerless gloves indoors, heated insoles. 2. Warm the joint before activity with a hot shower, wheat bag or paraffin wax bath for hands. 3. Keep moving indoors — chair-based exercise, stairs, or a 10-minute walk after every meal. 4. Eat warm anti-inflammatory meals — soups, stews, oily fish, ginger and turmeric. 5. Top up vitamin D between October and March, as low levels worsen musculoskeletal pain." },
      { heading: 'When Winter Pain is Something More', content: "If a single joint becomes hot, red and very swollen, or if you develop fever, chest pain or breathlessness, do not blame the weather — contact your GP urgently. Sudden severe winter joint pain can occasionally indicate gout, infection or a new inflammatory diagnosis." },
    ],
    relatedArticles: ['best-exercises-arthritis', 'arthritis-footwear'],
    category: 'Symptom Management',
  },
  {
    id: 21,
    slug: 'best-pain-relief-creams-arthritis',
    title: 'Pain Relief Creams That Work for Arthritis',
    question: 'What pain relief creams work for arthritis?',
    quickAnswer:
      'Topical NSAIDs, capsaicin and menthol-based rubs all have evidence in arthritis — they work locally with far fewer side effects than tablets.',
    sections: [
      { heading: 'Why Choose a Topical First', content: "International guidelines now recommend topical anti-inflammatories as first-line drug treatment for hand and knee osteoarthritis. Drug levels in the bloodstream are roughly 5% of those reached by tablets, so stomach, kidney and cardiovascular risks are dramatically reduced. For people over 65 or with high blood pressure, ulcers or kidney disease, a cream is often the safer route to comparable pain relief." },
      { heading: 'Topical NSAIDs (Diclofenac, Ibuprofen, Ketoprofen)', content: "Topical diclofenac gel has the strongest evidence base for knee and hand OA, with pain reduction comparable to oral ibuprofen in head-to-head trials. Apply a 2-4 g dose (roughly the length of the affected joint) three to four times a day for at least two weeks before judging effect. Wash hands after use and avoid broken skin." },
      { heading: 'Capsaicin Cream', content: "Capsaicin, derived from chilli peppers, depletes the pain neurotransmitter substance P over 1-2 weeks of consistent use. Low-strength 0.025% creams are available without prescription. Expect a warm tingling for the first few applications. Best for hand OA and small-joint pain; not suitable for broken skin or near the eyes." },
      { heading: 'Menthol, Camphor and Methyl Salicylate Rubs', content: "These create a cooling or warming counter-irritant effect that distracts the nervous system from joint pain for 30-60 minutes. Evidence is modest but real, and they are useful before exercise or sleep. Avoid combining with a heat pad — burns can occur." },
      { heading: 'How to Apply for Best Results', content: "Wash and dry the skin. Massage in for 1-2 minutes until absorbed. Do not bandage tightly or apply heat over the top. Use consistently for at least two weeks before deciding whether it works. Combine with paced activity, splints or our hand exercises for hand OA." },
      { heading: 'When Creams Are Not Enough', content: "If pain still wakes you at night, prevents stairs or limits dressing despite two weeks of consistent use, see your GP. Options include oral medication, physiotherapy, joint injection or surgical review. Read our pain management guide for the full ladder of treatments." },
    ],
    relatedArticles: ['arthritis-pain-management', 'arthritis-hand-exercises', 'arthritis-medication-explained'],
    category: 'Pain Management',
  },
  {
    id: 22,
    slug: 'arthritis-exercise-myths',
    title: 'Common Myths About Exercise and Arthritis',
    question: 'What are common myths about exercise and arthritis?',
    quickAnswer:
      'NICE recommends exercise tailored to your needs for osteoarthritis, including local muscle strengthening and aerobic activity. Regular exercise can help pain and function. Start at a manageable level and ask a physiotherapist if you are unsure what is suitable.',
    sections: [
      { heading: 'Exercise is part of osteoarthritis treatment', content: 'NICE recommends tailored therapeutic exercise for everyone with osteoarthritis. This can include local muscle strengthening and general aerobic activity. The plan should reflect your needs and preferences.' },
      { heading: 'Build up gradually', content: 'Joint pain may initially increase when starting exercise. NICE advises that regular, consistent exercise can reduce pain and improve function and quality of life in the long term. Ask about supervised exercise if you need help getting started.' },
      { heading: 'Do not use a fixed pain or medicine rule', content: 'There is no single exercise dose or pain threshold that suits everyone. Ask a physiotherapist about adapting activity if symptoms are difficult to manage. Do not take a medicine specifically before exercise without checking that it is suitable for you.' },
    ],
    citations: [{ label: 'NICE NG226: osteoarthritis recommendations', url: 'https://www.nice.org.uk/guidance/ng226/chapter/Recommendations' }],
    relatedArticles: ['best-exercises-arthritis', 'arthritis-hand-exercises'],
    category: 'Exercise & Movement',
  },
  {
    id: 23,
    slug: 'young-people-arthritis',
    title: 'Why Young People Get Arthritis',
    question: 'Why do young people get arthritis?',
    quickAnswer:
      'Arthritis is not just an older person\'s condition. Inflammatory, autoimmune, post-injury and genetic forms all affect children, teenagers and young adults.',
    sections: [
      { heading: 'Arthritis Affects All Ages', content: "Around 15,000 children and young people in the UK live with juvenile idiopathic arthritis, and many more young adults are diagnosed with rheumatoid arthritis, ankylosing spondylitis, psoriatic arthritis or lupus before the age of 40. Early-onset osteoarthritis also occurs after sports injuries, joint hypermobility or genetic cartilage disorders. The 'old person's disease' label is one of the biggest barriers to early diagnosis." },
      { heading: 'Juvenile Idiopathic Arthritis (JIA)', content: "JIA is an umbrella term for several autoimmune forms of arthritis starting before age 16. Symptoms include joint swelling lasting more than six weeks, morning stiffness, limping, fever and a salmon-pink rash in some subtypes. Eye inflammation (uveitis) is a hidden complication that requires regular screening. Modern biologics have transformed outcomes — most children now reach adulthood with little or no joint damage." },
      { heading: 'Inflammatory Arthritis in Young Adults', content: "Rheumatoid arthritis can begin in the 20s and 30s, often presenting with symmetrical small-joint pain, prolonged morning stiffness and fatigue. Axial spondyloarthritis typically starts with deep buttock or lower-back pain that wakes the second half of the night and improves with movement. Early specialist referral and treatment improve long-term outcomes. For adults with suspected persistent synovitis affecting more than one joint, or the small joints of the hands and feet, NICE quality standard QS33 sets a target of referral to rheumatology within three working days of presenting in primary care." },
      { heading: 'Post-Traumatic Osteoarthritis', content: "Anterior cruciate ligament tears, meniscal injuries, ankle fractures and recurrent shoulder dislocations all raise the risk of OA decades earlier than the general population. Roughly half of footballers with a major knee injury develop knee OA within 10-20 years. Rehabilitation, weight management and ongoing strength work reduce that risk." },
      { heading: 'Genetic and Metabolic Causes', content: "Conditions such as Ehlers-Danlos syndrome, haemochromatosis, alkaptonuria and familial early OA can cause joint damage in teenagers and young adults. A family history of early arthritis warrants specialist review." },
      { heading: 'School, Work and Identity', content: "Young people with arthritis face unique challenges: missed school, visible joint swelling, restrictions in sport, and the social weight of looking 'fine' while feeling exhausted. Reasonable adjustments for exams, university and early career are available. Read our mental health guide — psychological support should be part of every young person's care plan." },
      { heading: 'The Outlook is Better Than Ever', content: "Earlier diagnosis, targeted biologics and structured rehabilitation mean most young people with arthritis now live active, full lives. The goal is no longer just symptom control but full remission and normal function." },
    ],
    relatedArticles: ['what-is-juvenile-arthritis', 'when-to-see-a-rheumatologist', 'arthritis-and-mental-health'],
    category: 'Conditions',
  },
  {
    id: 24,
    slug: 'weight-management-osteoarthritis',
    title: 'How Weight Loss Helps Osteoarthritis',
    question: 'Does weight loss help arthritis?',
    quickAnswer:
      'Yes. Losing 5-10% of body weight typically reduces knee pain by 20-50% and lowers systemic inflammation — one of the most effective non-drug treatments available.',
    sections: [
      { heading: 'The Mechanics: Every Pound Counts Fourfold', content: "Walking on level ground puts roughly four times your body weight through each knee with every step, and up to six times when going downstairs. Losing 5 kg therefore takes 20-30 kg of repetitive load off the joint with every step you take. This is why even modest weight loss produces large symptom changes in knee and hip OA." },
      { heading: 'Beyond Mechanics: Inflammation', content: "Fat tissue, particularly around the abdomen, is metabolically active and releases inflammatory cytokines that travel through the bloodstream to joints throughout the body. This explains why weight loss also improves symptoms in hand OA, where mechanical load is unaffected. C-reactive protein and IL-6 levels fall measurably within weeks of starting weight loss." },
      { heading: 'The 5-10% Threshold', content: "Trial evidence consistently shows that losing 5% of body weight gives measurable benefit, 10% gives substantial benefit, and combining weight loss with exercise is more effective than either alone. For an 85 kg person that is 4-8 kg — an achievable target over six to twelve months." },
      { heading: 'What to Eat', content: "Mediterranean-style eating — vegetables, legumes, whole grains, oily fish, nuts, olive oil, modest dairy, minimal ultra-processed food — produces sustainable loss without calorie counting and reduces inflammation independently. Our arthritis nutrition guide and foods to avoid page have practical meal templates. Crash diets fail and accelerate muscle loss." },
      { heading: 'Movement That Works With Painful Joints', content: "Pool exercise, stationary cycling, recumbent bikes and chair-based strength work all burn calories without stressing knees and hips. Start with 10 minutes most days and build. Combining cardio with twice-weekly resistance work preserves muscle, which is the main determinant of long-term function." },
      { heading: 'Sleep, Stress and Sustainable Habits', content: "Poor sleep raises ghrelin (hunger hormone) and lowers leptin (fullness hormone), making weight loss harder. Stress drives emotional eating. Address both alongside diet — they are not separate problems." },
      { heading: 'When to Seek Specialist Support', content: "If BMI is above 35 with significant joint pain, ask your GP about Tier 3 weight-management services, GLP-1 medication, or bariatric surgery. These options now sit firmly within mainstream arthritis care, not as a last resort." },
    ],
    relatedArticles: ['arthritis-and-nutrition', 'best-exercises-arthritis', 'what-is-osteoarthritis'],
    category: 'Life with Arthritis',
  },
  {
    id: 25,
    slug: 'arthritis-driving-adaptations',
    title: 'Driving Adaptations for Arthritis',
    question: 'What adaptations help with driving and arthritis?',
    quickAnswer:
      'Power steering, automatic transmission, swivel cushions, hand controls and steering aids can keep most people with arthritis driving safely for years longer.',
    sections: [
      { heading: 'Choosing the Right Vehicle', content: "An automatic gearbox removes one of the most painful tasks for a stiff left knee, hip or wrist. Look for light power steering, generous door openings, high seats that meet the hip rather than dropping below it, and a low boot lip. Many people find compact SUVs and 'crossover' models the easiest to get in and out of." },
      { heading: 'Getting In and Out', content: "A swivel cushion lets you sit first and then rotate your legs in as a unit, protecting hip and knee joints. A grab handle on the door pillar, or a portable handle that clips into the door latch, gives extra leverage when standing up. Park further out so the door can open fully." },
      { heading: 'Steering, Pedals and Gears', content: "Steering balls or 'spinner knobs' let people with weak grip or wrist arthritis steer with one hand. Pedal extensions help short drivers reach without overstretching. Full hand controls — accelerator and brake operated by hand — are available for people who cannot use their legs. All of these are fittable to most modern cars." },
      { heading: 'Long-Drive Strategies', content: "Plan a break every 60-90 minutes to walk for two or three minutes; static joints stiffen fast. Use a lumbar support cushion, keep cabin temperature warm, and time pain relief so the peak effect covers the drive. Avoid driving in the first hour after waking when morning stiffness is worst." },
      { heading: 'Getting a Professional Assessment', content: "Driving Mobility centres across the UK offer free or low-cost assessments by occupational therapists and driving instructors. They can recommend adaptations, trial vehicles and provide a formal report — useful evidence for Access to Work, Motability or DVLA discussions. Self-referral is allowed." },
      { heading: 'When Driving is No Longer Safe', content: "Warning signs include difficulty turning the head to check blind spots, slow reaction time, severe morning stiffness, or pain that distracts you. You must notify the DVLA of any condition that affects safe driving. Stopping driving is a major life adjustment — explore taxis, community transport, Motability schemes and family support before isolation sets in." },
    ],
    relatedArticles: ['arthritis-walking-aids', 'arthritis-employment-rights-uk', 'arthritis-travel-tips'],
    category: 'Life with Arthritis',
  },
  {
    id: 26,
    slug: 'arthritis-sleeping-positions',
    title: 'Best Sleeping Positions for Arthritis Pain',
    question: 'What are the best sleeping positions for arthritis pain?',
    seoTitle: 'Best Sleeping Positions for Arthritis Pain',
    metaDescription:
      'Side-lying with a pillow between the knees, or lying on your back with a pillow under the knees, can take pressure off painful joints. Tips by joint.',
    quickAnswer:
      'Side lying with a pillow between the knees, or lying on your back with a pillow under the knees, can ease pressure on painful joints. What feels comfortable depends on which joints hurt.',
    sections: [
      { heading: 'Why Position Matters', content: "Joints held in awkward positions for hours overnight stiffen and inflame. Choosing a posture that keeps the spine neutral and unloads inflamed joints can reduce morning pain by 30-40% without any medication change. Small props — a rolled towel, an extra pillow — often make a bigger difference than a new mattress." },
      { heading: 'Side-Lying — The All-Rounder', content: "Lie on the less painful side with knees slightly bent and a firm pillow between them to keep hips, pelvis and lumbar spine in line. Hug a second pillow with your top arm to support a painful shoulder. This position suits most hip, knee and lower-back arthritis." },
      { heading: 'Back-Lying for Hips, Knees and Lower Back', content: "Lie supine with a pillow under the knees to flatten the lumbar curve, and a small rolled towel under the neck (not the head) to support the cervical spine. Avoid stacking pillows under the head as this pushes the chin forward and aggravates neck arthritis." },
      { heading: 'Positions to Avoid', content: "Front-lying forces the neck into 90° rotation for hours and over-extends the lumbar spine — it is the worst position for neck, back, hip and shoulder arthritis. If you cannot break the habit, try a thin pillow under the pelvis to reduce lumbar arch." },
      { heading: 'Mattresses and Pillows', content: "Medium-firm mattresses outperform very soft or very hard ones in arthritis trials. Memory-foam or pocket-sprung hybrids reduce pressure points. Replace pillows every 18-24 months; flat pillows are a common hidden cause of morning neck pain." },
      { heading: 'Temperature, Bedding and Pre-Sleep Routine', content: "Cold joints stiffen overnight. A warm bath 60-90 minutes before bed, a heated mattress topper on a low setting, or a hot-water bottle on a sore joint all help. Keep the bedroom around 18°C with breathable bedding. Take any night-time analgesia 30 minutes before lying down so it peaks as you settle." },
      { heading: 'When to Get Help', content: "If pain wakes you more than three nights a week despite these changes, see your GP — uncontrolled night pain often signals that disease activity, medication or mood needs review. See our arthritis and sleep guide for more." },
    ],
    relatedArticles: ['arthritis-and-sleep', 'can-arthritis-cause-fatigue', 'reduce-arthritis-pain-naturally'],
    category: 'Symptom Management',
  },
  {
    id: 27,
    slug: 'arthritis-hand-exercises',
    title: 'Hand Exercises for Arthritis',
    question: 'What hand exercises help arthritis?',
    quickAnswer:
      'Daily gentle range-of-motion, grip and pinch exercises maintain dexterity, preserve grip strength and reduce pain in both osteoarthritis and rheumatoid arthritis of the hands.',
    sections: [
      { heading: 'Why Hand Exercise Matters', content: "Hands contain 27 small joints that stiffen fast without daily movement. Trial evidence shows that 10-15 minutes of hand exercise per day improves grip strength by 25%, reduces pain by 20% and preserves the ability to do everyday tasks like opening jars, dressing and writing. The effect is comparable to splinting and additional to any medication." },
      { heading: 'Warm Up First', content: "Always warm the hands first — five minutes in warm water, with a wheat bag, or with a paraffin wax bath. Cold stiff joints are more likely to flare during exercise. Apply a topical NSAID 30 minutes beforehand if recommended by your GP." },
      { heading: 'Range-of-Motion Exercises', content: "Make a slow fist then open the fingers wide, ten repetitions. Touch the thumb to each fingertip in turn, ten cycles. Bend each finger one knuckle at a time ('claw' then 'table-top' then 'straight'). Rotate the wrists in slow circles, ten each direction. These maintain joint glide." },
      { heading: 'Strengthening', content: "Squeeze a soft therapy ball or piece of putty for three seconds, release, repeat ten times. Progress to a firmer putty as comfort allows. Pinch putty between thumb and each finger in turn. Avoid heavy gripping during a flare — light putty is enough." },
      { heading: 'Dexterity Drills', content: "Pick up small objects (dried pasta, coins, beads) and transfer them between cups. Roll a pen between palms. These maintain fine motor control, which declines silently long before strength does." },
      { heading: 'How Often and How Much', content: "Aim for one or two short sessions a day, every day. Consistency beats intensity. If pain is worse 24 hours later, reduce the resistance or repetitions — never push through sharp pain. A hand therapist can tailor a programme to your specific joints." },
      { heading: 'When to Stop and Seek Help', content: "Stop if a joint becomes hot, red or visibly swollen mid-session. Persistent night pain, sudden loss of grip or a 'locked' finger needs prompt review. Read our hand arthritis condition guide for more support." },
    ],
    relatedArticles: ['best-exercises-arthritis', 'best-pain-relief-creams-arthritis', 'arthritis-exercise-myths'],
    category: 'Exercise & Movement',
  },
  {
    id: 28,
    slug: 'osteoarthritis-vs-rheumatoid-arthritis',
    title: 'Osteoarthritis vs Rheumatoid Arthritis',
    seoTitle: 'Osteoarthritis vs Rheumatoid Arthritis: Key Differences',
    question: 'What is the difference between osteoarthritis and rheumatoid arthritis?',
    quickAnswer:
      'Osteoarthritis is a condition of the whole joint, not only thinning of the cartilage; it often affects the knees, hips and hands. Rheumatoid arthritis is an autoimmune condition in which the immune system attacks the lining of the joints, often affecting small joints on both sides of the body. It can begin at any adult age and needs urgent specialist assessment.',
    sections: [
      { heading: 'The Core Difference', content: "Osteoarthritis is a degenerative condition: cartilage thins and bone reshapes over decades, driven by load, injury, genetics and ageing. Rheumatoid arthritis is an autoimmune condition: the body's immune system attacks the synovial lining of joints, causing inflammation, swelling and eventual joint destruction. They share the word 'arthritis' but the biology, treatment and outlook are very different." },
      { heading: 'Who Gets Each Condition', content: "OA most commonly affects people over 50, often after a previous joint injury or in those carrying extra weight. RA can begin at any age — peak onset is 30-60 — affects women three times more often than men, and may follow infections, smoking or significant stress in genetically susceptible people." },
      { heading: 'Symptom Patterns', content: "OA pain is typically worse with activity and eases with rest; morning stiffness lasts under 30 minutes. It usually affects a few joints — most often knees, hips, hands and lower back — and is not symmetrical. RA causes prolonged morning stiffness over an hour, fatigue, low-grade fever and symmetrical swelling of small joints (knuckles, wrists, feet). Pain often eases with gentle activity." },
      { heading: 'How Doctors Tell Them Apart', content: "RA shows raised inflammatory markers (CRP, ESR) and often positive rheumatoid factor or anti-CCP antibodies in blood tests. Ultrasound and MRI show synovitis. OA blood tests are usually normal; X-rays show joint space narrowing, bone spurs and subchondral sclerosis. If persistent joint swelling is suspected to be inflammatory, referral should not wait for blood-test results. NICE quality standard QS33 says adults with suspected persistent synovitis affecting more than one joint, or the small joints of the hands and feet, should be referred to rheumatology within three working days of presenting in primary care." },
      { heading: 'Treatment Paths', content: "OA treatment focuses on weight loss, exercise, topical NSAIDs, occasional injections and ultimately joint replacement when function is lost. RA requires disease-modifying drugs (DMARDs) and often biologics to suppress the immune attack — early aggressive treatment prevents joint damage. Both benefit hugely from exercise, anti-inflammatory eating and mental-health support." },
      { heading: 'Outlook', content: "OA progresses slowly over years; modern joint replacements give excellent function. RA, treated early, often reaches remission and most patients live full active lives. Untreated RA causes irreversible joint damage within months — early diagnosis is everything." },
      { heading: 'What They Share', content: "Both respond to exercise, weight management, anti-inflammatory eating, sleep and mental-health care. Our living with arthritis pillar covers the lifestyle ground that helps every form of arthritis." },
    ],
    relatedArticles: ['what-is-osteoarthritis', 'what-is-rheumatoid-arthritis', 'when-to-see-a-rheumatologist'],
    category: 'Conditions',
  },
  {
    id: 29,
    slug: 'arthritis-and-nutrition',
    title: 'Nutrients That Help Arthritis',
    question: 'What nutrients help with arthritis?',
    quickAnswer:
      'A balanced diet supports general health. For osteoarthritis, NICE recommends weight management where appropriate, rather than supplements as a treatment. NICE advises against offering glucosamine. Do not replace prescribed arthritis treatment with diet or supplements.',
    sections: [
      { heading: 'Food and osteoarthritis care', content: 'NICE identifies tailored exercise and weight management, where appropriate, as core osteoarthritis treatments. There is no single food or supplement that should replace this care or prescribed treatment.' },
      { heading: 'Avoid treatment promises', content: 'We do not recommend glucosamine, MSM or curcumin as proven arthritis treatments or give a supplement dose for pain relief. NICE advises against offering glucosamine for osteoarthritis because there is no strong evidence of benefit. Other supplements are not established substitutes for recommended care.' },
      { heading: 'Individual nutrition needs', content: 'Ask your GP or a dietitian about unintentional weight loss, poor appetite or a restricted diet. A supplement may be advised for a specific nutritional need, but correcting a deficiency is different from treating arthritis. Ask a pharmacist about interactions before starting any supplement.' },
    ],
    citations: [{ label: 'NICE NG226: osteoarthritis recommendations', url: 'https://www.nice.org.uk/guidance/ng226/chapter/Recommendations' }],
    relatedArticles: ['weight-management-osteoarthritis', 'reduce-arthritis-pain-naturally', 'best-exercises-arthritis'],
    category: 'Diet & Nutrition',
  },
  {
    id: 30,
    slug: 'arthritis-walking-aids',
    title: 'When to Use a Walking Aid With Arthritis',
    question: 'When should I use a walking aid with arthritis?',
    quickAnswer:
      'Use a walking aid as soon as it lets you walk further, more confidently and with less pain — it preserves independence rather than reducing it.',
    sections: [
      { heading: 'Walking Aids Enable, They Do Not Disable', content: "Many people delay using a stick or frame because they fear becoming dependent. The opposite is true. A correctly chosen aid takes 20-25% of body weight off a painful hip or knee, lets you walk further, reduces fall risk and protects energy for the activities that matter. Most users wish they had started earlier." },
      { heading: 'The Walking Stick', content: "A single stick suits mild-to-moderate single-joint pain. Always hold it in the hand opposite the painful leg and move stick and bad leg together. Correct height: handle level with your wrist crease when arm hangs straight. A rubber ferrule, replaced annually, prevents slips." },
      { heading: 'Crutches and Forearm Crutches', content: "Two crutches suit short-term post-surgical use or bilateral joint pain. Forearm crutches give better posture and reduce wrist load compared with underarm crutches, which can damage nerves with prolonged use." },
      { heading: 'Walking Frames and Rollators', content: "A standard Zimmer frame suits indoor use when balance is poor. A wheeled rollator with brakes and a seat is the better choice for outdoor walking — it allows a natural gait, carries shopping, and provides a rest stop. Three-wheel rollators are lighter; four-wheel models more stable." },
      { heading: 'Getting Fitted Properly', content: "A 15-minute appointment with a physiotherapist or occupational therapist ensures correct height, technique and aid choice. Self-referral is available in many UK healthcare areas. Wrong-height sticks cause shoulder, back and wrist pain — a common but preventable problem." },
      { heading: 'The Psychological Step', content: "Using an aid in public can feel like a public admission of disability. Most people report that within a few weeks the freedom it brings — longer walks, less fear of falling, more energy at the destination — outweighs the self-consciousness. A folding stick that lives in a bag is often a useful starter step." },
      { heading: 'When You Need More Than a Stick', content: "If you are falling, struggling on stairs or limited indoors, ask your GP about a community OT assessment. Stairlifts, grab rails, perching stools and powered mobility scooters all sit on the same spectrum — tools that protect independence." },
    ],
    relatedArticles: ['arthritis-driving-adaptations', 'arthritis-footwear', 'living-well-arthritis-tips'],
    category: 'Life with Arthritis',
  },
  {
    id: 31,
    slug: 'arthritis-return-to-work',
    title: 'Returning to Work After an Arthritis Flare',
    question: 'How do I return to work after an arthritis flare?',
    quickAnswer:
      'A phased return, occupational health input, reasonable adjustments and honest pacing in the first month protect both your health and your job.',
    sections: [
      { heading: 'Plan Before You Return', content: "Book a GP appointment in the final week of sick leave to confirm fitness, agree any medication changes and request a fit note that recommends a phased return. Contact your line manager or HR a week before to share the proposed plan — surprises on day one help nobody. Ask for an occupational health referral if one has not already happened." },
      { heading: 'The Phased Return', content: "A typical phased return runs 4-12 weeks, starting at 40-60% of normal hours and building gradually. Mornings off can suit those with severe morning stiffness; shorter days suit those with afternoon fatigue. Use the fit note to formalise the schedule. Most employers cover full pay during a properly documented phased return." },
      { heading: 'Workstation and Environment', content: "Before day one, ask occupational health to assess your workstation. Common adjustments include an ergonomic chair, footrest, monitor riser, split keyboard, vertical mouse, voice-recognition software and a parking spot near the entrance. Access to Work funds equipment your employer would otherwise have to provide." },
      { heading: 'Pacing Through the Day', content: "Use the 'movement minute' rule — stand, stretch and walk for one minute every 30. Schedule the hardest task for the time of day your joints work best. Take your full lunch break away from the desk. Plan recovery evenings in the first fortnight — no commitments after work." },
      { heading: 'Talking to Your Manager', content: "Share what you need them to know, not necessarily a full diagnosis. 'I need a 5-minute break every hour to prevent stiffness' is more useful to a manager than a clinical history. Agree weekly check-ins for the first month, then monthly." },
      { heading: 'Reasonable Adjustments — Your Legal Right', content: "Under the Equality Act 2010 your employer must make reasonable adjustments. See our employment rights guide for full detail. Requests should be in writing and confirmed in writing — useful evidence if problems arise later." },
      { heading: 'When to Escalate', content: "If adjustments are refused without good reason, raise a formal grievance, contact ACAS on 0300 123 1100 for free advice, and consider a Disability Rights UK consultation. Most disputes resolve through dialogue, but knowing your options strengthens your position from the start." },
    ],
    relatedArticles: ['arthritis-employment-rights-uk', 'returning-to-work-arthritis'],
    category: 'Work & Support',
  },
  {
    id: 32,
    slug: 'arthritis-footwear',
    title: 'Footwear That Helps Arthritis Pain',
    question: 'What footwear helps arthritis pain?',
    quickAnswer:
      "A wide toe box, cushioned sole, rigid mid-foot, low heel and secure fastening cut foot, knee, hip and back pain in arthritis — far more than any 'orthopaedic' label.",
    sections: [
      { heading: 'Why Shoes Matter Beyond the Feet', content: "Every step travels a shock wave from the heel up through the knees, hips and spine. Hard, thin-soled or unstable shoes amplify that shock; well-cushioned shoes absorb it. Trial evidence shows that good footwear alone can reduce knee OA pain by 10-15% and dramatically improves walking distance." },
      { heading: 'The Five Features to Look For', content: "1. Wide rounded toe box — no pressure on bunions or swollen toe joints. 2. Cushioned sole, especially under the heel and ball of the foot. 3. Firm mid-foot ('twist test' — the shoe should resist twisting). 4. Heel height under 3 cm. 5. Laces, velcro or buckles for secure fit — never slip-on shoes that force the toes to grip." },
      { heading: 'Trainers Are Often the Best Choice', content: "Modern cushioned running and walking trainers tick most arthritis boxes. Look for 'stability' or 'motion control' models rather than minimalist or racing flats. Replace every 600-800 km or 12 months — the cushioning compresses long before the upper wears out." },
      { heading: 'Sandals, Slippers and Indoor Shoes', content: "Most flip-flops, mules and unsupportive slippers worsen arthritis pain. Choose adjustable strap sandals (the kind with a back strap) for summer and structured indoor shoes for home. Walking barefoot on hard floors aggravates foot, knee and hip OA in many people." },
      { heading: 'Insoles and Orthotics', content: "Off-the-shelf cushioned insoles (gel or foam) help most people and cost little. Custom orthotics, made after a podiatry assessment, are valuable for severe flat feet, leg-length differences, hallux rigidus or post-surgical change. UK healthcare podiatry referrals are available via your GP." },
      { heading: 'When Custom Footwear is Needed', content: "Severe foot deformity from rheumatoid arthritis, ulcers, dropped foot or fused joints may need bespoke shoes. UK healthcare orthotic services provide these. Bespoke shoes look more normal than they used to and dramatically extend independent walking." },
      { heading: 'A Quick Test', content: "Pick up the shoe. Twist the sole — it should bend at the toes, not in the middle. Bend the toe upwards — it should hinge near the ball of the foot, not in the arch. Press the heel area — it should feel cushioned. If a shoe passes all three, it is probably arthritis-friendly." },
    ],
    relatedArticles: ['arthritis-walking-aids', 'best-exercises-arthritis', 'arthritis-driving-adaptations'],
    category: 'Life with Arthritis',
  },
  {
    id: 33,
    slug: 'arthritis-travel-tips',
    title: 'How to Travel With Arthritis',
    question: 'How do I travel with arthritis?',
    quickAnswer:
      'With planning — medication, insurance, accessible transport, pacing and a flare kit — most people with arthritis can travel comfortably and safely worldwide.',
    sections: [
      { heading: 'Before You Book', content: "Choose destinations and seasons that suit your joints — warm dry climates often suit OA, while extreme heat can flare inflammatory disease. Direct flights reduce time on your feet at airports. Ground-floor or lift-served accommodation removes a major source of pain. Read reviews specifically for accessibility — published star ratings rarely tell the full story." },
      { heading: 'Travel Insurance', content: "Standard policies often exclude pre-existing conditions. Declare arthritis and any medications honestly — specialist insurers cover chronic conditions at fair prices. Without disclosure a claim involving your arthritis (including unrelated falls or infections) can be refused entirely." },
      { heading: 'Medication and Customs', content: "Carry medication in original labelled packaging in your hand luggage, with a copy of the prescription or a GP letter — especially for controlled drugs, injectables and biologics. Check destination country rules; some painkillers legal in the UK are prohibited elsewhere. For biologics, carry a cool bag and check temperature requirements with your rheumatology nurse." },
      { heading: 'Surviving the Journey', content: "On long flights, stand and walk every 60-90 minutes, do ankle and shoulder circles in your seat, and wear compression socks. Aisle seats give more freedom to move. On long drives, break every 90 minutes. Carry a small lumbar cushion and a wheat bag. Request airport assistance in advance — it is free, dignified and dramatically reduces flare risk." },
      { heading: 'Your Flare Kit', content: "Pack regular and rescue medication for double the days you will be away, plus a topical NSAID, a heat patch, a small ice pack, compression sleeves, a list of medications and doses, and your rheumatology helpline number. A short letter from your GP describing your condition is invaluable if you need overseas medical care." },
      { heading: 'Pacing on Holiday', content: "Plan one main activity per day, not three. Build in rest mornings or afternoons. Use taxis or public transport rather than walking everything. A holiday is not the time to push through pain — recovery time on return is often much longer than the trip itself." },
      { heading: 'If You Flare Away From Home', content: "Most pharmacists abroad can help with simple pain relief. The GHIC (replaces EHIC) covers state healthcare in EU countries. For serious flares, contact your travel insurer's 24-hour line first — they will guide you to an approved clinic and authorise costs." },
    ],
    relatedArticles: ['arthritis-driving-adaptations', 'arthritis-footwear'],
    category: 'Life with Arthritis',
  },
  {
    id: 34,
    slug: 'when-to-see-a-rheumatologist',
    title: 'When to Ask for a Rheumatology Referral',
    question: 'When should I ask my GP for a rheumatology referral?',
    quickAnswer:
      'Ask for urgent referral if you have joint swelling lasting more than six weeks, morning stiffness over an hour, or multiple symmetrical joints affected — early specialist review prevents permanent damage.',
    sections: [
      { heading: 'The Red Flags That Need Urgent Referral', content: "Persistent swelling in one or more joints for more than six weeks, morning stiffness lasting over an hour, symmetrical small-joint involvement (knuckles, wrists, toes), unexplained fatigue with joint pain, a new psoriasis or eye inflammation alongside joint symptoms, or a positive family history of inflammatory arthritis. Any of these warrants referral within weeks, not months." },
      { heading: 'Why Early Referral Matters', content: "In rheumatoid arthritis and other inflammatory arthritides, irreversible joint damage can occur within the first 12 weeks of symptoms. NICE quality standard QS33 sets a target for referral within three working days of presenting in primary care for suspected persistent synovitis affecting more than one joint, or the small joints of the hands and feet. That is the referral target, not a guarantee of when the specialist appointment will take place. Starting DMARDs in this 'window of opportunity' can put many patients into long-term remission." },
      { heading: 'How to Have the Conversation With Your GP', content: "Be specific: 'I have had swelling in three knuckles on both hands for nine weeks, and morning stiffness for about 90 minutes most days.' Bring a symptom diary if possible. Ask directly: 'Should I be referred to rheumatology?' If you feel unheard, request a second opinion — it is your right." },
      { heading: 'What to Bring to a Rheumatology Appointment', content: "A list of all symptoms with start dates, a medication list including supplements, any blood test or X-ray results, your symptom diary, and a list of questions. Wear clothing easy to remove for joint examination. A friend or family member as a second pair of ears is valuable." },
      { heading: 'UK healthcare vs Private Pathways', content: "UK healthcare rheumatology waits vary; urgent referrals are usually seen within weeks. If wait times exceed NICE targets, ask your GP about referral to a neighbouring trust. Private consultation (typically £200-300) gives faster access and a written report you can share with the UK healthcare system team — many people use it to expedite diagnosis, then continue UK healthcare treatment." },
      { heading: 'Questions Worth Asking the Specialist', content: "What is the most likely diagnosis? Which blood tests and imaging are needed? What is the treatment plan and when will we know it is working? What are the side effects and monitoring requirements? What lifestyle changes will help? Will I need ongoing follow-up, and how often?" },
      { heading: 'After the Appointment', content: "Most rheumatology services provide a nurse-led helpline for flares, medication queries and urgent advice — use it. Read our arthritis medication guide so you understand what is being prescribed. Treatment works best when you are an informed partner in your care." },
    ],
    relatedArticles: ['osteoarthritis-vs-rheumatoid-arthritis', 'arthritis-medication-explained'],
    category: 'Diagnosis & Specialist Care',
  },
  {
    id: 35,
    slug: 'what-causes-arthritis',
    title: 'What Causes Arthritis?',
    question: 'What causes arthritis?',
    quickAnswer:
      "The causes depend on the type, and for several types the exact cause is not known. For osteoarthritis, the NHS describes the protective cartilage on the ends of the bones breaking down.",
    sections: [
      { heading: 'It depends on the type', content: "The causes depend on the type, and for several types the exact cause is not known. For osteoarthritis, the NHS describes the protective cartilage on the ends of the bones breaking down. Things thought to raise your risk include a joint injury that did not get enough time to heal, damage from another condition such as gout or rheumatoid arthritis, getting older, a family history, being obese, and being a woman." },
      { heading: 'Rheumatoid and psoriatic arthritis', content: "For rheumatoid arthritis, the cause is the immune system attacking the lining of the joints. It is not clear what triggers this. The NHS says it is more common in women than men, that some evidence suggests smoking raises the risk, and that it can run in families, although genes seem to play only a small role. Psoriatic arthritis, like psoriasis, is caused by the immune system attacking healthy tissue, and it is not clear why only some people with psoriasis develop it. For ankylosing spondylitis the cause is not known, although there is thought to be a link with a gene variant called HLA-B27." },
      { heading: 'Gout', content: "Gout is caused by too much uric acid in the blood. You may be more likely to get it if you are overweight, drink alcohol, take certain medicines such as water tablets or some blood pressure medicines, or have conditions such as high blood pressure, kidney problems or diabetes. An attack can be triggered by illness with a high temperature, heavy drinking or a very large meal, dehydration, a joint injury, or certain medicines." },
      { heading: 'Everyday wear and repair', content: "The NHS notes that in normal life your joints are exposed to a constant low level of damage, which your body usually repairs without you noticing any symptoms. Osteoarthritis develops when that process breaks down, which is why joint injuries and other joint conditions raise the risk." },
      { heading: 'Get medical advice', content: "This page is general information, not a diagnosis or a treatment plan. If your joints are painful, swollen or stiff and you are not sure why, speak to a GP or pharmacist. Your GP surgery or NHS 111 can tell you what to do if the problem is urgent." }
    ],
    relatedArticles: ['what-is-osteoarthritis', 'what-is-rheumatoid-arthritis'],
    category: 'Condition Guides',
    citations: [
      { label: 'NHS: osteoarthritis', url: 'https://www.nhs.uk/conditions/osteoarthritis/', publisher: 'NHS' },
      { label: 'NHS: rheumatoid arthritis causes', url: 'https://www.nhs.uk/conditions/rheumatoid-arthritis/causes/', publisher: 'NHS' },
      { label: 'NHS: gout', url: 'https://www.nhs.uk/conditions/gout/', publisher: 'NHS' },
      { label: 'NHS: psoriatic arthritis', url: 'https://www.nhs.uk/conditions/psoriatic-arthritis/', publisher: 'NHS' },
      { label: 'NHS: ankylosing spondylitis', url: 'https://www.nhs.uk/conditions/ankylosing-spondylitis/', publisher: 'NHS' }
    ],
    reviewStatus: 'pending',
  },
  {
    id: 36,
    slug: 'is-there-a-cure-for-arthritis',
    title: 'Is There a Cure for Arthritis?',
    question: 'Is there a cure for arthritis?',
    quickAnswer:
      "There is currently no cure for arthritis. There are, however, treatments and self-management steps that help many people to control symptoms, stay active and keep doing what matters to them.",
    sections: [
      { heading: 'The short answer', content: "There is currently no cure for arthritis. There are, however, treatments and self-management steps that help many people to control symptoms, stay active and keep doing what matters to them. For some conditions, such as rheumatoid arthritis, early and appropriate treatment can mean long periods between flares." },
      { heading: 'Living with a long-term condition', content: "Arthritis is also a long-term condition for most people, so the focus is on living well with it day to day. The rest of this page follows that order: the main types, causes, symptoms, how it is diagnosed, treatments, and then the everyday side of exercise, food, pain, flares, mood, work, money and support." },
      { heading: 'What treatment aims to do', content: "There is no cure for arthritis, but treatment can reduce symptoms, protect joints and help you stay as active as you want to be. What is right for you depends on the type of arthritis, how it affects you, and your other health conditions. Treatment is usually a combination of self-management, medicines, support from therapists, and, for a small number of people, surgery. The NHS describes the main parts of arthritis treatment as physiotherapy to improve strength and mobility, occupational therapy to help with everyday tasks, medicines for pain, swelling, inflammation or immune system activity, equipment such as walking aids, and surgery if symptoms are severe and other treatments have not helped." },
      { heading: 'Get medical advice', content: "This page is general information, not a diagnosis or a treatment plan. If your joints are painful, swollen or stiff and you are not sure why, speak to a GP or pharmacist. Your GP surgery or NHS 111 can tell you what to do if the problem is urgent." }
    ],
    relatedArticles: ['arthritis-medication-explained', 'living-well-arthritis-tips'],
    category: 'Treatment',
    citations: [
      { label: 'NHS: arthritis', url: 'https://www.nhs.uk/conditions/arthritis/', publisher: 'NHS' },
      { label: 'NHS: osteoarthritis', url: 'https://www.nhs.uk/conditions/osteoarthritis/', publisher: 'NHS' },
      { label: 'NHS: rheumatoid arthritis', url: 'https://www.nhs.uk/conditions/rheumatoid-arthritis/', publisher: 'NHS' },
      { label: 'NICE NG226: osteoarthritis in over 16s', url: 'https://www.nice.org.uk/guidance/ng226/chapter/Recommendations', publisher: 'NICE' },
      { label: 'NICE NG100: rheumatoid arthritis in adults', url: 'https://www.nice.org.uk/guidance/ng100/chapter/Recommendations', publisher: 'NICE' },
      { label: 'NHS: rheumatoid arthritis treatment', url: 'https://www.nhs.uk/conditions/rheumatoid-arthritis/treatment/', publisher: 'NHS' }
    ],
    reviewStatus: 'pending',
  },
  {
    id: 37,
    slug: 'how-is-arthritis-diagnosed',
    title: 'How Is Arthritis Diagnosed?',
    question: 'How is arthritis diagnosed?',
    quickAnswer:
      "A healthcare professional will ask about your symptoms and medical history and examine your joints. The tests depend on what they suspect.",
    sections: [
      { heading: 'What happens at the first assessment', content: "A healthcare professional will ask about your symptoms and medical history and examine your joints. The tests depend on what they suspect. They can include blood tests, an X-ray or ultrasound scan, and sometimes a sample of fluid taken from a joint with a thin needle, which helps to confirm gout." },
      { heading: 'Osteoarthritis', content: "For osteoarthritis, NICE says it should be diagnosed from your symptoms and an examination, without imaging, if you are 45 or over, have joint pain that is related to activity, and have either no morning stiffness or stiffness that lasts no longer than 30 minutes. NICE advises against routine imaging unless there are unusual features that suggest something else. Those features include a recent injury, long-lasting morning stiffness, rapid worsening or deformity, a hot swollen joint, or concerns about infection or cancer." },
      { heading: 'Rheumatoid arthritis', content: "Rheumatoid arthritis can be harder to pin down because many conditions cause joint stiffness and inflammation, and no single blood test proves or rules it out. NICE says adults with suspected persistent joint swelling of unknown cause should be referred for a specialist opinion, and urgently if the small joints of the hands or feet are affected, more than one joint is affected, or there has been a delay of three months or more between symptoms starting and seeking advice. Blood tests can include rheumatoid factor and anti-CCP antibodies, along with inflammation markers, and X-rays of the hands and feet may be used. Do not be put off by a normal blood result. NICE says referral should not wait for tests." },
      { heading: 'Gout', content: "For gout, a GP may measure uric acid in the blood and, if the diagnosis is unclear, refer you to a rheumatologist, who may test joint fluid. For psoriatic arthritis and axial spondyloarthritis, NICE says no single sign, symptom or test should rule these out on its own, and a normal inflammation blood test or a negative HLA-B27 test does not exclude axial spondyloarthritis." },
      { heading: 'Self-referral to MSK services', content: "In many areas you can refer yourself to NHS community musculoskeletal (MSK) services for physiotherapy and similar help without seeing a GP first. Check what your local area offers." },
      { heading: 'Get medical advice', content: "This page is general information, not a diagnosis or a treatment plan. If your joints are painful, swollen or stiff and you are not sure why, speak to a GP or pharmacist. Your GP surgery or NHS 111 can tell you what to do if the problem is urgent." }
    ],
    relatedArticles: ['when-to-see-a-rheumatologist', 'osteoarthritis-vs-rheumatoid-arthritis'],
    category: 'Diagnosis & Specialist Care',
    citations: [
      { label: 'NICE NG226: osteoarthritis in over 16s', url: 'https://www.nice.org.uk/guidance/ng226/chapter/Recommendations', publisher: 'NICE' },
      { label: 'NICE NG100: rheumatoid arthritis in adults', url: 'https://www.nice.org.uk/guidance/ng100/chapter/Recommendations', publisher: 'NICE' },
      { label: 'NICE NG65: spondyloarthritis', url: 'https://www.nice.org.uk/guidance/ng65/chapter/Recommendations', publisher: 'NICE' },
      { label: 'NHS: arthritis', url: 'https://www.nhs.uk/conditions/arthritis/', publisher: 'NHS' },
      { label: 'NHS: rheumatoid arthritis diagnosis', url: 'https://www.nhs.uk/conditions/rheumatoid-arthritis/diagnosis/', publisher: 'NHS' },
      { label: 'NHS: gout', url: 'https://www.nhs.uk/conditions/gout/', publisher: 'NHS' }
    ],
    reviewStatus: 'pending',
  },
  {
    id: 38,
    slug: 'what-medicines-are-used-for-arthritis',
    title: 'What Medicines Are Used for Arthritis?',
    question: 'What medicines are used for arthritis?',
    quickAnswer:
      "Medicines for arthritis fall into two broad groups: those that relieve symptoms, and those that change how the condition behaves. Your GP, pharmacist or specialist will advise on which are suitable for you.",
    sections: [
      { heading: 'Two broad groups', content: "Medicines for arthritis fall into two broad groups: those that relieve symptoms, and those that change how the condition behaves. Your GP, pharmacist or specialist will advise on which are suitable for you. Always read the leaflet, and ask before starting any new medicine, including ones you can buy." },
      { heading: 'Rheumatoid arthritis', content: "For rheumatoid arthritis, treatment usually includes disease-modifying anti-rheumatic drugs, known as DMARDs. Methotrexate is usually the first medicine given, often with another DMARD and a short course of steroids to ease pain while the DMARD takes effect. They can take a few months to work, so keep taking them even if you do not notice a difference at first, and attend your regular blood tests. If DMARDs alone are not enough, biological medicines, given by injection, or JAK inhibitors may be used. NICE also says short-term steroids can be used to manage flares." },
      { heading: 'Gout and psoriatic arthritis', content: "For gout, NICE says a flare can be treated with an NSAID, colchicine or a short course of steroid tablets, chosen to suit your health and preferences. To prevent attacks, urate-lowering medicine such as allopurinol or febuxostat may be offered, usually starting a few weeks after a flare has settled, with the dose increased gradually. NICE explains that this is typically a lifelong treatment and should be taken regularly even when you have no symptoms. For psoriatic arthritis, NSAIDs can help mild symptoms, steroid injections can ease a painful joint, and DMARDs or biological treatments are used for moderate to severe symptoms. For axial spondyloarthritis, NICE says an NSAID at the lowest effective dose is the first option for pain, with biological treatment considered when needed." },
      { heading: 'Steroids', content: "Steroids are powerful and are usually used for short periods, because long-term use can cause side effects such as weight gain, weaker bones, easy bruising, muscle weakness and thinner skin. If you take them, ask your team about bone protection." },
      { heading: 'Who decides', content: "This is general information and not a prescription. Your doctor or pharmacist decides what is suitable for you." },
      { heading: 'Get medical advice', content: "This page is general information, not a diagnosis or a treatment plan. If your joints are painful, swollen or stiff and you are not sure why, speak to a GP or pharmacist. Your GP surgery or NHS 111 can tell you what to do if the problem is urgent." }
    ],
    relatedArticles: ['arthritis-medication-explained', 'arthritis-pain-management'],
    category: 'Treatment',
    citations: [
      { label: 'NICE NG226: osteoarthritis in over 16s', url: 'https://www.nice.org.uk/guidance/ng226/chapter/Recommendations', publisher: 'NICE' },
      { label: 'NICE NG100: rheumatoid arthritis in adults', url: 'https://www.nice.org.uk/guidance/ng100/chapter/Recommendations', publisher: 'NICE' },
      { label: 'NICE NG219: gout', url: 'https://www.nice.org.uk/guidance/ng219/chapter/Recommendations', publisher: 'NICE' },
      { label: 'NICE NG65: spondyloarthritis', url: 'https://www.nice.org.uk/guidance/ng65/chapter/Recommendations', publisher: 'NICE' },
      { label: 'NHS: osteoarthritis treatment', url: 'https://www.nhs.uk/conditions/osteoarthritis/treatment/', publisher: 'NHS' },
      { label: 'NHS: rheumatoid arthritis treatment', url: 'https://www.nhs.uk/conditions/rheumatoid-arthritis/treatment/', publisher: 'NHS' },
      { label: 'NHS: psoriatic arthritis', url: 'https://www.nhs.uk/conditions/psoriatic-arthritis/', publisher: 'NHS' },
      { label: 'NHS: gout', url: 'https://www.nhs.uk/conditions/gout/', publisher: 'NHS' }
    ],
    reviewStatus: 'pending',
  },
  {
    id: 39,
    slug: 'does-exercise-help-arthritis',
    title: 'Does Exercise Help Arthritis?',
    question: 'Does exercise help arthritis?',
    quickAnswer:
      "Exercise is one of the most important things you can do for arthritis, whatever your age or fitness level. NICE says therapeutic exercise tailored to your needs, such as local muscle strengthening and general aerobic fitness, should be offered to everyone with osteoarthritis.",
    sections: [
      { heading: 'Why exercise matters', content: "Exercise is one of the most important things you can do for arthritis, whatever your age or fitness level. NICE says therapeutic exercise tailored to your needs, such as local muscle strengthening and general aerobic fitness, should be offered to everyone with osteoarthritis. The NHS says regular exercise that keeps you active and builds muscle and strengthens the joints usually improves symptoms, and it also helps with weight, posture and stress." },
      { heading: 'Will moving make it worse?', content: "Many people worry that moving will make things worse. NICE says that joint pain may increase when you start therapeutic exercise, and that doing regular, consistent exercise, even if it initially causes some pain or discomfort, will be beneficial for your joints. Sticking with it over the long term reduces pain and improves function and quality of life. That does not mean pushing through severe or sharp pain. If pain is much worse than usual or lasts into the next day, do less next time and talk to your physiotherapist or GP." },
      { heading: 'How much and what kind', content: "For general health, NHS guidance for adults is to aim for at least 150 minutes of moderate-intensity activity a week, plus strengthening activities that work all the major muscle groups on at least 2 days a week. These guidelines also apply to disabled adults. Moderate activity is when you can still talk but not sing. Spread it across the week and break up long periods of sitting. If you have not exercised for some time or have medical conditions, speak to your GP first and make sure the activity and its intensity suit you. The NHS suggests low-impact activities for arthritis, such as swimming, walking, pilates and yoga. Strengthening the muscles around a sore joint, such as the thigh muscles for the knee, supports it. A short daily routine is easier to keep going than an occasional long one. Start with a few minutes, build up gradually, and expect good days and harder days." },
      { heading: 'During a flare', content: "If you have a flare, you can usually keep gently moving, and lower the amount rather than stopping altogether. Our guides give general routines, but a physiotherapist can tailor them to your joints and your type of arthritis." },
      { heading: 'Get medical advice', content: "This page is general information, not a diagnosis or a treatment plan. If your joints are painful, swollen or stiff and you are not sure why, speak to a GP or pharmacist. Your GP surgery or NHS 111 can tell you what to do if the problem is urgent." }
    ],
    relatedArticles: ['best-exercises-arthritis', 'arthritis-exercise-myths'],
    category: 'Exercise & Movement',
    citations: [
      { label: 'NICE NG226: osteoarthritis in over 16s', url: 'https://www.nice.org.uk/guidance/ng226/chapter/Recommendations', publisher: 'NICE' },
      { label: 'NHS: osteoarthritis treatment', url: 'https://www.nhs.uk/conditions/osteoarthritis/treatment/', publisher: 'NHS' },
      { label: 'NHS: physical activity guidelines for adults aged 19 to 64', url: 'https://www.nhs.uk/live-well/exercise/exercise-guidelines/physical-activity-guidelines-for-adults-aged-19-to-64/', publisher: 'NHS' },
      { label: 'NHS: arthritis', url: 'https://www.nhs.uk/conditions/arthritis/', publisher: 'NHS' }
    ],
    reviewStatus: 'pending',
  },
  {
    id: 40,
    slug: 'can-diet-cure-arthritis',
    title: 'Can Diet Cure Arthritis?',
    question: 'Can diet cure arthritis?',
    quickAnswer:
      "No diet cures arthritis. The NHS advises eating a healthy, balanced diet and keeping to a healthy weight, because being overweight puts extra strain on the joints, particularly the knees and hips.",
    sections: [
      { heading: 'No diet cures arthritis', content: "No diet cures arthritis. The NHS advises eating a healthy, balanced diet and keeping to a healthy weight, because being overweight puts extra strain on the joints, particularly the knees and hips. The NHS Eatwell Guide approach is to eat at least 5 portions of a variety of fruit and vegetables a day, base meals on higher-fibre starchy foods, include some dairy or alternatives, beans, pulses, fish, eggs or meat, choose unsaturated oils in small amounts, and drink plenty of fluids." },
      { heading: 'Weight and osteoarthritis', content: "For osteoarthritis, NICE says that if you live with overweight or obesity, losing weight will improve your quality of life and physical function and reduce pain. Any amount of weight loss is likely to be helpful, and NICE says losing 10% of body weight is likely to be better than 5%. Your GP or practice nurse can help you lose weight slowly and safely. Avoid crash diets." },
      { heading: 'Supplements', content: "On supplements, NICE does not recommend glucosamine for osteoarthritis, as there is no strong evidence of benefit, and the NHS says GPs no longer prescribe glucosamine or chondroitin. For rheumatoid arthritis there is little evidence for supplements, although some are used to prevent medicine side effects, such as calcium and vitamin D when taking steroids and folic acid with methotrexate. For psoriatic arthritis the NHS advises against herbal remedies, which may interfere with medicines. Check with your pharmacist before taking any supplement." },
      { heading: 'Get medical advice', content: "This page is general information, not a diagnosis or a treatment plan. If your joints are painful, swollen or stiff and you are not sure why, speak to a GP or pharmacist. Your GP surgery or NHS 111 can tell you what to do if the problem is urgent." }
    ],
    relatedArticles: ['arthritis-and-nutrition', 'weight-management-osteoarthritis'],
    category: 'Diet & Nutrition',
    citations: [
      { label: 'NHS: eating a balanced diet', url: 'https://www.nhs.uk/live-well/eat-well/how-to-eat-a-balanced-diet/eating-a-balanced-diet/', publisher: 'NHS' },
      { label: 'NHS: arthritis', url: 'https://www.nhs.uk/conditions/arthritis/', publisher: 'NHS' },
      { label: 'NICE NG226: osteoarthritis in over 16s', url: 'https://www.nice.org.uk/guidance/ng226/chapter/Recommendations', publisher: 'NICE' },
      { label: 'NICE NG100: rheumatoid arthritis in adults', url: 'https://www.nice.org.uk/guidance/ng100/chapter/Recommendations', publisher: 'NICE' },
      { label: 'NICE NG219: gout', url: 'https://www.nice.org.uk/guidance/ng219/chapter/Recommendations', publisher: 'NICE' },
      { label: 'NHS: osteoarthritis treatment', url: 'https://www.nhs.uk/conditions/osteoarthritis/treatment/', publisher: 'NHS' },
      { label: 'NHS: rheumatoid arthritis treatment', url: 'https://www.nhs.uk/conditions/rheumatoid-arthritis/treatment/', publisher: 'NHS' },
      { label: 'NHS: gout', url: 'https://www.nhs.uk/conditions/gout/', publisher: 'NHS' },
      { label: 'NHS: psoriatic arthritis', url: 'https://www.nhs.uk/conditions/psoriatic-arthritis/', publisher: 'NHS' }
    ],
    reviewStatus: 'pending',
  },
  {
    id: 41,
    slug: 'are-hot-and-cold-packs-good-for-arthritis',
    title: 'Are Hot and Cold Packs Good for Arthritis?',
    question: 'Are hot and cold packs good for arthritis?',
    quickAnswer:
      "The NHS says hot or cold packs can relieve osteoarthritis pain in some people. A hot water bottle filled with hot or cold water, or a gel pack that can be cooled or warmed, can be used.",
    sections: [
      { heading: 'What the NHS says', content: "The NHS says hot or cold packs can relieve osteoarthritis pain in some people. A hot water bottle filled with hot or cold water, or a gel pack that can be cooled or warmed, can be used. NICE guidance on osteoarthritis does not make a recommendation on heat or cold, so this is NHS advice. For gout, NICE advises that ice packs on the joint, in addition to prescribed medicine, may help ease pain. For safety, wrap any pack in a cloth, never put ice straight on skin, keep sessions short, and check your skin. Do not use heat on a joint that is hot, red and swollen. Get advice if you feel unwell or have a fever." },
      { heading: 'Pacing and activity', content: "Movement and activity are the base. Pacing helps too: break a job into smaller parts, spread demanding tasks through the day or week, and plan breaks before you are worn out. A short activity diary can show which tasks use the most energy. Our pacing guide has practical ideas." },
      { heading: 'When pain is getting worse', content: "If your pain is getting worse, if it stops you sleeping or doing normal things, or if painkillers are no longer working, tell your GP or specialist. There are usually other options to try." },
      { heading: 'Get medical advice', content: "This page is general information, not a diagnosis or a treatment plan. If your joints are painful, swollen or stiff and you are not sure why, speak to a GP or pharmacist. Your GP surgery or NHS 111 can tell you what to do if the problem is urgent." }
    ],
    relatedArticles: ['arthritis-pain-management', 'reduce-arthritis-pain-naturally'],
    category: 'Pain Management',
    citations: [
      { label: 'NICE NG193: chronic pain', url: 'https://www.nice.org.uk/guidance/ng193/chapter/Recommendations', publisher: 'NICE' },
      { label: 'NICE NG226: osteoarthritis in over 16s', url: 'https://www.nice.org.uk/guidance/ng226/chapter/Recommendations', publisher: 'NICE' },
      { label: 'NICE NG100: rheumatoid arthritis in adults', url: 'https://www.nice.org.uk/guidance/ng100/chapter/Recommendations', publisher: 'NICE' },
      { label: 'NICE NG219: gout', url: 'https://www.nice.org.uk/guidance/ng219/chapter/Recommendations', publisher: 'NICE' },
      { label: 'NHS: osteoarthritis treatment', url: 'https://www.nhs.uk/conditions/osteoarthritis/treatment/', publisher: 'NHS' },
      { label: 'NHS: rheumatoid arthritis treatment', url: 'https://www.nhs.uk/conditions/rheumatoid-arthritis/treatment/', publisher: 'NHS' }
    ],
    reviewStatus: 'pending',
  },
  {
    id: 42,
    slug: 'what-benefits-can-you-get-for-arthritis',
    title: 'What Benefits Can You Get for Arthritis?',
    question: 'What benefits can you get for arthritis?',
    quickAnswer:
      "Arthritis can bring extra costs, and some people are entitled to financial support. This is general information, and entitlement depends on your circumstances, so check the current rules before you apply.",
    sections: [
      { heading: 'Extra costs', content: "Arthritis can bring extra costs, and some people are entitled to financial support. This is general information, and entitlement depends on your circumstances, so check the current rules before you apply." },
      { heading: 'Personal Independence Payment', content: "Personal Independence Payment, or PIP, can help with extra living costs if you have a long-term physical or mental health condition and difficulty with certain everyday tasks or with getting around. You can get it even if you are working or have savings. It has a daily living part and a mobility part. The assessment looks at whether you can do an activity safely, how long it takes, and whether you need help or equipment, and you must expect difficulty on more than half of the days over a 12-month period. PIP is for people of working age in England, Wales and Northern Ireland. In Scotland you apply for Adult Disability Payment instead." },
      { heading: 'Attendance Allowance', content: "Attendance Allowance helps with extra costs if you have a disability or health condition severe enough that you need someone to help look after you and you are State Pension age or older. You do not have to have a carer to claim. It does not cover mobility needs. In Scotland, Pension Age Disability Payment replaces it." },
      { heading: 'Carers and other help', content: "If someone cares for you, they may be able to claim Carer's Allowance. Citizens Advice and local advice services can help with forms. Our PIP evidence diary helps you keep a record of how arthritis affects you to use when you fill in a claim. Other practical help includes equipment from an occupational therapist, a Blue Badge if you meet the criteria, and local services. Ask your GP, practice or council what is available in your area." },
      { heading: 'Get medical advice', content: "This page is general information, not a diagnosis or a treatment plan. If your joints are painful, swollen or stiff and you are not sure why, speak to a GP or pharmacist. Your GP surgery or NHS 111 can tell you what to do if the problem is urgent." }
    ],
    relatedArticles: ['arthritis-disability-benefits-uk', 'is-arthritis-a-disability'],
    category: 'Support & Benefits',
    citations: [
      { label: 'GOV.UK: Personal Independence Payment (PIP)', url: 'https://www.gov.uk/pip', publisher: 'GOV.UK' },
      { label: 'GOV.UK: Attendance Allowance', url: 'https://www.gov.uk/attendance-allowance', publisher: 'GOV.UK' },
      { label: 'GOV.UK: Access to Work', url: 'https://www.gov.uk/access-to-work', publisher: 'GOV.UK' }
    ],
    reviewStatus: 'pending',
  },
  {
    id: 43,
    slug: 'do-i-need-surgery-for-arthritis',
    title: 'Do I Need Surgery for Arthritis?',
    question: 'Do I need surgery for arthritis?',
    quickAnswer:
      "Surgery is needed only for a small number of people. NICE says joint replacement can be considered for hip, knee or shoulder osteoarthritis when symptoms are substantially affecting quality of life and non-surgical treatment has not worked or is unsuitable.",
    sections: [
      { heading: 'Only a small number of people', content: "Surgery is needed only for a small number of people. NICE says joint replacement can be considered for hip, knee or shoulder osteoarthritis when symptoms are substantially affecting quality of life and non-surgical treatment has not worked or is unsuitable. It says you should not be excluded because of age, sex or gender, smoking, other health conditions, or overweight or obesity measured by BMI, though the risks can vary with these factors. NICE does not recommend arthroscopic washout or debridement for osteoarthritis." },
      { heading: 'What surgery cannot promise', content: "The NHS notes that surgery cannot be guaranteed to remove symptoms completely, and an artificial joint can last for up to 20 years before it may need replacing. Your surgeon will talk through the options and what recovery involves." },
      { heading: 'Other support first', content: "Physiotherapy can help you build strength, fitness and flexibility, and a physiotherapist can set an exercise plan you can follow at home. NICE says adults with rheumatoid arthritis should have access to specialist physiotherapy, and that supervised therapeutic exercise sessions can be considered for people with osteoarthritis. Occupational therapy helps with everyday tasks such as washing, dressing and cooking, and with protecting your joints at home and at work. An occupational therapist can suggest splints or devices that make things like opening jars or turning taps easier. NICE says adults with rheumatoid arthritis who have difficulty with everyday activities or hand function should have access to one. Podiatry can help with foot problems and may include insoles or therapeutic footwear." },
      { heading: 'Get medical advice', content: "This page is general information, not a diagnosis or a treatment plan. If your joints are painful, swollen or stiff and you are not sure why, speak to a GP or pharmacist. Your GP surgery or NHS 111 can tell you what to do if the problem is urgent." }
    ],
    relatedArticles: ['arthritis-medication-explained', 'arthritis-walking-aids'],
    category: 'Treatment',
    citations: [
      { label: 'NICE NG226: osteoarthritis in over 16s', url: 'https://www.nice.org.uk/guidance/ng226/chapter/Recommendations', publisher: 'NICE' },
      { label: 'NICE NG100: rheumatoid arthritis in adults', url: 'https://www.nice.org.uk/guidance/ng100/chapter/Recommendations', publisher: 'NICE' },
      { label: 'NHS: osteoarthritis treatment', url: 'https://www.nhs.uk/conditions/osteoarthritis/treatment/', publisher: 'NHS' },
      { label: 'NHS: rheumatoid arthritis treatment', url: 'https://www.nhs.uk/conditions/rheumatoid-arthritis/treatment/', publisher: 'NHS' },
      { label: 'NHS: arthritis', url: 'https://www.nhs.uk/conditions/arthritis/', publisher: 'NHS' }
    ],
    reviewStatus: 'pending',
  },
  {
    id: 44,
    slug: 'what-conditions-go-with-arthritis',
    title: 'What Other Conditions Go With Arthritis?',
    question: 'What other conditions go with arthritis?',
    quickAnswer:
      "Arthritis often sits alongside other health issues. Rheumatoid arthritis can lead to other problems, including carpal tunnel syndrome, inflammation in other parts of the body such as the lungs, heart and eyes, and a higher risk of heart attack and stroke.",
    sections: [
      { heading: 'Problems linked to rheumatoid arthritis', content: "Arthritis often sits alongside other health issues. Rheumatoid arthritis can lead to other problems, including carpal tunnel syndrome, inflammation in other parts of the body such as the lungs, heart and eyes, and a higher risk of heart attack and stroke. The NHS says keeping rheumatoid arthritis well controlled helps to reduce those risks. Ankylosing spondylitis is also linked with osteoporosis, spinal fractures and cardiovascular disease." },
      { heading: 'Bone health', content: "Osteoporosis, a condition that weakens the bones, is more common with some health conditions, including rheumatoid arthritis, and with steroid tablets. It often has no symptoms until a bone breaks after a minor fall or injury, so ask your GP about your bone health if you have these risks." },
      { heading: 'Fibromyalgia', content: "Fibromyalgia, a long-term condition that causes pain all over the body along with tiredness and poor sleep, can look similar to arthritis, and some people have both. It is treated differently, with a stress on exercise, talking therapies and sometimes medicines. If you have widespread pain rather than joint swelling, tell your GP." },
      { heading: 'Eye symptoms', content: "If you see eye pain, redness, sensitivity to light or blurred vision, NICE says this should be assessed by an eye specialist the same day. Do not wait." },
      { heading: 'Regular reviews', content: "Regular reviews are part of good care. NICE suggests that most people with osteoarthritis can be offered follow-up that they start themselves, and that anyone whose treatment is not working should seek follow-up. Adults with rheumatoid arthritis should be offered an annual review, including those who have reached their treatment target." },
      { heading: 'Get medical advice', content: "This page is general information, not a diagnosis or a treatment plan. If your joints are painful, swollen or stiff and you are not sure why, speak to a GP or pharmacist. Your GP surgery or NHS 111 can tell you what to do if the problem is urgent." }
    ],
    relatedArticles: ['what-is-rheumatoid-arthritis', 'arthritis-and-mental-health'],
    category: 'Conditions',
    citations: [
      { label: 'NHS: rheumatoid arthritis', url: 'https://www.nhs.uk/conditions/rheumatoid-arthritis/', publisher: 'NHS' },
      { label: 'NHS: ankylosing spondylitis', url: 'https://www.nhs.uk/conditions/ankylosing-spondylitis/', publisher: 'NHS' },
      { label: 'NHS: osteoporosis', url: 'https://www.nhs.uk/conditions/osteoporosis/', publisher: 'NHS' },
      { label: 'NHS: fibromyalgia', url: 'https://www.nhs.uk/conditions/fibromyalgia/', publisher: 'NHS' },
      { label: 'NICE NG65: spondyloarthritis', url: 'https://www.nice.org.uk/guidance/ng65/chapter/Recommendations', publisher: 'NICE' },
      { label: 'NICE NG226: osteoarthritis in over 16s', url: 'https://www.nice.org.uk/guidance/ng226/chapter/Recommendations', publisher: 'NICE' },
      { label: 'NICE NG100: rheumatoid arthritis in adults', url: 'https://www.nice.org.uk/guidance/ng100/chapter/Recommendations', publisher: 'NICE' }
    ],
    reviewStatus: 'pending',
  },
  {
    id: 45,
    slug: 'what-is-gout',
    title: 'What Is Gout?',
    question: 'What is gout?',
    quickAnswer:
      "Gout causes sudden, severe joint pain, often in the big toe, with hot, swollen, red skin over the joint. It is caused by too much uric acid in the blood, which can form crystals around a joint.",
    sections: [
      { heading: 'What it is', content: "Gout causes sudden, severe joint pain, often in the big toe, with hot, swollen, red skin over the joint. It is caused by too much uric acid in the blood, which can form crystals around a joint." },
      { heading: 'Why it happens', content: "Gout is caused by too much uric acid in the blood. You may be more likely to get it if you are overweight, drink alcohol, take certain medicines such as water tablets or some blood pressure medicines, or have conditions such as high blood pressure, kidney problems or diabetes. An attack can be triggered by illness with a high temperature, heavy drinking or a very large meal, dehydration, a joint injury, or certain medicines." },
      { heading: 'Treating a flare', content: "For gout, NICE says a flare can be treated with an NSAID, colchicine or a short course of steroid tablets, chosen to suit your health and preferences. To prevent attacks, urate-lowering medicine such as allopurinol or febuxostat may be offered, usually starting a few weeks after a flare has settled, with the dose increased gradually. NICE explains that this is typically a lifelong treatment and should be taken regularly even when you have no symptoms." },
      { heading: 'Get medical advice', content: "This page is general information, not a diagnosis or a treatment plan. If your joints are painful, swollen or stiff and you are not sure why, speak to a GP or pharmacist. Your GP surgery or NHS 111 can tell you what to do if the problem is urgent." }
    ],
    relatedArticles: ['arthritis-and-nutrition', 'what-is-osteoarthritis'],
    category: 'Condition Guides',
    citations: [
      { label: 'NHS: arthritis', url: 'https://www.nhs.uk/conditions/arthritis/', publisher: 'NHS' },
      { label: 'NHS: osteoarthritis', url: 'https://www.nhs.uk/conditions/osteoarthritis/', publisher: 'NHS' },
      { label: 'NHS: rheumatoid arthritis', url: 'https://www.nhs.uk/conditions/rheumatoid-arthritis/', publisher: 'NHS' },
      { label: 'NHS: gout', url: 'https://www.nhs.uk/conditions/gout/', publisher: 'NHS' },
      { label: 'NHS: psoriatic arthritis', url: 'https://www.nhs.uk/conditions/psoriatic-arthritis/', publisher: 'NHS' },
      { label: 'NHS: ankylosing spondylitis', url: 'https://www.nhs.uk/conditions/ankylosing-spondylitis/', publisher: 'NHS' },
      { label: 'NHS: rheumatoid arthritis causes', url: 'https://www.nhs.uk/conditions/rheumatoid-arthritis/causes/', publisher: 'NHS' },
      { label: 'NICE NG226: osteoarthritis in over 16s', url: 'https://www.nice.org.uk/guidance/ng226/chapter/Recommendations', publisher: 'NICE' },
      { label: 'NICE NG100: rheumatoid arthritis in adults', url: 'https://www.nice.org.uk/guidance/ng100/chapter/Recommendations', publisher: 'NICE' },
      { label: 'NICE NG219: gout', url: 'https://www.nice.org.uk/guidance/ng219/chapter/Recommendations', publisher: 'NICE' },
      { label: 'NICE NG65: spondyloarthritis', url: 'https://www.nice.org.uk/guidance/ng65/chapter/Recommendations', publisher: 'NICE' },
      { label: 'NHS: osteoarthritis treatment', url: 'https://www.nhs.uk/conditions/osteoarthritis/treatment/', publisher: 'NHS' },
      { label: 'NHS: rheumatoid arthritis treatment', url: 'https://www.nhs.uk/conditions/rheumatoid-arthritis/treatment/', publisher: 'NHS' }
    ],
    reviewStatus: 'pending',
  },
  {
    id: 46,
    slug: 'what-is-psoriatic-arthritis',
    title: 'What Is Psoriatic Arthritis?',
    question: 'What is psoriatic arthritis?',
    quickAnswer:
      "Psoriatic arthritis causes joint pain, swelling and stiffness, and may come with swollen fingers or toes, changes to the nails, and tiredness. Some people with the skin condition psoriasis go on to develop it, but you should see a GP about these joint symptoms even if you do not have psoriasis.",
    sections: [
      { heading: 'What it is', content: "Psoriatic arthritis causes joint pain, swelling and stiffness, and may come with swollen fingers or toes, changes to the nails, and tiredness. Some people with the skin condition psoriasis go on to develop it, but you should see a GP about these joint symptoms even if you do not have psoriasis." },
      { heading: 'Why it happens', content: "Psoriatic arthritis, like psoriasis, is caused by the immune system attacking healthy tissue, and it is not clear why only some people with psoriasis develop it. For ankylosing spondylitis the cause is not known, although there is thought to be a link with a gene variant called HLA-B27." },
      { heading: 'Treatment', content: "For psoriatic arthritis, NSAIDs can help mild symptoms, steroid injections can ease a painful joint, and DMARDs or biological treatments are used for moderate to severe symptoms. For axial spondyloarthritis, NICE says an NSAID at the lowest effective dose is the first option for pain, with biological treatment considered when needed." },
      { heading: 'Get medical advice', content: "This page is general information, not a diagnosis or a treatment plan. If your joints are painful, swollen or stiff and you are not sure why, speak to a GP or pharmacist. Your GP surgery or NHS 111 can tell you what to do if the problem is urgent." }
    ],
    relatedArticles: ['what-is-rheumatoid-arthritis', 'osteoarthritis-vs-rheumatoid-arthritis'],
    category: 'Condition Guides',
    citations: [
      { label: 'NHS: arthritis', url: 'https://www.nhs.uk/conditions/arthritis/', publisher: 'NHS' },
      { label: 'NHS: osteoarthritis', url: 'https://www.nhs.uk/conditions/osteoarthritis/', publisher: 'NHS' },
      { label: 'NHS: rheumatoid arthritis', url: 'https://www.nhs.uk/conditions/rheumatoid-arthritis/', publisher: 'NHS' },
      { label: 'NHS: gout', url: 'https://www.nhs.uk/conditions/gout/', publisher: 'NHS' },
      { label: 'NHS: psoriatic arthritis', url: 'https://www.nhs.uk/conditions/psoriatic-arthritis/', publisher: 'NHS' },
      { label: 'NHS: ankylosing spondylitis', url: 'https://www.nhs.uk/conditions/ankylosing-spondylitis/', publisher: 'NHS' },
      { label: 'NHS: rheumatoid arthritis causes', url: 'https://www.nhs.uk/conditions/rheumatoid-arthritis/causes/', publisher: 'NHS' },
      { label: 'NICE NG226: osteoarthritis in over 16s', url: 'https://www.nice.org.uk/guidance/ng226/chapter/Recommendations', publisher: 'NICE' },
      { label: 'NICE NG100: rheumatoid arthritis in adults', url: 'https://www.nice.org.uk/guidance/ng100/chapter/Recommendations', publisher: 'NICE' },
      { label: 'NICE NG219: gout', url: 'https://www.nice.org.uk/guidance/ng219/chapter/Recommendations', publisher: 'NICE' },
      { label: 'NICE NG65: spondyloarthritis', url: 'https://www.nice.org.uk/guidance/ng65/chapter/Recommendations', publisher: 'NICE' },
      { label: 'NHS: osteoarthritis treatment', url: 'https://www.nhs.uk/conditions/osteoarthritis/treatment/', publisher: 'NHS' },
      { label: 'NHS: rheumatoid arthritis treatment', url: 'https://www.nhs.uk/conditions/rheumatoid-arthritis/treatment/', publisher: 'NHS' }
    ],
    reviewStatus: 'pending',
  },
  {
    id: 47,
    slug: 'how-do-i-plan-for-an-arthritis-flare',
    title: 'How Do I Plan for an Arthritis Flare?',
    question: 'How do I plan for an arthritis flare?',
    quickAnswer:
      "A flare, sometimes called a flare-up, is a temporary worsening of symptoms. NICE describes it as pain, swelling and stiffness that are worse than normal, may affect sleep, activity, function and wellbeing, and may lead to a change in treatment for at least 24 hours.",
    sections: [
      { heading: 'What a flare is', content: "A flare, sometimes called a flare-up, is a temporary worsening of symptoms. NICE describes it as pain, swelling and stiffness that are worse than normal, may affect sleep, activity, function and wellbeing, and may lead to a change in treatment for at least 24 hours. The NHS says a flare can last several days, and in rheumatoid arthritis it can be hard to predict." },
      { heading: 'Flares in different types of arthritis', content: "Flares can happen with every type of arthritis. In gout, an attack usually lasts 1 to 2 weeks if left untreated, and starting your prescribed medicine as soon as an attack begins matters. In rheumatoid arthritis, good treatment can reduce the number of flares. NICE says adults with rheumatoid arthritis should have rapid access to specialist care for flares and clear information about when and how to get it. For spondyloarthritis, NICE says to consider developing a flare management plan tailored to you." },
      { heading: 'Writing a flare plan', content: "A flare plan written down in advance helps when you are in pain and tired. It can list what helps you (pacing, rest, a pack, taking your usual medicine on time), who to contact and how, and which signs mean urgent help is needed. Share the plan with someone close to you." },
      { heading: 'Staying active and when to get help', content: "Keep gently moving through a flare if you can, and reduce the amount rather than stopping completely. Tell your team if flares are becoming more frequent, last longer, or are not settling, as your treatment may need a review. Seek urgent advice if a single joint becomes suddenly hot, red and very painful, or if you feel unwell or feverish." },
      { heading: 'Tracking patterns', content: "Some people find tracking symptoms useful to spot patterns, such as links with activity, stress, or missed medicines. A simple diary is enough. You can print our flare tools and take them to appointments." },
      { heading: 'Get medical advice', content: "This page is general information, not a diagnosis or a treatment plan. If your joints are painful, swollen or stiff and you are not sure why, speak to a GP or pharmacist. Your GP surgery or NHS 111 can tell you what to do if the problem is urgent." }
    ],
    relatedArticles: ['arthritis-pain-management', 'when-to-see-a-rheumatologist'],
    category: 'Symptom Management',
    citations: [
      { label: 'NICE NG226: osteoarthritis in over 16s', url: 'https://www.nice.org.uk/guidance/ng226/chapter/Recommendations', publisher: 'NICE' },
      { label: 'NICE NG100: rheumatoid arthritis in adults', url: 'https://www.nice.org.uk/guidance/ng100/chapter/Recommendations', publisher: 'NICE' },
      { label: 'NICE NG65: spondyloarthritis', url: 'https://www.nice.org.uk/guidance/ng65/chapter/Recommendations', publisher: 'NICE' },
      { label: 'NICE NG193: chronic pain', url: 'https://www.nice.org.uk/guidance/ng193/chapter/Recommendations', publisher: 'NICE' },
      { label: 'NHS: arthritis', url: 'https://www.nhs.uk/conditions/arthritis/', publisher: 'NHS' },
      { label: 'NHS: rheumatoid arthritis', url: 'https://www.nhs.uk/conditions/rheumatoid-arthritis/', publisher: 'NHS' },
      { label: 'NHS: gout', url: 'https://www.nhs.uk/conditions/gout/', publisher: 'NHS' }
    ],
    reviewStatus: 'pending',
  },
  {
    id: 48,
    slug: 'what-do-physiotherapists-and-occupational-therapists-do-for-arthritis',
    title: 'What Do Physiotherapists and Occupational Therapists Do for Arthritis?',
    seoTitle: 'Physiotherapy & Occupational Therapy for Arthritis',
    metaDescription: 'Physiotherapy builds strength, fitness and flexibility with a home exercise plan. Occupational therapy helps with everyday tasks and joint protection.',
    question: 'What do physiotherapists and occupational therapists do for arthritis?',
    quickAnswer:
      "Physiotherapy can help you build strength, fitness and flexibility, and a physiotherapist can set an exercise plan you can follow at home. NICE says adults with rheumatoid arthritis should have access to specialist physiotherapy, and that supervised therapeutic exercise sessions can be considered for people with osteoarthritis.",
    sections: [
      { heading: 'Physiotherapy', content: "Physiotherapy can help you build strength, fitness and flexibility, and a physiotherapist can set an exercise plan you can follow at home. NICE says adults with rheumatoid arthritis should have access to specialist physiotherapy, and that supervised therapeutic exercise sessions can be considered for people with osteoarthritis." },
      { heading: 'Occupational therapy', content: "Occupational therapy helps with everyday tasks such as washing, dressing and cooking, and with protecting your joints at home and at work. An occupational therapist can suggest splints or devices that make things like opening jars or turning taps easier. NICE says adults with rheumatoid arthritis who have difficulty with everyday activities or hand function should have access to one. Podiatry can help with foot problems and may include insoles or therapeutic footwear." },
      { heading: 'Walking aids', content: "For osteoarthritis, NICE says walking aids such as a stick can be considered for lower limb joints. It does not routinely recommend insoles, braces, tape or splints unless there is joint instability or abnormal loading, exercise alone is not working or suitable, and the aid is likely to improve movement and function. The NHS advises holding a walking stick on the opposite side from the sore leg." },
      { heading: 'Hand exercises in rheumatoid arthritis', content: "For rheumatoid arthritis, NICE says a tailored strengthening and stretching hand exercise programme can be considered when you have hand or wrist pain and you are either not on drug treatment or have been on a stable regimen for at least 3 months, delivered by a practitioner trained in this area." },
      { heading: 'Self-referral to MSK services', content: "In many areas you can refer yourself to NHS community musculoskeletal (MSK) services for physiotherapy and similar help without seeing a GP first. Check what your local area offers." },
      { heading: 'Get medical advice', content: "This page is general information, not a diagnosis or a treatment plan. If your joints are painful, swollen or stiff and you are not sure why, speak to a GP or pharmacist. Your GP surgery or NHS 111 can tell you what to do if the problem is urgent." }
    ],
    relatedArticles: ['best-exercises-arthritis', 'arthritis-walking-aids'],
    category: 'Treatment',
    citations: [
      { label: 'NICE NG226: osteoarthritis in over 16s', url: 'https://www.nice.org.uk/guidance/ng226/chapter/Recommendations', publisher: 'NICE' },
      { label: 'NICE NG100: rheumatoid arthritis in adults', url: 'https://www.nice.org.uk/guidance/ng100/chapter/Recommendations', publisher: 'NICE' },
      { label: 'NHS: osteoarthritis treatment', url: 'https://www.nhs.uk/conditions/osteoarthritis/treatment/', publisher: 'NHS' },
      { label: 'NHS: rheumatoid arthritis treatment', url: 'https://www.nhs.uk/conditions/rheumatoid-arthritis/treatment/', publisher: 'NHS' },
      { label: 'NHS: arthritis', url: 'https://www.nhs.uk/conditions/arthritis/', publisher: 'NHS' },
      { label: 'NICE NG65: spondyloarthritis', url: 'https://www.nice.org.uk/guidance/ng65/chapter/Recommendations', publisher: 'NICE' },
      { label: 'NHS: rheumatoid arthritis diagnosis', url: 'https://www.nhs.uk/conditions/rheumatoid-arthritis/diagnosis/', publisher: 'NHS' },
      { label: 'NHS: gout', url: 'https://www.nhs.uk/conditions/gout/', publisher: 'NHS' }
    ],
    reviewStatus: 'pending',
  },
  {
    id: 49,
    slug: 'what-is-ankylosing-spondylitis',
    title: 'What Is Ankylosing Spondylitis?',
    question: 'What is ankylosing spondylitis?',
    quickAnswer:
      "Ankylosing spondylitis is a type of axial spondyloarthritis. It mainly causes back pain and stiffness that lasts longer than ordinary backache,.",
    sections: [
      { heading: 'What it is', content: "Ankylosing spondylitis is a type of axial spondyloarthritis. It mainly causes back pain and stiffness that lasts longer than ordinary backache. A similar condition, non-radiographic axial spondyloarthritis, has the same symptoms but changes in the spine cannot be seen on an X-ray." },
      { heading: 'Symptoms', content: "Back pain and stiffness are usual, along with pain where tendons join bone, and extreme tiredness. The back pain and stiffness last longer than ordinary backache." },
      { heading: 'What causes it', content: "For ankylosing spondylitis the cause is not known, although there is thought to be a link with a gene variant called HLA-B27." },
      { heading: 'Get medical advice', content: "This page is general information, not a diagnosis or a treatment plan. If your joints are painful, swollen or stiff and you are not sure why, speak to a GP or pharmacist. Your GP surgery or NHS 111 can tell you what to do if the problem is urgent." }
    ],
    relatedArticles: ['osteoarthritis-vs-rheumatoid-arthritis', 'when-to-see-a-rheumatologist'],
    category: 'Condition Guides',
    citations: [
      { label: 'NHS: arthritis', url: 'https://www.nhs.uk/conditions/arthritis/', publisher: 'NHS' },
      { label: 'NHS: osteoarthritis', url: 'https://www.nhs.uk/conditions/osteoarthritis/', publisher: 'NHS' },
      { label: 'NHS: rheumatoid arthritis', url: 'https://www.nhs.uk/conditions/rheumatoid-arthritis/', publisher: 'NHS' },
      { label: 'NHS: gout', url: 'https://www.nhs.uk/conditions/gout/', publisher: 'NHS' },
      { label: 'NHS: psoriatic arthritis', url: 'https://www.nhs.uk/conditions/psoriatic-arthritis/', publisher: 'NHS' },
      { label: 'NHS: ankylosing spondylitis', url: 'https://www.nhs.uk/conditions/ankylosing-spondylitis/', publisher: 'NHS' },
      { label: 'NHS: rheumatoid arthritis causes', url: 'https://www.nhs.uk/conditions/rheumatoid-arthritis/causes/', publisher: 'NHS' }
    ],
    reviewStatus: 'pending',
  },
  {
    id: 50,
    slug: 'do-you-need-an-xray-to-diagnose-arthritis',
    title: 'Do You Need an X-ray to Diagnose Arthritis?',
    question: 'Do you need an X-ray to diagnose arthritis?',
    quickAnswer:
      "For osteoarthritis, NICE says it should be diagnosed from your symptoms and an examination, without imaging, if you are 45 or over, have joint pain that is related to activity, and have either no morning stiffness or stiffness that lasts no longer than 30 minutes. NICE advises against routine imaging unless there are unusual features that suggest something else.",
    sections: [
      { heading: 'Osteoarthritis', content: "For osteoarthritis, NICE says it should be diagnosed from your symptoms and an examination, without imaging, if you are 45 or over, have joint pain that is related to activity, and have either no morning stiffness or stiffness that lasts no longer than 30 minutes. NICE advises against routine imaging unless there are unusual features that suggest something else. Those features include a recent injury, long-lasting morning stiffness, rapid worsening or deformity, a hot swollen joint, or concerns about infection or cancer." },
      { heading: 'Rheumatoid arthritis', content: "Rheumatoid arthritis can be harder to pin down because many conditions cause joint stiffness and inflammation, and no single blood test proves or rules it out. NICE says adults with suspected persistent joint swelling of unknown cause should be referred for a specialist opinion, and urgently if the small joints of the hands or feet are affected, more than one joint is affected, or there has been a delay of three months or more between symptoms starting and seeking advice. Blood tests can include rheumatoid factor and anti-CCP antibodies, along with inflammation markers, and X-rays of the hands and feet may be used. Do not be put off by a normal blood result. NICE says referral should not wait for tests." },
      { heading: 'The first assessment', content: "A healthcare professional will ask about your symptoms and medical history and examine your joints. The tests depend on what they suspect. They can include blood tests, an X-ray or ultrasound scan, and sometimes a sample of fluid taken from a joint with a thin needle, which helps to confirm gout." },
      { heading: 'Get medical advice', content: "This page is general information, not a diagnosis or a treatment plan. If your joints are painful, swollen or stiff and you are not sure why, speak to a GP or pharmacist. Your GP surgery or NHS 111 can tell you what to do if the problem is urgent." }
    ],
    relatedArticles: ['how-is-arthritis-diagnosed', 'when-to-see-a-rheumatologist'],
    category: 'Diagnosis & Specialist Care',
    citations: [
      { label: 'NICE NG226: osteoarthritis in over 16s', url: 'https://www.nice.org.uk/guidance/ng226/chapter/Recommendations', publisher: 'NICE' },
      { label: 'NICE NG100: rheumatoid arthritis in adults', url: 'https://www.nice.org.uk/guidance/ng100/chapter/Recommendations', publisher: 'NICE' },
      { label: 'NICE NG65: spondyloarthritis', url: 'https://www.nice.org.uk/guidance/ng65/chapter/Recommendations', publisher: 'NICE' },
      { label: 'NHS: arthritis', url: 'https://www.nhs.uk/conditions/arthritis/', publisher: 'NHS' },
      { label: 'NHS: rheumatoid arthritis diagnosis', url: 'https://www.nhs.uk/conditions/rheumatoid-arthritis/diagnosis/', publisher: 'NHS' },
      { label: 'NHS: gout', url: 'https://www.nhs.uk/conditions/gout/', publisher: 'NHS' }
    ],
    reviewStatus: 'pending',
  },
];
