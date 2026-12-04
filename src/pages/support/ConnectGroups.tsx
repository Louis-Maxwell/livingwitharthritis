import { Link } from "react-router-dom";
import SupportPageLayout from "./SupportPageLayout";
import { CONNECT_GROUPS_PAGE } from "@/data/supportPages";

export default function ConnectGroups() {
  return (
    <SupportPageLayout
      page={CONNECT_GROUPS_PAGE}
      badge="Peer support"
      breadcrumbs={[{ label: "Community", href: "/community" }, { label: "Connect Groups" }]}
      responsibility={<p>Run by Living With Arthritis. Details of other charities&apos; peer support were checked on their own websites on 28 November 2026. Group size and facilitation confirmed on 29 November 2026.</p>}
    >
      <section aria-labelledby="connect-enquiry-heading" className="not-prose mb-8 rounded-xl border border-primary/20 bg-primary/5 p-5 sm:p-6">
        <h2 id="connect-enquiry-heading" className="text-xl font-semibold text-foreground">Ask about a group</h2>
        <p className="mt-3">Tell us whether you are looking for online or in-person peer support, and your area if relevant. You do not need to share your medical history to ask.</p>
        <a href="/contact" className="mt-4 inline-flex min-h-11 items-center justify-center rounded-lg bg-primary px-5 py-3 font-semibold text-primary-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary">Ask about Connect Groups</a>
        <p className="mt-3 text-sm text-muted-foreground">This is an enquiry, not a group booking or confirmation of a place. The contact form opens a draft in your email app. Check it and press Send there.</p>
      </section>

      <h2>How Connect Groups are run</h2>
      <ul>
        <li><strong>Who runs them:</strong> each group is run by a physiotherapist.</li>
        <li><strong>Group size:</strong> up to 30 people.</li>
        <li><strong>Cost:</strong> free to join.</li>
      </ul>
      <p>Ask us about the groups available to you using the enquiry button above.</p>

      <h2>Why peer support helps</h2>
      <p>
        The NHS says many people with <a href="https://www.nhs.uk/conditions/osteoarthritis/living-with/" rel="noopener noreferrer" target="_blank">osteoarthritis</a> or <a href="https://www.nhs.uk/conditions/rheumatoid-arthritis/living-with/" rel="noopener noreferrer" target="_blank">rheumatoid arthritis</a> find it helpful to talk to other people in a similar position, in a group or one to one.
      </p>
      <p>
        Peer support can help when appointments are short and friends or family do not fully understand flares, pacing or treatment side effects.
        A group is a space to share what is working, ask practical questions and feel less alone. It does not replace your GP, pharmacist or clinical team, and no individual medical advice is given in groups.
      </p>

      <h2>Other peer support in the UK</h2>
      <p>If our groups don&apos;t suit you, these charities also run free peer support:</p>
      <ul>
        <li><a href="https://www.arthritis-uk.org/information-and-support/support-and-resources/online-community/" rel="noopener noreferrer" target="_blank">Arthritis UK</a>: Arthritis Connect, a free online community and app, plus local groups.</li>
        <li><a href="https://nras.org.uk/get-support/" rel="noopener noreferrer" target="_blank">NRAS</a>: JoinTogether online groups and local groups run by volunteers, for rheumatoid arthritis.</li>
        <li><a href="https://www.arthritisaction.org.uk/" rel="noopener noreferrer" target="_blank">Arthritis Action</a>: online groups as part of its self-management support.</li>
      </ul>

      <h2>Looking for a buddy?</h2>
      <p>
        One-to-one buddy matching has moved into Connect Groups, so support stays in one place. Old links to the buddy page now come here.
      </p>

      <h2>More support</h2>
      <ul>
        <li><Link to="/helpline">Our helpline</Link>, for advice about your diagnosis and benefits.</li>
        <li><Link to="/guides/arthritis-peer-support">Arthritis peer support groups</Link>: how peer support works and how to find and join a group.</li>
        <li><Link to="/guides/caring-for-someone-with-arthritis">Caring for someone with arthritis</Link>: who to contact as a carer.</li>
        <li><Link to="/guides/newly-diagnosed">Newly diagnosed</Link>: first steps after a diagnosis.</li>
        <li><Link to="/guides/free-arthritis-resources-uk">Free UK arthritis support compared</Link>.</li>
      </ul>
    </SupportPageLayout>
  );
}
