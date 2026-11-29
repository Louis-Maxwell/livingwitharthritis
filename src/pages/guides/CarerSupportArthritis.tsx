import { Link } from "react-router-dom";
import AnswerGuideShell from "./AnswerGuideShell";
import { EXTERNAL_LINK as ext } from "@/data/answerGuides";
import {
  CARER_SUPPORT_PAGE,
  GOV_CARERS_ALLOWANCE,
  GOV_CARERS_CREDIT,
  GOV_CARERS_LEAVE,
  NHS_CARER_ASSESSMENT,
  NI_CA,
  SCOT_CSP,
  SRC_AGE_UK,
  SRC_CARERS_UK,
} from "@/data/nimtGuides";
import { CONTACT_PHONE, CONTACT_PHONE_TEL, HELPLINE_HOURS_SHORT } from "@/config/contact";

export default function CarerSupportArthritis() {
  return (
    <AnswerGuideShell page={CARER_SUPPORT_PAGE} badge="Carers">
      <p>
        This guide is about support for you as a carer. For help with the person you care for, such as pain, flares and their PIP claim, read{" "}
        <Link to="/guides/caring-for-someone-with-arthritis">caring for someone with arthritis</Link>.
      </p>

      <h2>Money for carers, by nation</h2>
      <table>
        <caption className="sr-only">Carer benefits in each UK nation</caption>
        <thead>
          <tr><th scope="col">Where you live</th><th scope="col">Benefit</th><th scope="col">Where to apply</th></tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">England and Wales</th>
            <td>Carer&apos;s Allowance: £86.45 a week</td>
            <td><a href={GOV_CARERS_ALLOWANCE.url} {...ext}>GOV.UK</a></td>
          </tr>
          <tr>
            <th scope="row">Scotland</th>
            <td>Carer Support Payment: up to £86.45 a week, plus the Scottish Carer Supplement (£11.70 a week) and £10.40 a week for each additional person you care for who gets a qualifying benefit</td>
            <td><a href={SCOT_CSP.url} {...ext}>mygov.scot</a> (Social Security Scotland)</td>
          </tr>
          <tr>
            <th scope="row">Northern Ireland</th>
            <td>Carer&apos;s Allowance</td>
            <td><a href={NI_CA.url} {...ext}>nidirect</a></td>
          </tr>
        </tbody>
      </table>
      <p>
        <a href={GOV_CARERS_ALLOWANCE.url} {...ext}>GOV.UK</a> says that to get Carer&apos;s Allowance you need to:
      </p>
      <ul>
        <li>be 16 or over</li>
        <li>spend at least 35 hours a week caring for someone</li>
        <li>not be in full-time education</li>
        <li>earn £204 or less a week after tax, National Insurance and expenses</li>
      </ul>
      <p>
        The person you care for must get a qualifying benefit, such as the daily living part of PIP or Attendance Allowance. nidirect sets out similar rules for Northern Ireland, including that you must have been in Northern Ireland for at least two of the last three years. Carer&apos;s Allowance can affect other benefits you or the person you care for get, so check before you claim.
      </p>

      <h2>Protect your State Pension: Carer&apos;s Credit</h2>
      <p>
        If you care for someone for at least 20 hours a week, you could get <a href={GOV_CARERS_CREDIT.url} {...ext}>Carer&apos;s Credit</a>. It is a National Insurance credit that helps fill gaps in your record, which your State Pension is based on. GOV.UK says your income, savings and investments do not affect whether you can get it.
      </p>

      <h2>Ask for a carer&apos;s assessment</h2>
      <p>
        The <a href={NHS_CARER_ASSESSMENT.url} {...ext}>NHS</a> says a carer&apos;s assessment is free and anyone over 18 can ask for one. Contact adult social services at your local council. Someone from the council, or an organisation it works with, will ask how caring affects your physical and mental health, work, free time and relationships. It is usually face to face, but some councils can do it over the phone or online.
      </p>
      <p>Read our <Link to="/blog/carers-assessment-arthritis-frailty-uk">carer&apos;s assessment article</Link> for tips on preparing.</p>

      <h2>Time off work: carer&apos;s leave</h2>
      <p>
        <a href={GOV_CARERS_LEAVE.url} {...ext}>GOV.UK</a> says employees are entitled to unpaid carer&apos;s leave to give or arrange care for a dependant with a long-term illness or injury, a disability, or care needs because of old age. The dependant does not have to be a family member.
      </p>
      <ul>
        <li>You can take up to one week every 12 months, as a whole week or as single days or half days.</li>
        <li>You are entitled to it from your first day with your employer.</li>
        <li>Give at least 3 days&apos; notice for a day or half a day, or twice as long as the leave you want for longer periods. The request does not have to be in writing.</li>
        <li>You do not need to give evidence of the person&apos;s care needs.</li>
      </ul>

      <h2>People to talk to</h2>
      <ul>
        <li><a href={SRC_CARERS_UK.url} {...ext}>Carers UK</a>: 0808 808 7777, Monday to Friday, 9am to 6pm, including bank holidays.</li>
        <li><a href={SRC_AGE_UK.url} {...ext}>Age UK Advice Line</a>: 0800 678 1602, 8am to 7pm, every day of the year.</li>
        <li>Our <Link to="/helpline">helpline</Link>: <a href={`tel:${CONTACT_PHONE_TEL}`}>{CONTACT_PHONE}</a>, {HELPLINE_HOURS_SHORT}, for arthritis and benefits questions.</li>
        <li>Compare these and other services in our guide to <Link to="/guides/uk-arthritis-helplines-and-support">UK arthritis helplines</Link>.</li>
      </ul>

      <h2>Looking after yourself</h2>
      <p>
        Caring can be tiring. Our articles may help: <Link to="/blog/carer-burnout-arthritis-frailty-uk">carer burnout</Link>, <Link to="/blog/respite-care-arthritis-frailty-carers-uk">respite care</Link> and <Link to="/blog/caring-for-parent-with-arthritis">caring for a parent with arthritis</Link>.
      </p>
    </AnswerGuideShell>
  );
}
