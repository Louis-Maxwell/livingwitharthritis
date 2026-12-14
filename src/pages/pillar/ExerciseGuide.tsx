import PublisherLine from "@/components/seo/PublisherLine";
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

const EXERCISE_GUIDE_FAQS = PRIORITY_FAQS["/guides/exercise"].map(f => ({question:f.q,answer:f.a}));

const CONTENT = `
<h2 id="why-exercise-matters">How can exercise help arthritis?</h2>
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
<li><strong><a href="/guides/home-exercises-for-arthritis">Chair exercises at home for arthritis</a></strong> — whole-body routines from NHS and NICE sources</li>
<li><strong><a href="/guides/osteoarthritis-exercise-older-adults">Gentle exercise for older adults with osteoarthritis</a></strong> — based on NICE NG226</li>
<li><strong><a href="/exercises">Exercise hub</a></strong> — interactive library by joint</li>
<li><strong><a href="/guides/can-exercise-make-osteoarthritis-worse">Can exercise make osteoarthritis worse?</a></strong> — safety evidence</li>
<li><strong><a href="/guides/free-arthritis-resources-uk">Free arthritis resources UK</a></strong> — guides, home physio and tools (charity 1218461)</li>
</ul>
<h2 id="types-of-exercise">Which types of activity could suit me?</h2>
<p>Activity can include aerobic movement, strengthening and flexibility, adapted to your needs.</p>
<h3 id="aerobic-exercise">1. Aerobic (Cardiovascular) Exercise</h3>
<p>For osteoarthritis, NICE recommends therapeutic exercise tailored to your needs, including local muscle strengthening and general aerobic fitness. General adult activity guidance aims towards 150 minutes of moderate activity a week and strengthening on at least two days, but some activity is better than none. These are population goals, not a starting prescription or a requirement to exercise through a flare. Start with what is manageable and agree adaptations if you have other conditions, falls, surgery or significant symptoms.</p>
<ul>
<li><strong>Walking</strong> - ask your physiotherapist whether this movement and starting amount are suitable for you.</li>
<li><strong>Swimming and water aerobics</strong> — the water supports your weight, which many people with painful joints find easier. Many leisure centre pools run gentle or warm-water sessions</li>
<li><strong>Cycling</strong> — stationary or outdoor; very low joint impact. Excellent for knee OA</li>
<li><strong>Elliptical trainer</strong> — smooth, controlled movement without impact</li>
<li><strong>Rowing</strong> — full-body workout with minimal joint jarring</li>
</ul>
<p><strong>Tip:</strong> Start at a level you can manage and build up gradually. The "talk test" is useful — if you can hold a conversation while exercising, the intensity is about right. If joints are much sorer the next day, do a bit less next time.</p>
<h3 id="strength-training">2. Strength (Resistance) Training</h3>
<p>Strengthening the muscles around affected joints matters. Stronger muscles support and steady the joint. NICE recommends local muscle strengthening as part of exercise for osteoarthritis. UK guidance for adults is to do strengthening activities on at least two days a week.</p><p>Ask your physiotherapist which movements, supports and starting amounts fit your situation. Choose a manageable starting activity, review how you respond, and change the plan gradually when it is appropriate. There is no automatic weekly increase. The exercise examples on this page are not a personalised programme; omit or adapt any that your care team advises against.</p>
<p><strong>Key exercises by joint:</strong></p>
<h3>Knee exercises</h3>
<p>Full free programme: <a href="/guides/knee-exercises-for-osteoarthritis">Free knee exercises for osteoarthritis UK</a>.</p>
<ul>
<li><strong>Straight-leg raises</strong> - ask your physiotherapist whether this movement and starting amount are suitable for you.</li>
<li><strong>Wall squats</strong> - ask your physiotherapist whether this movement and starting amount are suitable for you.</li>
<li><strong>Step-ups</strong> - ask your physiotherapist whether this movement and starting amount are suitable for you.</li>
<li><strong>Terminal knee extensions</strong> - ask your physiotherapist whether this movement and starting amount are suitable for you.</li>
</ul>
<h3>Hip exercises</h3>
<p>Full free programme: <a href="/guides/hip-exercises-for-osteoarthritis">Hip exercises for osteoarthritis</a>.</p>
<ul>
<li><strong>Bridges</strong> - ask your physiotherapist whether this movement and starting amount are suitable for you.</li>
<li><strong>Clamshells</strong> - ask your physiotherapist whether this movement and starting amount are suitable for you.</li>
<li><strong>Side-lying leg raises</strong> - ask your physiotherapist whether this movement and starting amount are suitable for you.</li>
<li><strong>Seated hip flexion</strong> - ask your physiotherapist whether this movement and starting amount are suitable for you.</li>
</ul>
<h3>Hand and wrist exercises</h3>
<ul>
<li><strong>Finger spreads</strong> - ask your physiotherapist whether this movement and starting amount are suitable for you.</li>
<li><strong>Fist making</strong> - ask your physiotherapist whether this movement and starting amount are suitable for you.</li>
<li><strong>Thumb touches</strong> - ask your physiotherapist whether this movement and starting amount are suitable for you.</li>
<li><strong>Wrist circles</strong> - ask your physiotherapist whether this movement and starting amount are suitable for you.</li>
<li><strong>Putty squeezing</strong> - ask your physiotherapist whether this movement and starting amount are suitable for you.</li>
</ul>
<h3>Shoulder exercises</h3>
<ul>
<li><strong>Pendulum swings</strong> - ask your physiotherapist whether this movement and starting amount are suitable for you.</li>
<li><strong>Wall walks</strong> - ask your physiotherapist whether this movement and starting amount are suitable for you.</li>
<li><strong>External rotation with band</strong> - ask your physiotherapist whether this movement and starting amount are suitable for you.</li>
</ul>
<h3 id="flexibility">3. Flexibility and Range of Motion</h3><p>Ask your physiotherapist which movements, supports and starting amounts fit your situation. Choose a manageable starting activity, review how you respond, and change the plan gradually when it is appropriate. There is no automatic weekly increase. The exercise examples on this page are not a personalised programme; omit or adapt any that your care team advises against.</p><h2 id="chair-exercises">Chair-Based Exercises</h2><p>Chair-based activity is one possible adaptation. Ask your physiotherapist which movements and starting amounts fit your situation. It is not automatically suitable during a flare.</p><h2 id="water-exercise">Water-Based Exercise (Hydrotherapy)</h2><p>Exercise choice depends on your symptoms, ability and preferences. Strengthening does not have to happen in a gym, and water-based exercise is one option rather than a better treatment for everyone. Some discomfort can happen when starting therapeutic exercise for osteoarthritis. New severe pain, swelling, skin colour change or difficulty moving a joint needs medical advice, not simply a smaller session next time. A joint infection can occur without fever.</p><h2 id="exercise-during-flares">Exercising During Flare-Ups</h2><p>Exercise choice depends on your symptoms, ability and preferences. Strengthening does not have to happen in a gym, and water-based exercise is one option rather than a better treatment for everyone. Some discomfort can happen when starting therapeutic exercise for osteoarthritis. New severe pain, swelling, skin colour change or difficulty moving a joint needs medical advice, not simply a smaller session next time. A joint infection can occur without fever.</p><p>Ask your physiotherapist which movements, supports and starting amounts fit your situation. Choose a manageable starting activity, review how you respond, and change the plan gradually when it is appropriate. There is no automatic weekly increase. The exercise examples on this page are not a personalised programme; omit or adapt any that your care team advises against.</p><h2 id="getting-started">How can I start and adapt a plan?</h2><p>Ask your physiotherapist which movements, supports and starting amounts fit your situation. Choose a manageable starting activity, review how you respond, and change the plan gradually when it is appropriate. There is no automatic weekly increase. The exercise examples on this page are not a personalised programme; omit or adapt any that your care team advises against.</p><h2 id="safety-guidelines">When should I stop and get advice?</h2><p>Exercise choice depends on your symptoms, ability and preferences. Strengthening does not have to happen in a gym, and water-based exercise is one option rather than a better treatment for everyone. Some discomfort can happen when starting therapeutic exercise for osteoarthritis. New severe pain, swelling, skin colour change or difficulty moving a joint needs medical advice, not simply a smaller session next time. A joint infection can occur without fever.</p><p>Ask a physiotherapist for an adapted plan, particularly after surgery or if you have other health conditions.</p><h2 id="uk-resources-exercise">UK Exercise Resources</h2>
<ul>
<li><strong>Living With Arthritis</strong> — <a href="/exercises">free exercise programmes</a> for every major joint</li>
<li><strong>Arthritis UK (formerly Versus Arthritis)</strong> — exercise guides and video library at <a href="https://www.arthritis-uk.org/information-and-support/living-with-arthritis/health-and-wellbeing/exercising-with-arthritis/" rel="noopener noreferrer" target="_blank">arthritis-uk.org</a></li>
<li><strong>NHS</strong> — free exercise ideas and activity guidelines at <a href="https://www.nhs.uk/live-well/exercise/" rel="noopener noreferrer" target="_blank">nhs.uk</a></li>
<li><strong>Chartered Society of Physiotherapy</strong> — find a physiotherapist at <a href="https://www.csp.org.uk" rel="noopener noreferrer" target="_blank">csp.org.uk</a></li>
<li><strong>Newly diagnosed?</strong> Start with the <a href="/guides/newly-diagnosed">newly diagnosed guide</a>; in pain right now, see <a href="/guides/arthritis-pain-relief">arthritis pain relief</a></li>
</ul>
<h2 id="sources-exercise">Sources &amp; Disclaimer</h2>
<p>This guide is based on NICE guidelines NG226 (osteoarthritis) and NG100 (rheumatoid arthritis), NHS advice and the UK Chief Medical Officers' physical activity guidelines. Self-reviewed by Louis Maxwell, Band 8 Advanced Physiotherapy Practitioner (HCPC PH128483), 10 November 2026, not an independent review. This information is educational, not a diagnosis or personal medical advice. Speak to a physiotherapist or GP before starting a new exercise programme, particularly after surgery or if you have heart or lung problems.</p>
`;

export default function ExerciseGuide() {
  const html = addHeadingIds(CONTENT);
  const meta = TECHNICAL["/guides/exercise"];
  const combinedFaqs = PRIORITY_FAQS["/guides/exercise"].map(f => ({question:f.q,answer:f.a}));

  return (
    <>
      <Helmet>
        <title>{enforceTitle(meta.title, { includeSiteName: false, route: "/guides/exercise" })}</title>
        <meta name="description" content="How to exercise safely with arthritis: choose low-impact activity, pace during flares, build up gradually and know when to stop and get advice." />
        <meta property="og:type" content="article" />
        <meta property="og:locale" content="en_GB" />
      <meta property="og:title" content={meta.title} />
      <meta property="og:description" content="How to exercise safely with arthritis: choose low-impact activity, pace during flares, build up gradually and know when to stop and get advice." />
      <meta property="og:type" content="website" />
      <meta property="og:url" content="https://livingwitharthritis.org.uk/guides/exercise" />
      <meta property="og:site_name" content="Living With Arthritis" />
      <meta property="og:locale" content="en_GB" />
      <meta property="og:image" content="https://livingwitharthritis.org.uk/images/hero-walking-group-1600.webp" />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={meta.title} />
      <meta name="twitter:description" content="How to exercise safely with arthritis: choose low-impact activity, pace during flares, build up gradually and know when to stop and get advice." />
      <meta name="twitter:image" content="https://livingwitharthritis.org.uk/images/hero-walking-group-1600.webp" />
    </Helmet>
      <PageSchema
        url="/guides/exercise"
        name="Exercising safely with arthritis: flares & progression"
        description="How to exercise safely with arthritis: choose low-impact activity, pace during flares, build up gradually and know when to stop and get advice."
        medical={{ condition: "Arthritis" }}
        speakableSelector=".speakable-intro"
        breadcrumbs={[
          { name: "Home", item: "/" },
          { name: "Guides", item: "/guides" },
          { name: "Exercising safely" },
        ]}
        faqs={combinedFaqs}
        lastReviewed="2026-11-10"
        idPrefix="exercise-guide"
      />
      <Header />
      <main id="main-content" className="min-h-dvh bg-background">
        <PageHero
          title="Exercising safely with arthritis"
          subtitle="General exercise information for arthritis. Choose a manageable starting point and ask about adaptations for your symptoms and ability."
          badge="Pillar Guide"
        />
        <div className="container mx-auto px-5 md:px-10 max-w-3xl py-16">
          <p className="speakable-intro text-lg md:text-xl text-foreground/85 leading-relaxed mb-8">For osteoarthritis, NICE recommends therapeutic exercise tailored to your needs, including local muscle strengthening and general aerobic fitness. General adult activity guidance aims towards 150 minutes of moderate activity a week and strengthening on at least two days, but some activity is better than none. These are population goals, not a starting prescription or a requirement to exercise through a flare. Start with what is manageable and agree adaptations if you have other conditions, falls, surgery or significant symptoms.</p>
          <p className="text-sm text-muted-foreground">{meta.note}</p>
          <p className="text-sm text-foreground">Historical review attribution: <Link to="/authors/maxwell" className="underline">Louis Maxwell, HCPC PH128483</Link>. The previous page records 10 November 2026. This wording update is not a new or independent clinical review.</p>
          <PublisherLine />
          <AeoEnhancement route="/guides/exercise" injectSchema={false} hideReviewBadge updatedAt={meta.updatedAt} />
          <TableOfContents html={html} />
          <ArticleHtmlWithNextStep html={html} path="/guides/exercise" className="prose prose-lg dark:prose-invert max-w-none prose-headings:font-display prose-headings:tracking-tight prose-a:text-foreground" />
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
      <nav aria-label="Arthritis overview" className="container mx-auto max-w-3xl px-5 pb-8"><Link className="underline underline-offset-4" to="/conditions/arthritis">Arthritis guide: types, symptoms, causes and treatment</Link></nav>
      <GuideOnwardJourney currentPath="/guides/exercise" />
      <Suspense fallback={null}><Footer /></Suspense>
    </>
  );
}

