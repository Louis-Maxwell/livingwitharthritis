import { Helmet } from "react-helmet-async";
import { enforceTitle } from "@/lib/seoMeta";
import TECHNICAL from "@/data/priorityPageTechnical.json";
import PRIORITY_FAQS from "@/data/priorityPageFaqs.json";
import { lazyWithRetry } from "@/lib/chunkRecovery";
import Header from "@/components/Header";
import { sanitizeHtml } from "@/utils/sanitizeHtml";
import { Suspense } from "react";
import { Link } from "react-router-dom";
import PageHero from "@/components/ui/PageHero";
import TableOfContents, { addHeadingIds } from "@/components/TableOfContents";
import PageSchema from "@/components/seo/PageSchema";
import GuideOnwardJourney from "@/components/guides/GuideOnwardJourney";
import ArticleHtmlWithNextStep from "@/components/ArticleHtmlWithNextStep";
import TopicClusterNav from "@/components/seo/TopicClusterNav";
import EducationalDisclaimerBox from "@/components/seo/EducationalDisclaimerBox";
import FaqAccordion from "@/components/faq/FaqAccordion";
import AeoEnhancement from "@/components/seo/AeoEnhancement";
import ArticleCitations from "@/components/blog/ArticleCitations";
import { CITATIONS_EXERCISE_HUB } from "@/data/clinical/ukCitations";


const Footer = lazyWithRetry(() => import("@/components/Footer"));

const EXERCISE_GUIDE_FAQS = [
  { question: "What is the best exercise for arthritis?", answer: "Low-impact aerobic activity (walking, swimming, cycling), strength training and a flexibility practice such as tai chi or yoga. NICE (NG226) recommends therapeutic exercise as a core treatment for osteoarthritis. The best exercise is the one you will keep doing most weeks." },
  { question: "Should I exercise if my joints hurt?", answer: "Usually yes. Some aching while you exercise is normal and should settle within about a day. If pain is much worse the next day or the joint swells, do less next time rather than stopping. Stop and get advice for sharp, catching pain, and get same-day help (NHS 111 or your GP) for a hot, red, swollen joint with fever." },
  { question: "How much exercise should someone with arthritis do per week?", answer: "Aim for 150 minutes of moderate aerobic activity per week (e.g. five 30-minute walks), plus 2 sessions of muscle-strengthening work, in line with UK Chief Medical Officer guidelines. Break it into 10-minute blocks if needed — short, frequent sessions count." },
  { question: "Is walking good for arthritis?", answer: "Yes. Walking is one of the most strongly evidenced exercises for knee and hip osteoarthritis. Start with 10–15 minutes on flat ground and build up. Supportive footwear and walking poles may improve comfort and confidence for some people." },
  { question: "Is swimming better than the gym for arthritis?", answer: "Swimming and water-based exercise remove weight-bearing stress, making them excellent during flares or for severe joint disease. Gym-based strength training, however, is essential for protecting joints long-term — most people benefit from a combination." },
  { question: "Can I do strength training with rheumatoid arthritis?", answer: "Yes — and you should. Progressive resistance training is safe and beneficial in stable RA, helping counter the muscle loss that comes with inflammation and steroid use. Avoid heavy loads during an acute flare and resume gradually once it settles." },
];

const CONTENT = `
<h2 id="why-exercise-matters">Why exercise helps arthritis</h2>
<p>Exercise is one of the main treatments for osteoarthritis. NICE guideline NG226 recommends therapeutic exercise, including muscle strengthening and general aerobic fitness, as a core treatment, and advises explaining that exercise is unlikely to harm your joints, even if it causes some extra aching at first. For rheumatoid arthritis, NICE NG100 says adults should have access to specialist physiotherapy to improve fitness, flexibility and muscle strength.</p>
<p>Many people worry that exercise will wear their joints out, so they rest. Too much rest usually makes things worse: muscles weaken, joints stiffen and everyday tasks get harder. Motion is lotion: little and often is the aim.</p>
<p>Benefits of regular exercise for arthritis include:</p>
<ul>
<li><strong>Less pain over time</strong> — stronger muscles and regular movement help many people manage pain</li>
<li><strong>Improved joint mobility</strong> — regular movement prevents stiffness and maintains range of motion</li>
<li><strong>Stronger muscles</strong> — muscles act as shock absorbers, protecting and stabilising joints</li>
<li><strong>Weight management</strong> — NICE says losing any amount of weight is likely to help if you are overweight and have osteoarthritis</li>
<li><strong>Better sleep</strong> — physical activity improves sleep quality, which in turn reduces pain perception</li>
<li><strong>Better mood</strong> — being active can help with low mood and stress</li>
<li><strong>Cardiovascular protection</strong> — vital for people with inflammatory arthritis who have increased heart disease risk</li>
<li><strong>Reduced fatigue</strong> — counterintuitively, regular exercise reduces the chronic fatigue associated with RA</li>
</ul>


<h2 id="joint-index">Joint exercise index (start here)</h2>
<p>Jump to the free joint-specific home routines:</p>
<ul>
<li><strong><a href="/guides/knee-exercises-for-osteoarthritis">Free knee exercises for osteoarthritis UK</a></strong> — 8-move NICE-aligned routine</li>
<li><strong><a href="/guides/hip-exercises-for-osteoarthritis">Hip exercises for osteoarthritis</a></strong> — 8-move physio-aligned routine</li>
<li><strong><a href="/exercises">Exercise hub</a></strong> — interactive library by joint</li>
<li><strong><a href="/guides/can-exercise-make-osteoarthritis-worse">Can exercise make osteoarthritis worse?</a></strong> — safety evidence</li>
<li><strong><a href="/guides/free-arthritis-resources-uk">Free arthritis resources UK</a></strong> — guides, home physio and tools (charity 1218461)</li>
</ul>

<h2 id="types-of-exercise">Types of Exercise for Arthritis</h2>
<p>A balanced arthritis exercise programme should include <strong>three types</strong> of activity:</p>

<h3 id="aerobic-exercise">1. Aerobic (Cardiovascular) Exercise</h3>
<p>Low-impact aerobic exercise improves cardiovascular fitness, helps manage weight, reduces inflammation and boosts mood. The health service recommends at least <strong>150 minutes of moderate-intensity activity per week</strong> (or 75 minutes of vigorous activity). For people with arthritis, suitable options include:</p>
<ul>
<li><strong>Walking</strong> — the most accessible exercise; start with 10–15 minutes and gradually increase. Nordic walking (with poles) may improve comfort and confidence for some people, but evidence on its effect on knee loading is mixed.</li>
<li><strong>Swimming and water aerobics</strong> — the water supports your weight, which many people with painful joints find easier. Many leisure centre pools run gentle or warm-water sessions</li>
<li><strong>Cycling</strong> — stationary or outdoor; very low joint impact. Excellent for knee OA</li>
<li><strong>Elliptical trainer</strong> — smooth, controlled movement without impact</li>
<li><strong>Rowing</strong> — full-body workout with minimal joint jarring</li>
</ul>
<p><strong>Tip:</strong> Start at a level you can manage and build up gradually. The "talk test" is useful — if you can hold a conversation while exercising, the intensity is about right. If joints are much sorer the next day, do a bit less next time.</p>

<h3 id="strength-training">2. Strength (Resistance) Training</h3>
<p>Strengthening the muscles around affected joints matters. Stronger muscles support and steady the joint. NICE recommends local muscle strengthening as part of exercise for osteoarthritis. UK guidance for adults is to do strengthening activities on at least two days a week.</p>
<p><strong>Key exercises by joint:</strong></p>

<h3>Knee exercises</h3>
<p>Full free programme: <a href="/guides/knee-exercises-for-osteoarthritis">Free knee exercises for osteoarthritis UK</a>.</p>
<ul>
<li><strong>Straight-leg raises</strong> — lie on your back, keep one leg bent and slowly raise the other, hold 5 seconds. 3 sets of 10.</li>
<li><strong>Wall squats</strong> — lean against a wall and slide down to a comfortable squat (30–45°), hold 10 seconds. 3 sets of 5–10.</li>
<li><strong>Step-ups</strong> — using a low step (15–20 cm), step up and down slowly. 2 sets of 10 per leg.</li>
<li><strong>Terminal knee extensions</strong> — seated, slowly straighten your knee against resistance (using a resistance band or ankle weight). 3 sets of 10.</li>
</ul>

<h3>Hip exercises</h3>
<p>Full free programme: <a href="/guides/hip-exercises-for-osteoarthritis">Hip exercises for osteoarthritis</a>.</p>
<ul>
<li><strong>Bridges</strong> — lie on your back with knees bent, lift hips toward the ceiling, hold 5 seconds. 3 sets of 10.</li>
<li><strong>Clamshells</strong> — lie on your side with knees bent, keep feet together and open the top knee like a clamshell. 3 sets of 15.</li>
<li><strong>Side-lying leg raises</strong> — lie on your side, raise the top leg slowly, hold 3 seconds. 3 sets of 10.</li>
<li><strong>Seated hip flexion</strong> — seated, lift one knee toward your chest, hold 5 seconds. 2 sets of 10.</li>
</ul>

<h3>Hand and wrist exercises</h3>
<ul>
<li><strong>Finger spreads</strong> — spread fingers wide, hold 5 seconds, relax. 10 repetitions.</li>
<li><strong>Fist making</strong> — slowly make a fist, hold 5 seconds, release and spread. 10 repetitions.</li>
<li><strong>Thumb touches</strong> — touch each fingertip to thumb in turn. 5 cycles per hand.</li>
<li><strong>Wrist circles</strong> — slow circles in both directions. 10 each way.</li>
<li><strong>Putty squeezing</strong> — therapeutic putty or stress ball. 2 minutes per hand.</li>
</ul>

<h3>Shoulder exercises</h3>
<ul>
<li><strong>Pendulum swings</strong> — lean forward, let arm hang and gently swing in small circles. 1 minute each direction.</li>
<li><strong>Wall walks</strong> — face a wall and "walk" your fingers up the wall as high as comfortable. 10 repetitions.</li>
<li><strong>External rotation with band</strong> — elbow at side, rotate forearm outward against resistance. 3 sets of 10.</li>
</ul>

<h3 id="flexibility">3. Flexibility and Range of Motion</h3>
<p>Gentle stretching maintains joint flexibility, reduces stiffness and improves comfort. Best practices include:</p>
<ul>
<li>Stretch <strong>daily</strong>, ideally when joints are warm (after a bath/shower or light activity)</li>
<li>Hold each stretch for <strong>15–30 seconds</strong>; never bounce</li>
<li>Breathe normally and relax into the stretch; stop if you feel sharp pain</li>
<li><strong>Yoga and tai chi</strong> are gentle, structured ways to work on flexibility and balance. See <a href="/exercises/tai-chi-for-arthritis">tai chi for arthritis</a></li>
</ul>

<h2 id="chair-exercises">Chair-Based Exercises</h2>
<p>For people with significant mobility limitations or during flare-ups, <strong>chair-based exercises</strong> provide an excellent way to stay active:</p>
<ul>
<li><strong>Seated marching</strong> — lift alternate knees for 1–2 minutes</li>
<li><strong>Seated leg extensions</strong> — straighten one knee, hold 5 seconds, lower. 10 per leg</li>
<li><strong>Seated arm raises</strong> — lift arms to shoulder height and lower. 10 repetitions</li>
<li><strong>Ankle circles</strong> — lift one foot and circle the ankle. 10 each direction</li>
<li><strong>Seated trunk rotations</strong> — hands on thighs, gently rotate upper body left and right. 10 each side</li>
</ul>
<p>These exercises are also ideal for office workers who need to combat prolonged sitting, which worsens joint stiffness.</p>

<h2 id="water-exercise">Water-Based Exercise (Hydrotherapy)</h2>
<p>Exercising in warm water (typically 33–36°C) is one of the most effective environments for arthritis exercise. Benefits include:</p>
<ul>
<li><strong>Buoyancy</strong> — water supports much of your body weight, so there is less load on painful joints</li>
<li><strong>Warmth</strong> — warm water relaxes muscles and increases blood flow to joints</li>
<li><strong>Resistance</strong> — water provides natural resistance for strengthening without weights</li>
<li><strong>Comfort</strong> — many people find movement easier and less painful in water</li>
</ul>
<p>The health service provides hydrotherapy at some hospitals (referral via GP or physiotherapist). Many local authority pools and leisure centres also offer warm-water sessions. Organisations like <strong>Swim England</strong> and <strong>Arthritis UK (formerly Versus Arthritis)</strong> maintain directories of arthritis-friendly swimming sessions.</p>

<h2 id="exercise-during-flares">Exercising During Flare-Ups</h2>
<p>A common question is whether to exercise during a flare-up. The answer is: <strong>yes, but modify</strong>. During active flares:</p>
<ul>
<li><strong>Reduce intensity and duration</strong> — do gentle range-of-motion exercises rather than strengthening or aerobic work</li>
<li><strong>Focus on affected joints</strong> — gentle stretching and movement to prevent stiffness</li>
<li><strong>Use ice after exercise</strong> — 10–15 minutes to reduce inflammation</li>
<li><strong>Listen to your body</strong> — if pain is much worse the next day, you have done too much; do less next time</li>
<li><strong>Avoid complete rest</strong> — prolonged inactivity during flares leads to muscle wasting and longer recovery times</li>
</ul>

<h2 id="getting-started">Getting Started: A Progressive Programme</h2>
<h3>Weeks 1–2: Foundation</h3>
<ul>
<li>5–10 minutes of gentle walking or chair exercises, 3 times per week</li>
<li>Basic stretches for affected joints (5 minutes daily)</li>
<li>Focus on establishing the habit, not intensity</li>
</ul>
<h3>Weeks 3–4: Building</h3>
<ul>
<li>15–20 minutes of walking or swimming, 4 times per week</li>
<li>Add 2 strengthening exercises per affected joint area</li>
<li>Continue daily stretches</li>
</ul>
<h3>Weeks 5–8: Progressing</h3>
<ul>
<li>20–30 minutes of aerobic activity, 5 times per week</li>
<li>Full strengthening routine (3 sets, 10 reps), 2–3 times per week</li>
<li>Consider joining a group class (tai chi, yoga, aqua aerobics)</li>
</ul>
<h3>Weeks 9+: Maintenance</h3>
<ul>
<li>150 minutes of moderate aerobic activity per week</li>
<li>Strength training 2–3 times per week</li>
<li>Daily flexibility work</li>
<li>Variety — mix activities to prevent boredom and overuse</li>
</ul>

<h2 id="safety-guidelines">Safety Guidelines</h2>
<ul>
<li><strong>Warm up</strong> for 5 minutes before strengthening or vigorous activity</li>
<li><strong>Cool down</strong> with gentle stretches afterwards</li>
<li><strong>Use the next-day rule</strong> — if joint pain is much worse the next day, do less next time rather than stopping</li>
<li><strong>Avoid high-impact activities</strong> during flares — running, jumping, contact sports</li>
<li><strong>Wear supportive footwear</strong> — proper shoes reduce knee and hip strain</li>
<li><strong>Get help first</strong> — call NHS 111 or your GP the same day for a hot, red, swollen joint, especially with a fever; call 999 for chest pain, severe breathlessness or fainting while exercising</li>
<li><strong>Consult a physiotherapist</strong> — for a personalised programme, especially if you're newly diagnosed or post-surgery</li>
</ul>

<h2 id="uk-resources-exercise">UK Exercise Resources</h2>
<ul>
<li><strong>Living With Arthritis</strong> — <a href="/exercises">free exercise programmes</a> for every major joint</li>
<li><strong>Arthritis UK (formerly Versus Arthritis)</strong> — exercise guides and video library at <a href="https://www.arthritis-uk.org/information-and-support/living-with-arthritis/health-and-wellbeing/exercising-with-arthritis/" target="_blank" rel="noopener noreferrer">arthritis-uk.org</a></li>
<li><strong>NHS</strong> — free exercise ideas and activity guidelines at <a href="https://www.nhs.uk/live-well/exercise/" target="_blank" rel="noopener noreferrer">nhs.uk</a></li>
<li><strong>Chartered Society of Physiotherapy</strong> — find a physiotherapist at <a href="https://www.csp.org.uk" target="_blank" rel="noopener noreferrer">csp.org.uk</a></li>
<li><strong>Newly diagnosed?</strong> Start with the <a href="/guides/newly-diagnosed">newly diagnosed guide</a>; in pain right now, see <a href="/guides/arthritis-pain-relief">arthritis pain relief</a></li>
</ul>

<h2 id="sources-exercise">Sources &amp; Disclaimer</h2>
<p>This guide is based on NICE guidelines NG226 (osteoarthritis) and NG100 (rheumatoid arthritis), NHS advice and the UK Chief Medical Officers' physical activity guidelines. Self-reviewed by Louis Maxwell, First Contact Practitioner (HCPC PH128483), 10 November 2026, not an independent review. This information is educational, not a diagnosis or personal medical advice. Speak to a physiotherapist or GP before starting a new exercise programme, particularly after surgery or if you have heart or lung problems.</p>
`;

export default function ExerciseGuide() {
  const html = addHeadingIds(CONTENT);
  const meta = TECHNICAL["/guides/exercise"];
  const combinedFaqs = PRIORITY_FAQS["/guides/exercise"].map(f => ({question:f.q,answer:f.a}));

  return (
    <>
      <Helmet>
        <title>{enforceTitle(meta.title, { includeSiteName: false, route: "/guides/exercise" })}</title>
        <meta name="description" content="Free physio-written arthritis exercises at home: knee, hip, hand and chair routines with safe progression tips and clear advice on when to stop." />
        <meta property="og:type" content="article" />
        <meta property="og:locale" content="en_GB" />
      <meta property="og:title" content={meta.title} />
      <meta property="og:description" content="Evidence-based exercise guide for arthritis: low-impact aerobic, strength training, flexibility, water-based and chair exercises. Progressive programmes for knee, hip, hand and shoulder joints." />
      <meta property="og:type" content="website" />
      <meta property="og:url" content="https://livingwitharthritis.org.uk/guides/exercise" />
      <meta property="og:site_name" content="Living With Arthritis" />
      <meta property="og:locale" content="en_GB" />
      <meta property="og:image" content="https://livingwitharthritis.org.uk/images/hero-walking-group-1600.webp" />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={meta.title} />
      <meta name="twitter:description" content="Evidence-based exercise guide for arthritis: low-impact aerobic, strength training, flexibility, water-based and chair exercises. Progressive programmes for knee, hip, hand and shoulder joints." />
      <meta name="twitter:image" content="https://livingwitharthritis.org.uk/images/hero-walking-group-1600.webp" />
    </Helmet>
      <PageSchema
        url="/guides/exercise"
        name="Free physiotherapy exercises for arthritis at home UK"
        description="Free physiotherapy exercises for arthritis at home in the UK — NICE-aligned routines for knee, hip, hand and chair, with a joint index to full guides."
        medical={{ condition: "Arthritis" }}
        speakableSelector=".speakable-intro"
        breadcrumbs={[
          { name: "Home", item: "/" },
          { name: "Guides", item: "/guides" },
          { name: "Exercise Guide" },
        ]}
        faqs={combinedFaqs}
        lastReviewed="2026-11-10"
        idPrefix="exercise-guide"
      />
      <Header />
      <main id="main-content" className="min-h-dvh bg-background">
        <PageHero
          title="Free physiotherapy exercises for arthritis at home UK"
          subtitle="NICE-aligned home physio routines for knees, hips, hands and more — free from Living With Arthritis (charity 1218461). Start gently, progress safely."
          badge="Pillar Guide"
        />
        <div className="container mx-auto px-5 md:px-10 max-w-3xl py-16">
          <p className="speakable-intro text-lg md:text-xl text-foreground/85 leading-relaxed mb-8">
            Exercise is one of the main treatments for arthritis, and NICE (NG226) recommends
            strengthening and general fitness exercise as core care for osteoarthritis. Build
            towards about 150 minutes of moderate activity a week (walking, swimming, cycling),
            with strengthening on at least two days and gentle flexibility or balance work.
            Start short, build gradually, and pick activities you enjoy.
          </p>
          <p className="text-sm text-muted-foreground">{meta.note}</p>
          <p className="text-sm text-foreground">Historical review attribution: <Link to="/authors/maxwell" className="underline">Louis Maxwell, HCPC PH128483</Link>. The previous page records 10 November 2026. This technical update is not a new or independent clinical review.</p>
          <AeoEnhancement route="/guides/exercise" injectSchema={false} updatedAt={meta.updatedAt} />
          <TableOfContents html={html} />
          <ArticleHtmlWithNextStep html={html} path="/guides/exercise" className="prose prose-lg dark:prose-invert max-w-none prose-headings:font-display prose-headings:tracking-tight prose-a:text-primary" />
          <section id="exercise-guide-faq" className="mt-16 pt-8 border-t border-border/30">
            <h2 className="font-display font-bold text-2xl mb-6">Frequently asked questions</h2>
            {/* Schema for these same questions is emitted once by PageSchema
                above (faqs prop) — injectSchema={false} avoids a duplicate
                FAQPage block for identical content. */}
            <FaqAccordion
              idPrefix="exercise-guide-faq"
              items={EXERCISE_GUIDE_FAQS}
              injectSchema={false}
            />
          </section>
          <div className="mt-16 pt-8 border-t border-border/30">

            <h3 className="font-display font-bold text-lg mb-4">Continue Reading</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              <Link to="/guides/diet" className="p-5 rounded-xl border border-border/30 bg-card hover:shadow-md transition-all hover:-translate-y-0.5">
                <p className="text-xs text-primary font-bold mb-1">← Previous Guide</p>
                <p className="font-bold text-foreground">Diet &amp; Nutrition Guide</p>
              </Link>
              <Link to="/exercises" className="p-5 rounded-xl border border-border/30 bg-card hover:shadow-md transition-all hover:-translate-y-0.5">
                <p className="text-xs text-primary font-bold mb-1">Interactive →</p>
                <p className="font-bold text-foreground">Visit the Exercise Hub</p>
              </Link>
            </div>
          </div>
        </div>
      </main>
      <div className="container mx-auto px-5 md:px-10 max-w-3xl pb-8">
        <ArticleCitations citations={CITATIONS_EXERCISE_HUB} />
        <EducationalDisclaimerBox lastReviewed="2026-11-10" />
        <TopicClusterNav path="/guides/exercise" />
      </div>
      <GuideOnwardJourney currentPath="/guides/exercise" />
      <Suspense fallback={null}><Footer /></Suspense>
    </>
  );
}

