import { Link } from "react-router-dom";
import AnswerGuideShell from "./AnswerGuideShell";
import { EXTERNAL_LINK as ext, NHS_OA, NICE_NG100 } from "@/data/answerGuides";
import { DIAGNOSIS_GUIDE_PAGE } from "@/data/round3Guides";

export default function ArthritisDiagnosisGuide() {
  return (
    <AnswerGuideShell page={DIAGNOSIS_GUIDE_PAGE} badge="Diagnosis">
      <p>
        If you have joint pain, stiffness or swelling that is not settling, the route to a diagnosis is usually the same: start with your GP, who can diagnose many types of arthritis
        and will refer you to a rheumatologist (a specialist in joints, muscles and bones) if an inflammatory type is possible. This guide walks through each step. If you are still
        working out whether your symptoms could be arthritis, start with <Link to="/guides/what-causes-joint-pain">what causes joint pain</Link>.
      </p>

      <h2>Your first step: the GP appointment</h2>
      <p>
        Book a GP appointment if joint pain stops you doing normal activities or affects your sleep, is getting worse or keeps coming back, has not improved after 2 weeks of treating
        it at home, or your joints are stiff for more than 30 minutes after waking up. At the appointment the GP will ask:
      </p>
      <ul>
        <li>When the pain started, and whether it came on suddenly or gradually.</li>
        <li>Which joints are affected, and whether the same joints hurt on both sides of your body.</li>
        <li>How long any morning stiffness lasts, and what the pain stops you doing day to day.</li>
        <li>About other symptoms, such as tiredness, rashes, mouth ulcers or a family history of arthritis or psoriasis.</li>
      </ul>
      <p>
        They will then examine the joints for swelling, warmth, movement and strength, and feel for tenderness. Many people are diagnosed and given a treatment plan by their GP.
        Others are referred on: to rheumatology if an inflammatory arthritis is possible, or to a physiotherapist or musculoskeletal service for osteoarthritis and mechanical pain.
      </p>
      <p>
        <strong>Get urgent advice the same day</strong> if a joint is hot and swollen and you have a high temperature or feel unwell: this can be a joint infection (septic arthritis),
        which needs emergency treatment. Contact your GP, NHS 111 or go to A&amp;E.
      </p>

      <h2>How osteoarthritis is diagnosed</h2>
      <p>
        Osteoarthritis is usually diagnosed from your symptoms and an examination, without any test. The <a href={NHS_OA.url} {...ext}>NHS</a> says a GP may suspect osteoarthritis
        if you are 45 or older, your pain gets worse the more you use the joint, and any morning stiffness lasts less than 30 minutes. Blood tests do not diagnose osteoarthritis,
        and an X-ray is not routinely needed, although one may be arranged if the diagnosis is unclear or another problem needs ruling out. Read more about the condition on our{" "}
        <Link to="/conditions/osteoarthritis">osteoarthritis page</Link>.
      </p>

      <h2>How inflammatory arthritis is diagnosed</h2>
      <p>
        Inflammatory types, such as <Link to="/conditions/rheumatoid-arthritis">rheumatoid arthritis</Link> and <Link to="/conditions/psoriatic-arthritis">psoriatic arthritis</Link>,
        are caused by the immune system and need specialist diagnosis. The pattern that raises suspicion is painful, swollen joints with morning stiffness lasting more than 30 minutes,
        often in the small joints of the hands and feet, sometimes with severe tiredness. The GP will usually arrange blood tests (below) and refer you to rheumatology.
        There is no single test that confirms rheumatoid arthritis: the specialist weighs your symptoms, examination, blood tests and sometimes scans together, which is why early
        disease can take more than one appointment to pin down.
      </p>

      <h2>How gout is diagnosed</h2>
      <p>
        Gout usually announces itself with a sudden, very painful, hot and swollen joint, often the big toe. A blood test for uric acid supports the diagnosis, although the level can
        be normal during an attack. Sometimes fluid is taken from the joint with a needle to check for urate crystals and rule out infection. See our{" "}
        <Link to="/conditions/gout">gout page</Link> for the symptoms and treatment in full.
      </p>

      <h2>Blood tests explained</h2>
      <table>
        <thead>
          <tr><th scope="col">Test</th><th scope="col">What it shows</th></tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">ESR and CRP</th>
            <td>Markers of inflammation in the blood. Raised levels show inflammation is present but not what is causing it; they can also be normal in early inflammatory arthritis.</td>
          </tr>
          <tr>
            <th scope="row">Rheumatoid factor and anti-CCP</th>
            <td>Antibodies linked to rheumatoid arthritis. Anti-CCP in particular supports the diagnosis alongside symptoms, but some people with rheumatoid arthritis test negative for both.</td>
          </tr>
          <tr>
            <th scope="row">Uric acid</th>
            <td>High levels support a diagnosis of gout, because urate crystals trigger the attacks. Levels can fall during an attack itself, so timing matters.</td>
          </tr>
          <tr>
            <th scope="row">Full blood count and kidney/liver tests</th>
            <td>A general picture of your health, and a baseline before starting medicines such as disease-modifying drugs, which need regular monitoring blood tests.</td>
          </tr>
        </tbody>
      </table>
      <p>
        Blood tests support a diagnosis; they do not make one on their own. A normal result does not rule out arthritis, and an abnormal one does not confirm it.
      </p>

      <h2>Scans and X-rays explained</h2>
      <ul>
        <li><strong>X-ray:</strong> shows the bones and the space between them. It can reveal joint damage in established arthritis, but early inflammatory changes may not show.</li>
        <li><strong>Ultrasound:</strong> shows inflammation in the joint lining and around tendons, and can find early inflammation that an examination misses. It is often done in the rheumatology clinic.</li>
        <li><strong>MRI:</strong> gives the most detailed picture of joints, inflammation and early damage, and is used when the diagnosis is still uncertain after other tests.</li>
      </ul>

      <h2>Referral to rheumatology and timescales</h2>
      <p>
        Speed matters for inflammatory arthritis, because untreated inflammation damages joints. <a href={NICE_NG100.url} {...ext}>NICE</a> recommends that GPs refer anyone with
        suspected persistent joint inflammation (synovitis) of no clear cause within 3 working days, and that disease-modifying treatment starts as soon as possible after diagnosis.
        Other referrals are less urgent: in England you have a legal right to start consultant-led treatment within 18 weeks of referral, although real waiting times vary by area and
        specialty, and the other UK nations work to different standards. Our <Link to="/arthritis-waiting-list-help">waiting list help guide</Link> explains the rules where you live and
        what to do while you wait.
      </p>

      <h2>Before your appointments: track and photograph</h2>
      <p>
        You can make both appointments count for more by arriving with a short record of your symptoms. For a few weeks, note:
      </p>
      <ul>
        <li>Which joints hurt or swell, and how long morning stiffness lasts each day.</li>
        <li>How pain, stiffness and tiredness affect work, sleep and daily tasks.</li>
        <li>Photographs of swollen joints or rashes on bad days, as they may look normal by the appointment.</li>
        <li>What helps (rest, heat, painkillers, movement) and what makes things worse.</li>
      </ul>
      <p>
        If you have a rheumatology appointment coming up, our step-by-step guide to <Link to="/guides/first-rheumatology-appointment">preparing for your first rheumatology appointment</Link>{" "}
        turns this into a checklist.
      </p>

      <h2>Questions to ask</h2>
      <ul>
        <li>What type of arthritis do you think I have, and how sure are you?</li>
        <li>Do I need blood tests or scans, and what will they tell us?</li>
        <li>Are you referring me to a specialist? How long is the wait likely to be?</li>
        <li>What can I do for the pain and stiffness in the meantime?</li>
        <li>What should make me come back sooner, or seek urgent help?</li>
        <li>When will I be reviewed, and who do I contact if things get worse?</li>
      </ul>

      <h2>After your diagnosis</h2>
      <p>
        A diagnosis is the start of a plan, not the end of the road. You should know your treatment, how it will be monitored, what to do in a flare and when you will next be seen.
        Our <Link to="/guides/newly-diagnosed">newly diagnosed guide</Link> sets out the first steps and the support available, and our{" "}
        <Link to="/guides/self-management-arthritis">self-management guide</Link> covers the day-to-day techniques that help alongside treatment.
      </p>

      <h2>Related guides</h2>
      <ul>
        <li><Link to="/guides/first-rheumatology-appointment">How to prepare for your first rheumatology appointment</Link></li>
        <li><Link to="/guides/newly-diagnosed">Newly diagnosed with arthritis</Link></li>
        <li><Link to="/guides/what-causes-joint-pain">What causes joint pain?</Link></li>
        <li><Link to="/guides/causes-of-joint-pain-over-50">Causes of joint pain over 50</Link></li>
        <li><Link to="/conditions/early-arthritis-symptoms">Early arthritis symptoms</Link></li>
      </ul>
    </AnswerGuideShell>
  );
}
