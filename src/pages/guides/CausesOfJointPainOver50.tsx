import { Link } from "react-router-dom";
import AnswerGuideShell from "./AnswerGuideShell";
import { EXTERNAL_LINK as ext } from "@/data/answerGuides";
import { JOINT_PAIN_OVER_50_PAGE, NHS_GOUT_50, NHS_JOINT_PAIN_50, NHS_OA_50, NHS_PMR, NHS_RA_50 } from "@/data/nimtGuides";

export default function CausesOfJointPainOver50() {
  return (
    <AnswerGuideShell page={JOINT_PAIN_OVER_50_PAGE} badge="Joint pain">
      <p>
        This guide looks at the causes of joint pain that are more likely after 50. For all causes, including sprains and strains, read our guide to <Link to="/guides/what-causes-joint-pain">what causes joint pain</Link>. Do not self-diagnose: see a GP if you are worried.
      </p>

      <h2>Common causes of joint pain over 50</h2>
      <table>
        <thead>
          <tr><th scope="col">Possible cause</th><th scope="col">What the NHS says it can feel like</th></tr>
        </thead>
        <tbody>
          <tr><th scope="row"><Link to="/conditions/osteoarthritis">Osteoarthritis</Link></th><td>Pain and stiffness, and problems moving the joint, most often in the knees, hips and small joints of the hands. Pain is often worse when walking or using the joint, with stiffness after activity. It is the most common type of arthritis in the UK.</td></tr>
          <tr><th scope="row">Polymyalgia rheumatica (PMR)</th><td>Pain, stiffness and inflammation in the muscles around the shoulders, neck and hips, with morning stiffness lasting longer than 45 minutes. Most people diagnosed are over 65, and it is very rare under 50.</td></tr>
          <tr><th scope="row"><Link to="/conditions/gout">Gout</Link></th><td>Sudden, severe pain in a joint, usually the big toe, with hot, swollen, red skin over it. An attack usually lasts 1 to 2 weeks if untreated.</td></tr>
          <tr><th scope="row"><Link to="/conditions/rheumatoid-arthritis">Rheumatoid arthritis</Link></th><td>Pain, swelling and stiffness, usually in the hands, feet and wrists, often on both sides and worse after not moving, such as when you wake up.</td></tr>
          <tr><th scope="row">Bursitis</th><td>A warm, swollen joint that is more painful when you move it or press on it.</td></tr>
          <tr><th scope="row">Perimenopause and menopause</th><td>Aching and painful joints because of lower oestrogen levels.</td></tr>
        </tbody>
      </table>
      <p className="text-sm">
        Sources: <a href={NHS_JOINT_PAIN_50.url} {...ext}>NHS joint pain</a>, <a href={NHS_OA_50.url} {...ext}>osteoarthritis</a>, <a href={NHS_PMR.url} {...ext}>polymyalgia rheumatica</a>, <a href={NHS_GOUT_50.url} {...ext}>gout</a> and <a href={NHS_RA_50.url} {...ext}>rheumatoid arthritis</a>.
      </p>

      <h2>Morning stiffness: a useful clue to tell your GP</h2>
      <ul>
        <li>The <a href={NHS_OA_50.url} {...ext}>NHS</a> says a GP may suspect osteoarthritis if you are 45 or older, your pain gets worse the more you use the joint, and any morning stiffness lasts less than 30 minutes.</li>
        <li>Stiffness that lasts a long time in the morning can be a sign of rheumatoid arthritis.</li>
        <li>With polymyalgia rheumatica, the main symptom is muscle stiffness in the morning that lasts longer than 45 minutes.</li>
      </ul>
      <p>Note how long your stiffness lasts each morning for a week before your appointment. It helps your GP.</p>

      <h2>When to see a GP</h2>
      <ul>
        <li>Joint pain is stopping you doing normal activities or affecting your sleep.</li>
        <li>The pain or swelling is getting worse or keeps coming back.</li>
        <li>It has not improved after treating it at home for 2 weeks.</li>
        <li>Your joints are stiff for more than 30 minutes after waking up.</li>
        <li>You have pain and stiffness in your shoulders, neck or hips for more than a week.</li>
        <li>You have symptoms of gout for the first time.</li>
      </ul>
      <p>In many areas you can refer yourself to NHS musculoskeletal (MSK) services, such as physiotherapy, without seeing a GP first.</p>

      <h2>When to get urgent help</h2>
      <p><strong>Ask for an urgent GP appointment or contact NHS 111</strong> if:</p>
      <ul>
        <li>the joint is swollen and the skin around it feels hot</li>
        <li>you have joint pain and feel generally unwell, have a high temperature, or feel hot, cold or shivery</li>
        <li>you have PMR symptoms and get a new headache, pain in your jaw when eating or talking, or problems with your sight. The NHS says this can be temporal arteritis, which needs immediate attention</li>
      </ul>
      <p><strong>Go to A&amp;E or call 999</strong> if you have very bad joint pain after a fall or injury, cannot walk or put weight on the joint, or the joint has moved out of place.</p>

      <h2>Easing joint pain at home</h2>
      <p>The <a href={NHS_JOINT_PAIN_50.url} {...ext}>NHS</a> suggests:</p>
      <ul>
        <li>resting the joint if you can, but not stopping moving it completely</li>
        <li>an ice pack wrapped in a towel for up to 20 minutes every 2 to 3 hours</li>
        <li>asking a pharmacist or GP which painkiller to take</li>
        <li>losing weight if you are overweight, eating a healthy, balanced diet and exercising regularly</li>
        <li>not smoking</li>
      </ul>

      <h2>Related guides</h2>
      <ul>
        <li><Link to="/guides/what-causes-joint-pain">What causes joint pain?</Link></li>
        <li><Link to="/guides/can-arthritis-be-prevented">Can arthritis be prevented?</Link></li>
        <li><Link to="/guides/frailty-and-arthritis">Frailty and arthritis</Link></li>
        <li><Link to="/guides/newly-diagnosed">Newly diagnosed with arthritis</Link></li>
      </ul>
    </AnswerGuideShell>
  );
}
