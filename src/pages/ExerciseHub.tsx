import { Link } from "react-router-dom";
import ApprovedArthritisHub from "@/pages/ApprovedArthritisHub";
import {
  conditions,
  jointLabel,
  jointSlugs,
} from "@/data/exerciseConditionRecommendations";

const RELATED = [
  ["/exercises/ankle-arthritis-exercises", "Ankle arthritis exercises"],
  ["/exercises/neck-arthritis-exercises", "Neck arthritis exercises"],
  ["/exercises/swimming-for-ankle-arthritis", "Swimming for ankle arthritis"],
  ["/exercises/swimming-for-back-arthritis", "Swimming for back arthritis"],
  ["/exercises/walking-for-back-arthritis", "Walking for back arthritis"],
  ["/exercises/yoga-for-ankle-arthritis", "Yoga for ankle arthritis"],
];

/**
 * Visible parity with the static hub document: the raw HTML for /exercises
 * links every /exercises/<joint>/for/<condition> guide (6 joints × 16
 * conditions), so the rendered hub links the same set, grouped by joint
 * behind native <details> disclosures rather than one long list.
 */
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
        Choose a joint to see the exercise guides matched to each condition.
        Every guide explains which movements to try, how to adapt them, and
        when to rest instead.
      </p>
      <div className="space-y-3">
        {jointSlugs.map((joint) => (
          <details key={joint} className="rounded-xl border border-border p-5">
            <summary className="font-semibold cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">
              {jointLabel[joint]} exercises by condition ({conditions.length} guides)
            </summary>
            <ul className="mt-4 grid gap-x-6 gap-y-2 sm:grid-cols-2">
              {conditions.map((condition) => (
                <li key={condition.slug}>
                  <Link
                    className="underline underline-offset-4 hover:no-underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
                    to={`/exercises/${joint}/for/${condition.slug}`}
                  >
                    {jointLabel[joint]} exercises for {condition.name}
                  </Link>
                </li>
              ))}
            </ul>
          </details>
        ))}
      </div>
    </section>
  );
}

export default function Page() {
  return (
    <ApprovedArthritisHub path="/exercises">
      <ExercisesByJointAndCondition />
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
