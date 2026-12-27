import { Link } from "react-router-dom";
import SupportPageLayout from "./SupportPageLayout";
import { HELPLINE_PAGE } from "@/data/supportPages";
import { CONTACT_EMAILS, CONTACT_PHONE, CONTACT_PHONE_TEL, HELPLINE_HOURS, HELPLINE_FESTIVE_NOTICE } from "@/config/contact";

const ext = { rel: "noopener noreferrer", target: "_blank" } as const;

export default function Helpline() {
  return (
    <SupportPageLayout
      page={HELPLINE_PAGE}
      badge="Helpline"
      breadcrumbs={[{ label: "Community", href: "/community" }, { label: "Helpline" }]}
      responsibility={<p>Run by Living With Arthritis. Information about other services was checked on their own websites on 29 November 2026.</p>}
    >
      <h2>How to reach us</h2>
      <p><strong>{HELPLINE_FESTIVE_NOTICE}</strong></p>
      <ul>
        <li>Phone: <a href={`tel:${CONTACT_PHONE_TEL}`}>{CONTACT_PHONE}</a>, {HELPLINE_HOURS}.</li>
        <li>Email: <a href={`mailto:${CONTACT_EMAILS.info}`}>{CONTACT_EMAILS.info}</a>, if you would rather write.</li>
        <li>Cost: our support is free. {CONTACT_PHONE} is a UK mobile number, so your provider&apos;s usual charge for calling a mobile applies.</li>
      </ul>

      <h2>Who can call</h2>
      <p>
        Anyone in the UK living with arthritis or joint pain can call, whether you are newly diagnosed, still waiting for a diagnosis or have lived with arthritis for years.
        Family members, friends and carers are welcome to call too.
      </p>

      <h2>What happens when you call</h2>
      <ol>
        <li>Tell us what you would like help with. It might be a new diagnosis, a benefits claim such as PIP, or finding the right information.</li>
        <li>We listen and talk it through with you in plain English.</li>
        <li>We point you to guides, tools or other services that fit your situation, such as your GP, pharmacist, Citizens Advice or another charity.</li>
      </ol>
      <p>Calls are confidential. We only share information if there is a safeguarding concern.</p>

      <h2>What we can help with</h2>
      <ul>
        <li>Understanding what your diagnosis means, in plain English. Our <Link to="/guides/newly-diagnosed">newly diagnosed guide</Link> is a good place to start.</li>
        <li>Your benefits options, such as Personal Independence Payment (PIP), and what evidence helps. See our <Link to="/guides/benefits-pip">PIP guide</Link>, <Link to="/guides/pip-assessment-arthritis">how the PIP assessment works</Link> and the free <Link to="/resources/pip-evidence-diary">PIP evidence diary</Link>.</li>
        <li>Finding the right guide on this website, such as <Link to="/guides/exercise">home exercises</Link> or the <Link to="/resources/flare-action-plan">flare action plan</Link>.</li>
        <li>Peer support: ask about our <Link to="/community/connect-groups">Connect Groups</Link>.</li>
        <li>Caring for someone with arthritis: our guide on <Link to="/guides/caring-for-someone-with-arthritis">who to contact as a carer</Link> covers benefits, carer&apos;s assessments and support.</li>
      </ul>

      <h2>When not to call us</h2>
      <p>We don&apos;t diagnose, prescribe or advise on medicines, and we don&apos;t replace your clinical team. For medical questions, speak to your GP or pharmacist.</p>
      <ul>
        <li><strong>Call 999</strong> in an emergency.</li>
        <li><strong>Contact <a href="https://111.nhs.uk/" {...ext}>NHS 111</a></strong> urgently if you have sudden severe joint pain, a hot, swollen joint with a high temperature, or feel very unwell.</li>
      </ul>

      <h2>Other free UK helplines</h2>
      <p>These numbers and hours were read on each organisation&apos;s own website on 29 November 2026.</p>
      {/* Directory of other organisations: names, numbers and hours must stay in
          English, and Weglot re-translation of this block was burning the word budget. */}
      <table data-wg-notranslate="true">
        <thead>
          <tr><th scope="col">Organisation</th><th scope="col">Helps with</th><th scope="col">Phone and hours</th></tr>
        </thead>
        <tbody>
          <tr><th scope="row"><a href="https://www.arthritis-uk.org/get-help/" {...ext}>Arthritis UK</a></th><td>Information about arthritis and over 200 musculoskeletal conditions</td><td>0800 5200 520, Monday to Friday, 9am to 6pm (closed from 12pm on the last Friday of each month)</td></tr>
          <tr><th scope="row"><a href="https://nras.org.uk/get-support/" {...ext}>NRAS</a></th><td>Rheumatoid arthritis, for people with RA and their family, friends and colleagues</td><td>0800 298 7650, Monday to Friday, 9.30am to 4.30pm</td></tr>
          <tr><th scope="row"><a href="https://www.carersuk.org/help-and-advice/helpline-and-other-support/" {...ext}>Carers UK</a></th><td>Information and signposting if you look after someone</td><td>0808 808 7777, Monday to Friday, 9am to 6pm</td></tr>
          <tr><th scope="row"><a href="https://www.ageuk.org.uk/services/age-uk-advice-line/" {...ext}>Age UK Advice Line</a></th><td>Older people, their families, friends and carers</td><td>0800 678 1602, 8am to 7pm, every day of the year</td></tr>
          <tr><th scope="row"><a href="https://www.citizensadvice.org.uk/about-us/contact-us/contact-us/contact-us/" {...ext}>Citizens Advice</a></th><td>Benefits, money and other problems</td><td>Adviceline (England) 0800 144 8848, usually Monday to Friday, 9am to 5pm. Advicelink (Wales) 0800 702 2020, Monday to Friday, 8am to 7pm and Saturday, 9am to 1pm</td></tr>
        </tbody>
      </table>
      <p>Opening hours can change, so check each organisation&apos;s website before you call. Our guide to <Link to="/guides/uk-arthritis-helplines-and-support">UK arthritis helplines</Link> compares them in more detail, including which to call first.</p>
    </SupportPageLayout>
  );
}
