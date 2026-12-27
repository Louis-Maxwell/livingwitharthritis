// Single source of truth for the /exercises/:joint/for/:condition FAQ copy.
// Imported by the React page and by the static first-response builder so the
// visible page and the crawler/no-JS HTML cannot drift apart.
import type { ConditionEntry } from "./exerciseConditionRecommendations";

export interface KneeCopy {
  related: Record<string, { title?: string; intro?: string }>;
  faq: { q: string; a: string };
}

export function buildExerciseConditionFaqs(
  jointName: string,
  cond: ConditionEntry,
  kneeCopy?: KneeCopy,
): Array<{ q: string; a: string }> {
  const jn = jointName.toLowerCase();
  const isGout = cond.slug === "gout";
  const kneeFaq = kneeCopy?.faq ?? {
    q: `Can exercise cure ${cond.name.toLowerCase()} in the ${jn}?`,
    a: `No — exercise cannot reverse the underlying disease process, but it is the most effective non-surgical management for ${cond.name.toLowerCase()} and can significantly reduce pain, improve function and delay the need for stronger medical interventions.`,
  };
  return [
    {
      q: `What are the best ${jn} exercises for ${cond.name.toLowerCase()}?`,
      a: `The best ${jn} exercises for ${cond.name.toLowerCase()} are low-impact, physiotherapist-aligned movements that build strength and mobility without provoking inflammation — typically a combination of gentle range-of-motion, isometric holds and graded strengthening, performed 3–4 times per week.`,
    },
    {
      q: `How long until ${jn} exercises reduce ${cond.shortName} pain?`,
      a: isGout
        ? "There is no set timetable. Gentle activity between gout attacks can help you stay active, but exercise does not treat the pain of an acute gout attack."
        : `Most people notice reduced stiffness within 2–3 weeks of consistent practice. Meaningful pain reduction usually appears at 6–8 weeks, with the full benefit of a structured programme seen at 12 weeks.`,
    },
    cond.slug === "knee-arthritis" ? kneeFaq : {
      q: `Can exercise cure ${cond.name.toLowerCase()} in the ${jn}?`,
      a: `No — exercise cannot reverse the underlying disease process, but it is the most effective non-surgical management for ${cond.name.toLowerCase()}, and it can reduce pain, improve function and delay the need for stronger medical interventions.`,
    },
    {
      q: `Should I modify these ${jn} exercises during a flare?`,
      a: isGout
        ? "Do not exercise the affected joint during a gout attack. Rest and raise the limb and follow the flare treatment plan you agreed with your healthcare team. If you develop sudden severe pain in one joint, especially if it is hot, swollen, has changed colour or is hard to move, ask for an urgent GP appointment or get help from NHS 111. Do not wait for a fever."
        : `Yes. During an active flare, reduce intensity to pain-free range-of-motion only. ${cond.modifications}`,
    },
  ];
}
