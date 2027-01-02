import ApprovedClinicalArticle from "@/components/ApprovedClinicalArticle";
import { Link } from "react-router-dom";
import TopicClusterNav from "@/components/seo/TopicClusterNav";
import KeyFactsTable from "@/components/seo/KeyFactsTable";
import AnswerBox from "@/components/seo/AnswerBox";

const FIBRO_FACTS = [
  { fact: "What it is", detail: "Long-term pain and stiffness in muscles and joints across the body, with tiredness, unrefreshing sleep and difficulty with concentration or memory. It is not joint inflammation and does not damage joints." },
  { fact: "How it is diagnosed", detail: "There is no single test. A GP makes the diagnosis from the pattern of symptoms, usually when they have lasted more than three months, and may arrange blood tests to rule out anaemia or thyroid problems." },
  { fact: "First treatment step", detail: "NICE says to offer a supervised group exercise programme for chronic primary pain, and to encourage staying physically active. Build up slowly rather than in bursts." },
  { fact: "Medicines", detail: "NICE says to consider an antidepressant such as amitriptyline, duloxetine or sertraline, and not to start paracetamol, NSAIDs, opioids or gabapentinoids for chronic primary pain." },
  { fact: "Sleep", detail: "Unrefreshing sleep is part of the condition. A regular routine helps, and persistent sleep problems or unexplained daytime tiredness are worth assessing separately." },
  { fact: "Urgent help", detail: "Feeling hot, cold, shivery or generally unwell, or severe pain that starts suddenly or gets worse quickly, needs an urgent GP appointment or NHS 111." },
];

export default function Page() {
  return (
    <ApprovedClinicalArticle
      path="/conditions/fibromyalgia"
      leading={
        <>
          <AnswerBox question="What is fibromyalgia?">
            <p>
              Fibromyalgia is a long-term condition that causes pain in different areas of the body, along with
              tiredness, unrefreshing sleep and difficulty with concentration or memory. There is no single test. A GP
              makes the diagnosis from the pattern of symptoms, usually when they have lasted more than three months and
              other causes have been ruled out.
            </p>
          </AnswerBox>
          <KeyFactsTable
            caption="Fibromyalgia: key facts"
            rows={FIBRO_FACTS}
            sources={[
              { href: "https://www.nice.org.uk/guidance/ng193", label: "NICE NG193" },
              { href: "https://www.nhs.uk/conditions/fibromyalgia/", label: "NHS: Fibromyalgia" },
            ]}
          />
        </>
      }
    >
      <nav aria-label="More fibromyalgia and pain guides" className="max-w-4xl mx-auto px-4 pb-8 flex flex-col gap-3">
        <Link className="underline" to="/blog/how-is-fibromyalgia-diagnosed">How is fibromyalgia diagnosed?</Link>
        <Link className="underline" to="/blog/fibromyalgia-flare-ups-without-medication">Managing fibromyalgia flare-ups without medication</Link>
        <Link className="underline" to="/blog/fibro-fog-what-helps-concentration-problems">Fibro fog: what helps concentration problems</Link>
        <Link className="underline" to="/blog/pip-fibromyalgia-uk-apply">Applying for PIP with fibromyalgia</Link>
        <Link className="underline" to="/blog/turmeric-for-fibromyalgia-pain-what-is-known">Turmeric for fibromyalgia pain: what is known</Link>
        <Link className="underline" to="/conditions/arthritis">Arthritis guide: types, symptoms, causes and treatment</Link>
        <Link className="underline" to="/self-help">Self help</Link>
        <Link className="underline" to="/exercises">Exercises</Link>
        <Link className="underline" to="/guides/benefits-pip">Benefits: PIP</Link>
        <Link className="underline" to="/resources/flare-action-plan">Flare action plan</Link>
      </nav>
      <TopicClusterNav path="/conditions/fibromyalgia" />
    </ApprovedClinicalArticle>
  );
}
