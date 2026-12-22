import { Link } from "react-router-dom";
import AnswerGuideShell from "./AnswerGuideShell";
import { EXTERNAL_LINK as ext, NEWLY_DIAGNOSED_RA_PAGE, NHS_RA, NICE_NG100 } from "@/data/answerGuides";
import { CONTACT_PHONE, CONTACT_PHONE_TEL } from "@/config/contact";

export default function NewlyDiagnosedRheumatoidArthritis() {
  return (
    <AnswerGuideShell page={NEWLY_DIAGNOSED_RA_PAGE} badge="Rheumatoid arthritis">
      <h2>What is rheumatoid arthritis?</h2>
      <p>
        The <a href={NHS_RA.url} {...ext}>NHS</a> describes rheumatoid arthritis as a long-term condition that causes pain, swelling and stiffness in the joints, usually the hands, feet and wrists. It is an autoimmune disease: the immune system attacks the cells that line the joints by mistake. There may be periods when symptoms get worse, called flare-ups or flares. There is no cure, but early treatment can stop it getting worse and reduce the risk of joint damage. Our <Link to="/conditions/rheumatoid-arthritis">rheumatoid arthritis guide</Link> covers symptoms in more detail.
      </p>

      <h2>What should I do first after a rheumatoid arthritis diagnosis?</h2>
      <p>These steps follow the <a href={NICE_NG100.url} {...ext}>NICE guideline on rheumatoid arthritis in adults (NG100)</a>.</p>
      <ol>
        <li><strong>Start treatment early.</strong> NICE recommends a first disease-modifying medicine as soon as possible, ideally within 3 months of persistent symptoms starting.</li>
        <li><strong>Understand your options.</strong> Your team should explain the risks and benefits of each treatment in a way you understand, and agree your care with you. Ask for written information too.</li>
        <li><strong>Know your named contact.</strong> NICE says you should have a named member of the team, for example a specialist nurse, who coordinates your care.</li>
        <li><strong>Know how to get help in a flare.</strong> You should have rapid access to specialist care for flares and information on when and how to use it.</li>
        <li><strong>Keep up with monitoring.</strong> NICE says your medicines need ongoing monitoring, so keep any monitoring appointments your team books.</li>
        <li><strong>Ask about education.</strong> NICE says you should be offered the chance to join self-management programmes if you want to learn more.</li>
      </ol>
      <p>
        Keeping a short symptom diary helps you and your team see what is changing. Our <Link to="/resources/flare-action-plan">free flare action plan</Link> can help you plan ahead, and our <Link to="/guides/newly-diagnosed">newly diagnosed checklist</Link> has questions to take to appointments.
      </p>

      <h2>What treatment will I be offered first?</h2>
      <p>
        NICE recommends starting with one conventional disease-modifying anti-rheumatic drug (cDMARD): oral methotrexate, leflunomide or sulfasalazine. Hydroxychloroquine may be considered instead for mild or palindromic disease. Your team may also consider a short course of steroids (glucocorticoids) as a bridge while the new medicine starts to work. Read more in our guide to <Link to="/guides/dmards-vs-biologics">DMARDs and biologics</Link>. Ask your pharmacist or rheumatology team about side effects and other medicines you take.
      </p>

      <h2>What is the aim of rheumatoid arthritis treatment?</h2>
      <p>
        NICE calls the approach <strong>treat-to-target</strong>. The aim is remission, or low disease activity if remission cannot be reached. Until you reach the target, your team may measure a blood test (C-reactive protein, CRP) and a disease activity score such as DAS28 monthly. If the first medicine does not work well enough, other DMARDs can be added or tried, one after another.
      </p>

      <h2>Who else can help me with rheumatoid arthritis?</h2>
      <p>NICE says adults with rheumatoid arthritis should have access to a multidisciplinary team, including:</p>
      <ul>
        <li><strong>specialist physiotherapy</strong> to improve fitness, encourage regular exercise and learn exercises for flexibility and strength (see our <Link to="/exercises">free home exercises</Link>)</li>
        <li><strong>occupational therapy</strong> if everyday activities or hand function are difficult (see our <Link to="/blog/hand-exercises-for-arthritis">hand exercises</Link>)</li>
        <li>a <strong>podiatrist</strong> if you have foot problems</li>
        <li><strong>psychological support</strong>, such as relaxation, stress management and coping skills, to help you adjust</li>
      </ul>
      <p>
        Outside the NHS, NRAS runs a free rheumatoid arthritis helpline on 0800 298 7650. Our <Link to="/helpline">helpline</Link> on <a href={`tel:${CONTACT_PHONE_TEL}`}>{CONTACT_PHONE}</a> (Monday to Friday, 10am to 4pm) offers advice about your diagnosis and benefits, and our <Link to="/community/connect-groups">Connect Groups</Link> offer peer support. If daily living is harder, read our <Link to="/guides/benefits-pip">PIP guide</Link>. Family members can read our guide for <Link to="/guides/caring-for-someone-with-arthritis">people caring for someone with arthritis</Link>.
      </p>

      <h2>Will changing my diet help rheumatoid arthritis?</h2>
      <p>
        NICE says there is no strong evidence that changing your diet will help your arthritis. If you want to try, you could follow the principles of a Mediterranean diet: more bread, fruit, vegetables and fish, less meat, and plant-oil products instead of butter and cheese. Our <Link to="/guides/diet">arthritis diet guide</Link> has practical ideas. NICE also says complementary therapies may give short-term relief but have little or no evidence of long-term benefit, and should not replace your treatment.
      </p>

      <h2>Can I keep working with rheumatoid arthritis?</h2>
      <p>
        Many people can. The NHS says early diagnosis and the right treatment let many people go months or even years between flares, which can help them lead full lives and continue regular employment. Daily tasks may take longer, so you may need to adapt how you do them.
      </p>
    </AnswerGuideShell>
  );
}
