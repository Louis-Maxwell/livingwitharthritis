import { Link } from "react-router-dom";
import AnswerGuideShell from "./AnswerGuideShell";
import { SELF_MANAGEMENT_PAGE } from "@/data/round2Guides";

export default function SelfManagementArthritis() {
  return (
    <AnswerGuideShell page={SELF_MANAGEMENT_PAGE} badge="Daily living">
      <p>
        Self-management is the part of arthritis care that happens between appointments: how you move, pace, rest, eat, sleep and respond when symptoms change.
        It works alongside your prescribed treatment, not instead of it. Our <Link to="/living-with-arthritis">daily living hub</Link> covers the practical side in more depth; this guide brings the techniques together.
      </p>

      <h2>Keep active, little and often</h2>
      <p>
        Regular activity strengthens the muscles that support your joints and can ease stiffness and pain. The NHS advises people with osteoarthritis to exercise regularly, and people with rheumatoid arthritis to stay active alongside their medicines.
        Start gently, build up gradually, and expect some short-lived aching when you try something new. Our <Link to="/exercises">exercise hub</Link> has joint-by-joint routines, and the <Link to="/guides/home-exercises-for-arthritis">home exercises guide</Link> collects NHS sitting and strength routines you can do at home.
      </p>

      <h2>Pace yourself and plan ahead</h2>
      <p>
        Pacing means spreading activity out so a good day does not cost you the next two. Break bigger jobs into smaller parts, alternate heavy and light tasks, and plan rest breaks before you are exhausted.
        Keeping a simple diary of activity, pain, stiffness and fatigue for a few weeks helps you spot your own pattern. The <Link to="/living-with-arthritis">daily living hub</Link> has more on pacing, fatigue, aids and making work manageable.
      </p>

      <h2>Manage pain day to day</h2>
      <p>
        Pain relief works best in layers: activity and pacing first, then the pain relief your GP or pharmacist advises for you, taken as directed.
        Our <Link to="/guides/arthritis-pain-relief">arthritis pain relief guide</Link> explains the options, and <Link to="/guides/understanding-pain">understanding pain</Link> explains why pain does not always mean damage.
      </p>

      <h2>Weight, food and sleep</h2>
      <p>
        If you are overweight, losing some weight reduces the load on weight-bearing joints and is one of the steps the NHS recommends for osteoarthritis. A Mediterranean-style eating pattern is a sensible base; our <Link to="/guides/diet">diet guide</Link> explains it.
        Pain often disturbs sleep, and poor sleep can make pain harder to bear, so a steady sleep routine is part of self-management too.
      </p>

      <h2>Plan for flares</h2>
      <p>
        A flare is a temporary worsening of pain, stiffness or swelling. Ease off the affected joint without stopping movement completely, use the pain relief you have been advised, and note what may have triggered it.
        Our printable <Link to="/resources/flare-action-plan">flare action plan</Link> sets out green, amber and red steps, and <Link to="/arthritis-flare-ups">arthritis flare-ups</Link> explains what to do. A hot, swollen joint with a temperature needs urgent advice: contact your GP or NHS 111.
      </p>

      <h2>Different types, different emphasis</h2>
      <ul>
        <li><strong>Osteoarthritis:</strong> activity, muscle strength and weight are central. The NHS says osteoarthritis does not necessarily get worse over time.</li>
        <li><strong>Rheumatoid arthritis and other inflammatory types:</strong> taking disease-modifying medicines as prescribed, and keeping the monitoring blood tests they need, matters most. NICE recommends starting treatment as soon as possible after diagnosis. Self-management supports that treatment; it cannot replace it.</li>
        <li><strong>Gout:</strong> long-term urate-lowering treatment, where prescribed, prevents attacks. Healthy lifestyle choices, such as alcohol-free days and losing weight if you are overweight, can reduce further attacks.</li>
      </ul>

      <h2>Work with your care team</h2>
      <p>
        Self-management works best when your care team knows what you are doing. Tell your GP or physiotherapist what helps and what does not, ask what to do between appointments, and keep reviews and blood tests even when you feel well.
        If you have just been diagnosed, our <Link to="/guides/newly-diagnosed">newly diagnosed guide</Link> sets out the first steps and the support available.
      </p>

      <h2>Related guides</h2>
      <ul>
        <li><Link to="/living-with-arthritis">Daily living support</Link></li>
        <li><Link to="/guides/arthritis-pain-relief">Arthritis pain relief</Link></li>
        <li><Link to="/guides/home-exercises-for-arthritis">Chair exercises at home for arthritis</Link></li>
        <li><Link to="/guides/hand-exercises-arthritis">Gentle hand exercises for arthritis</Link></li>
        <li><Link to="/guides/newly-diagnosed">Newly diagnosed with arthritis</Link></li>
      </ul>
    </AnswerGuideShell>
  );
}
