import { describe, expect, it, vi } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import FlarePlanBuilder from "../FlarePlanBuilder";
import {
  EMPTY_FLARE_ANSWERS,
  FLARE_BUILDER_URL,
  FLARE_EMBED_SNIPPET,
  FLARE_HEAT_COLD_SAFETY,
  FLARE_QUESTIONS,
  FLARE_RED_FLAGS,
  HELPS_OPTIONS,
} from "@/data/tools/flarePlanBuilder";
import { FLARE_HOT_JOINT_ADVICE } from "@/data/resources/flareActionPlanContent";

const stripComments = (source: string) =>
  source.replace(/\/\*[\s\S]*?\*\//g, "").replace(/^\s*\/\/.*$/gm, "");

const componentSource = stripComments(
  readFileSync(resolve(process.cwd(), "src/components/tools/FlarePlanBuilder.tsx"), "utf8"),
);
const pageSource = stripComments(
  readFileSync(resolve(process.cwd(), "src/pages/tools/FlarePlanBuilderPage.tsx"), "utf8"),
);
const dataSource = stripComments(
  readFileSync(resolve(process.cwd(), "src/data/tools/flarePlanBuilder.ts"), "utf8"),
);

const renderBuilder = () =>
  render(
    <MemoryRouter>
      <FlarePlanBuilder />
    </MemoryRouter>,
  );

const clickButton = (name: RegExp | string) =>
  fireEvent.click(screen.getByRole("button", { name }));

describe("Flare-Plan Builder content safety", () => {
  it("asks exactly the 8 drafted questions, in order", () => {
    expect(FLARE_QUESTIONS).toHaveLength(8);
    expect(FLARE_QUESTIONS.map((q) => q.id)).toEqual([
      "arthritisType",
      "joints",
      "flareSigns",
      "helps",
      "medicines",
      "contacts",
      "pacing",
      "timescale",
    ]);
  });

  it("never suggests a medicine, dose or product anywhere in the builder copy", () => {
    const copy = JSON.stringify(FLARE_QUESTIONS) + JSON.stringify(HELPS_OPTIONS);
    // Medicine/product names must not appear in questions, options or guidance.
    // "Steroid" is allowed only inside the Q5 warning "Never stop steroid
    // tablets suddenly unless a clinician tells you to" — a warning, not a
    // suggestion. Methotrexate/biologics appear only in the Part 5 red-flag
    // safety text ("signs of infection while taking ..."), never as advice.
    for (const word of [
      "paracetamol",
      "ibuprofen",
      "naproxen",
      "diclofenac",
      "methotrexate",
      "prednisolone",
      "celecoxib",
      "etoricoxib",
      "codeine",
      "tramadol",
      "morphine",
      "biologic",
    ]) {
      expect(copy.toLowerCase()).not.toContain(word);
    }
    expect(copy).toContain("Never stop steroid tablets suddenly");
    expect(copy.match(/steroid/gi)?.length).toBe(1);
  });

  it("suggests no timescale for managing a flare at home and no default value", () => {
    expect(EMPTY_FLARE_ANSWERS.timescale).toBe("");
    const q8 = FLARE_QUESTIONS[7];
    expect(q8.help).toContain("Ask your clinician what that timescale should be for you");
    expect(q8.help).not.toMatch(/\b\d+\s*days\b/);
    expect(componentSource).toContain("The tool does not suggest a number of days");
  });

  it("prints the flare-specific heat/cold figures and keeps the safety line", () => {
    const warmth = HELPS_OPTIONS.find((o) => o.value === "warmth");
    const cold = HELPS_OPTIONS.find((o) => o.value === "cold");
    expect(warmth?.guidance).toContain("15 to 20 minutes");
    expect(cold?.guidance).toContain("10 to 15 minutes");
    // Safety line must match the reviewed Option A split exactly, not the
    // pain-relief guide's general "up to about 20 minutes" wording.
    expect(FLARE_HEAT_COLD_SAFETY).toContain("warmth for around 15 to 20 minutes");
    expect(FLARE_HEAT_COLD_SAFETY).toContain("cold for around 10 to 15 minutes");
    expect(FLARE_HEAT_COLD_SAFETY).not.toContain("up to about 20 minutes");
  });

  it("prints the red flags in full, unchanged from the existing plan", () => {
    expect(FLARE_RED_FLAGS).toHaveLength(7);
    const infection = FLARE_RED_FLAGS[0];
    expect(infection.action).toContain(FLARE_HOT_JOINT_ADVICE);
    expect(infection.action).toContain("Do not wait for a fever.");
    expect(FLARE_RED_FLAGS.map((f) => f.action).join(" ")).toContain("Call 999");
    expect(FLARE_RED_FLAGS.map((f) => f.sign).join(" ")).toContain(
      "Back pain with new neurological warning signs",
    );
  });

  it("keeps answers in the browser only — no storage, no network, no identity fields", () => {
    expect(componentSource).not.toContain("localStorage");
    expect(componentSource).not.toContain("sessionStorage");
    expect(componentSource).not.toContain("fetch(");
    expect(componentSource).not.toContain("XMLHttpRequest");
    expect(componentSource).not.toContain("navigator.sendBeacon");
    expect(componentSource).not.toMatch(/email|NHS number|date of birth/i);
    expect(dataSource).toContain("never sent to a server");
  });

  it("carries the recorded clinical review on the page and in its schema", () => {
    expect(pageSource).not.toContain('reviewStatus="pending"');
    expect(pageSource).not.toContain("awaiting clinical review");
    expect(pageSource).toContain('lastReviewed="2026-12-12"');
    expect(pageSource).toContain("Louis Maxwell, Band 8 Advanced Physiotherapy Practitioner, HCPC PH128483");
    expect(pageSource).toContain("reviewedBy");
    expect(componentSource).toContain("Clinically reviewed by Louis Maxwell");
  });

  it("embeds with a titled iframe, the canonical URL and a normal credit link", () => {
    expect(FLARE_EMBED_SNIPPET).toContain("<iframe");
    expect(FLARE_EMBED_SNIPPET).toContain('title="My Flare Plan');
    expect(FLARE_EMBED_SNIPPET).toContain(FLARE_BUILDER_URL);
    expect(FLARE_EMBED_SNIPPET).toContain("Living With Arthritis</a>");
    expect(FLARE_EMBED_SNIPPET).not.toContain('rel="sponsored"');
    expect(FLARE_EMBED_SNIPPET).not.toMatch(/Living With Arthritis UK/);
  });

  it("links out to the exercise guide instead of prescribing exercises", () => {
    expect(componentSource).toContain("/guides/exercise");
    expect(componentSource).toContain("the builder does not prescribe exercises");
    expect(componentSource).not.toMatch(/repetitions|sets of \d|do \d+ times/i);
  });
});

describe("Flare-Plan Builder flow", () => {
  it("walks all 8 questions and prints the plan with the user's answers and the red flags", () => {
    const fetchSpy = vi.spyOn(globalThis, "fetch").mockImplementation(() =>
      Promise.resolve(new Response("{}", { status: 200 })),
    );
    renderBuilder();

    clickButton(/Start my flare plan/i);
    // Q1
    fireEvent.click(screen.getByRole("radio", { name: "Osteoarthritis" }));
    clickButton("Continue");
    // Q2
    fireEvent.click(screen.getByRole("checkbox", { name: "Knees" }));
    clickButton("Continue");
    // Q3
    fireEvent.click(screen.getByRole("checkbox", { name: "More stiffness" }));
    clickButton("Continue");
    // Q4
    fireEvent.click(screen.getByRole("checkbox", { name: /Warmth/ }));
    clickButton("Continue");
    // Q5 — left blank, as the draft requires it may be. The warning appears
    // twice on this step: once in the question help and once in the amber box.
    expect(
      screen.getAllByText(/Only fill this in with your GP, pharmacist or rheumatology team/i),
    ).toHaveLength(2);
    clickButton("Continue");
    // Q6 — left blank
    clickButton("Continue");
    // Q7
    fireEvent.click(screen.getByRole("checkbox", { name: /Break big jobs into smaller pieces/ }));
    clickButton("Continue");
    // Q8
    fireEvent.change(screen.getByLabelText(/Ask your GP or rheumatology team what timescale/i), {
      target: { value: "My nurse said to call if it has not settled in 5 days" },
    });
    clickButton(/See my flare plan/i);

    const plan = screen.getByLabelText("My flare plan — printable");
    expect(plan.textContent).toContain("Osteoarthritis");
    expect(plan.textContent).toContain("Knees");
    expect(plan.textContent).toContain("More stiffness");
    expect(plan.textContent).toContain("15 to 20 minutes");
    expect(plan.textContent).toContain("Break big jobs into smaller pieces");
    expect(plan.textContent).toContain("My nurse said to call if it has not settled in 5 days");
    // Red flags printed in full
    expect(plan.textContent).toContain("Do not wait for a fever.");
    expect(plan.textContent).toContain("Call 999");
    expect(plan.textContent).toContain("Part 5: Red flags");
    expect(plan.textContent).toContain("Part 7: Flare tracking table");
    // No medicine or dose was suggested anywhere in the plan. (Methotrexate,
    // biologics and the steroid emergency card appear only in the Part 5
    // red-flag safety wording and the Part 1 card question — never as advice.)
    for (const word of [
      "paracetamol",
      "ibuprofen",
      "naproxen",
      "diclofenac",
      "prednisolone",
      "celecoxib",
      "etoricoxib",
      "codeine",
      "tramadol",
      "morphine",
    ]) {
      expect(plan.textContent?.toLowerCase()).not.toContain(word);
    }
    expect(fetchSpy).not.toHaveBeenCalled();
    fetchSpy.mockRestore();
  });

  it("does not steal focus on initial mount, but focuses each new step heading", () => {
    renderBuilder();
    const introHeading = screen.getByRole("heading", { name: /make your free, printable/i });
    expect(introHeading).not.toHaveFocus();
    expect(document.activeElement).toBe(document.body);

    clickButton(/Start my flare plan/i);
    expect(screen.getByRole("heading", { name: /what type of arthritis/i })).toHaveFocus();
  });

  it("shows the privacy statement on the intro screen", () => {
    renderBuilder();
    expect(screen.getByText(/never sent to a server/i)).toBeTruthy();
    expect(screen.getByText(/Close this tab and they are gone/i)).toBeTruthy();
  });
});
