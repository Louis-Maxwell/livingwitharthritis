import { Link } from "react-router-dom";
import {
  conditionBySlug,
  jointLabel,
  type ConditionEntry,
  type JointSlug,
} from "@/data/exerciseConditionRecommendations";
import merges from "@/data/exerciseConditionMerges.json";

const EXERCISE_LABEL: Record<string, string> = {
  swimming: "swimming",
  yoga: "yoga",
  cycling: "cycling",
  walking: "walking",
  "tai-chi": "tai chi",
  pilates: "pilates",
  stretching: "stretching",
  "strength-training": "strength training",
};

/**
 * 30 Dec 2026: Google crawled 92 of the 96 /exercises/<joint>/for/<condition>
 * pages and indexed four, so the unindexed combinations were merged into this
 * joint's keeper page. Their one genuinely condition-specific part, how
 * movement helps that condition and what to change before starting, lives
 * here instead of on a near-duplicate page.
 */
export default function ExerciseConditionNotes({ joint }: { joint: JointSlug }) {
  const merge = (merges.joints as Record<string, { keeper: string; merged: string[] }>)[joint];
  if (!merge) return null;

  const entries: ConditionEntry[] = [];
  for (const slug of merge.merged) {
    const condition = conditionBySlug.get(slug);
    if (condition) entries.push(condition);
  }

  if (!entries.length) return null;
  const jointName = jointLabel[joint].toLowerCase();

  return (
    <section aria-labelledby={`${joint}-condition-notes`} className="space-y-4">
      <h2 id={`${joint}-condition-notes`} className="font-display text-2xl md:text-3xl font-bold">
        {jointLabel[joint]} exercises when you have another condition
      </h2>
      <p className="text-base md:text-lg leading-relaxed">
        Arthritis is rarely the only thing going on. These notes cover how movement helps each
        condition, what to change before you start, and which {jointName} exercises suit it best.
        They are general guidance, not a personal programme.
      </p>
      <div className="space-y-6">
        {entries.map((condition) => {
          const exercises = condition.safeExercises
            .slice(0, 3)
            .map((exercise) => ({
              slug: exercise,
              label: EXERCISE_LABEL[exercise] ?? exercise,
            }));
          return (
            <div key={condition.slug} className="rounded-xl border border-border p-5">
              <h3 className="font-semibold text-foreground mb-2">
                {jointLabel[joint]} exercises with {condition.name.toLowerCase()}
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-2">{condition.whyMovementHelps}</p>
              <p className="text-muted-foreground leading-relaxed mb-2">
                <strong className="text-foreground">Before you start:</strong> {condition.modifications}
              </p>
              <p className="text-muted-foreground leading-relaxed">
                <strong className="text-foreground">Exercises that usually suit it:</strong>{" "}
                {exercises.map((exercise, index) => (
                  <span key={exercise.slug}>
                    {index > 0 ? ", " : ""}
                    <Link
                      className="underline underline-offset-4 hover:no-underline"
                      to={`/exercises/${exercise.slug}-for-${joint}-arthritis`}
                    >
                      {exercise.label}
                    </Link>
                  </span>
                ))}
                .
              </p>
              {condition.hasConditionPage && (
                <p className="mt-2 text-sm">
                  <Link
                    className="underline underline-offset-4 hover:no-underline"
                    to={`/conditions/${condition.slug}`}
                  >
                    Read the full {condition.name.toLowerCase()} guide
                  </Link>
                </p>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
