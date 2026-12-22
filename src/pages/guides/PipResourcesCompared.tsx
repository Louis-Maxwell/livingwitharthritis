import { Link } from "react-router-dom";
import AnswerGuideShell from "./AnswerGuideShell";
import { EXTERNAL_LINK as ext } from "@/data/answerGuides";
import { GOV_MR, GOV_PIP } from "@/data/nimtGuides";
import { PIP_RESOURCES_PAGE } from "@/data/round2Guides";

const ROWS: { org: string; url?: string; offers: string; bestFor: string }[] = [
  {
    org: "Living With Arthritis",
    offers: "Free arthritis-specific PIP guide, assessment guide and printable evidence diary, written for people whose pain, stiffness and fatigue affect daily tasks.",
    bestFor: "Understanding how arthritis is looked at against the activities assessors score.",
  },
  {
    org: "Citizens Advice",
    url: "https://www.citizensadvice.org.uk/benefits/sick-or-disabled-people-and-carers/pip/",
    offers: "Free, independent advice on eligibility, the claim form, assessments and challenging a decision, online, by phone and in person.",
    bestFor: "Hands-on help with a claim, a reconsideration or an appeal, whatever your condition.",
  },
  {
    org: "Arthritis UK",
    url: "https://www.arthritis-uk.org/get-help/",
    offers: "Information on PIP and other benefits for people with arthritis, alongside its wider arthritis information and a free helpline on 0800 5200 520.",
    bestFor: "General arthritis information and support alongside benefits guidance.",
  },
  {
    org: "Turn2us",
    url: "https://www.turn2us.org.uk/",
    offers: "A free benefits calculator and grants search, with guides to PIP and other financial support.",
    bestFor: "Checking what else you may be entitled to, beyond PIP.",
  },
  {
    org: "Disability Rights UK",
    url: "https://www.disabilityrightsuk.org/",
    offers: "Detailed PIP factsheets and the Disability Rights Handbook, written for disabled people and their advisers.",
    bestFor: "The detail behind the activities, descriptors and points.",
  },
  {
    org: "GOV.UK",
    url: GOV_PIP.url,
    offers: "The official PIP pages: who can claim, how to start a claim, the current rates and what happens after you apply.",
    bestFor: "The current rules and rates, checked before you claim.",
  },
];

export default function PipResourcesCompared() {
  return (
    <AnswerGuideShell page={PIP_RESOURCES_PAGE} badge="Benefits">
      <p>
        Several organisations publish PIP guidance, and they do different jobs. This page compares the main free sources so you can pick the right one for the stage you are at.
        For the claim itself, start with our <Link to="/guides/benefits-pip">PIP guide for arthritis</Link>. If your assessment is coming up, read <Link to="/guides/pip-assessment-arthritis">how the PIP assessment works for arthritis</Link> as well.
      </p>

      <h2>How the PIP assessment process works, in brief</h2>
      <p>
        The full process is explained in our <Link to="/guides/pip-assessment-arthritis">PIP assessment guide</Link>. In short:
      </p>
      <ol>
        <li>You start a claim, then complete the &lsquo;How your disability affects you&rsquo; form about your daily living and mobility.</li>
        <li>You may be invited to an assessment with a health professional, at a centre, at home, by phone or by video.</li>
        <li>The assessor suggests how you score against 12 activities. A DWP case manager then makes the decision.</li>
        <li>Points are added up separately for daily living and mobility: 8 points gives the standard rate of a part, 12 points the enhanced rate.</li>
        <li>You should only be treated as able to do an activity if you can do it reliably: safely, to an acceptable standard, repeatedly and in a reasonable time.</li>
        <li>If you disagree with the decision, you can ask for <a href={GOV_MR.url} {...ext}>mandatory reconsideration</a>, usually within one month.</li>
      </ol>

      <h2>PIP guidance sources compared</h2>
      <table>
        <thead>
          <tr><th scope="col">Organisation</th><th scope="col">What it offers for PIP</th><th scope="col">Best for</th></tr>
        </thead>
        <tbody>
          {ROWS.map((r) => (
            <tr key={r.org}>
              <th scope="row">{r.url ? <a href={r.url} {...ext}>{r.org}</a> : r.org}</th>
              <td>{r.offers}</td>
              <td>{r.bestFor}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>
        This is our own comparison, written to help you choose a starting point. It is not an independent ranking, and no organisation has paid for or approved its entry.
      </p>

      <h2>Which source should you use?</h2>
      <ul>
        <li><strong>Checking the rules:</strong> <a href={GOV_PIP.url} {...ext}>GOV.UK</a> is the official source and carries the current rates.</li>
        <li><strong>Help with the form or a decision:</strong> Citizens Advice advisers can look at your own situation free of charge.</li>
        <li><strong>Explaining arthritis:</strong> arthritis-specific guides help you describe pain, stiffness, fatigue and flares against the 12 activities, in your own words.</li>
        <li><strong>Recording evidence:</strong> our free <Link to="/resources/pip-evidence-diary">PIP evidence diary</Link> helps you note daily living and mobility over a few weeks before you fill in the form.</li>
      </ul>

      <h2>Related guides</h2>
      <ul>
        <li><Link to="/guides/benefits-pip">PIP and benefits for arthritis</Link></li>
        <li><Link to="/guides/pip-assessment-arthritis">How the PIP assessment works</Link></li>
        <li><Link to="/guides/pip-vs-attendance-allowance">PIP or Attendance Allowance?</Link></li>
        <li><Link to="/guides/uk-arthritis-helplines-and-support">UK arthritis helplines compared</Link></li>
      </ul>
      <p className="text-sm">Benefit rules are taken from <a href={GOV_PIP.url} {...ext}>GOV.UK</a> and can change, so check GOV.UK or Citizens Advice before you claim.</p>
    </AnswerGuideShell>
  );
}
