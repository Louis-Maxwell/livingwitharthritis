import { Link } from "react-router-dom";
import AnswerGuideShell from "./AnswerGuideShell";
import { EXTERNAL_LINK as ext, JOINT_PAIN_CAUSES_PAGE, NHS_JOINT_PAIN, NHS_OA } from "@/data/answerGuides";

export default function WhatCausesJointPain() {
  return (
    <AnswerGuideShell page={JOINT_PAIN_CAUSES_PAGE} badge="Joint pain">
      <h2>What are the most common causes of joint pain?</h2>
      <p>
        Joint pain can be caused by an injury or by a longer-lasting problem such as arthritis. The <a href={NHS_JOINT_PAIN.url} {...ext}>NHS</a> lists these possible causes. Do not self-diagnose: see a GP if you are worried.
      </p>
      <table>
        <thead>
          <tr><th scope="col">Symptoms</th><th scope="col">Possible cause</th></tr>
        </thead>
        <tbody>
          <tr><td>Pain, swelling or bruising after intense or repetitive exercise</td><th scope="row">Sprain or strain</th></tr>
          <tr><td>Pain that is worse when walking and stiffness after activity, usually over the age of 45</td><th scope="row"><Link to="/conditions/osteoarthritis">Osteoarthritis</Link></th></tr>
          <tr><td>Warm, swollen joint that is more painful when you move it or press on it</td><th scope="row">Bursitis</th></tr>
          <tr><td>Pain and stiffness on both sides of your body that is worse after not moving, for example when you wake up</td><th scope="row"><Link to="/conditions/rheumatoid-arthritis">Rheumatoid arthritis</Link></th></tr>
          <tr><td>Hot, swollen toe joint (usually the big toe) with very bad pain that comes on suddenly, often overnight</td><th scope="row"><Link to="/conditions/gout">Gout</Link></th></tr>
          <tr><td>Hot, swollen joint that is difficult to move, with a high temperature or feeling hot, cold or shivery</td><th scope="row">Joint infection (<Link to="/blog/septic-arthritis-hot-swollen-joint-emergency">septic arthritis</Link>)</th></tr>
        </tbody>
      </table>
      <p>
        Perimenopause and menopause can also cause aching, painful joints because of lower oestrogen levels. Read more in our article on <Link to="/blog/menopause-hrt-and-joint-pain">menopause and joint pain</Link>. If you are over 50, see <Link to="/guides/causes-of-joint-pain-over-50">causes of joint pain over 50</Link>.
      </p>

      <h2>How do I know if my joint pain is arthritis?</h2>
      <p>
        Only a GP or other health professional can tell you. The <a href={NHS_OA.url} {...ext}>NHS</a> says a GP may suspect osteoarthritis if you are 45 or older, your pain gets worse the more you use the joint, and any morning stiffness lasts less than 30 minutes. Longer stiffness in the morning can be a sign of rheumatoid arthritis. Our <Link to="/guides/arthritis-diagnosis-guide">arthritis diagnosis guide</Link> explains how GPs and specialists diagnose each type, including the blood tests and scans they use. If you have just been told you have arthritis, our <Link to="/guides/newly-diagnosed">newly diagnosed checklist</Link> explains what to do next.
      </p>

      <h2>When should I see a GP about joint pain?</h2>
      <ul>
        <li>Joint pain is stopping you doing normal activities or affecting your sleep.</li>
        <li>The pain or swelling is getting worse or keeps coming back.</li>
        <li>The pain has not improved after treating it at home for 2 weeks.</li>
        <li>Your joints are stiff for more than 30 minutes after waking up.</li>
        <li>Your child has joint problems.</li>
      </ul>
      <p>
        In many areas you can refer yourself to NHS community musculoskeletal (MSK) services, such as physiotherapy, without seeing a GP first. Our guide to <Link to="/guides/physio-self-referral-vs-gp-referral">physio self-referral</Link> explains how.
      </p>

      <h2>When is joint pain an emergency?</h2>
      <p><strong>Ask for an urgent GP appointment or contact NHS 111</strong> if:</p>
      <ul>
        <li>the joint is swollen and the skin around it feels hot</li>
        <li>you have joint pain and feel generally unwell, have a high temperature, or feel hot, cold or shivery</li>
      </ul>
      <p><strong>Go to A&amp;E or call 999</strong> if:</p>
      <ul>
        <li>you have very bad joint pain after a fall or injury</li>
        <li>you cannot walk or put weight on the joint</li>
        <li>the joint has moved out of place</li>
        <li>you have tingling or no feeling around the joint after an injury</li>
      </ul>

      <h2>How can I ease joint pain at home?</h2>
      <ul>
        <li>Rest the joint if you can, but do not stop moving it completely.</li>
        <li>Put an ice pack (or a bag of frozen peas) wrapped in a towel on the painful area for up to 20 minutes every 2 to 3 hours.</li>
        <li>Ask a pharmacist or GP which painkiller to take.</li>
        <li>Try to lose weight if you are overweight, eat a healthy, balanced diet and exercise regularly.</li>
        <li>Do not smoke.</li>
      </ul>
      <p>
        For gentle movement, see our <Link to="/exercises">free arthritis exercises for home</Link>, our <Link to="/blog/hand-exercises-for-arthritis">hand exercises</Link> and our <Link to="/guides/arthritis-pain-relief">arthritis pain relief guide</Link>. If you already have arthritis and it suddenly gets worse, follow our <Link to="/arthritis-flare-ups">flare-up advice</Link>.
      </p>

      <h2>How is joint pain treated?</h2>
      <p>
        Treatment depends on the cause, and sometimes the pain goes away without treatment. The NHS says treatment can include strong painkillers, antibiotics for an infection, physiotherapy, steroid injections, referral to hospital for an X-ray, scan or specialist treatment such as surgery, and advice on lifestyle changes such as doing more exercise.
      </p>
      <p>
        Worried about the risk of arthritis in future? Read <Link to="/guides/can-arthritis-be-prevented">can arthritis be prevented?</Link>
      </p>
    </AnswerGuideShell>
  );
}
