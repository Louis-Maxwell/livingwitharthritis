import { useEffect, useRef } from "react";
import { RotateCcw, RotateCw } from "lucide-react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import AnswerGuideShell from "./AnswerGuideShell";
import { buildHowTo } from "@/lib/jsonLd";
import { HAND_EXERCISES_PAGE as page, HAND_EXERCISE_STEPS } from "@/data/round4Guides";

const howTo = buildHowTo({
  name: page.h1,
  description: page.description,
  steps: HAND_EXERCISE_STEPS.map((s, i) => ({ ...s, url: `${page.path}#step-${i + 1}` })),
});

export default function HandExercisesArthritis() {
  const videoSection = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  /** Skip back or forward without leaving the keyboard or hunting for the scrub bar. */
  const skip = (seconds: number) => {
    const video = videoRef.current;
    if (!video) return;
    const end = Number.isFinite(video.duration) ? video.duration : Number.MAX_SAFE_INTEGER;
    video.currentTime = Math.min(Math.max(0, video.currentTime + seconds), end);
  };

  useEffect(() => {
    if (window.location.hash !== "#gentle-hand-exercises-video") return;
    const frame = window.requestAnimationFrame(() => {
      videoSection.current?.focus({ preventScroll: true });
      videoSection.current?.scrollIntoView({ block: "start" });
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  return (
    <>
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(howTo)}</script>
      </Helmet>
      <AnswerGuideShell page={page} badge="Exercises">
        <p>
          Stiff, achy fingers and thumbs make everyday things harder: jars, buttons, keys, phones. Gentle exercises cannot reverse arthritis, but they keep the joints
          moving, help the muscles that support your grip, and can make daily tasks easier. This routine takes a few minutes, needs no equipment beyond a table and a soft
          ball, and can be done sitting down. For the wider picture, see our <Link to="/exercises">exercise hub</Link> and our{" "}
          <Link to="/conditions/hand-arthritis">hand arthritis page</Link>.
        </p>

        <section ref={videoSection} id="gentle-hand-exercises-video" tabIndex={-1} aria-labelledby="gentle-hand-exercises-video-title" className="not-prose my-8 scroll-mt-44 rounded-2xl border border-border/50 bg-card p-4 sm:p-6">
          <h2 id="gentle-hand-exercises-video-title" className="font-display text-xl font-bold text-foreground sm:text-2xl">Gentle hand exercises: follow the booklet</h2>
          <p className="mt-2 text-muted-foreground">A narrated guide (4 min 34 sec) for adults with hand osteoarthritis. It uses the booklet's still photos and animated cues, not live-action demonstrations. Only try the hand gripper if a hand therapist has advised it for you.</p>
          <video
            ref={videoRef}
            aria-label="Gentle hand exercises booklet video"
            controls
            playsInline
            preload="none"
            poster="/exercise-videos/gentle-hand-exercises.jpg"
            width={960}
            height={960}
            className="mt-4 aspect-square w-full max-w-xl rounded-xl bg-muted"
          >
            <source src="/exercise-videos/gentle-hand-exercises.mp4" type="video/mp4" />
            <track kind="captions" srcLang="en-GB" label="English" src="/exercise-videos/gentle-hand-exercises.en-GB.vtt" />
            Your browser does not support the video player.
          </video>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => skip(-10)}
              aria-label="Skip back 10 seconds"
              className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-border/60 px-3 text-sm font-semibold text-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <RotateCcw className="h-4 w-4" aria-hidden />
              Back 10 seconds
            </button>
            <button
              type="button"
              onClick={() => skip(10)}
              aria-label="Skip forward 10 seconds"
              className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-border/60 px-3 text-sm font-semibold text-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <RotateCw className="h-4 w-4" aria-hidden />
              Forward 10 seconds
            </button>
          </div>
          <p className="mt-3 text-sm text-muted-foreground">Turn on captions in the player, or <a href="/downloads/gentle-hand-exercises.pdf" download className="font-semibold text-primary underline underline-offset-4">download the illustrated booklet (PDF, 12 pages)</a>.</p>
        </section>

        <h2>Before you start</h2>
        <ul>
          <li>Warm your hands first: warm water or a wheat bag makes stiff joints more comfortable to move.</li>
          <li>Move slowly, only as far as is comfortable. A mild ache is fine; sharp pain means stop or make the movement smaller.</li>
          <li>Little and often beats one long session: a few minutes, several times a day.</li>
          <li>Take off tight rings before you start if your fingers swell.</li>
        </ul>

        <h2>A gentle hand routine</h2>
        <ol>
          {HAND_EXERCISE_STEPS.map((s, i) => (
            <li key={s.name} id={`step-${i + 1}`}>
              <h3>{s.name}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>

        <h2>Exercising during a flare: your flare plan</h2>
        <p>
          When a hand joint flares, it becomes more painful, and sometimes hot and swollen. For a day or two, rest the hand from gripping and lifting, and use a cold pack
          (a bag of frozen peas wrapped in a tea towel) for short spells if the joint feels hot. Keep some gentle movement going: small finger bends and opens stop the
          joints stiffening up. As the flare settles, build back up to the full routine over a few days. If flares keep coming, or a joint stays hot and swollen, talk to
          your GP or rheumatology team rather than just pushing through.
        </p>
        <p>
          <strong>Get urgent advice the same day</strong> if a joint is hot and swollen and you have a high temperature or feel unwell: this can be a joint infection,
          which needs emergency treatment. Contact your GP, NHS 111 or go to A&amp;E.
        </p>

        <h2>Helping your hands day to day</h2>
        <p>
          Exercises work best alongside joint protection: spread loads across both hands, use larger handles and lever-style taps where you can, and alternate heavy and
          light tasks. A thumb or wrist splint can rest a painful joint during activities that strain it. An occupational therapist can advise on splints and gadgets
          tailored to your hands. Our <Link to="/guides/home-exercises-for-arthritis">home exercises guide</Link> covers whole-body routines, and our{" "}
          <Link to="/guides/self-management-arthritis">self-management guide</Link> covers pacing and flare planning in more depth.
        </p>

        <h2>When to get help</h2>
        <p>
          See your GP if hand pain is not settling, your hands keep swelling, you are losing grip or dropping things, or exercises are not helping after a few weeks. Ask
          about referral to a physiotherapist, occupational therapist or hand therapist, who can check your technique and tailor the exercises. Get urgent help for the
          warning signs in the flare section above, a finger or thumb you suddenly cannot move, or new numbness or pins and needles.
        </p>

        <h2>Getting support</h2>
        <p>
          If you are <Link to="/guides/newly-diagnosed">newly diagnosed with arthritis</Link>, start with our first-steps checklist. To talk things through, call the
          Living With Arthritis <Link to="/helpline">helpline on 07760 512 084</Link>, Monday to Friday, 10am to 4pm. Living With Arthritis is an independent
          registered charity (1218461).
        </p>

        <h2>Related guides</h2>
        <ul>
          <li><Link to="/conditions/hand-arthritis">Hand arthritis: symptoms and treatment</Link></li>
          <li><Link to="/guides/hip-exercises-arthritis">Hip exercises for arthritis at home</Link></li>
          <li><Link to="/guides/home-exercises-for-arthritis">Chair exercises at home for arthritis</Link></li>
          <li><Link to="/exercises">Exercise hub: all our exercise guides</Link></li>
        </ul>
      </AnswerGuideShell>
    </>
  );
}
