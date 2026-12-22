/**
 * Single source of truth for every /guides/* pillar page.
 * Used by the Related Guides + Next Read blocks at the bottom
 * of each guide to drive onward navigation and lift pages/session.
 */

export type GuideCluster =
  | "medication"
  | "msk"
  | "lifestyle"
  | "support"
  | "surgery"
  | "condition";

export interface GuideEntry {
  path: string;
  title: string;
  description: string;
  cluster: GuideCluster;
}

export const GUIDE_REGISTRY: GuideEntry[] = [
  // Medication
  {
    path: "/guides/steroids-for-arthritis",
    title: "Steroids for arthritis",
    description: "How corticosteroids work, dosing patterns and side-effect risks.",
    cluster: "medication",
  },
  {
    path: "/guides/azathioprine-for-arthritis",
    title: "Azathioprine for arthritis",
    description: "DMARD use in inflammatory arthritis — monitoring and safety.",
    cluster: "medication",
  },
  {
    path: "/guides/febuxostat-for-gout",
    title: "Febuxostat for gout",
    description: "Urate-lowering therapy compared with allopurinol.",
    cluster: "medication",
  },
  {
    path: "/guides/painkillers-and-nsaids",
    title: "Painkillers & NSAIDs",
    description: "Choosing between paracetamol, NSAIDs and topical options.",
    cluster: "medication",
  },
  {
    path: "/guides/arthritis-pain-relief",
    title: "Arthritis pain relief",
    description: "Layered pain-management strategies that actually work.",
    cluster: "medication",
  },

  {
    path: "/conditions/arthritis",
    title: "What is arthritis?",
    description: "Types, symptoms, diagnosis and treatment — start with the main arthritis overview.",
    cluster: "condition",
  },
  {
    path: "/guides/understanding-pain",
    title: "Understanding pain",
    description: "Pain types explained — inflammatory, mechanical, neuropathic and more — plus questions for your GP.",
    cluster: "condition",
  },
  {
    path: "/guides/what-causes-joint-pain",
    title: "What causes joint pain?",
    description: "Common causes of joint pain, how to ease it at home and when to see a GP or get urgent help, based on NHS advice.",
    cluster: "condition",
  },
  {
    path: "/guides/can-arthritis-be-prevented",
    title: "Can arthritis be prevented?",
    description: "What lowers your risk of osteoarthritis, rheumatoid arthritis and gout, and how to stop arthritis getting worse.",
    cluster: "condition",
  },
  {
    path: "/guides/causes-of-joint-pain-over-50",
    title: "Causes of joint pain over 50",
    description: "Osteoarthritis, polymyalgia rheumatica, gout and more, and when to see a GP, based on NHS advice.",
    cluster: "condition",
  },

  // MSK / movement
  {
    path: "/guides/exercise",
    title: "Exercise with arthritis",
    description: "Strength, mobility and aerobic programming for stiff joints.",
    cluster: "msk",
  },
  {
    path: "/guides/can-exercise-make-osteoarthritis-worse",
    title: "Can exercise make OA worse?",
    description: "What the evidence says about load, pain flares and progression.",
    cluster: "msk",
  },
  {
    path: "/guides/hip-exercises-for-osteoarthritis",
    title: "Hip exercises for osteoarthritis",
    description: "A safe, physio-aligned hip OA routine with warm-up, strength work and progression.",
    cluster: "msk",
  },
  {
    path: "/guides/hand-exercises-arthritis",
    title: "Hand exercises for arthritis",
    description: "Gentle hand and finger exercises for arthritis: a home routine, a flare plan and when to get help.",
    cluster: "msk",
  },
  {
    path: "/guides/hip-exercises-arthritis",
    title: "Hip exercises for arthritis",
    description: "Gentle hip exercises to do at home: strengthening and mobility moves, safe progression and walking aids.",
    cluster: "msk",
  },
  {
    path: "/guides/knee-exercises-for-osteoarthritis",
    title: "Free knee exercises for osteoarthritis UK",
    description: "NICE-aligned 8-move home routine for knee OA — warm-up, weekly plan, 4/10 pain rule and red flags.",
    cluster: "msk",
  },
  {
    path: "/guides/shoulder-pain-relief",
    title: "Shoulder pain relief",
    description: "Causes, fast-relief measures and a staged mobility-then-strength shoulder routine.",
    cluster: "msk",
  },
  {
    path: "/guides/musculoskeletal-health",
    title: "Musculoskeletal health",
    description: "Whole-body MSK fundamentals across the lifespan.",
    cluster: "msk",
  },
  {
    path: "/guides/sarcopenia-muscle-loss",
    title: "Sarcopenia & muscle loss",
    description: "Reversing age-related muscle decline with protein and resistance.",
    cluster: "msk",
  },
  {
    path: "/guides/bone-density-osteoporosis",
    title: "Bone density & osteoporosis",
    description: "Protecting bone strength alongside arthritic joint care.",
    cluster: "msk",
  },
  {
    path: "/guides/fall-prevention-older-adults",
    title: "Fall prevention",
    description: "Balance, footwear and home checks that prevent fractures.",
    cluster: "msk",
  },
  {
    path: "/guides/preventative-msk-health",
    title: "Preventative MSK health",
    description: "Habits that delay or avoid osteoarthritis progression.",
    cluster: "msk",
  },

  // Lifestyle
  {
    path: "/guides/diet",
    title: "Diet & nutrition",
    description: "Mediterranean-style eating and anti-inflammatory foods.",
    cluster: "lifestyle",
  },

  // Support / navigation
  {
    path: "/guides/newly-diagnosed",
    title: "Newly diagnosed",
    description: "The first 90 days — what to ask, expect and prioritise.",
    cluster: "support",
  },
  {
    path: "/guides/newly-diagnosed-rheumatoid-arthritis",
    title: "Newly diagnosed with rheumatoid arthritis",
    description: "First steps, the treatment NICE recommends and who can help after a rheumatoid arthritis diagnosis.",
    cluster: "support",
  },
  {
    path: "/guides/arthritis-diagnosis-guide",
    title: "Arthritis diagnosis guide",
    description: "How arthritis is diagnosed in the UK: the GP appointment, referral to rheumatology, blood tests and scans explained, and typical timescales.",
    cluster: "support",
  },
  {
    path: "/guides/first-rheumatology-appointment",
    title: "Your first rheumatology appointment",
    description: "How to prepare: what to track and photograph, what to take, the questions to ask and what happens on the day.",
    cluster: "support",
  },
  {
    path: "/guides/frailty-and-arthritis",
    title: "Frailty and arthritis",
    description: "What frailty is and NHS advice on strength, balance and preventing falls when you have arthritis.",
    cluster: "support",
  },
  {
    path: "/guides/uk-arthritis-helplines-and-support",
    title: "UK arthritis helplines compared",
    description: "Arthritis UK, NRAS, Living With Arthritis, Carers UK, Citizens Advice and Age UK: numbers, hours and who to call.",
    cluster: "support",
  },
  {
    path: "/guides/carer-support-arthritis-uk",
    title: "Support for carers",
    description: "Carer's Allowance, Carer Support Payment in Scotland, Carer's Credit, carer's assessments and carer's leave.",
    cluster: "support",
  },
  {
    path: "/guides/home-exercises-for-arthritis",
    title: "Chair exercises at home for arthritis",
    description: "Gentle NHS sitting and strength routines you can do at home, with repetitions and when to speak to a GP.",
    cluster: "msk",
  },
  {
    path: "/guides/osteoarthritis-exercise-older-adults",
    title: "Exercise for older adults with osteoarthritis",
    description: "NHS activity targets for adults aged 65 and over and how to start gently with osteoarthritis.",
    cluster: "msk",
  },
  {
    path: "/guides/frailty-management-hub",
    title: "Frailty management",
    description: "A coordinated plan for older adults living with frailty.",
    cluster: "support",
  },
  {
    path: "/guides/disability-support",
    title: "Disability support",
    description: "Aids, adaptations and rights when arthritis is disabling.",
    cluster: "support",
  },
  {
    path: "/guides/benefits-pip",
    title: "Benefits & PIP",
    description: "Personal Independence Payment for people with arthritis.",
    cluster: "support",
  },
  {
    path: "/guides/pip-assessment-arthritis",
    title: "How the PIP assessment works",
    description: "The 12 activities, how points add up, the 'reliably' test and how to explain arthritis that comes and goes.",
    cluster: "support",
  },
  {
    path: "/guides/pip-resources-compared",
    title: "PIP help compared",
    description: "The main sources of free PIP guidance compared: Living With Arthritis, Citizens Advice, Arthritis UK, Turn2us and Disability Rights UK.",
    cluster: "support",
  },
  {
    path: "/guides/self-management-arthritis",
    title: "Self-management for arthritis",
    description: "Keeping active, pacing, pain, weight, sleep and flare plans: the day-to-day techniques that help alongside treatment.",
    cluster: "lifestyle",
  },
  {
    path: "/guides/caring-for-someone-with-arthritis",
    title: "Caring for someone with arthritis",
    description: "Who to contact as a carer in the UK: benefits, carer's assessments, medical questions and peer support.",
    cluster: "support",
  },
  {
    path: "/guides/arthritis-peer-support",
    title: "Arthritis peer support",
    description: "Finding and joining peer support groups for joint pain: local groups, online communities and our Connect Groups.",
    cluster: "support",
  },
  {
    path: "/guides/supporting-someone-with-arthritis",
    title: "Supporting someone with arthritis",
    description: "Practical help for carers at home: pain relief, flares, medicines, moving around safely and who to call.",
    cluster: "support",
  },
  {
    path: "/guides/free-arthritis-resources-uk",
    title: "Free arthritis resources UK",
    description: "Free Living With Arthritis guides, home physio routines, PIP diary and flare tools — charity 1218461.",
    cluster: "support",
  },
  {
    path: "/guides/uk-arthritis",
    title: "Arthritis guide for the UK",
    description: "Pathways, services and the realities of UK care.",
    cluster: "support",
  },
  {
    path: "/guides/health-services",
    title: "Health services",
    description: "GP, rheumatology and physiotherapy — how to navigate them.",
    cluster: "support",
  },
  {
    path: "/guides/insurance-coverage",
    title: "Insurance coverage",
    description: "What private and travel insurance cover for arthritis.",
    cluster: "support",
  },
  {
    path: "/guides/work-with-arthritis",
    title: "Working with arthritis",
    description: "Adjustments, sick pay and protecting your career.",
    cluster: "support",
  },
  {
    path: "/guides/travel-with-arthritis",
    title: "Travel with arthritis",
    description: "Flights, medications and pacing on the move.",
    cluster: "support",
  },

  // Surgery
  {
    path: "/guides/knee-replacement-surgery",
    title: "Knee replacement surgery",
    description: "Eligibility, recovery timeline and outcomes.",
    cluster: "surgery",
  },
];

const CLUSTER_LABEL: Record<GuideCluster, string> = {
  medication: "Medication",
  msk: "Movement",
  lifestyle: "Lifestyle",
  support: "Support",
  surgery: "Surgery",
  condition: "Condition",
};

export function clusterLabel(cluster: GuideCluster): string {
  return CLUSTER_LABEL[cluster];
}

export function getRelatedGuides(currentPath: string, limit = 3): GuideEntry[] {
  const current = GUIDE_REGISTRY.find((g) => g.path === currentPath);
  const others = GUIDE_REGISTRY.filter((g) => g.path !== currentPath);

  if (!current) return others.slice(0, limit);

  const sameCluster = others.filter((g) => g.cluster === current.cluster);
  const otherCluster = others.filter((g) => g.cluster !== current.cluster);

  return [...sameCluster, ...otherCluster].slice(0, limit);
}
