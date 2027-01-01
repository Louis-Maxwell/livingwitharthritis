import { Link } from "react-router-dom";
import SupportPageLayout from "./SupportPageLayout";
import { CARERS_PAGE } from "@/data/supportPages";
import { CONTACT_PHONE, CONTACT_PHONE_TEL } from "@/config/contact";
import HealthInformationDisclaimer from "@/components/seo/HealthInformationDisclaimer";

const ext = { rel: "noopener noreferrer", target: "_blank" } as const;

export default function CaringForSomeoneWithArthritis() {
  return (
    <SupportPageLayout
      page={CARERS_PAGE}
      badge="Carers"
      breadcrumbs={[{ label: "Guides", href: "/guides" }, { label: "Caring for someone with arthritis" }]}
      responsibility={
        <p>
          Published by Living With Arthritis. This guide summarises GOV.UK and NHS information, checked on 28 November 2026. It is general information and has not had a separate clinical review.
        </p>
      }
    >
      <h2>Five contacts to start with</h2>
      <table>
        <thead>
          <tr><th scope="col">What you need</th><th scope="col">Who to contact</th></tr>
        </thead>
        <tbody>
          <tr><th scope="row">Money, benefits and rights</th><td><a href="https://www.citizensadvice.org.uk/benefits/" {...ext}>Citizens Advice</a> (free), or a benefits calculator such as <a href="https://www.turn2us.org.uk/" {...ext}>Turn2us</a>.</td></tr>
          <tr><th scope="row">Medical or pain relief questions</th><td>The person&apos;s GP or pharmacist. NHS 111 for urgent advice, 999 in an emergency.</td></tr>
          <tr><th scope="row">Support for you as a carer</th><td>Your local council&apos;s adult social services, for a free carer&apos;s assessment. Carers UK&apos;s free helpline on 0808 808 7777.</td></tr>
          <tr><th scope="row">Arthritis and benefits advice</th><td>Our helpline on <a href={`tel:${CONTACT_PHONE_TEL}`}>{CONTACT_PHONE}</a> (Monday to Friday, 10am to 4pm) offers advice about diagnosis and benefits. See the <Link to="/helpline">helpline page</Link>.</td></tr>
          <tr><th scope="row">Peer support</th><td>Ask about our <Link to="/community/connect-groups">Connect Groups</Link>.</td></tr>
        </tbody>
      </table>
      <p>
        For rheumatoid arthritis, NRAS runs a free helpline on 0800 298 7650.
      </p>

      <h2>Benefits you or the person you care for may be able to claim</h2>
      <ul>
        <li>
          <strong>Carer&apos;s Allowance:</strong> <a href="https://www.gov.uk/carers-allowance" {...ext}>GOV.UK</a> says you could get £86.45 a week if you care for someone for at least 35 hours a week and they get a qualifying benefit, such as the daily living part of PIP, Attendance Allowance, or the middle or highest care rate of Disability Living Allowance. You do not have to be related to them or live with them, and you get National Insurance credits for each week you receive it. In Scotland, apply for <a href="https://www.mygov.scot/carer-support-payment" {...ext}>Carer Support Payment</a> instead. Our article on <Link to="/blog/carers-allowance-help-if-you-care-for-someone">Carer&apos;s Allowance</Link> has more detail.
        </li>
        <li>
          <strong>PIP</strong> for the person you care for, usually if they are under State Pension age when they first claim. Read our <Link to="/guides/benefits-pip">PIP guide</Link> and use the free <Link to="/resources/pip-evidence-diary">PIP evidence diary</Link>.
        </li>
        <li>
          <strong>Attendance Allowance</strong> if they are at State Pension age or older and need help looking after themselves. <a href="https://www.gov.uk/attendance-allowance" {...ext}>GOV.UK</a> lists £76.70 or £114.60 a week. In Scotland, this is Pension Age Disability Payment. See our <Link to="/blog/attendance-allowance-arthritis-frailty-uk">Attendance Allowance article</Link>.
        </li>
      </ul>
      <p>Benefit rules and rates change, so check GOV.UK or Citizens Advice before you claim.</p>

      <h2>Getting a carer&apos;s assessment</h2>
      <p>
        Contact adult social services at your local council and ask for a carer&apos;s assessment. The <a href="https://www.nhs.uk/social-care-and-support/support-and-benefits-for-carers/carer-assessments/" {...ext}>NHS</a> says it is free and anyone over 18 can ask for one.
        It can recommend things like someone to take over caring so you can have a break, help with housework, or putting you in touch with local support groups.
        You can ask for it at the same time as a needs assessment for the person you care for. Read our <Link to="/blog/carers-assessment-arthritis-frailty-uk">carer&apos;s assessment article</Link>.
      </p>

      <h2>Helping with pain and flares</h2>
      <p>
        Our practical guide to <Link to="/guides/supporting-someone-with-arthritis">supporting someone with arthritis at home</Link> covers pain relief routines, pacing, medicines, moving around safely and bad-day plans in detail.
      </p>
      <ul>
        <li>Agree a plan before the next flare using our free <Link to="/resources/flare-action-plan">flare action plan</Link>, and read <Link to="/arthritis-flare-ups">what to do in a flare</Link>.</li>
        <li>Questions about pain relief go to their pharmacist or GP. We can&apos;t advise on medicines.</li>
        <li>For gentle movement at home, see our <Link to="/guides/exercise">arthritis exercise guide</Link>.</li>
        <li>A suddenly hot, red, swollen joint with a high temperature, or feeling very unwell, needs urgent advice from NHS 111.</li>
      </ul>

      <h2>Helping with a PIP claim</h2>
      <ul>
        <li>Read the <Link to="/guides/benefits-pip">PIP guide</Link> together.</li>
        <li>Gather evidence such as clinic letters and a medication list, and keep a diary of bad days with the <Link to="/resources/pip-evidence-diary">PIP evidence diary</Link>.</li>
        <li>Describe what a typical day is like, not only the best or worst day.</li>
        <li>Get free help from Citizens Advice.</li>
      </ul>

      <h2>Looking after yourself</h2>
      <p>
        Caring can be tiring, and it is easy to put your own health last. A carer&apos;s assessment is a chance to ask for breaks and practical help, and Carers UK&apos;s helpline can talk through your options. Our guide to <Link to="/guides/carer-support-arthritis-uk">support for carers</Link> covers carer benefits in each UK nation, Carer&apos;s Credit and carer&apos;s leave from work.
        Our articles may help: <Link to="/blog/carers-how-to-help-without-taking-over-uk">helping without taking over</Link>, <Link to="/blog/carer-burnout-arthritis-frailty-uk">carer burnout</Link>, <Link to="/blog/respite-care-arthritis-frailty-carers-uk">respite care</Link> and <Link to="/blog/caring-for-parent-with-arthritis">caring for a parent with arthritis</Link>.
      </p>
      <HealthInformationDisclaimer />
    </SupportPageLayout>
  );
}
