import { useEffect, useRef, useState, type RefObject } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  CONTACT_FIELDS,
  EMPTY_FLARE_ANSWERS,
  FLARE_AFTER_FLARE_TEXT,
  FLARE_BUILDER_URL,
  FLARE_HEAT_COLD_SAFETY,
  FLARE_INTRO_TEXT,
  FLARE_MOVEMENT_TEXT,
  FLARE_PRIVACY_TEXT,
  FLARE_QUESTIONS,
  FLARE_RED_FLAGS,
  FLARE_RED_FLAGS_CHECK_FIRST,
  FLARE_URGENT_CARE_TEXT,
  FLARE_URGENT_CHECK_BOX,
  HELPS_OPTIONS,
  MEDICINE_COLUMNS,
  type FlareBuilderQuestion,
  type FlareMedicineRow,
  type FlarePlanAnswers,
} from "@/data/tools/flarePlanBuilder";

const TOTAL_STEPS = FLARE_QUESTIONS.length;
const TODAY = new Date().toLocaleDateString("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
});

function toggle(values: string[], value: string): string[] {
  return values.includes(value)
    ? values.filter((v) => v !== value)
    : [...values, value];
}

function optionLabel(question: FlareBuilderQuestion, value: string): string {
  return question.options?.find((o) => o.value === value)?.label ?? value;
}

function valueOrBlank(value: string): string {
  return value.trim() ? value : "—";
}

/**
 * My Flare Plan builder.
 *
 * Privacy: answers live only in React state in this browser tab. The
 * component makes no network requests, writes nothing to localStorage or
 * sessionStorage, and asks for no name, email, date of birth, NHS number
 * or health record. Closing the tab discards the answers.
 */
export default function FlarePlanBuilder() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<FlarePlanAnswers>(EMPTY_FLARE_ANSWERS);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const previousStepRef = useRef(step);

  // Move focus to the new step heading when the user advances or goes
  // back, but never steal focus on initial mount — the page heading and
  // skip link must keep their place for keyboard/screen-reader users
  // arriving on the page.
  useEffect(() => {
    if (previousStepRef.current === step) return;
    previousStepRef.current = step;
    headingRef.current?.focus();
  }, [step]);

  const question = step >= 1 && step <= TOTAL_STEPS ? FLARE_QUESTIONS[step - 1] : null;
  const isPlan = step === TOTAL_STEPS + 1;

  const set = <K extends keyof FlarePlanAnswers>(key: K, value: FlarePlanAnswers[K]) =>
    setAnswers((prev) => ({ ...prev, [key]: value }));

  const setMedicine = (row: number, field: keyof FlareMedicineRow, value: string) =>
    setAnswers((prev) => ({
      ...prev,
      medicines: prev.medicines.map((m, i) => (i === row ? { ...m, [field]: value } : m)),
    }));

  const setContact = (id: string, value: string) =>
    setAnswers((prev) => ({ ...prev, contacts: { ...prev.contacts, [id]: value } }));

  const goNext = () => setStep((s) => Math.min(s + 1, TOTAL_STEPS + 1));
  const goBack = () => setStep((s) => Math.max(s - 1, 0));

  const printPlan = () => {
    if (typeof window !== "undefined") window.print();
  };

  const arthritisTypeLabel =
    answers.arthritisType === "other"
      ? answers.arthritisTypeOther || "Another type"
      : answers.arthritisType === "not-sure"
        ? "Not sure yet / no diagnosis yet"
        : optionLabel(FLARE_QUESTIONS[0], answers.arthritisType) || "—";
  const jointsLabel = [
    ...answers.joints.map((v) => optionLabel(FLARE_QUESTIONS[1], v)),
    answers.jointsOther,
  ]
    .filter(Boolean)
    .join(", ");
  const flareSignsLabel = [
    ...answers.flareSigns.map((v) => optionLabel(FLARE_QUESTIONS[2], v)),
    answers.flareSignsOther,
  ]
    .filter(Boolean)
    .join(", ");
  const helpsChosen = answers.helps.map((v) => optionLabel(FLARE_QUESTIONS[3], v));
  const pacingChosen = answers.pacing.map((v) => optionLabel(FLARE_QUESTIONS[6], v));

  return (
    <div>
      {/* Wizard — hidden when printing; only the plan prints. */}
      <section aria-label="Flare plan builder" className="no-print">
        <div className="mb-6">
          <p className="text-sm font-medium text-muted-foreground" aria-live="polite">
            {step === 0
              ? "Before you start"
              : isPlan
                ? "Your flare plan — ready to print"
                : `Question ${step} of ${TOTAL_STEPS}`}
          </p>
          {step > 0 && !isPlan && (
            <progress
              className="mt-2 h-2 w-full"
              value={step}
              max={TOTAL_STEPS}
              aria-label={`Question ${step} of ${TOTAL_STEPS}`}
            >
              {step} of {TOTAL_STEPS}
            </progress>
          )}
        </div>

        {step === 0 && (
          <div>
            <h2
              ref={headingRef}
              tabIndex={-1}
              className="font-display text-2xl font-bold text-foreground rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              My Flare Plan — make your free, printable arthritis flare plan
            </h2>
            <p className="mt-4 text-foreground/85 leading-relaxed">{FLARE_INTRO_TEXT}</p>
            <p className="mt-4 text-foreground/85 leading-relaxed">
              This is general information, not a diagnosis or a personal treatment
              plan. The details in your plan — especially medicines — should come
              from your own GP, rheumatology team, pharmacist or physiotherapist.
              If you are not sure what is safe for you, ask a pharmacist today.
            </p>
            <p className="mt-4 rounded-lg border border-border/40 bg-muted/30 px-4 py-3 text-sm text-foreground/85">
              {FLARE_PRIVACY_TEXT}
            </p>
            <p className="mt-4 text-sm text-muted-foreground">
              Do not delay seeking care because of this website. Call 999 for a
              life-threatening emergency.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button type="button" onClick={goNext} className="min-h-11 px-6">
                Start my flare plan
              </Button>
              <Button type="button" variant="outline" asChild className="min-h-11 px-6">
                <Link to="/resources/flare-action-plan">
                  I would rather print the blank plan
                </Link>
              </Button>
            </div>
          </div>
        )}

        {question && (
          <QuestionStep
            key={question.id}
            question={question}
            step={step}
            answers={answers}
            set={set}
            setMedicine={setMedicine}
            setContact={setContact}
            headingRef={headingRef}
            onBack={goBack}
            onNext={goNext}
          />
        )}

        {isPlan && (
          <div>
            <h2
              ref={headingRef}
              tabIndex={-1}
              className="font-display text-2xl font-bold text-foreground rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              Your flare plan is ready
            </h2>
            <p className="mt-4 text-foreground/85 leading-relaxed">
              Check it below, then print it or save it as a PDF from the print
              window. Review this plan after each flare and at least once a year,
              or whenever your medicines change.
            </p>
            <fieldset className="mt-6 rounded-xl border border-border/50 p-4 md:p-5">
              <legend className="px-2 text-sm font-semibold text-foreground">
                About me (optional — printed on your plan)
              </legend>
              <p className="text-sm text-muted-foreground">
                These details come from the blank printable plan. Fill in only
                what you want on the printed copy.
              </p>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div>
                  <Label htmlFor="about-name">Name</Label>
                  <Input
                    id="about-name"
                    value={answers.name}
                    onChange={(e) => set("name", e.target.value)}
                    className="mt-1 min-h-11"
                    autoComplete="off"
                  />
                </div>
                <div>
                  <Label htmlFor="about-steroid-card">
                    Do I carry a steroid emergency card?
                  </Label>
                  <Input
                    id="about-steroid-card"
                    value={answers.steroidCard}
                    onChange={(e) => set("steroidCard", e.target.value)}
                    placeholder="Yes / No"
                    className="mt-1 min-h-11"
                    autoComplete="off"
                  />
                </div>
                <div>
                  <Label htmlFor="about-conditions">Other health conditions</Label>
                  <Input
                    id="about-conditions"
                    value={answers.otherConditions}
                    onChange={(e) => set("otherConditions", e.target.value)}
                    className="mt-1 min-h-11"
                    autoComplete="off"
                  />
                </div>
                <div>
                  <Label htmlFor="about-allergies">Allergies to medicines</Label>
                  <Input
                    id="about-allergies"
                    value={answers.allergies}
                    onChange={(e) => set("allergies", e.target.value)}
                    className="mt-1 min-h-11"
                    autoComplete="off"
                  />
                </div>
                <div>
                  <Label htmlFor="about-regular-medicines">
                    Regular medicines (name and dose)
                  </Label>
                  <Input
                    id="about-regular-medicines"
                    value={answers.regularMedicines}
                    onChange={(e) => set("regularMedicines", e.target.value)}
                    className="mt-1 min-h-11"
                    autoComplete="off"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="about-pain-score">Pain score most days (0–10)</Label>
                    <Input
                      id="about-pain-score"
                      inputMode="numeric"
                      value={answers.painScore}
                      onChange={(e) => set("painScore", e.target.value)}
                      className="mt-1 min-h-11"
                      autoComplete="off"
                    />
                  </div>
                  <div>
                    <Label htmlFor="about-stiffness">Morning stiffness (minutes)</Label>
                    <Input
                      id="about-stiffness"
                      inputMode="numeric"
                      value={answers.stiffnessMinutes}
                      onChange={(e) => set("stiffnessMinutes", e.target.value)}
                      className="mt-1 min-h-11"
                      autoComplete="off"
                    />
                  </div>
                </div>
              </div>
            </fieldset>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button type="button" onClick={printPlan} className="min-h-11 px-6">
                Print / save as PDF
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setAnswers(EMPTY_FLARE_ANSWERS);
                  setStep(0);
                }}
                className="min-h-11 px-6"
              >
                Start again
              </Button>
              <Button type="button" variant="outline" onClick={goBack} className="min-h-11 px-6">
                Back to the last question
              </Button>
            </div>
          </div>
        )}
      </section>

      {/* Printable plan — the only thing that prints. */}
      {isPlan && (
        <article
          id="flare-plan-print"
          aria-label="My flare plan — printable"
          className="mt-10 rounded-xl border border-border/50 bg-card p-6 text-sm leading-relaxed md:p-8 print:mt-0 print:border-0 print:p-0"
        >
          <header>
            <h2 className="font-display text-2xl font-extrabold text-foreground">
              My Flare Plan — Living With Arthritis
            </h2>
            <p className="mt-2 text-foreground/85">
              Free, printable flare plan. Educational information only — not a
              diagnosis or a personal treatment plan.
            </p>
            <p className="mt-1 text-foreground/85">
              Made on {TODAY}. Review this plan after each flare and at least once
              a year, or whenever your medicines change.
            </p>
            <p className="mt-1 text-foreground/85">
              Based on the Living With Arthritis flare action plan and pain-relief
              guide (NICE NG226, NG100). Clinically reviewed by Louis Maxwell,
              Band 8 Advanced Physiotherapy Practitioner (HCPC PH128483), on
              12 December 2026.
            </p>
          </header>

          <section aria-labelledby="flare-plan-part-1" className="mt-8">
            <h3 id="flare-plan-part-1" className="font-display text-lg font-bold text-foreground">
              Part 1: About me and my arthritis
            </h3>
            <table className="mt-3 w-full border-collapse text-sm">
              <tbody>
                {[
                  ["Name", answers.name],
                  ["Type of arthritis (as diagnosed)", arthritisTypeLabel],
                  ["Joints usually affected", jointsLabel || "—"],
                  ["Other health conditions", answers.otherConditions],
                  ["Allergies to medicines", answers.allergies],
                  ["Regular medicines (name and dose)", answers.regularMedicines],
                  ["Do I carry a steroid emergency card? (yes / no)", answers.steroidCard],
                ].map(([item, detail]) => (
                  <tr key={item} className="border-b border-border/40 align-top">
                    <th scope="row" className="w-1/2 py-2 pr-4 text-left font-semibold">
                      {item}
                    </th>
                    <td className="py-2">{valueOrBlank(detail)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-2 text-foreground/85">
              The details you write in should come from your own GP, rheumatology
              team, pharmacist or physiotherapist.
            </p>
          </section>

          <section aria-labelledby="flare-plan-part-2" className="mt-8">
            <h3 id="flare-plan-part-2" className="font-display text-lg font-bold text-foreground">
              Part 2: My green, amber and red zones
            </h3>
            <table className="mt-3 w-full border-collapse text-sm">
              <thead>
                <tr className="border-b border-border/60 text-left">
                  <th scope="col" className="py-2 pr-4">Zone</th>
                  <th scope="col" className="py-2 pr-4">What it usually looks like for me</th>
                  <th scope="col" className="py-2">What I do</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border/40 align-top">
                  <td className="py-2 pr-4 font-semibold">Green: usual day</td>
                  <td className="py-2 pr-4">
                    Pain score most days: {valueOrBlank(answers.painScore)} /10.
                    Morning stiffness: {valueOrBlank(answers.stiffnessMinutes)} minutes.
                    Your green zone is your normal, which may still include some
                    pain. Your own baseline matters more than any general rule.
                  </td>
                  <td className="py-2">Keep up my exercise, pacing and usual medicines.</td>
                </tr>
                <tr className="border-b border-border/40 align-top">
                  <td className="py-2 pr-4 font-semibold">Amber: flare I can manage at home</td>
                  <td className="py-2 pr-4">{valueOrBlank(flareSignsLabel)}</td>
                  <td className="py-2">
                    Start my flare steps (Part 3). Track symptoms daily. Contact
                    my GP, pharmacist or advice line if not settling within the
                    time agreed with my clinician
                    {answers.timescale.trim() ? `: ${answers.timescale}` : ""}.
                  </td>
                </tr>
                <tr className="border-b border-border/40 align-top">
                  <td className="py-2 pr-4 font-semibold">Red: get medical help</td>
                  <td className="py-2 pr-4">Any red flag sign in Part 5.</td>
                  <td className="py-2">
                    Stop self-care and follow the specific route in Part 5.
                  </td>
                </tr>
              </tbody>
            </table>
            <p className="mt-3 text-foreground/85">
              <strong>Your usual day (optional):</strong> pain score most days and
              morning stiffness are filled in above if you gave them on the plan
              step. People with osteoarthritis often have stiffness that eases
              within about half an hour, while inflammatory arthritis such as
              rheumatoid arthritis often causes longer morning stiffness.
            </p>
          </section>

          <section aria-labelledby="flare-plan-part-3" className="mt-8">
            <h3 id="flare-plan-part-3" className="font-display text-lg font-bold text-foreground">
              Part 3: My flare steps for the first 24 to 72 hours
            </h3>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li>Pause and reduce activity for a short time, but keep moving gently every hour or so while awake.</li>
              {helpsChosen.map((label) => (
                <li key={label}>
                  {label}
                  {label.startsWith("Warmth") &&
                    " — around 15 to 20 minutes. Check your skin often and never use heat on numb skin or a hot, swollen joint."}
                  {label.startsWith("Cold") &&
                    " — around 10 to 15 minutes at a time. Avoid cold on numb skin."}
                </li>
              ))}
              {answers.helpsOther.trim() && <li>{answers.helpsOther}</li>}
              <li>Gentle range-of-motion exercises my physio showed me.</li>
              <li>Comfortable rest positions and pillows.</li>
              <li>Splint, brace or walking aid if I have been given one.</li>
              <li>
                Cancel or postpone non-essential tasks. Ask for help with:{" "}
                {valueOrBlank(answers.pacingHelpWith)}
              </li>
              <li>Keep drinking fluids and eating regular meals.</li>
              <li>Relaxation, breathing or distraction that helps me.</li>
              <li>Write today&apos;s pain score, stiffness and sleep in my tracking table (Part 7).</li>
            </ul>
            <p className="mt-3 text-foreground/85">
              <strong>Heat and cold safety:</strong> {FLARE_HEAT_COLD_SAFETY}
            </p>
            <p className="mt-2 text-foreground/85">
              <strong>Gentle movement during a flare:</strong> {FLARE_MOVEMENT_TEXT}{" "}
              Full routines are in the{" "}
              <Link to="/guides/exercise" className="text-primary underline underline-offset-2">
                arthritis exercise guide
              </Link>{" "}
              — the builder does not prescribe exercises.
            </p>
            {pacingChosen.length > 0 && (
              <p className="mt-2 text-foreground/85">
                <strong>Pacing — what I will pause, share or ask for help with:</strong>{" "}
                {pacingChosen.join(", ")}.
                {answers.pacingWorkSay.trim() &&
                  ` At work I will say: “${answers.pacingWorkSay}”`}
              </p>
            )}
          </section>

          <section aria-labelledby="flare-plan-part-4" className="mt-8">
            <h3 id="flare-plan-part-4" className="font-display text-lg font-bold text-foreground">
              Part 4: Medicines agreed with my clinician for a flare
            </h3>
            <p className="mt-2 text-foreground/85">
              Only fill this in with your GP, pharmacist or rheumatology team.
              Leave blank if nothing extra has been agreed. Take the medicines
              section to your GP, pharmacist or rheumatology nurse. Ask them to
              agree what you can use during a flare, at what dose and for how long.
            </p>
            <div className="mt-3 overflow-x-auto" tabIndex={0} role="region" aria-labelledby="flare-plan-part-4">
              <table className="w-full min-w-[42rem] border-collapse text-sm">
                <thead>
                  <tr className="border-b border-border/60 text-left">
                    {MEDICINE_COLUMNS.map((col) => (
                      <th key={col} scope="col" className="py-2 pr-4">{col}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {answers.medicines.map((row, i) => (
                    <tr key={i} className="border-b border-border/40 align-top">
                      <td className="py-2 pr-4">{valueOrBlank(row.medicine)}</td>
                      <td className="py-2 pr-4">{valueOrBlank(row.dose)}</td>
                      <td className="py-2 pr-4">{valueOrBlank(row.maxPerDay)}</td>
                      <td className="py-2 pr-4">{valueOrBlank(row.days)}</td>
                      <td className="py-2">{valueOrBlank(row.agreedBy)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section aria-labelledby="flare-plan-part-5" className="mt-8">
            <h3 id="flare-plan-part-5" className="font-display text-lg font-bold text-foreground">
              Part 5: Red flags — when I stop self-care and get help
            </h3>
            <p className="mt-2 font-semibold text-foreground">{FLARE_RED_FLAGS_CHECK_FIRST}</p>
            <p className="mt-2 text-foreground/85">{FLARE_URGENT_CHECK_BOX}</p>
            <table className="mt-3 w-full border-collapse text-sm">
              <thead>
                <tr className="border-b border-border/60 text-left">
                  <th scope="col" className="py-2 pr-4">If I notice</th>
                  <th scope="col" className="py-2">I will</th>
                </tr>
              </thead>
              <tbody>
                {FLARE_RED_FLAGS.map((flag) => (
                  <tr key={flag.sign} className="border-b border-border/40 align-top">
                    <td className="py-2 pr-4 font-semibold">{flag.sign}</td>
                    <td className="py-2">{flag.action}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-2 text-foreground/85">
              Flare not settling within the time my clinician told me
              {answers.timescale.trim() ? ` (${answers.timescale})` : ""}, or I am
              struggling to cope — contact my GP surgery or rheumatology advice line.
            </p>
          </section>

          <section aria-labelledby="flare-plan-part-6" className="mt-8">
            <h3 id="flare-plan-part-6" className="font-display text-lg font-bold text-foreground">
              Part 6: My contacts
            </h3>
            <table className="mt-3 w-full border-collapse text-sm">
              <tbody>
                {CONTACT_FIELDS.map((field) => (
                  <tr key={field.id} className="border-b border-border/40 align-top">
                    <th scope="row" className="w-1/2 py-2 pr-4 text-left font-semibold">
                      {field.label}
                    </th>
                    <td className="py-2">{valueOrBlank(answers.contacts[field.id] ?? "")}</td>
                  </tr>
                ))}
                <tr className="border-b border-border/40 align-top">
                  <th scope="row" className="py-2 pr-4 text-left font-semibold">
                    Urgent non-emergency help across the UK
                  </th>
                  <td className="py-2">{FLARE_URGENT_CARE_TEXT}</td>
                </tr>
                <tr className="border-b border-border/40 align-top">
                  <th scope="row" className="py-2 pr-4 text-left font-semibold">Emergency</th>
                  <td className="py-2">999 — life-threatening emergencies</td>
                </tr>
              </tbody>
            </table>
          </section>

          <section aria-labelledby="flare-plan-part-7" className="mt-8">
            <h3 id="flare-plan-part-7" className="font-display text-lg font-bold text-foreground">
              Part 7: Flare tracking table (7 days)
            </h3>
            <div className="mt-3 overflow-x-auto" tabIndex={0} role="region" aria-labelledby="flare-plan-part-7">
              <table className="w-full min-w-[42rem] border-collapse text-sm">
                <thead>
                  <tr className="border-b border-border/60 text-left">
                    {["Day", "Date", "Pain 0–10", "Stiffness (minutes)", "Swelling (yes / no, where)", "Sleep (good / fair / poor)", "What helped"].map((h) => (
                      <th key={h} scope="col" className="py-2 pr-4">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[1, 2, 3, 4, 5, 6, 7].map((day) => (
                    <tr key={day} className="border-b border-border/40">
                      <td className="py-3 pr-4">{day}</td>
                      <td className="py-3 pr-4">&nbsp;</td>
                      <td className="py-3 pr-4">&nbsp;</td>
                      <td className="py-3 pr-4">&nbsp;</td>
                      <td className="py-3 pr-4">&nbsp;</td>
                      <td className="py-3 pr-4">&nbsp;</td>
                      <td className="py-3">&nbsp;</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <footer className="mt-8">
            <h3 className="font-display text-lg font-bold text-foreground">
              After the flare: review your plan
            </h3>
            <p className="mt-2 text-foreground/85">{FLARE_AFTER_FLARE_TEXT}</p>
            <p className="mt-3 text-foreground/85">
              Full guides: livingwitharthritis.org.uk/resources/flare-action-plan
              and livingwitharthritis.org.uk/guides/arthritis-pain-relief — and this
              builder: {FLARE_BUILDER_URL}
            </p>
          </footer>
        </article>
      )}
    </div>
  );
}

function QuestionStep({
  question,
  step,
  answers,
  set,
  setMedicine,
  setContact,
  headingRef,
  onBack,
  onNext,
}: {
  question: FlareBuilderQuestion;
  step: number;
  answers: FlarePlanAnswers;
  set: <K extends keyof FlarePlanAnswers>(key: K, value: FlarePlanAnswers[K]) => void;
  setMedicine: (row: number, field: keyof FlareMedicineRow, value: string) => void;
  setContact: (id: string, value: string) => void;
  headingRef: RefObject<HTMLHeadingElement>;
  onBack: () => void;
  onNext: () => void;
}) {
  const groupName = `flare-q${step}`;

  return (
    <fieldset>
      <legend className="sr-only">
        Question {step} of {TOTAL_STEPS}: {question.title}
      </legend>
      <h2
        ref={headingRef}
        tabIndex={-1}
        className="font-display text-2xl font-bold text-foreground rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
      >
        {question.title}
      </h2>
      <p className="mt-3 text-foreground/85 leading-relaxed">{question.help}</p>

      <div className="mt-6 space-y-3">
        {question.kind === "single" &&
          question.options?.map((option) => (
            <label
              key={option.value}
              className="flex min-h-11 cursor-pointer items-start gap-3 rounded-lg border border-border/60 px-4 py-3 hover:border-primary/50 has-[:checked]:border-primary has-[:checked]:bg-primary/5"
            >
              <input
                type="radio"
                name={groupName}
                value={option.value}
                checked={answers.arthritisType === option.value}
                onChange={() => set("arthritisType", option.value)}
                className="mt-1 h-5 w-5 shrink-0 accent-primary"
              />
              <span className="text-foreground">{option.label}</span>
            </label>
          ))}
        {question.id === "arthritisType" && answers.arthritisType === "other" && (
          <div>
            <Label htmlFor="arthritis-type-other">Write the type in</Label>
            <Input
              id="arthritis-type-other"
              value={answers.arthritisTypeOther}
              onChange={(e) => set("arthritisTypeOther", e.target.value)}
              className="mt-1 min-h-11"
              autoComplete="off"
            />
          </div>
        )}
        {question.kind === "single" && question.allowPreferNotToSay && (
          <p className="text-sm text-muted-foreground">
            You can leave this blank — choose “Not sure yet / no diagnosis yet”
            if that fits, or skip ahead.
          </p>
        )}

        {(question.kind === "multi" || question.kind === "pacing") &&
          question.options?.map((option) => {
            const key =
              question.id === "joints"
                ? "joints"
                : question.id === "flareSigns"
                  ? "flareSigns"
                  : question.id === "helps"
                    ? "helps"
                    : "pacing";
            const values = answers[key] as string[];
            const checked = values.includes(option.value);
            return (
              <div key={option.value}>
                <label className="flex min-h-11 cursor-pointer items-start gap-3 rounded-lg border border-border/60 px-4 py-3 hover:border-primary/50 has-[:checked]:border-primary has-[:checked]:bg-primary/5">
                  <input
                    type="checkbox"
                    value={option.value}
                    checked={checked}
                    onChange={() => set(key, toggle(values, option.value))}
                    className="mt-1 h-5 w-5 shrink-0 accent-primary"
                  />
                  <span className="text-foreground">{option.label}</span>
                </label>
                {checked && option.guidance && (
                  <p className="ml-12 mt-1 text-sm text-muted-foreground">{option.guidance}</p>
                )}
              </div>
            );
          })}
        {question.id === "joints" && (
          <div>
            <Label htmlFor="joints-other">Other joints (write them in)</Label>
            <Input
              id="joints-other"
              value={answers.jointsOther}
              onChange={(e) => set("jointsOther", e.target.value)}
              className="mt-1 min-h-11"
              autoComplete="off"
            />
          </div>
        )}
        {question.id === "flareSigns" && (
          <div>
            <Label htmlFor="flare-signs-other">Anything else about your flares (write it in)</Label>
            <Textarea
              id="flare-signs-other"
              value={answers.flareSignsOther}
              onChange={(e) => set("flareSignsOther", e.target.value)}
              rows={3}
              className="mt-1"
            />
          </div>
        )}
        {question.id === "helps" && answers.helps.includes("other") && (
          <div>
            <Label htmlFor="helps-other">Something else that helps (write it in)</Label>
            <Input
              id="helps-other"
              value={answers.helpsOther}
              onChange={(e) => set("helpsOther", e.target.value)}
              className="mt-1 min-h-11"
              autoComplete="off"
            />
          </div>
        )}

        {question.kind === "medicines" && (
          <div>
            <p className="rounded-lg border border-amber-500/30 bg-amber-500/5 px-4 py-3 text-sm font-semibold text-foreground">
              Only fill this in with your GP, pharmacist or rheumatology team.
              Leave blank if nothing extra has been agreed.
            </p>
            <p className="mt-3 text-sm text-muted-foreground">
              This tool does not suggest any medicine or dose. It only writes down
              what your own clinician has already agreed with you.
            </p>
            <div className="mt-4 space-y-6 overflow-x-auto" tabIndex={0} role="region" aria-label="Flare plan details">
              {answers.medicines.map((row, rowIndex) => (
                <div key={rowIndex} className="min-w-[36rem] rounded-lg border border-border/50 p-4">
                  <p className="mb-3 text-sm font-semibold text-foreground">
                    Medicine {rowIndex + 1}
                  </p>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {(Object.keys(row) as (keyof FlareMedicineRow)[]).map((field, colIndex) => (
                      <div key={field}>
                        <Label htmlFor={`medicine-${rowIndex}-${field}`}>
                          {MEDICINE_COLUMNS[colIndex]}
                        </Label>
                        <Input
                          id={`medicine-${rowIndex}-${field}`}
                          value={row[field]}
                          onChange={(e) => setMedicine(rowIndex, field, e.target.value)}
                          className="mt-1 min-h-11"
                          autoComplete="off"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {question.kind === "contacts" && (
          <div className="space-y-4">
            {CONTACT_FIELDS.map((field) => (
              <div key={field.id}>
                <Label htmlFor={`contact-${field.id}`}>{field.label}</Label>
                <Input
                  id={`contact-${field.id}`}
                  value={answers.contacts[field.id] ?? ""}
                  onChange={(e) => setContact(field.id, e.target.value)}
                  className="mt-1 min-h-11"
                  autoComplete="off"
                />
              </div>
            ))}
            <p className="text-sm text-muted-foreground">
              Urgent-care routes are printed on your plan: England: NHS 111.
              Scotland: NHS 24 on 111. Wales: NHS 111 Wales. Northern Ireland:
              contact your GP or local GP out-of-hours service. Emergency: 999.
            </p>
          </div>
        )}

        {question.kind === "pacing" && (
          <div className="space-y-4">
            {answers.pacing.includes("ask-help") && (
              <div>
                <Label htmlFor="pacing-help-with">Ask for help with</Label>
                <Input
                  id="pacing-help-with"
                  value={answers.pacingHelpWith}
                  onChange={(e) => set("pacingHelpWith", e.target.value)}
                  className="mt-1 min-h-11"
                  autoComplete="off"
                />
              </div>
            )}
            {answers.pacing.includes("work") && (
              <div>
                <Label htmlFor="pacing-work-say">What I will say at work (my own words)</Label>
                <Textarea
                  id="pacing-work-say"
                  value={answers.pacingWorkSay}
                  onChange={(e) => set("pacingWorkSay", e.target.value)}
                  rows={3}
                  className="mt-1"
                />
                <p className="mt-1 text-sm text-muted-foreground">
                  This tool does not give employment-law advice. For your rights
                  and adjustments, see the site&apos;s work guides.
                </p>
              </div>
            )}
          </div>
        )}

        {question.kind === "text" && (
          <div>
            <Label htmlFor="flare-timescale">
              Ask your GP or rheumatology team what timescale is right for you, and
              write it here
            </Label>
            <Textarea
              id="flare-timescale"
              value={answers.timescale}
              onChange={(e) => set("timescale", e.target.value)}
              rows={3}
              className="mt-1"
              placeholder="For example: “My rheumatology nurse said to call if it has not settled in 5 days” — your clinician's words, not the tool's"
            />
            <p className="mt-1 text-sm text-muted-foreground">
              The tool does not suggest a number of days. There is no default
              value.
            </p>
          </div>
        )}
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <Button type="button" variant="outline" onClick={onBack} className="min-h-11 px-6">
          Back
        </Button>
        <Button type="button" onClick={onNext} className="min-h-11 px-6">
          {step === TOTAL_STEPS ? "See my flare plan" : "Continue"}
        </Button>
      </div>
    </fieldset>
  );
}
