import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import AnswerGuideShell from "./AnswerGuideShell";
import { AppointmentChecklist } from "@/components/tools/PrintableAssets";
import { buildHowTo } from "@/lib/jsonLd";
import { RHEUMATOLOGY_APPOINTMENT_PAGE as page, RHEUMATOLOGY_PREP_STEPS } from "@/data/round3Guides";

const appointmentPage = {
  ...page,
  sources: [
    ...page.sources,
    { name: "NHS: Joint pain", url: "https://www.nhs.uk/symptoms/joint-pain/" },
    { name: "NHS: When to use 111", url: "https://www.nhs.uk/nhs-services/urgent-and-emergency-care-services/when-to-use-111/" },
    { name: "NHS 111 Wales", url: "https://www.111.wales.nhs.uk/what-service-do-i-need/" },
    { name: "NHS 24: When to phone 111", url: "https://www.nhs24.scot/111/" },
    { name: "nidirect: GP out of hours", url: "https://www.nidirect.gov.uk/articles/gp-out-hours-service" },
  ],
};

const howTo = buildHowTo({
  name: page.h1,
  description: page.description,
  steps: RHEUMATOLOGY_PREP_STEPS.map((s, i) => ({ ...s, url: `${page.path}#step-${i + 1}` })),
});

export default function FirstRheumatologyAppointment() {
  return (
    <>
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(howTo)}</script>
      </Helmet>
      <AnswerGuideShell page={appointmentPage} badge="Appointments">
        <p>
          A first rheumatology appointment is where your symptoms, examination and test results are put together, often leading to a diagnosis and a treatment plan.
          A little preparation helps the specialist see the full picture, especially because swelling and stiffness come and go. Work through this checklist in the weeks before you go.
          For the full picture of how diagnosis works, see our <Link to="/guides/arthritis-diagnosis-guide">arthritis diagnosis guide</Link>.
        </p>

        <h2>Your preparation checklist</h2>
        <ol>
          {RHEUMATOLOGY_PREP_STEPS.map((s, i) => (
            <li key={s.name} id={`step-${i + 1}`}>
              <h3>{s.name}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>

        <h2>What happens at the appointment</h2>
        <p>
          You will usually see a rheumatologist (a consultant or specialist doctor), sometimes with a specialist nurse. First appointments are longer than follow-ups because the
          specialist takes a full history: when your symptoms started, which joints are affected, how long morning stiffness lasts, and how it all affects your work, sleep and daily tasks.
          They will examine your joints and may also check your skin, nails, heart and lungs, because inflammatory conditions can affect more than the joints.
        </p>
        <p>
          Blood tests are often taken on the day, and an X-ray or ultrasound scan may be arranged. You may be weighed, have your blood pressure taken and be asked for a urine sample.
          None of this is a test you can fail: it is how the team builds the picture that leads to a diagnosis.
        </p>

        <AppointmentChecklist />
        <h2>Questions to ask</h2>
        <ul>
          <li>What type of arthritis do you think I have, and how sure are you?</li>
          <li>What treatment do you recommend, and why this one?</li>
          <li>What are the benefits and possible side effects of the medicines?</li>
          <li>Which monitoring blood tests will I need, and how often?</li>
          <li>What should I do if I have a flare, or things get worse?</li>
          <li>How active should I stay, and is there anything I should avoid?</li>
          <li>Who do I contact between appointments, and when will I be seen again?</li>
        </ul>

        <h2>After the appointment</h2>
        <p>
          The department writes to your GP with the diagnosis and plan, and you should receive a copy of the letter. If treatment is agreed, it may start on the day or once test
          results are back. For inflammatory arthritis, national guidance is to start a disease-modifying medicine as soon as possible after diagnosis, with regular blood tests
          to check it is safe and working. If you have just been diagnosed, our <Link to="/guides/newly-diagnosed">newly diagnosed guide</Link> sets out the first steps and the
          support available, and our <Link to="/guides/self-management-arthritis">self-management guide</Link> covers what you can do day to day.
        </p>
        <p className="text-sm">
          Do not wait for your rheumatology appointment if your symptoms get much worse, or if you have joint pain and the skin around the joint is swollen and feels hot, even without a fever. Also seek urgent advice if you have joint pain and feel generally unwell, have a high temperature, or feel hot, cold or shivery. Ask for an urgent GP appointment. If you cannot reach your GP or get urgent help, use NHS 111 in England or Wales. In Scotland, contact your GP during opening hours or phone NHS 24 on 111 if your GP is closed. In Northern Ireland, contact your GP during opening hours or phone your local GP out-of-hours service if your GP is closed.
        </p>

        <h2>Related guides</h2>
        <ul>
          <li><Link to="/guides/arthritis-diagnosis-guide">Arthritis diagnosis guide</Link></li>
          <li><Link to="/guides/newly-diagnosed">Newly diagnosed with arthritis</Link></li>
          <li><Link to="/arthritis-waiting-list-help">Help while you are on a waiting list</Link></li>
          <li><Link to="/guides/newly-diagnosed-rheumatoid-arthritis">Newly diagnosed with rheumatoid arthritis</Link></li>
        </ul>
      </AnswerGuideShell>
    </>
  );
}
