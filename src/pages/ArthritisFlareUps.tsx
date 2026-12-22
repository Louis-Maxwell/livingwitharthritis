import PublisherLine from "@/components/seo/PublisherLine";
import PRIORITY_FAQS from "@/data/priorityPageFaqs.json";
import TECHNICAL from "@/data/priorityPageTechnical.json";
import UrgentHelpAndSources from "@/components/seo/UrgentHelpAndSources";
import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import NextReadStrip from "@/components/NextReadStrip";
import PageHero from "@/components/ui/PageHero";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Flame, Thermometer, Moon, Utensils, Dumbbell, Brain,
  AlertTriangle, CheckCircle2, ArrowRight, BookOpen,
  Clock, ShieldCheck, HeartPulse, Snowflake, Activity,
  Pill, Apple, BadgeCheck, ChevronRight
} from "lucide-react";
import CrossLinkBanner from "@/components/CrossLinkBanner";
import AeoEnhancement from "@/components/seo/AeoEnhancement";
import TopicClusterNav from "@/components/seo/TopicClusterNav";
import EducationalDisclaimerBox from "@/components/seo/EducationalDisclaimerBox";
import InternalLinks from "@/components/InternalLinks";
import ContextualLinks from "@/components/ContextualLinks";
import PageBreadcrumb from "@/components/ui/PageBreadcrumb";
import AnswerBox from "@/components/seo/AnswerBox";
import KeyFactsTable from "@/components/seo/KeyFactsTable";

const defined = (v: string) => `hsl(var(${v}))`;

/* ---------- table-of-contents data ---------- */
const toc = [
  { id: "what-is", label: "What Is a Flare-Up?" },
  { id: "triggers", label: "Common Flare-Up Triggers" },
  { id: "symptoms", label: "Recognising Flare-Up Symptoms Early" },
  { id: "immediate", label: "What can I do during a familiar flare?" },
  { id: "diet", label: "Can food or supplements stop a flare?" },
  { id: "exercise", label: "Exercise During Flare-Ups" },
  { id: "mental-health", label: "Mental Health & Emotional Wellbeing" },
  { id: "medications", label: "Which treatments should I discuss with my team?" },
  { id: "when-gp", label: "When do joint symptoms need urgent help?" },
  { id: "prevention", label: "Planning between flares" },
  { id: "faq", label: "FAQs" },
];

/* ---------- FAQ data for JSON-LD ---------- */
const faqs = PRIORITY_FAQS["/arthritis-flare-ups"].slice(0,5);

/* ---------- Section heading ---------- */
const SectionHeading = ({ id, icon: Icon, children }: { id: string; icon: React.ElementType; children: React.ReactNode }) => (
  <motion.h2
    id={id}
    className="flex items-center gap-3 text-2xl sm:text-3xl font-bold text-foreground mt-14 mb-5 scroll-mt-24"
    initial={{ opacity: 0, x: -12 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
  >
    <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-primary/10 text-primary shrink-0">
      <Icon aria-hidden="true" className="w-5 h-5" />
    </span>
    {children}
  </motion.h2>
);

/* ---------- Trigger card ---------- */
const TriggerCard = ({ icon: Icon, title, desc, color }: { icon: React.ElementType; title: string; desc: string; color: string }) => (
  <Card className="border-0 shadow-sm hover:shadow-md transition-shadow">
    <CardContent className="p-5 flex gap-4 items-start">
      <span className={`flex items-center justify-center w-10 h-10 rounded-lg shrink-0`} style={{ background: defined(color) }}>
        <Icon aria-hidden="true" className="w-5 h-5 text-foreground/70" />
      </span>
      <div>
        <h3 className="font-semibold text-foreground mb-1">{title}</h3>
        <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
      </div>
    </CardContent>
  </Card>
);

/* ---------- Quick-tip pill ---------- */
const Tip = ({ children }: { children: React.ReactNode }) => (
  <li className="flex items-start gap-2 text-muted-foreground leading-relaxed">
    <CheckCircle2 aria-hidden="true" className="w-5 h-5 text-primary shrink-0 mt-0.5" />
    <span>{children}</span>
  </li>
);

/* ========== PAGE ========== */
export default function ArthritisFlareUps() {
  useEffect(() => {
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.id = "flare-combined-faq";
    script.text = JSON.stringify({"@context":"https://schema.org", "@type":"FAQPage", "@id":"https://livingwitharthritis.org.uk/arthritis-flare-ups#faq", mainEntity:faqs.map(f => ({"@type":"Question",name:f.q,acceptedAnswer:{"@type":"Answer",text:f.a}}))});
    document.head.appendChild(script);
    return () => script.remove();
  }, []);
  return (
    <>
      <Helmet>
        <title>Managing Arthritis Flare-Ups: What to Do (UK Guide)</title>
        <meta name="description" content="A kind UK guide to easing arthritis flare-ups: spotting triggers, fast relief, gentle exercises, anti-inflammatory food and prevention tips." />
        <meta name="keywords" content="arthritis flare up, arthritis flare up what to do, managing arthritis flare ups, arthritis pain relief, arthritis triggers, anti-inflammatory diet, arthritis flare up treatment, joint swelling causes, chronic pain management, arthritis in cold weather, best pain relief for arthritis, how to reduce joint inflammation, arthritis symptoms, arthritis medication, natural remedies for arthritis" />
        <meta property="og:title" content="How to Manage Arthritis Flare-Ups — A Complete UK Guide" />
        <meta property="og:description" content="Expert UK guide on managing arthritis flare-ups: triggers, relief strategies, diet, exercise and prevention." />
        <meta property="og:url" content="https://livingwitharthritis.org.uk/arthritis-flare-ups" />
        <meta property="og:type" content="article" />
        <meta property="og:locale" content="en_GB" />
        <meta property="og:site_name" content="Living With Arthritis" />
        <meta property="og:image" content="https://livingwitharthritis.org.uk/images/hero-walking-group-1600.webp" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content="How to Manage Arthritis Flare-Ups — A Complete UK Guide" />
        <meta name="twitter:image" content="https://livingwitharthritis.org.uk/images/hero-walking-group-1600.webp" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="How to Manage Arthritis Flare-Ups — A Complete UK Guide" />
        <meta name="twitter:description" content="Expert UK guide on managing arthritis flare-ups: triggers, relief strategies, diet, exercise and prevention." />
        <meta name="geo.region" content="GB" />
        <meta name="geo.placename" content="United Kingdom" />
</Helmet>

      <Header />
      <main id="main-content" tabIndex={-1}>
      <PageBreadcrumb segments={[{ label: "Arthritis Flare-Ups" }]} />

      {/* ─── Hero ─── */}
      <PageHero
        badge={
          <Badge variant="outline" className="text-sm font-medium border-primary/30 text-primary bg-primary/5">
            <BookOpen aria-hidden="true" className="w-3.5 h-3.5 mr-1.5" /> Pillar Guide · 12 min read
          </Badge>
        }
        title={
          <>
            How to Manage Arthritis Flare-Ups
            <span className="block text-foreground">A Complete UK Guide</span>
          </>
        }
        subtitle="This guide gives general information about arthritis flares. Advice varies by diagnosis, medicines and other conditions. It does not replace your own flare plan or a clinical assessment. Our linked resources can help you prepare questions and keep notes; they do not diagnose the cause of a flare or choose treatment for you."
      >
        {/* Quick-jump TOC */}
        <nav aria-label="Table of contents" className="flex flex-wrap gap-2">
          {toc.map((t) => (
            <a
              key={t.id}
              href={`#${t.id}`}
              className="inline-flex items-center gap-1 text-xs font-medium px-3 py-1.5 rounded-full border border-border bg-card hover:bg-primary/5 hover:border-primary/30 text-muted-foreground hover:text-primary transition-colors"
            >
              {t.label}
            </a>
          ))}
        </nav>
      </PageHero>
      <div className="container mx-auto px-6 md:px-10 max-w-3xl"><p className="mt-4 text-sm text-muted-foreground">{TECHNICAL["/arthritis-flare-ups"].note}</p><div className="mt-2"><PublisherLine /></div><AeoEnhancement route="/arthritis-flare-ups" updatedAt={TECHNICAL["/arthritis-flare-ups"].updatedAt} injectSchema={false} hideReviewBadge faqs={[]} /></div>

      <section className="container mx-auto px-6 md:px-10 max-w-3xl pt-8">
        <p className="answer-first speakable-intro text-muted-foreground text-base leading-relaxed mb-6">Get urgent help if a joint becomes suddenly very painful, swollen or hard to move. Ask for an urgent GP appointment or contact NHS 111. A joint infection can occur without a fever. Follow your own plan only for a familiar flare.</p>
        <KeyFactsTable
          caption="Flare-ups: key facts"
          rows={[
            { fact: "Urgent signs", detail: "A joint that is suddenly very painful, hot, swollen, a different colour, or hard to move needs same-day help." },
            { fact: "Who to contact", detail: "Ask for an urgent GP appointment or contact NHS 111. Call 999 for chest pain, severe breathing difficulty or a serious injury." },
            { fact: "Fever", detail: "A joint infection can occur without a fever. Do not wait for a temperature." },
            { fact: "Familiar flares", detail: "If this matches your usual flare and there are no urgent signs, follow the plan you agreed with your team." },
            { fact: "Medicines", detail: "Do not start, stop or combine medicines because of this page. Ask a pharmacist or your clinical team." },
            { fact: "Movement", detail: "Gentle movement may be possible in a familiar flare. Do not exercise a new hot, swollen joint." },
          ]}
          sources={[
            { href: "https://www.nhs.uk/conditions/arthritis/", label: "NHS: arthritis" },
            { href: "https://www.nhs.uk/conditions/rheumatoid-arthritis/", label: "NHS: rheumatoid arthritis" },
          ]}
        />
        <div className="mb-8 rounded-2xl border border-primary/25 bg-primary/5 p-5 print:hidden">
          <p className="text-sm font-semibold text-foreground m-0 mb-2">Need a short checklist right now?</p>
          <p className="text-sm text-muted-foreground m-0 mb-3">
            Download or print our one-page flare action plan — pace, heat/cold, medicines you already have, and when to seek help.
          </p>
          <Link
            to="/resources/flare-action-plan"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90"
          >
            Open the flare action plan <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
          <Link to="/resources/symptom-flare-tracker" className="ml-3 text-sm font-semibold text-primary underline underline-offset-2">
            Free symptom and flare tracker (PDF)
          </Link>
        </div>
        <AnswerBox
          question="How do you stop an arthritis flare-up fast?"
        ><p>If this feels like your usual flare and there are no urgent warning signs, reduce activities that aggravate the joint and use gentle movement that is comfortable for you. Follow your agreed flare plan. Ask a pharmacist or your clinical team which pain relief is suitable for you, especially if you take other medicines or have other health conditions. Do not start, combine or change medicines just because of this page.</p></AnswerBox>
      </section>

      <UrgentHelpAndSources path="/arthritis-flare-ups" />

      {/* ─── Main content ─── */}
      <article className="container mx-auto px-6 md:px-10 max-w-4xl py-12 lg:py-16">

        {/* Intro */}
        <p className="text-lg text-muted-foreground leading-relaxed mb-4">
          If you live with <strong>osteoarthritis, rheumatoid arthritis, or psoriatic arthritis</strong>, you'll know that symptoms don't stay constant. Periods of increased pain, swelling, and stiffness — known as <em>flare-ups</em> — can disrupt daily life without warning. In the UK alone, over <strong>10 million people</strong> live with arthritis, and flare management is one of the most searched topics among patients.
        </p>
        <p className="text-lg text-muted-foreground leading-relaxed mb-8">
          This general guide discusses <strong>symptoms, familiar flare plans and when to get advice</strong>. Whether you've been recently diagnosed or have managed arthritis for years, this page is designed to be your go-to resource.
        </p>

        {/* ────── Section 1: What Is a Flare-Up? ────── */}
        <SectionHeading id="what-is" icon={Flame}>What Is an Arthritis Flare-Up?</SectionHeading>
        <p className="text-muted-foreground leading-relaxed mb-4">
          A flare-up is a temporary period when your arthritis symptoms — pain, stiffness, swelling, and fatigue — become noticeably worse than your usual baseline. Flares can last anywhere from <strong>a few hours to several weeks</strong>, depending on the type of arthritis and the trigger.
        </p>
        <p className="text-muted-foreground leading-relaxed mb-4">
          In <strong>osteoarthritis (OA)</strong>, flares are often triggered by overuse of a joint or changes in weather. In <strong>rheumatoid arthritis (RA)</strong> and <strong>psoriatic arthritis (PsA)</strong>, flares are driven by immune system activity and can be more unpredictable. Understanding the difference matters because the management approach varies.
        </p>
        <Card className="border-l-4 border-l-primary bg-primary/[0.03] mb-8">
          <CardContent className="p-5">
            <p className="text-sm text-muted-foreground">
              <strong className="text-foreground">Key point:</strong> Flare-ups are a normal part of living with arthritis. Having a plan in place can significantly reduce their impact on your quality of life and help you feel more in control.
            </p>
          </CardContent>
        </Card>

        {/* ────── Section 2: Common Triggers ────── */}
        <SectionHeading id="triggers" icon={AlertTriangle}>Common Flare-Up Triggers</SectionHeading>
<p className="text-foreground leading-relaxed mb-6">A balanced eating pattern can support general health. For rheumatoid arthritis, NICE says there is no strong evidence that dietary changes improve the arthritis, although a Mediterranean-style diet may be encouraged. No single food or supplement can be relied on to stop a flare. People notice different patterns in symptoms; a diary can help a discussion with your team, but a pattern does not prove a cause. Do not cut out major food groups without advice.</p>

        {/* ────── Section 3: Recognising Symptoms ────── */}
        <SectionHeading id="symptoms" icon={Thermometer}>Recognising Flare-Up Symptoms Early</SectionHeading>
<p className="text-foreground leading-relaxed mb-6">Get urgent medical help for sudden severe joint pain, swelling, skin colour change or difficulty moving a joint. Ask for an urgent GP appointment or contact NHS 111. A joint infection can occur without fever, so do not wait for a temperature or for a flare to last a week or two. If you have a usual flare plan, follow it, but seek advice sooner if symptoms are new, severe or getting worse.</p>

        {/* ────── Section 4: Immediate Relief ────── */}
        <SectionHeading id="immediate" icon={HeartPulse}>What can I do during a familiar flare?</SectionHeading>
<p className="text-foreground leading-relaxed mb-6">If this feels like your usual flare and there are no urgent warning signs, reduce activities that aggravate the joint and use gentle movement that is comfortable for you. Follow your agreed flare plan. Ask a pharmacist or your clinical team which pain relief is suitable for you, especially if you take other medicines or have other health conditions. Do not start, combine or change medicines just because of this page.</p>

        {/* ────── Section 5: Diet & Nutrition ────── */}
        <SectionHeading id="diet" icon={Apple}>Can food or supplements stop a flare?</SectionHeading>
<p className="text-foreground leading-relaxed mb-6">A balanced eating pattern can support general health. For rheumatoid arthritis, NICE says there is no strong evidence that dietary changes improve the arthritis, although a Mediterranean-style diet may be encouraged. No single food or supplement can be relied on to stop a flare. People notice different patterns in symptoms; a diary can help a discussion with your team, but a pattern does not prove a cause. Do not cut out major food groups without advice.</p>

        {/* ────── Section 6: Exercise ────── */}
        <SectionHeading id="exercise" icon={Dumbbell}>Exercise During Flare-Ups</SectionHeading>
<p className="text-foreground leading-relaxed mb-6">During a flare, adapt activity to your symptoms and the plan agreed with your physiotherapist or rheumatology team. Gentle movement may be manageable, but there is no single duration, set count or pain rule that suits every person or every joint. Do not exercise through sudden severe pain or a new hot, swollen joint. Water-based exercise may suit some people, but it is not a universal flare treatment and access varies.</p>

        {/* ────── Section 7: Mental Health ────── */}
        <SectionHeading id="mental-health" icon={Brain}>Mental Health & Emotional Wellbeing</SectionHeading>
<p className="text-foreground leading-relaxed mb-6">Pain and unpredictable symptoms can affect your mood. Tell your GP or clinical team if low mood, anxiety or sleep problems are making daily life harder. Talking therapies may help some people cope. NICE NG193 recommends considering CBT or ACT for chronic primary pain; this is not a blanket recommendation for every arthritis diagnosis. If you need urgent mental health support, use the service for your nation. In England, call NHS 111 and select the mental health option. Call 999 or go to A&amp;E if someone is in immediate danger.</p><a className="underline text-foreground" href="https://www.nhs.uk/nhs-services/mental-health-services/where-to-get-urgent-help-for-mental-health/">Find the urgent mental health route for your nation</a>

        {/* ────── Section 8: Medications & Supplements ────── */}
        <SectionHeading id="medications" icon={Pill}>Which treatments should I discuss with my team?</SectionHeading>
<p className="text-foreground leading-relaxed mb-6">For knee osteoarthritis, NICE recommends offering a topical NSAID; for other joints it says to consider one. If topical treatment is unsuitable or ineffective, a clinician may consider an oral NSAID after reviewing risks and other medicines. NICE recommends gastroprotective treatment while a person with osteoarthritis takes an NSAID. Use the lowest effective dose for the shortest possible time. Paracetamol is not routinely recommended for osteoarthritis and there is no strong evidence of benefit. Rheumatoid and psoriatic arthritis need their own treatment plan. Ask your team before changing prescribed treatment, including during illness or suspected infection.</p><div className="overflow-x-auto my-6" tabIndex={0} role="region" aria-label="Condition-specific advice table"><table className="w-full text-sm text-foreground"><thead><tr><th className="p-3 text-left">Topic</th><th className="p-3 text-left">Condition-specific advice</th></tr></thead><tbody><tr><th className="p-3 text-left align-top">NSAIDs and pain relief</th><td className="p-3">For knee osteoarthritis, NICE recommends offering a topical NSAID; for other joints it says to consider one. If topical treatment is unsuitable or ineffective, a clinician may consider an oral NSAID after reviewing risks and other medicines. NICE recommends gastroprotective treatment while a person with osteoarthritis takes an NSAID. Use the lowest effective dose for the shortest possible time. Paracetamol is not routinely recommended for osteoarthritis and there is no strong evidence of benefit. Rheumatoid and psoriatic arthritis need their own treatment plan. Ask your team before changing prescribed treatment, including during illness or suspected infection.</td></tr><tr><th className="p-3 text-left align-top">Supplements</th><td className="p-3">Supplements are not a substitute for your prescribed arthritis treatment or an agreed flare plan. This guide does not recommend a dose of turmeric, curcumin, piperine or fish oil for treating a flare. Benefits and risks vary by product and condition, and herbal products can interact with medicines. Ask a pharmacist or your clinical team before taking one. NICE NG226 does not recommend these products as a flare treatment, and we should not describe them as equivalent to an NSAID.</td></tr><tr><th className="p-3 text-left align-top">Glucosamine</th><td className="p-3">NICE says not to offer glucosamine to manage osteoarthritis because there is no strong evidence of benefit. This page does not recommend a glucosamine or chondroitin trial as a way to treat a flare.</td></tr></tbody></table></div>

        {/* ────── Section 9: When to See Your GP ────── */}
        <SectionHeading id="when-gp" icon={ShieldCheck}>When do joint symptoms need urgent help?</SectionHeading>
<p className="text-foreground leading-relaxed mb-6">Get urgent medical help for sudden severe joint pain, swelling, skin colour change or difficulty moving a joint. Ask for an urgent GP appointment or contact NHS 111. A joint infection can occur without fever, so do not wait for a temperature or for a flare to last a week or two. If you have a usual flare plan, follow it, but seek advice sooner if symptoms are new, severe or getting worse.</p>

        {/* ────── Section 10: Prevention ────── */}
        <SectionHeading id="prevention" icon={BadgeCheck}>Planning between flares</SectionHeading>
<p className="text-foreground leading-relaxed mb-6">A balanced eating pattern can support general health. For rheumatoid arthritis, NICE says there is no strong evidence that dietary changes improve the arthritis, although a Mediterranean-style diet may be encouraged. No single food or supplement can be relied on to stop a flare. People notice different patterns in symptoms; a diary can help a discussion with your team, but a pattern does not prove a cause. Do not cut out major food groups without advice.</p>

        {/* ────── Section 11: FAQs ────── */}
        <SectionHeading id="faq" icon={BookOpen}>Frequently Asked Questions</SectionHeading>
        <div className="space-y-4 mb-12">
          {faqs.map((f, i) => (
            <Card key={i} className="border-0 shadow-sm">
              <CardContent className="p-5">
                <h3 className="font-semibold text-foreground mb-2">{f.q}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{f.a}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* ────── Final CTA ────── */}
        <Card className="border-0 bg-gradient-to-br from-primary/8 via-background to-secondary/5 overflow-hidden">
          <CardContent className="p-8 sm:p-10 text-center">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-3">Take Control of Your Arthritis</h2>
            <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
              This guide gives general information about arthritis flares. Advice varies by diagnosis, medicines and other conditions. It does not replace your own flare plan or a clinical assessment. Our linked resources can help you prepare questions and keep notes; they do not diagnose the cause of a flare or choose treatment for you.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Button asChild size="lg">
                <Link to="/self-help">
                  Self Help Tool <ChevronRight aria-hidden="true" className="w-4 h-4 ml-1" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link to="/exercises">
                  Exercise Hub <ChevronRight aria-hidden="true" className="w-4 h-4 ml-1" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link to="/chat">
                  Help Chat <ChevronRight aria-hidden="true" className="w-4 h-4 ml-1" />
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* ────── Early warning signs (merged from /blog/arthritis-flare-management) ────── */}
        <section aria-labelledby="flare-early-warning" className="mt-12">
          <h2 id="flare-early-warning" className="text-2xl font-bold text-foreground mb-3">Early warning signs of a flare</h2>
          <p className="text-muted-foreground mb-3">
            Many people notice clues before a full flare. Spotting them early gives you time to ease off and start your flare plan:
          </p>
          <ul className="list-disc pl-6 space-y-1 text-foreground mb-3">
            <li>stiffness, especially in the morning, that lasts longer than usual</li>
            <li>unusual tiredness or feeling drained</li>
            <li>a joint that looks puffier or feels warmer than yesterday</li>
            <li>trouble concentrating or a &ldquo;foggy&rdquo; feeling (common in inflammatory arthritis)</li>
            <li>low mood or irritability without a clear reason</li>
            <li>a joint that will not bend or straighten as far as usual</li>
          </ul>
          <p className="text-muted-foreground">Get urgent medical help for sudden severe joint pain, swelling, skin colour change or difficulty moving a joint. Ask for an urgent GP appointment or contact NHS 111. A joint infection can occur without fever, so do not wait for a temperature or for a flare to last a week or two. If you have a usual flare plan, follow it, but seek advice sooner if symptoms are new, severe or getting worse.</p>
        </section>

        {/* ────── Medical Disclaimer ────── */}
        <p className="text-xs text-muted-foreground mt-8 leading-relaxed">This guide gives general information about arthritis flares. Advice varies by diagnosis, medicines and other conditions. It does not replace your own flare plan or a clinical assessment. Our linked resources can help you prepare questions and keep notes; they do not diagnose the cause of a flare or choose treatment for you.</p>
        

      <EducationalDisclaimerBox reviewStatus="pending" pendingText="A historical 17 September 2026 self-review label does not establish a new or independent clinical review of this revision." />
      <TopicClusterNav path="/arthritis-flare-ups" />
<CrossLinkBanner preset="flareup" exclude="/arthritis-flare-ups" title="More arthritis resources" />
        <ContextualLinks
          heading="Related information to discuss with your team"
          intro="These resources give general information, not a personalised treatment or prevention plan."
          groups={[
            {
              title: "Food and supplement information",
              links: [
                { label: "Anti-inflammatory diet for arthritis", to: "/guides/diet" },
                { label: "Food and lifestyle articles", to: "/blog/category/diet-lifestyle" },
                { label: "Supplement information and questions", to: "/blog/category/diet-lifestyle" },
                { label: "Mediterranean diet pillar guide", to: "/guides/diet" },
              ],
            },
            {
              title: "Move without making it worse",
              links: [
                { label: "Arthritis-friendly exercises", to: "/exercises" },
                { label: "Exercises to avoid with arthritis", to: "/guides/exercise" },
                { label: "Tai Chi for balance & stiffness", to: "/exercises/tai-chi-for-balance" },
                { label: "Self-help joint tool", to: "/self-help" },
              ],
            },
            {
              title: "Money and practical support",
              links: [
                { label: "Benefits & PIP guide", to: "/guides/benefits-pip" },
                { label: "Printable PIP evidence diary", to: "/resources/pip-evidence-diary" },
              ],
            },
            {
              title: "Conditions linked to flares",
              links: [
                { label: "Rheumatoid arthritis flares", to: "/conditions/rheumatoid-arthritis" },
                { label: "Osteoarthritis pain management", to: "/conditions/osteoarthritis" },
                { label: "Gout attacks — what to do", to: "/conditions/gout" },
                { label: "Lupus flare triggers", to: "/conditions/lupus" },
                { label: "Fibromyalgia pacing strategies", to: "/conditions/fibromyalgia" },
              ],
            },
          ]}
        />

        <section aria-labelledby="evidence-pain-management" className="mt-16 border-t border-border pt-12">
          <h2 id="evidence-pain-management" className="font-serif text-3xl md:text-4xl text-foreground mb-6">
            Evidence-based management of arthritis and chronic musculoskeletal pain
          </h2>
          <div className="prose prose-lg max-w-none text-muted-foreground space-y-4"><p>Treatment advice depends on the condition. NICE NG226 says not to offer TENS for osteoarthritis because evidence of benefit is insufficient. NICE NG193 says not to initiate gabapentinoids, including pregabalin, for chronic primary pain. NICE NG59 says not to offer spinal injections for low back pain, while allowing an epidural local anaesthetic and steroid to be considered for acute severe sciatica. These are different recommendations for different conditions. If you already take a medicine, do not stop it abruptly; ask the prescriber to review it.</p></div>
        </section>
      </article>


      <InternalLinks />
      <NextReadStrip currentPath="/arthritis-flare-ups" />
      </main>
      <Footer />
    </>
  );
}
