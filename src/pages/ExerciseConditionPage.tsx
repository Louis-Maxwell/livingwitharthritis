import { useParams, Navigate, Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SeoHead from "@/components/SeoHead";
import PageBreadcrumb from "@/components/ui/PageBreadcrumb";
import SocialShareButtons from "@/components/SocialShareButtons";
import FaqAccordion from "@/components/faq/FaqAccordion";
import { useEffect } from "react";
import {
  conditionBySlug,
  conditions,
  exerciseConditionIntro,
  jointSlugs,
  jointLabel,
  type JointSlug,
  type ConditionEntry,
} from "@/data/exerciseConditionRecommendations";
import approvedKneeExerciseCopy from "@/data/approvedKneeExerciseCopy.json";
import { exerciseJointPages } from "@/data/exerciseJointMatrix";
import {
  Dumbbell,
  CheckCircle,
  AlertTriangle,
  ArrowRight,
  BookOpen,
} from "lucide-react";

const BASE = "https://livingwitharthritis.org.uk";

const isJoint = (v: string | undefined): v is JointSlug =>
  !!v && (jointSlugs as readonly string[]).includes(v);

function approvedRelatedCopy(joint: JointSlug, condition: ConditionEntry) {
  return condition.slug === "knee-arthritis" && joint !== "knee"
    ? approvedKneeExerciseCopy.related[joint]
    : undefined;
}

function buildExerciseConditionFaqs(jointName: string, cond: ConditionEntry) {
  const jn = jointName.toLowerCase();
  const isGout = cond.slug === "gout";
  return [
    {
      q: `What are the best ${jn} exercises for ${cond.name.toLowerCase()}?`,
      a: `The best ${jn} exercises for ${cond.name.toLowerCase()} are low-impact, physiotherapist-aligned movements that build strength and mobility without provoking inflammation — typically a combination of gentle range-of-motion, isometric holds and graded strengthening, performed 3–4 times per week.`,
    },
    {
      q: `How long until ${jn} exercises reduce ${cond.shortName} pain?`,
      a: isGout
        ? "There is no set timetable. Gentle activity between gout attacks can help you stay active, but exercise does not treat the pain of an acute gout attack."
        : `Most people notice reduced stiffness within 2–3 weeks of consistent practice. Meaningful pain reduction usually appears at 6–8 weeks, with the full benefit of a structured programme seen at 12 weeks.`,
    },
    cond.slug === "knee-arthritis" ? approvedKneeExerciseCopy.faq : {
      q: `Can exercise cure ${cond.name.toLowerCase()} in the ${jn}?`,
      a: isGout
        ? "No. Exercise does not cure gout or replace treatment. Use the treatment plan you agreed with your healthcare team."
        : `No — exercise cannot reverse the underlying disease process, but it is the most effective non-surgical management for ${cond.name.toLowerCase()} and can significantly reduce pain, improve function and delay the need for stronger medical interventions.`,
    },
    {
      q: `Should I modify these ${jn} exercises during a flare?`,
      a: isGout
        ? "Do not exercise the affected joint during a gout attack. Rest and raise the limb and follow the flare treatment plan you agreed with your healthcare team. If you develop sudden severe pain in one joint, especially if it is hot, swollen, has changed colour or is hard to move, ask for an urgent GP appointment or get help from NHS 111. Do not wait for a fever."
        : `Yes. During an active flare, reduce intensity to pain-free range-of-motion only. ${cond.modifications}`,
    },
  ];
}

/**
 * Programmatic SEO page: /exercises/:joint/for/:condition
 * Generates 6 joints × 16 conditions = 96 unique pages. Served index,follow since 16 Dec 2026 (Maxwell: index all real pages).
 */
const ExerciseConditionPage = () => {
  const { joint, condition } = useParams<{ joint: string; condition: string }>();

  // Hooks must run unconditionally on every render, so this effect re-derives
  // everything it needs from the route params itself rather than relying on
  // variables computed after the early-returns below.
  useEffect(() => {
    if (!isJoint(joint) || !condition) return;
    const cond = conditionBySlug.get(condition);
    if (!cond) return;

    const jointName = jointLabel[joint];
    const path = `/exercises/${joint}/for/${cond.slug}`;
    const relatedCopy = approvedRelatedCopy(joint, cond);
    const title = relatedCopy?.title ?? `${jointName} Exercises for ${cond.name}`;
    const description = relatedCopy?.intro ?? `Safe, physiotherapist-aligned ${jointName.toLowerCase()} exercises for ${cond.name.toLowerCase()}. Step-by-step instructions, benefits and modifications.`;
    const url = `${BASE}${path}`;

    const medicalLd = {
      "@context": "https://schema.org",
      "@type": "MedicalWebPage",
      name: title,
      description,
      url,
      inLanguage: "en-GB",
      about: {
        "@type": "MedicalCondition",
        name: cond.name,
        url: cond.hasConditionPage ? `${BASE}/conditions/${cond.slug}` : undefined,
      },
      audience: {
        "@type": "MedicalAudience",
        audienceType: "Patient",
        geographicArea: { "@type": "Country", name: "United Kingdom" },
      },
    };
    // BreadcrumbList intentionally not emitted here — <PageBreadcrumb> below covers it.
    // FAQPage intentionally not emitted here — <FaqAccordion> below covers it.
    const s = document.createElement("script");
    s.type = "application/ld+json";
    s.text = JSON.stringify(medicalLd);
    document.head.appendChild(s);
    return () => s.remove();
  }, [joint, condition]);

  if (!isJoint(joint)) return <Navigate to="/exercises" replace />;
  const cond = condition ? conditionBySlug.get(condition) : undefined;
  if (!cond) return <Navigate to="/exercises" replace />;

  const jointName = jointLabel[joint];
  const path = `/exercises/${joint}/for/${cond.slug}`;
  const relatedCopy = approvedRelatedCopy(joint, cond);
  const title = relatedCopy?.title ?? `${jointName} Exercises for ${cond.name}`;
  const description = relatedCopy?.intro ?? `Safe, physiotherapist-aligned ${jointName.toLowerCase()} exercises for ${cond.name.toLowerCase()}. Step-by-step instructions, benefits and modifications.`;

  // Pick the safe exercises for this condition that have entries for this joint.
  const picks = cond.safeExercises
    .map((exKey) => {
      // Slug pattern in exerciseJointPages: `${exercise}-for-${joint}-arthritis`
      const slug = `${exKey}-for-${joint}-arthritis`;
      return exerciseJointPages.find((p) => p.slug === slug);
    })
    .filter(Boolean)
    .slice(0, 5) as typeof exerciseJointPages;

  // FAQs rendered on-page (same content as JSON-LD).
  const faqs = buildExerciseConditionFaqs(jointName, cond);

  // Sibling links
  const otherJointsForCondition = jointSlugs
    .filter((j) => j !== joint)
    .map((j) => ({ joint: j, label: jointLabel[j] }));
  const sameJointOtherConditions = conditions
    .filter((c) => c.slug !== cond.slug)
    .slice(0, 6);

  const exerciseNote = (
    <section aria-labelledby="exerciseconditionpage-section-1" className="mb-10 bg-primary/5 rounded-xl p-6">
      <h2 id="exerciseconditionpage-section-1" className="section-header-left text-xl font-semibold text-foreground mb-3 flex items-center gap-2">
        <CheckCircle aria-hidden="true" className="w-5 h-5 text-primary" />
        {relatedCopy ? approvedKneeExerciseCopy.relatedNoteHeading : `Why these ${jointName.toLowerCase()} exercises work for ${cond.name.toLowerCase()}`}
      </h2>
      {!relatedCopy && <>
        <p className="text-foreground mb-3">
          These five exercises were selected because they:
        </p>
        <ul className="space-y-2 text-foreground">
          <li className="flex items-start gap-2"><span className="text-primary mt-1">•</span>Avoid high-impact stress on the {jointName.toLowerCase()}</li>
          <li className="flex items-start gap-2"><span className="text-primary mt-1">•</span>Build strength and mobility without provoking inflammation</li>
          <li className="flex items-start gap-2"><span className="text-primary mt-1">•</span>Can be scaled to your current level and adapted during flares</li>
          <li className="flex items-start gap-2"><span className="text-primary mt-1">•</span>Align with UK physiotherapy guidance for {cond.name.toLowerCase()}</li>
        </ul>
      </>}
      <p className="text-sm text-muted-foreground mt-4">
        <strong>Modifications for {cond.shortName}:</strong> {cond.modifications}
      </p>
    </section>
  );

  return (
    <>
      <SeoHead
        title={title}
        description={description}
        path={path}
        keywords={relatedCopy?.title ?? `${jointName.toLowerCase()} exercises, ${cond.name.toLowerCase()}, arthritis exercises, physiotherapy, safe movement`}
      />
      <Header />
      <PageBreadcrumb
        segments={[
          { label: "Exercises", href: "/exercises" },
          { label: title },
        ]}
      />

      <main id="main-content" className="container mx-auto px-6 md:px-10 py-10 max-w-4xl">
        {/* Hero */}
        <header className="mb-10">
          <div className="flex items-center gap-2 text-primary mb-3">
            <Dumbbell aria-hidden="true" className="w-5 h-5" />
            <span className="text-sm font-medium">
              {relatedCopy ? approvedKneeExerciseCopy.relatedPageLabel : `${jointName} Exercises • ${cond.shortName}`}
            </span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            {title}
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            {relatedCopy ? <>
              {relatedCopy.intro}{" "}<Link to={approvedKneeExerciseCopy.kneeGuide.path} className="text-primary underline">{approvedKneeExerciseCopy.kneeGuide.label}</Link>
            </> : exerciseConditionIntro(joint, cond)}
          </p>
        </header>

        {cond.slug === "hand-arthritis" && (
          <aside aria-label="Hand exercises" className="mb-10 rounded-xl border border-primary/25 bg-primary/5 p-5">
            <p className="font-semibold text-foreground mb-1">Looking for exercises for your hands, fingers and thumbs?</p>
            <p className="text-foreground/85">
              Our step-by-step guide to <Link to="/blog/hand-exercises-for-arthritis" className="text-primary underline">hand exercises for arthritis</Link> covers finger, thumb and wrist exercises, what to do in a flare and protecting your joints.
            </p>
          </aside>
        )}

        {!relatedCopy && exerciseNote}

        {/* Exercise picks */}
        <section aria-labelledby="exerciseconditionpage-section-2" className="mb-10">
          <h2 id="exerciseconditionpage-section-2" className="section-header-left text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
            <BookOpen aria-hidden="true" className="w-5 h-5 text-primary" />
            {relatedCopy?.cardsHeading ?? `Recommended ${jointName.toLowerCase()} exercises`}
          </h2>
          <div className="space-y-4">
            {picks.map((p, i) => (
              <article key={p.slug} className="bg-card border border-border rounded-xl p-5">
                <div className="flex justify-between items-start mb-2 gap-3">
                  <h3 className="font-semibold text-foreground">
                    {i + 1}. {p.exercise} for the {p.joint.toLowerCase()}
                  </h3>
                  <Link
                    to={`/exercises/${p.slug}`}
                    className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full whitespace-nowrap hover:text-foreground transition-colors"
                  >
                    Full guide →
                  </Link>
                </div>
                <p className="text-sm text-muted-foreground mb-3">{p.intro}</p>
                <ul className="space-y-1.5">
                  {p.instructions.slice(0, 3).map((instr, j) => (
                    <li key={j} className="text-sm text-foreground">
                      <strong>{instr.name}</strong> — {instr.description}{" "}
                      <span className="text-muted-foreground">({instr.reps})</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {relatedCopy && exerciseNote}

        {/* Warning */}
        {cond.warning && (
          <div className="mb-10 bg-destructive/5 border border-destructive/20 rounded-xl p-5 flex gap-3">
            <AlertTriangle aria-hidden="true" className="w-5 h-5 text-destructive shrink-0 mt-0.5" />
            <p className="text-sm text-foreground">
              <strong>Important:</strong> {cond.warning}
            </p>
          </div>
        )}

        {/* CTAs to pillar pages */}
        <section className="mb-10 grid sm:grid-cols-2 gap-3">
          {cond.hasConditionPage && (
            <Link
              to={`/conditions/${cond.slug}`}
              className="flex items-center justify-between p-4 bg-card border border-border rounded-xl hover:border-primary transition-colors"
            >
              <span className="text-foreground font-medium">Read the full {cond.name} guide</span>
              <ArrowRight aria-hidden="true" className="w-4 h-4 text-primary" />
            </Link>
          )}
          <Link
            to="/exercises"
            className="flex items-center justify-between p-4 bg-card border border-border rounded-xl hover:border-primary transition-colors"
          >
            <span className="text-foreground font-medium">Browse all arthritis exercises</span>
            <ArrowRight aria-hidden="true" className="w-4 h-4 text-primary" />
          </Link>
          <Link
            to="/guides/diet"
            className="flex items-center justify-between p-4 bg-card border border-border rounded-xl hover:border-primary transition-colors"
          >
            <span className="text-foreground font-medium">Anti-inflammatory diet guide</span>
            <ArrowRight aria-hidden="true" className="w-4 h-4 text-primary" />
          </Link>
          <Link
            to="/chat"
            className="flex items-center justify-between p-4 bg-card border border-border rounded-xl hover:border-primary transition-colors"
          >
            <span className="text-foreground font-medium">Ask our help &amp; support team</span>
            <ArrowRight aria-hidden="true" className="w-4 h-4 text-primary" />
          </Link>
        </section>

        {/* Sibling links — other joints for this condition */}
        <section aria-labelledby="exerciseconditionpage-section-4" className="mb-10">
          <h2 id="exerciseconditionpage-section-4" className="section-header-left text-xl font-semibold text-foreground mb-4">
            Exercises for other joints affected by {cond.name.toLowerCase()}
          </h2>
          <div className="flex flex-wrap gap-2">
            {otherJointsForCondition.map((j) => (
              <Link
                key={j.joint}
                to={`/exercises/${j.joint}/for/${cond.slug}`}
                className="text-sm px-3 py-1.5 bg-muted rounded-full hover:bg-primary/10 hover:text-primary transition-colors"
              >
                {j.label} exercises for {cond.shortName}
              </Link>
            ))}
          </div>
        </section>

        {/* Sibling links — same joint, other conditions */}
        <section aria-labelledby="exerciseconditionpage-section-5" className="mb-10">
          <h2 id="exerciseconditionpage-section-5" className="section-header-left text-xl font-semibold text-foreground mb-4">
            {jointName} exercises for other conditions
          </h2>
          <div className="flex flex-wrap gap-2">
            {sameJointOtherConditions.map((c) => (
              <Link
                key={c.slug}
                to={`/exercises/${joint}/for/${c.slug}`}
                className="text-sm px-3 py-1.5 bg-muted rounded-full hover:bg-primary/10 hover:text-primary transition-colors"
              >
                {jointName} for {c.name}
              </Link>
            ))}
          </div>
        </section>

        {/* People Also Ask — FAQ */}
        <section aria-labelledby="exerciseconditionpage-section-6" className="mb-10">
          <h2 id="exerciseconditionpage-section-6" className="section-header-left text-xl font-semibold text-foreground mb-4">
            {jointName} exercises for {cond.shortName} — People Also Ask
          </h2>
          <FaqAccordion
            idPrefix={`exercise-${joint}-${cond.slug}-faq`}
            items={faqs.map((f) => ({ question: f.q, answer: f.a }))}
          />
        </section>

        <SocialShareButtons title={title} path={path} />


        <div className="mt-8 text-xs text-muted-foreground bg-muted/40 rounded-xl p-4">
          <strong>Medical disclaimer:</strong> This information is educational and does
          not replace professional medical advice. Always consult your GP or a
          physiotherapist before starting a new exercise programme, particularly
          during active flares.
        </div>
      </main>

      <Footer />
    </>
  );
};

export default ExerciseConditionPage;
