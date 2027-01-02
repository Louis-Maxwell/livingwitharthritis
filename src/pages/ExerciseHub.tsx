import { Link } from "react-router-dom";
import ApprovedArthritisHub from "@/pages/ApprovedArthritisHub";
import {
  conditions,
  jointLabel,
  jointSlugs,
} from "@/data/exerciseConditionRecommendations";
import merges from "@/data/exerciseConditionMerges.json";
import ExerciseConditionNotes from "@/components/exercises/ExerciseConditionNotes";

const RELATED = [
  ["/exercises/ankle-arthritis-exercises", "Ankle arthritis exercises"],
  ["/exercises/neck-arthritis-exercises", "Neck arthritis exercises"],
  ["/exercises/swimming-for-ankle-arthritis", "Swimming for ankle arthritis"],
  ["/exercises/swimming-for-back-arthritis", "Swimming for back arthritis"],
  ["/exercises/walking-for-back-arthritis", "Walking for back arthritis"],
  ["/exercises/yoga-for-ankle-arthritis", "Yoga for ankle arthritis"],
];

/**
 * 30 Dec 2026: the 92 /exercises/<joint>/for/<condition> pages Google
 * crawled but never indexed were merged into each joint's keeper page, which
 * now carries the condition-specific notes. The hub points at those keepers
 * instead of linking 96 near-duplicate URLs, and keeps direct links to the
 * four combinations Google does index.
 */
const KEEPER_LABEL: Record<string, { to: string; label: string }> = {
  knee: { to: "/guides/knee-exercises-for-osteoarthritis", label: "Knee exercises guide" },
  hip: { to: "/conditions/hip-arthritis", label: "Hip arthritis guide" },
  shoulder: { to: "/conditions/shoulder-arthritis", label: "Shoulder arthritis guide" },
  hand: { to: "/conditions/hand-arthritis", label: "Hand arthritis guide" },
  ankle: { to: "/exercises/ankle-arthritis-exercises", label: "Ankle arthritis exercises" },
};

const INDEXED_GUIDES = [
  ["/exercises/knee/for/osteoarthritis", "Knee exercises for osteoarthritis"],
  ["/exercises/knee/for/rheumatoid-arthritis", "Knee exercises for rheumatoid arthritis"],
  ["/exercises/knee/for/ankylosing-spondylitis", "Knee exercises for ankylosing spondylitis"],
  ["/exercises/hip/for/polymyalgia-rheumatica", "Hip exercises for polymyalgia rheumatica"],
];

function ExercisesByJointAndCondition() {
  return (
    <section aria-labelledby="exercises-by-joint-and-condition" className="space-y-4">
      <h2
        id="exercises-by-joint-and-condition"
        className="font-display text-2xl md:text-3xl font-bold"
      >
        Exercises by joint and condition
      </h2>
      <p className="text-base md:text-lg leading-relaxed">
        Each joint guide now covers every condition in one place: how movement helps that
        condition, what to change before you start, and which exercises suit it. Start with the
        joint you need.
      </p>
      <ul className="space-y-3">
        {jointSlugs.map((joint) => {
          const keeper = KEEPER_LABEL[joint];
          const merge = (merges.joints as Record<string, { merged: string[] }>)[joint];
          const conditionNames = (merge?.merged ?? [])
            .map((slug) => conditions.find((condition) => condition.slug === slug)?.name)
            .filter(Boolean);
          return (
            <li key={joint} className="rounded-xl border border-border p-5">
              <h3 className="font-semibold mb-1">
                {keeper ? (
                  <Link
                    className="underline underline-offset-4 hover:no-underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
                    to={keeper.to}
                  >
                    {keeper.label}
                  </Link>
                ) : (
                  <span>Back exercises (on this page)</span>
                )}
              </h3>
              <p className="text-sm text-muted-foreground">
                Covers {jointLabel[joint].toLowerCase()} exercise guidance for{" "}
                {conditionNames.length ? conditionNames.join(", ").toLowerCase() : "each condition"}.
              </p>
            </li>
          );
        })}
      </ul>
      <p className="text-sm text-muted-foreground">
        Separate in-depth guides:{" "}
        {INDEXED_GUIDES.map(([to, label], index) => (
          <span key={to}>
            {index > 0 ? " · " : ""}
            <Link className="underline underline-offset-4 hover:no-underline" to={to}>
              {label}
            </Link>
          </span>
        ))}
        .
      </p>
    </section>
  );
}

export default function Page() {
  return (
    <ApprovedArthritisHub path="/exercises">
      <ExercisesByJointAndCondition />
      <ExerciseConditionNotes joint="back" />
      <nav aria-label="More joint exercise guides" className="space-y-4">
        <h2 className="font-display text-2xl md:text-3xl font-bold">
          Guides for the ankle, back and neck
        </h2>
        <ul className="list-disc pl-5 space-y-1">
          {RELATED.map(([to, label]) => (
            <li key={to}>
              <Link
                className="underline underline-offset-4 hover:no-underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
                to={to}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </ApprovedArthritisHub>
  );
}
