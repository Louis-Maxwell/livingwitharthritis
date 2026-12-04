import { Link } from "react-router-dom";
import AnswerGuideShell from "./AnswerGuideShell";
import { EXTERNAL_LINK as ext } from "@/data/answerGuides";
import {
  HELPLINES_COMPARED_PAGE,
  SRC_AGE_UK,
  SRC_ARTHRITIS_UK,
  SRC_CARERS_UK,
  SRC_CITIZENS_ADVICE,
  SRC_CITIZENS_ADVICE_WALES,
  SRC_NRAS,
} from "@/data/nimtGuides";
import { CONTACT_PHONE, CONTACT_PHONE_TEL, HELPLINE_HOURS_SHORT } from "@/config/contact";

type Row = { name: string; href?: string; internal?: string; phone: string; hours: string; bestFor: string };

const ROWS: Row[] = [
  {
    name: "Arthritis UK (formerly Versus Arthritis)",
    href: SRC_ARTHRITIS_UK.url,
    phone: "0800 5200 520",
    hours: "Monday to Friday, 9am to 6pm. Closed from 12pm on the last Friday of each month for training.",
    bestFor: "Information about arthritis and musculoskeletal conditions, and emotional support",
  },
  {
    name: "NRAS (National Rheumatoid Arthritis Society)",
    href: SRC_NRAS.url,
    phone: "0800 298 7650",
    hours: "Monday to Friday, 9.30am to 4.30pm",
    bestFor: "Rheumatoid arthritis: information and emotional support for you, your family, friends and colleagues",
  },
  {
    name: "Living With Arthritis (charity 1218461)",
    internal: "/helpline",
    phone: CONTACT_PHONE,
    hours: HELPLINE_HOURS_SHORT,
    bestFor: "Your diagnosis, benefits such as PIP, and finding the right information or support",
  },
  {
    name: "Carers UK",
    href: SRC_CARERS_UK.url,
    phone: "0808 808 7777",
    hours: "Monday to Friday, 9am to 6pm, including bank holidays",
    bestFor: "Information and signposting if you care for someone",
  },
  {
    name: "Citizens Advice Adviceline (England)",
    href: SRC_CITIZENS_ADVICE.url,
    phone: "0800 144 8848",
    hours: "Usually Monday to Friday, 9am to 5pm. Not available on public holidays.",
    bestFor: "Benefits, work, money and housing problems",
  },
  {
    name: "Citizens Advice Advicelink (Wales)",
    href: SRC_CITIZENS_ADVICE_WALES.url,
    phone: "0800 702 2020",
    hours: "Monday to Friday, 8am to 7pm, and Saturday, 9am to 1pm. Not available on public holidays.",
    bestFor: "Benefits, work, money and housing problems in Wales",
  },
  {
    name: "Age UK Advice Line",
    href: SRC_AGE_UK.url,
    phone: "0800 678 1602",
    hours: "8am to 7pm, every day of the year",
    bestFor: "Older people and their families, friends and carers",
  },
];

export default function UkArthritisHelplines() {
  return (
    <AnswerGuideShell page={HELPLINES_COMPARED_PAGE} badge="Helplines">
      <p>
        Several UK charities run free or low-cost helplines for people with arthritis and the people around them. Each does something different, so it can help to know which to call first. We are independent of all the other organisations listed here.
      </p>

      <h2>Helplines compared</h2>
      <p>
        Numbers and hours below come from each organisation&apos;s own website and were checked on 29 November 2026. Hours can change, so check the website before you call.
      </p>
      <table>
        <caption className="sr-only">UK arthritis and related helplines compared</caption>
        <thead>
          <tr>
            <th scope="col">Organisation</th>
            <th scope="col">Phone</th>
            <th scope="col">Opening hours</th>
            <th scope="col">Best for</th>
          </tr>
        </thead>
        <tbody>
          {ROWS.map((r) => (
            <tr key={r.name}>
              <th scope="row">
                {r.internal ? <Link to={r.internal}>{r.name}</Link> : <a href={r.href} {...ext}>{r.name}</a>}
              </th>
              <td>{r.phone}</td>
              <td>{r.hours}</td>
              <td>{r.bestFor}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2>Which one to call</h2>
      <ul>
        <li><strong>You have questions about arthritis in general:</strong> Arthritis UK, or our <Link to="/helpline">helpline</Link>.</li>
        <li><strong>You or someone close to you has rheumatoid arthritis:</strong> NRAS. Read our <Link to="/guides/newly-diagnosed-rheumatoid-arthritis">newly diagnosed rheumatoid arthritis guide</Link> too.</li>
        <li><strong>You need help with PIP or other benefits:</strong> our helpline on <a href={`tel:${CONTACT_PHONE_TEL}`}>{CONTACT_PHONE}</a>, or Citizens Advice. See our <Link to="/guides/benefits-pip">PIP guide</Link> and <Link to="/guides/pip-assessment-arthritis">PIP assessment guide</Link>.</li>
        <li><strong>You look after someone with arthritis:</strong> Carers UK. Read our guide to <Link to="/guides/carer-support-arthritis-uk">support for carers</Link>.</li>
        <li><strong>You are an older person, or you need to talk at a weekend:</strong> the Age UK Advice Line, which is open every day.</li>
      </ul>

      <h2>When to call the NHS instead</h2>
      <p>
        Helplines cannot give individual medical advice. Arthritis UK says its advisers are not medically trained, and we do not advise on medicines.
      </p>
      <ul>
        <li><strong>Call 999</strong> in an emergency.</li>
        <li><strong>Contact <a href="https://111.nhs.uk/" {...ext}>NHS 111</a></strong> for urgent medical advice, such as a hot, swollen joint with a fever.</li>
        <li><strong>Speak to your GP, rheumatology team or pharmacist</strong> about your treatment and medicines.</li>
      </ul>

      <h2>Other free support</h2>
      <ul>
        <li>Our <Link to="/community/connect-groups">Connect Groups</Link> for peer support.</li>
        <li>Our <Link to="/guides/free-arthritis-resources-uk">free arthritis resources</Link>, including printable tools.</li>
      </ul>
    </AnswerGuideShell>
  );
}
