import { describe, expect, it } from "vitest";
import approved from "@/data/approvedKneeExerciseCopy.json";
import { headDataFor } from "../../../scripts/inject-canonicals.mjs";

const canonicalKnee = "/exercises/knee/for/knee-arthritis";

describe("Reviewed knee osteoarthritis exercise follow-up", () => {
  it("uses only the reviewed FAQ and retains the canonical knee exercise destination", () => {
    expect(approved.kneeGuide).toEqual({
      path: canonicalKnee,
      label: "See knee exercises for knee osteoarthritis.",
    });
    expect(approved.faq).toEqual({
      q: "Can exercise cure knee osteoarthritis?",
      a: "No. There is no cure for knee osteoarthritis. Tailored therapeutic exercise can help reduce pain and improve how well the knee works. A physiotherapist can help you find exercises that suit your needs.",
    });
    expect(Object.keys(approved.related).sort()).toEqual(["ankle", "back", "hand", "hip", "shoulder"]);
    expect(approved.relatedPageLabel).toBe("General exercise");
    expect(approved.relatedNoteHeading).toBe("Knee exercise note: separate from these examples");
  });

  it.each(Object.entries(approved.related))("does not advertise the %s examples as knee treatment in static HTML", (joint, copy) => {
    const data = headDataFor(`/exercises/${joint}/for/knee-arthritis`);
    expect(data.title).toBe(copy.title);
    expect(data.description).toBe(copy.intro);
    expect(data.answer).toBe(copy.intro);
    expect(data.noindex).toBe(false);
  });

  it("leaves the main knee title and other condition metadata unchanged", () => {
    expect(headDataFor(canonicalKnee).title).toBe("Knee Exercises for Knee Arthritis");
    expect(headDataFor("/exercises/shoulder/for/fibromyalgia").title).toBe("Shoulder Exercises for Fibromyalgia");
  });
});
