import { Link } from "react-router-dom";
import AnswerGuideShell from "./AnswerGuideShell";
import { EXTERNAL_LINK as ext, NHS_OA, NHS_RA } from "@/data/answerGuides";
import { SRC_ARTHRITIS_UK, SRC_NRAS } from "@/data/nimtGuides";
import { PEER_SUPPORT_PAGE } from "@/data/round4Guides";

export default function ArthritisPeerSupport() {
  return (
    <AnswerGuideShell page={PEER_SUPPORT_PAGE} badge="Peer support">
      <p>
        Appointments are short, and even kind friends and family cannot fully understand flares, pacing or treatment side effects unless they have lived them. Peer
        support fills that gap: people with arthritis talking to each other, in person, online or one to one. The <a href={NHS_OA.url} {...ext}>NHS</a> and{" "}
        <a href={NHS_RA.url} {...ext}>NHS rheumatoid arthritis</a> pages both note that many people find it helpful to talk to others in a similar position. This guide
        explains the options and how to join.
      </p>

      <h2>Our Connect Groups</h2>
      <p>
        Living With Arthritis runs <Link to="/community/connect-groups">Connect Groups</Link>: free peer support groups, each run by a physiotherapist, with up to 30
        people. To ask about a group, use the enquiry on the Connect Groups page and tell us whether you are looking for online or in-person support, and your area if
        relevant. You do not need to share your medical history to ask, and asking is an enquiry, not a booking: we will tell you what is available to you.
      </p>

      <h2>Other peer support in the UK</h2>
      <p>If our groups do not suit you, these charities also run free peer support (checked on their own websites on 28 November 2026):</p>
      <ul>
        <li>
          <a href={SRC_ARTHRITIS_UK.url} {...ext}>Arthritis UK</a>: Arthritis Connect, a free online community and app, plus local groups around the UK.
        </li>
        <li>
          <a href={SRC_NRAS.url} {...ext}>NRAS</a>: JoinTogether online groups and local groups run by volunteers, for people with rheumatoid arthritis.
        </li>
        <li>
          <strong>Arthritis Action</strong>: online groups as part of its self-management support.
        </li>
      </ul>
      <p>
        Your GP practice may also be able to help: many practices have a social prescribing link worker who can connect you with local groups and activities, including
        ones that are not arthritis-specific.
      </p>

      <h2>What to expect at a group</h2>
      <p>
        Groups are informal. People share what is working for them, talk through hard weeks, and ask practical questions: how others pace a working day, manage a flare,
        or prepare for an appointment. You can join in as much or as little as you like, and just listening is fine, especially at first. Groups do not give individual
        medical advice, and peer support never replaces your GP, pharmacist or clinical team: if something in a group worries you, check it with your own team or our{" "}
        <Link to="/helpline">helpline</Link>.
      </p>

      <h2>Online or in person?</h2>
      <p>
        In-person groups suit people who want local contact and can travel; they often become a regular social fixture. Online groups and communities suit people whose
        symptoms make travelling hard, who live far from a group, or who prefer to dip in from home at their own pace. Many people use both: an online community for
        quick questions, and a local group for company.
      </p>

      <h2>Just been diagnosed?</h2>
      <p>
        Peer support can be especially valuable in the first months, when everything is new and the questions are everyday ones. Start with our{" "}
        <Link to="/guides/newly-diagnosed">newly diagnosed guide</Link> for the first steps, then let a group help you turn them into habits. Our{" "}
        <Link to="/guides/self-management-arthritis">self-management guide</Link> covers the techniques groups often share, and the{" "}
        <Link to="/living-with-arthritis">daily living hub</Link> has practical help for day-to-day tasks.
      </p>

      <h2>Related guides</h2>
      <ul>
        <li><Link to="/community/connect-groups">Connect Groups: ask about a group</Link></li>
        <li><Link to="/guides/newly-diagnosed">Newly diagnosed with arthritis</Link></li>
        <li><Link to="/guides/uk-arthritis-helplines-and-support">UK arthritis helplines compared</Link></li>
        <li><Link to="/guides/supporting-someone-with-arthritis">Supporting someone with arthritis: practical help for carers</Link></li>
      </ul>
    </AnswerGuideShell>
  );
}
