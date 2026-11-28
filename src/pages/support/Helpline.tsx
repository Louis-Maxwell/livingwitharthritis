import { Link } from "react-router-dom";
import SupportPageLayout from "./SupportPageLayout";
import { HELPLINE_PAGE } from "@/data/supportPages";
import { CONTACT_EMAILS, CONTACT_PHONE, CONTACT_PHONE_TEL } from "@/config/contact";

export default function Helpline() {
  return (
    <SupportPageLayout
      page={HELPLINE_PAGE}
      badge="Helpline"
      breadcrumbs={[{ label: "Community", href: "/community" }, { label: "Helpline" }]}
      responsibility={<p>Run by Living With Arthritis. Information about other services was checked on their own websites on 28 November 2026.</p>}
    >
      <h2>How to reach us</h2>
      <ul>
        <li>Phone: <a href={`tel:${CONTACT_PHONE_TEL}`}>{CONTACT_PHONE}</a>, on weekdays.</li>
        <li>Email: <a href={`mailto:${CONTACT_EMAILS.info}`}>{CONTACT_EMAILS.info}</a>, if you would rather write.</li>
        <li>Cost: our support is free. {CONTACT_PHONE} is a UK mobile number, so your provider&apos;s usual charge for calling a mobile applies.</li>
      </ul>

      <h2>What we can help with</h2>
      <ul>
        <li>Understanding what your diagnosis means, in plain English. Our <Link to="/guides/newly-diagnosed">newly diagnosed guide</Link> is a good place to start.</li>
        <li>Your benefits options, such as Personal Independence Payment (PIP), and what evidence helps. See our <Link to="/guides/benefits-pip">PIP guide</Link> and free <Link to="/resources/pip-evidence-diary">PIP evidence diary</Link>.</li>
        <li>Finding the right guide on this website, such as <Link to="/guides/exercise">home exercises</Link> or the <Link to="/resources/flare-action-plan">flare action plan</Link>.</li>
        <li>Peer support: ask about our <Link to="/community/connect-groups">Connect Groups</Link>.</li>
        <li>Caring for someone with arthritis: our guide on <Link to="/guides/caring-for-someone-with-arthritis">who to contact as a carer</Link> covers benefits, carer&apos;s assessments and support.</li>
      </ul>

      <h2>What we can&apos;t do</h2>
      <p>
        We don&apos;t diagnose, prescribe or advise on medicines, and we don&apos;t replace your clinical team. For medical questions, speak to your GP or pharmacist.
        If you have sudden severe joint pain, a hot, swollen joint with a high temperature, or feel very unwell, contact NHS 111 urgently. Call 999 in an emergency.
      </p>

      <h2>Other free UK helplines</h2>
      <ul>
        <li>Arthritis UK: <a href="https://www.arthritis-uk.org/get-help/" rel="noopener noreferrer" target="_blank">0800 5200 520</a>.</li>
        <li>NRAS (rheumatoid arthritis): <a href="https://nras.org.uk/get-support/" rel="noopener noreferrer" target="_blank">0800 298 7650</a>.</li>
        <li>Carers UK (if you look after someone): 0808 808 7777, as listed on the <a href="https://www.nhs.uk/social-care-and-support/support-and-benefits-for-carers/carer-assessments/" rel="noopener noreferrer" target="_blank">NHS carer&apos;s assessment page</a>.</li>
        <li>Citizens Advice, for benefits and money: <a href="https://www.citizensadvice.org.uk/benefits/" rel="noopener noreferrer" target="_blank">citizensadvice.org.uk</a>.</li>
      </ul>
      <p>Opening hours can change, so check them on each organisation&apos;s website before you call.</p>
    </SupportPageLayout>
  );
}
