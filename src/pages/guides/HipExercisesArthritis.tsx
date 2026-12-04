import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import AnswerGuideShell from "./AnswerGuideShell";
import { buildHowTo } from "@/lib/jsonLd";
import { HIP_EXERCISES_PAGE as page, HIP_EXERCISE_STEPS } from "@/data/round4Guides";

const howTo = buildHowTo({
  name: page.h1,
  description: page.description,
  steps: HIP_EXERCISE_STEPS.map((s, i) => ({ ...s, url: `${page.path}#step-${i + 1}` })),
});

export default function HipExercisesArthritis() {
  return (
    <>
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(howTo)}</script>
      </Helmet>
      <AnswerGuideShell page={page} badge="Exercises">
        <p>
          A sore, stiff hip makes walking, stairs and getting out of a chair harder, and it is tempting to move less. In fact, keeping the muscles around the hip strong
          is one of the core treatments for hip arthritis: strong buttock and thigh muscles support the joint and make everyday movement easier. This guide gives a
          gentle routine you can do at home with a chair for support. For the condition itself, see our <Link to="/conditions/hip-arthritis">hip arthritis page</Link>,
          and for a longer osteoarthritis programme, our <Link to="/guides/hip-exercises-for-osteoarthritis">hip exercises for osteoarthritis</Link>.
        </p>

        <h2>Safety first</h2>
        <ul>
          <li>Always have a sturdy chair or worktop within reach for balance, and wear supportive shoes.</li>
          <li>Work at a level where pain stays manageable: mild aching up to about 4 out of 10, settling within 24 hours, is common when you start.</li>
          <li>If pain is higher, lasts into the next day, or you limp more, do fewer repetitions or smaller movements next time rather than stopping altogether.</li>
          <li>Stop and get advice for sharp pain, a catching or giving-way feeling, or pain after a fall.</li>
          <li>After a hip replacement, follow your surgical team&apos;s advice on exercises and positions to avoid; this routine does not replace it.</li>
        </ul>

        <h2>A gentle home routine</h2>
        <ol>
          {HIP_EXERCISE_STEPS.map((s, i) => (
            <li key={s.name} id={`step-${i + 1}`}>
              <h3>{s.name}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>

        <h2>How to progress</h2>
        <p>
          Start with a few repetitions of each exercise, 2 or 3 times a week on non-consecutive days, and add gentle movement or a short walk on the other days. When a
          move feels easy and your hip settles quickly afterwards, add a repetition or two, or hold the position a little longer. Progress in small steps over weeks,
          not days. Many people find a simple notebook helps: jot down what you did and how the hip felt the next day, and adjust from there.
        </p>

        <h2>Walking and other activity</h2>
        <p>
          Walking is good exercise for most people with hip arthritis: start with short walks on flat ground and build up gradually. If you limp, a walking stick held in
          the hand opposite the sore hip takes some load off the joint. Cycling and exercising in water are good alternatives if walking is very painful, because they
          keep the joint moving with less weight through it. Our <Link to="/exercises">exercise hub</Link> has more options, including seated routines.
        </p>

        <h2>Aids that can help</h2>
        <p>
          Small changes take strain off the hip: a firm, higher chair is easier to get out of than a low sofa, a raised toilet seat reduces the bend, and long-handled
          aids (a shoe horn, a reacher) reduce deep bending. An occupational therapist can assess your home and recommend what would help you most; ask your GP or local
          council how to arrange an assessment before buying fitted equipment.
        </p>

        <h2>When to get help</h2>
        <p>
          Get urgent advice if you cannot bear weight on the leg, have had a fall or injury, or a joint becomes hot and swollen with a high temperature. See your GP or a
          physiotherapist if pain keeps you awake, is not improving, or is limiting your daily life despite exercising: there may be more treatment to try, and our{" "}
          <Link to="/guides/fall-prevention-older-adults">fall prevention guide</Link> covers keeping steady on your feet.
        </p>

        <h2>Related guides</h2>
        <ul>
          <li><Link to="/guides/hip-exercises-for-osteoarthritis">Hip exercises for osteoarthritis: the 8-move routine</Link></li>
          <li><Link to="/conditions/hip-arthritis">Hip arthritis: symptoms and treatment</Link></li>
          <li><Link to="/guides/hand-exercises-arthritis">Hand exercises for arthritis</Link></li>
          <li><Link to="/exercises">Exercise hub: all our exercise guides</Link></li>
        </ul>
      </AnswerGuideShell>
    </>
  );
}
