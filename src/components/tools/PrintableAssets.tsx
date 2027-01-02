import { Link } from "react-router-dom";
import { Printer } from "lucide-react";
import { Button } from "@/components/ui/button";

const KNEE_MOVES = [
  ["Quad sets", "10 holds of 5–10 seconds", "Daily"],
  ["Straight-leg raise", "8–12 each leg", "2–3× weekly"],
  ["Sit-to-stand", "8–12 repetitions", "2–3× weekly"],
  ["Mini squat", "8–12 repetitions", "2–3× weekly"],
  ["Step-ups", "8–10 each leg", "2–3× weekly"],
  ["Standing hamstring curl", "8–12 each leg", "2–3× weekly"],
  ["Calf raise", "10–15 repetitions", "2–3× weekly"],
  ["Knee bend and straighten", "10 slow each leg", "Daily"],
] as const;

const APPOINTMENT_QUESTIONS = [
  "What type of arthritis do you think I have, and how sure are you?",
  "Which tests will confirm it, and when will I get the results?",
  "What treatment do you recommend first, and why?",
  "What are the benefits and possible side effects?",
  "Which monitoring blood tests do I need, and how often?",
  "What should I do during a flare or if things get worse?",
  "How active should I stay, and is there anything to avoid?",
  "Can you refer me to physiotherapy or occupational therapy?",
  "Who do I contact between appointments?",
  "When will I be seen again, and what happens next?",
] as const;

export function PrintableKneeRoutineSheet() {
  return (
    <section aria-label="Printable knee exercise routine sheet" className="my-8 rounded-xl border border-border bg-white p-6">
      <h2 className="text-xl font-bold text-foreground">Printable knee routine sheet</h2>
      <p className="mt-2 text-sm text-muted-foreground">
        Print this one-page sheet for home or to show your physiotherapist. NICE NG226
        recommends tailored therapeutic exercise as a core treatment for knee
        osteoarthritis. Mild discomfort up to about 4/10 that settles within 24 hours
        is usually acceptable; stop if pain is sharp or the knee gives way.
      </p>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full text-left text-sm">
          <caption className="sr-only">Knee osteoarthritis home routine: exercise, dose and frequency</caption>
          <thead><tr><th className="py-2 pr-4">Exercise</th><th className="py-2 pr-4">Dose</th><th className="py-2">Frequency</th></tr></thead>
          <tbody>
            {KNEE_MOVES.map(([name, dose, freq]) => (
              <tr key={name} className="border-t border-border/60">
                <td className="py-2 pr-4 font-medium">{name}</td><td className="py-2 pr-4">{dose}</td><td className="py-2">{freq}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-4 flex flex-wrap gap-3">
        <Button type="button" onClick={() => window.print()} className="min-h-11">
          <Printer aria-hidden="true" /> Print routine sheet
        </Button>
        <Link to="/resources/clinic-pack" className="inline-flex min-h-11 items-center font-semibold text-primary underline">
          Free clinic pack for waiting rooms
        </Link>
      </div>
    </section>
  );
}

export function AppointmentChecklist() {
  return (
    <section aria-label="Printable appointment question checklist" className="my-8 rounded-xl border border-border bg-white p-6">
      <h2 className="text-xl font-bold text-foreground">10-question appointment checklist</h2>
      <p className="mt-2 text-sm text-muted-foreground">
        Print this checklist, tick the questions that matter to you, and write the
        answers down during your appointment.
      </p>
      <ol className="mt-4 list-decimal space-y-2 pl-6">
        {APPOINTMENT_QUESTIONS.map((q) => (
          <li key={q}><label className="flex min-h-11 items-start gap-3"><input type="checkbox" className="mt-1 h-5 w-5" /><span>{q}</span></label></li>
        ))}
      </ol>
      <Button type="button" onClick={() => window.print()} className="mt-4 min-h-11">
        <Printer aria-hidden="true" /> Print checklist
      </Button>
    </section>
  );
}
