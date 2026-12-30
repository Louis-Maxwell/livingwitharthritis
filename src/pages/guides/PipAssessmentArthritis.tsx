import { Link } from "react-router-dom";
import ClusterCanonicalNotice from "@/components/seo/ClusterCanonicalNotice";
import AnswerGuideShell from "./AnswerGuideShell";
import { EXTERNAL_LINK as ext } from "@/data/answerGuides";
import { GOV_MR, GOV_PIP, GOV_PIP_AFTER, GOV_PIP_GUIDE_1, GOV_PIP_GUIDE_2, PIP_ASSESSMENT_PAGE } from "@/data/nimtGuides";

const DAILY_LIVING = [
  "Preparing food",
  "Taking nutrition (eating and drinking)",
  "Managing therapy or monitoring a health condition, such as medicines or treatments",
  "Washing and bathing",
  "Managing toilet needs or incontinence",
  "Dressing and undressing",
  "Communicating verbally",
  "Reading and understanding signs, symbols and words",
  "Engaging with other people face to face",
  "Making budgeting decisions",
];

export default function PipAssessmentArthritis() {
  return (
    <AnswerGuideShell page={PIP_ASSESSMENT_PAGE} badge="Benefits">
      <p>
        The test is whether you can do each activity safely, to an acceptable standard, repeatedly and in a reasonable time. It looks at what applies on more than half of the days over a 12-month period, so describe the good days and the bad days and say how often each happens.
      </p>
      <ClusterCanonicalNotice path="/guides/pip-assessment-arthritis" />
      <p>
        This guide explains the assessment step of a Personal Independence Payment (PIP) claim. For who can claim, how much PIP is and how to start a claim, read our <Link to="/guides/benefits-pip">PIP guide for arthritis</Link> first.
        PIP is for people in England and Wales. In Scotland, you apply for <a href="https://www.mygov.scot/adult-disability-payment" {...ext}>Adult Disability Payment</a> instead, and Northern Ireland has its own <a href="https://www.nidirect.gov.uk/articles/personal-independence-payment-pip" {...ext}>PIP process</a>.
      </p>

      <h2>When do you get a PIP assessment?</h2>
      <p>
        After you start a claim, you fill in a form called &lsquo;How your disability affects you&rsquo;. <a href={GOV_PIP_AFTER.url} {...ext}>GOV.UK</a> says you might then be invited to an assessment with a health professional if more information is needed.
        Include supporting documents with your form if you have them, such as prescription lists, care plans or information from your doctor.
      </p>

      <h2>What are the 12 PIP activities?</h2>
      <p>
        DWP&apos;s <a href={GOV_PIP_GUIDE_2.url} {...ext}>assessment guide</a> lists 12 activities. Ten count towards the daily living part and 2 towards the mobility part. For arthritis, pain, stiffness and fatigue can affect almost all of them, not only walking.
      </p>
      <table>
        <thead>
          <tr><th scope="col">Part of PIP</th><th scope="col">Activities</th></tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">Daily living (activities 1 to 10)</th>
            <td>
              <ol>
                {DAILY_LIVING.map((a) => <li key={a}>{a}</li>)}
              </ol>
            </td>
          </tr>
          <tr>
            <th scope="row">Mobility (activities 11 and 12)</th>
            <td>
              <ol start={11}>
                <li>Planning and following journeys</li>
                <li>Moving around</li>
              </ol>
            </td>
          </tr>
        </tbody>
      </table>

      <h2>How do PIP points work?</h2>
      <ul>
        <li>Each activity has a list of statements, called descriptors, from no difficulty to the most difficulty. Each descriptor has a score.</li>
        <li>The health professional suggests one descriptor for each activity, and a DWP case manager makes the decision.</li>
        <li>Points are added up separately for daily living and for mobility. <a href={GOV_PIP_GUIDE_1.url} {...ext}>DWP&apos;s guide</a> says 8 points gets the standard rate and 12 points gets the enhanced rate of each part.</li>
        <li>The current weekly amounts are on <a href="https://www.gov.uk/pip/what-youll-get" {...ext}>GOV.UK</a>.</li>
      </ul>

      <h2>What does &lsquo;reliably&rsquo; mean?</h2>
      <p>DWP&apos;s guide says you should only be treated as able to do an activity if you can do it reliably. That means:</p>
      <ul>
        <li><strong>Safely:</strong> in a way that is unlikely to cause harm to you or anyone else, during or after the activity.</li>
        <li><strong>To an acceptable standard:</strong> done well enough, not just attempted.</li>
        <li><strong>Repeatedly:</strong> as often as you reasonably need to. The guide says pain and fatigue should be considered here, for example if preparing one meal leaves you unable to prepare the next.</li>
        <li><strong>In a reasonable time:</strong> no more than twice as long as a person without your condition would normally take.</li>
      </ul>
      <p>
        The guide also says that if your painkillers let you do a task when you need to, you would not score for it. If you have to wait a long time for them to work, for example 2 hours before you can get washed and dressed, that delay should be considered.
      </p>

      <h2>What happens at the PIP assessment?</h2>
      <p>According to <a href={GOV_PIP_AFTER.url} {...ext}>GOV.UK</a>:</p>
      <ul>
        <li>It can be at an assessment centre, at your home, over the phone or by video call, and usually takes 1 hour.</li>
        <li>The health professional asks how your condition affects your daily living and mobility tasks, and about any treatments you have had or will have.</li>
        <li>They might ask you to do some simple movements to show how you manage some activities.</li>
        <li>You can have someone with you, such as a friend or support worker.</li>
        <li>The audio is recorded. If you do not want it recorded, contact the assessment provider using the details in your invitation letter.</li>
      </ul>

      <h2>How to describe arthritis that comes and goes</h2>
      <p>
        DWP&apos;s guide says a descriptor applies if it fits you on more than 50% of days over a 12-month period. When your arthritis varies, it helps to be specific:
      </p>
      <ul>
        <li>Say how many bad days you have in a typical week or month, and how long flares last.</li>
        <li>Describe what you cannot do on bad days, and what a task costs you afterwards, such as pain or exhaustion the next day.</li>
        <li>Say how long tasks take, and whether you need an aid, such as a perching stool or grab rail, or help from another person.</li>
        <li>Mention morning stiffness, and how long it is before you can wash, dress or cook.</li>
        <li>Describe a typical day, not only your best or worst day.</li>
      </ul>
      <p>
        Our free <Link to="/resources/pip-evidence-diary">PIP evidence diary</Link> helps you record this over a few weeks, and the <Link to="/resources/flare-action-plan">flare action plan</Link> can show how often flares happen.
      </p>

      <h2>After the assessment</h2>
      <p>
        You get a letter telling you whether you will get PIP. If you disagree, you can ask for <a href={GOV_MR.url} {...ext}>mandatory reconsideration</a>, usually within one month of the date on your decision letter.
        <a href="https://www.citizensadvice.org.uk/benefits/" {...ext}> Citizens Advice</a> gives free help with forms, assessments and challenging a decision. You can also call our <Link to="/helpline">helpline</Link> to talk through your claim.
      </p>

      <h2>Related guides</h2>
      <ul>
        <li><Link to="/guides/benefits-pip">PIP and benefits for arthritis</Link></li>
        <li><Link to="/guides/pip-resources-compared">PIP help compared: where to get guidance</Link></li>
        <li><Link to="/guides/pip-vs-attendance-allowance">PIP or Attendance Allowance?</Link></li>
        <li><Link to="/guides/caring-for-someone-with-arthritis">Caring for someone with arthritis</Link></li>
      </ul>
      <p className="text-sm">Benefit rules are taken from <a href={GOV_PIP.url} {...ext}>GOV.UK</a> and can change, so check GOV.UK or Citizens Advice before you claim.</p>
    </AnswerGuideShell>
  );
}
