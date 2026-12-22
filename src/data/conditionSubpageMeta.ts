// Single source for /conditions/:slug/:subpage titles and meta descriptions.
// Used by ConditionSubpagePage.tsx (client head) and
// scripts/generate-condition-head-data.ts (crawler head) so the two match.
// Titles are written to fit 60 characters for every condition name, so they
// are never clipped with "…"; SeoHead adds "| Living With Arthritis" only
// when it still fits.
import type { SubpageSlug } from "./conditionSubpages";

export const CONDITION_TITLE_MAX = 60;
export const CONDITION_DESCRIPTION_MAX = 155;

function firstThatFits(options: string[], max: number): string {
  return options.find((o) => o.length <= max) ?? options[options.length - 1];
}

/**
 * Per-route editorial overrides for zero-click CTR wins (Dec 2026).
 * Keyed `${conditionSlug}/${subpage}`. Must stay in sync with the matching
 * ROUTE_TITLE_OVERRIDES entries in routeTitleOverrides.ts so the crawler head
 * and client head agree.
 */
const SUBPAGE_META_OVERRIDES: Record<string, { title: string; description: string }> = {
  "foot-and-ankle-arthritis/treatment": {
    title: "Foot & Ankle Arthritis Treatment: NHS & Self-Care",
    description:
      "How foot & ankle arthritis is treated in the UK: NHS care, common medicines, pain relief and self-care. Educational only; your clinician decides treatment.",
  },
  "foot-and-ankle-arthritis/exercises": {
    title: "Foot & Ankle Arthritis Exercises: Safe Routines",
    description:
      "Safe exercises for foot & ankle arthritis: movements to try, what to ease off and how to build a weekly routine. Check with your GP or physio if unsure.",
  },
  "rheumatoid-arthritis/symptoms": {
    title: "Rheumatoid Arthritis Symptoms: Early Signs & Tests (2026)",
    description:
      "Rheumatoid arthritis symptoms: early joint signs, morning stiffness and fatigue, plus how GPs diagnose and when to seek help. NICE and NHS based.",
  },
  "lupus/symptoms": {
    title: "Lupus Symptoms: Early Warning Signs & When to Get Help",
    description:
      "Lupus symptoms explained: joint pain, fatigue, skin rashes and early warning signs, plus when to seek help. Plain-English UK guide based on NHS advice.",
  },
  "polymyalgia-rheumatica/symptoms": {
    title: "Polymyalgia Rheumatica Symptoms: Early Signs & Treatment",
    description:
      "Polymyalgia rheumatica (PMR) symptoms: morning stiffness in shoulders and hips, early signs and when to see a GP. UK guidance based on NHS advice.",
  },
  "hip-arthritis/symptoms": {
    title: "Hip Arthritis Symptoms: Groin Pain, Stiffness & Next Steps",
    description:
      "Hip arthritis symptoms: groin and thigh pain, morning stiffness, limping and trouble with socks and shoes, plus when to see a GP. NHS and NICE based.",
  },
  "knee-arthritis/symptoms": {
    title: "Knee Arthritis Symptoms: Pain, Stiffness & When to See GP",
    description:
      "Knee arthritis symptoms: pain on walking, swelling, morning stiffness and giving way, plus when to see your GP. Plain-English guide based on NHS advice.",
  },
  // Diet-subpages decision pack Option A (approved 14 Dec 2026): unique
  // titles/descriptions for the differentiated and light-touch pages.
  "reactive-arthritis/exercises": {
    title: "Reactive Arthritis Exercises: Pacing, Heel & Foot Care",
    description:
      "Gentle movement for reactive arthritis recovery: pacing a swollen joint, heel and Achilles care, and when to seek urgent assessment. UK guidance.",
  },
  "reactive-arthritis/diet": {
    title: "Diet for Reactive Arthritis: Eating During Recovery",
    description:
      "Diet for reactive arthritis: eating during recovery after a gut or urinary trigger, NSAIDs with food, and when gut symptoms need a doctor.",
  },
  "ankylosing-spondylitis/symptoms": {
    title: "Ankylosing Spondylitis Symptoms: Night Pain & Stiffness",
    description:
      "Ankylosing spondylitis symptoms: back pain that eases with movement, morning stiffness, night waking, and eye or heel signs to tell your GP about.",
  },
  "ankylosing-spondylitis/diet": {
    title: "Diet for Ankylosing Spondylitis: Bones & Balanced Eating",
    description:
      "Diet for ankylosing spondylitis: balanced eating, calcium and vitamin D for bone health, weight, alcohol and supplement evidence notes. UK guidance.",
  },
  "knee-arthritis/diet": {
    title: "Diet for Knee Arthritis: Weight, Food & Joint Load",
    description:
      "Diet for knee arthritis: balanced eating, weight support and joint load, plus foods to favour and limit alongside an exercise plan. UK guidance.",
  },
  "fibromyalgia/treatment": {
    title: "Fibromyalgia Treatment: Pacing, Sleep & Self-Care Guide",
    description:
      "Fibromyalgia treatment in the UK: graded exercise, pacing, sleep support, talking therapies and medicines discussed with your GP. Educational only.",
  },
  "gout/diet": {
    title: "Diet for Gout: Food, Hydration & Alcohol Advice (UK)",
    description:
      "Diet for gout: foods and drinks to limit, hydration and alcohol advice, and why diet sits alongside urate-lowering treatment. UK guidance.",
  },
};

export function conditionSubpageTitle(name: string, subpage: SubpageSlug): string {
  const options: Record<SubpageSlug, string[]> = {
    symptoms: [
      `${name} Symptoms: Early Signs and When to See a GP`,
      `${name} Symptoms and When to See a GP`,
    ],
    treatment: [
      `${name} Treatment: NHS Options, Medicines and Self-Care`,
      `${name} Treatment: NHS Options and Self-Care`,
    ],
    exercises: [
      `Best Exercises for ${name}: Safe Routines (UK)`,
      `Exercises for ${name}: Safe Routines to Try`,
    ],
    diet: [
      `Diet for ${name}: Foods to Eat and Limit (UK Guide)`,
      `Diet for ${name}: Foods to Eat and Limit`,
    ],
  };
  return firstThatFits(options[subpage], CONDITION_TITLE_MAX);
}

export function conditionSubpageDescription(name: string, subpage: SubpageSlug): string {
  const lc = name.toLowerCase();
  const descriptions: Record<SubpageSlug, string> = {
    symptoms: `Early signs of ${lc}, common symptoms and when to see your GP. Plain-English UK guidance based on NHS and NICE advice. Not a diagnosis.`,
    treatment: `How ${lc} is treated in the UK: NHS care, common medicines, pain relief and self-care. Educational only; your clinician decides treatment.`,
    exercises: `Safe exercises for ${lc}: movements to try, what to ease off and how to build a weekly routine. Check with your GP or physio if unsure.`,
    diet: `What to favour and limit with ${lc}: anti-inflammatory eating ideas and evidence notes. General UK guidance, not a personal meal plan.`,
  };
  return descriptions[subpage];
}

/** Override-aware title: pass the condition slug so editorial overrides apply. */
export function conditionSubpageTitleFor(conditionSlug: string, name: string, subpage: SubpageSlug): string {
  return SUBPAGE_META_OVERRIDES[`${conditionSlug}/${subpage}`]?.title ?? conditionSubpageTitle(name, subpage);
}

/** Override-aware description: pass the condition slug so editorial overrides apply. */
export function conditionSubpageDescriptionFor(conditionSlug: string, name: string, subpage: SubpageSlug): string {
  return SUBPAGE_META_OVERRIDES[`${conditionSlug}/${subpage}`]?.description ?? conditionSubpageDescription(name, subpage);
}
