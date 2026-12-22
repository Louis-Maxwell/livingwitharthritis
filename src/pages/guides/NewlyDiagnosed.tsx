import { LOUIS_MAXWELL_REF } from "@/lib/louisMaxwell";
import { trackEvent } from "@/lib/analytics";
import { Helmet } from "react-helmet-async";
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Printer,
  ArrowRight,
  ChevronRight,
  ClipboardList,
  Stethoscope,
  Pill,
  Activity,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import AeoEnhancement from "@/components/seo/AeoEnhancement";
import GpPrepSheet from "@/components/tools/GpPrepSheet";
import WhatsAppShare from "@/components/share/WhatsAppShare";
import TopicClusterNav from "@/components/seo/TopicClusterNav";
import EducationalDisclaimerBox from "@/components/seo/EducationalDisclaimerBox";
import FaqAccordion from "@/components/faq/FaqAccordion";
import RecommendedNextStep from "@/components/RecommendedNextStep";
import { NEWLY_DIAGNOSED_SUPPORT_FAQ } from "@/data/answerGuides";

const BASE = "https://livingwitharthritis.org.uk";

const linkCls = "text-primary underline underline-offset-2";
const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

/** Who to contact in the first weeks. Numbers and hours checked on each organisation's own site, 29 Nov 2026. */
const FIRST_WEEKS_SUPPORT: { need: string; who: React.ReactNode }[] = [
  { need: "Questions about your diagnosis or treatment plan", who: <>Your GP, or your rheumatology team if you have been referred.</> },
  { need: "Questions about medicines", who: <>Your pharmacist or GP. A pharmacist can check what is safe with your other medicines.</> },
  { need: "Physiotherapy", who: <>In many areas you can refer yourself to NHS musculoskeletal (MSK) services. See our guide to <Link to="/guides/physio-self-referral-vs-gp-referral" className={linkCls}>physio self-referral</Link>.</> },
  { need: "Urgent advice", who: <>NHS 111. Call 999 in an emergency.</> },
  { need: "Talking it through, benefits and finding information", who: <>Our <Link to="/helpline" className={linkCls}>helpline</Link> on 07760 512 084, Monday to Friday, 10am to 4pm.</> },
  { need: "Arthritis information from another charity", who: <><a href="https://www.arthritis-uk.org/get-help/" {...ext} className={linkCls}>Arthritis UK</a> on 0800 5200 520, Monday to Friday, 9am to 6pm.</> },
  { need: "Rheumatoid arthritis", who: <><a href="https://nras.org.uk/get-support/" {...ext} className={linkCls}>NRAS</a> on 0800 298 7650, Monday to Friday, 9.30am to 4.30pm.</> },
  { need: "Meeting others with arthritis", who: <>Our <Link to="/community/connect-groups" className={linkCls}>Connect Groups</Link>, run by a physiotherapist.</> },
  { need: "Money and benefits", who: <>Our <Link to="/guides/benefits-pip" className={linkCls}>PIP guide</Link>, or <a href="https://www.citizensadvice.org.uk/benefits/" {...ext} className={linkCls}>Citizens Advice</a> for free advice.</> },
];

const FOUR_WEEK_CHECKLIST: { week: string; items: string[] }[] = [
  {
    week: "Week 1: understand your diagnosis",
    items: [
      "Write down the type of arthritis you have been told you have, and any tests still to come.",
      "Ask your GP or care team for written information or the NHS page for your condition.",
      "Make a list of your medicines and ask your pharmacist about anything you are unsure of.",
    ],
  },
  {
    week: "Week 2: start tracking",
    items: [
      "Keep a short daily note of pain, stiffness, sleep and what you could and could not do.",
      "Note how long morning stiffness lasts.",
      "Write down questions for your next appointment.",
    ],
  },
  {
    week: "Week 3: gentle movement and support",
    items: [
      "Try a little gentle movement most days, at a level that feels manageable, and build up slowly.",
      "Check whether you can refer yourself to NHS physiotherapy in your area.",
      "Tell someone you trust how you are feeling, or call a helpline.",
    ],
  },
  {
    week: "Week 4: plan ahead",
    items: [
      "Agree with your care team what to do if your symptoms flare, and write it down.",
      "If daily tasks or work are harder, read about PIP and Access to Work.",
      "Book any follow-up appointments and take your notes and questions with you.",
    ],
  },
];
const SLUG = "guides/newly-diagnosed";

interface Section {
  id: string;
  title: string;
  icon: React.ElementType;
  intro: string;
  checklist: string[];
  questions?: string[];
}

const SECTIONS: Section[] = [
  {
    id: "right-after",
    title: "1. Right after diagnosis",
    icon: Sparkles,
    intro:
      "The first few days after a diagnosis are often the hardest. You don’t need to do everything at once — start with these basics so the rest of the journey is easier to organise.",
    checklist: [
      "Ask for a copy of your diagnosis letter and any test results.",
      "Confirm exactly which type of arthritis you have (there are over 100).",
      "Ask what the likely progression looks like for your type.",
      "Request any written or printed education materials.",
      "Note the name and contact details of your specialist or clinic.",
    ],
    questions: [
      "Which type of arthritis do I have, and how was it diagnosed?",
      "What is the likely course over the next 1–5 years?",
      "Which treatments are available, and which do you recommend first?",
      "What lifestyle changes will make the biggest difference?",
      "Do I need to see a specialist (rheumatologist, physiotherapist)?",
    ],
  },
  {
    id: "first-appointment",
    title: "2. First appointment preparation",
    icon: ClipboardList,
    intro:
      "Specialist appointments can be short. Going in prepared dramatically improves what you get out of them — and helps your clinician understand the impact arthritis is having on your life.",
    checklist: [
      "Keep a 2-week symptom diary (pain levels, stiffness, flare triggers).",
      "Bring previous medical records or a one-page summary.",
      "Write down your top 3 questions in order of importance.",
      "Bring a list of all medications and supplements you currently take.",
      "Take a friend, family member or carer if possible.",
      "Ask if you can record the conversation for later review.",
    ],
    questions: [
      "What does my diagnosis mean for work, family and exercise?",
      "What are the side effects of the treatment you’re recommending?",
      "How will we know if treatment is working?",
      "When should I be referred for physiotherapy or occupational therapy?",
      "Who do I contact if I have a flare between appointments?",
    ],
  },
  {
    id: "understanding",
    title: "3. Understanding your diagnosis",
    icon: Stethoscope,
    intro:
      "Read up at your own pace. A good rule of thumb: stick to UK clinical guidelines (NICE), peer-reviewed sources and patient charities. Avoid social-media miracle cures — they’re almost always either useless or harmful.",
    checklist: [
      "Read the condition page for your specific type of arthritis.",
      "Understand the difference between flare-ups and overall progression.",
      "Learn the common myths (e.g., exercise damages joints — usually false).",
      "Note any red-flag symptoms that mean you should contact your team urgently.",
      "Talk to someone with the same diagnosis (our Connect Groups can help).",
    ],
  },
  {
    id: "treatment",
    title: "4. Starting treatment",
    icon: Pill,
    intro:
      "Most arthritis treatment combines medication, movement and lifestyle changes. Be patient — some medications take 6–12 weeks to reach full effect — and keep an honest log of what helps and what doesn’t.",
    checklist: [
      "Keep a medication diary (dose, time, side effects, missed doses).",
      "Set up repeat prescriptions through your GP or pharmacy app.",
      "Ask your pharmacist about interactions before starting supplements.",
      "Book a 6–12 week review to discuss whether treatment is working.",
      "Save the contact number for your rheumatology team in your phone.",
    ],
    questions: [
      "What side effects should I watch for, and which need urgent help?",
      "What blood tests do I need, and how often?",
      "Are there any vaccines I should have before starting treatment?",
      "Can I drink alcohol safely with this medication?",
      "What happens if I miss a dose or need to come off the medication?",
    ],
  },
  {
    id: "living-well",
    title: "5. Living well from day one",
    icon: Activity,
    intro:
      "Small, sustainable changes in the first few months set the foundation for the next decade. Pick one habit at a time — exercise, diet, sleep, stress — and build slowly.",
    checklist: [
      "Walk 20–30 minutes most days (or swim, cycle, do tai chi).",
      "Move towards a Mediterranean-style eating pattern.",
      "Aim for 7–9 hours of sleep — poor sleep amplifies pain.",
      "Tell your employer if adjustments would help (it’s your legal right).",
      "Connect with someone else who has arthritis — peer support changes outcomes.",
      "Bookmark our self-help tool, flare-up plan and exercise hub.",
    ],
  },
];

const FAQS: { q: string; a: string }[] = [
  { q: NEWLY_DIAGNOSED_SUPPORT_FAQ.question, a: NEWLY_DIAGNOSED_SUPPORT_FAQ.answer },
  { q: "I've just been newly diagnosed with rheumatoid arthritis in the UK — what are the first steps?", a: "Confirm the diagnosis letter and blood results, ask how urgently you will see rheumatology, start any prescribed DMARD monitoring (blood tests matter), keep a short symptom diary, and use trusted UK sources such as NHS rheumatoid arthritis pages and NRAS (nras.org.uk) for RA-specific support. Living With Arthritis (charity 1218461) is not part of any other arthritis organisation and publishes free checklists like this one." },
  { q: "Should I contact NRAS or Arthritis UK after an RA diagnosis?", a: "NRAS (National Rheumatoid Arthritis Society) specialises in rheumatoid arthritis and is a strong partner for RA-specific information and support. Arthritis UK (formerly Versus Arthritis) covers many arthritis types. Living With Arthritis is a separate UK charity — we link to NRAS and NHS as trusted partners, not as the same organisation." },
  { q: "How soon should treatment start after a new RA diagnosis?", a: "NICE guidance emphasises early treatment for rheumatoid arthritis. Ask your rheumatology team about DMARDs, bridging steroids if used, blood-test monitoring, and what to do if you flare before your next appointment. Do not stop prescribed medicines without clinical advice." },

  { q: "I’ve just been diagnosed — what should I do first?", a: "Get a copy of your diagnosis letter, confirm exactly which type of arthritis you have, write down your top 3 questions, and book a follow-up so you have someone to ask as new questions come up. Don’t rush major treatment decisions in the first week." },
  { q: "Will I become disabled?", a: "Most people with arthritis stay independent throughout their lives with the right treatment. Outcomes have improved dramatically over the last 20 years thanks to earlier diagnosis, better medications, and stronger evidence for exercise and self-management." },
  { q: "Should I stop exercising?", a: "No — almost the opposite. Appropriate exercise is one of the most effective treatments for arthritis. Start gently (walking, swimming, tai chi), build slowly, and work with a physiotherapist if you’re unsure where to begin." },
  { q: "Is arthritis hereditary?", a: "Genetics influences risk for several types of arthritis (especially rheumatoid and ankylosing spondylitis), but isn’t the whole story. Lifestyle, weight, joint injuries and environment all play significant roles." },
  { q: "Can I still work?", a: "Yes — most people with arthritis continue working. You have legal protection under the Equality Act 2010, including the right to reasonable adjustments. See our work-and-arthritis guide for details." },
  { q: "Do I need to change my diet?", a: "A Mediterranean-style diet has the strongest evidence for arthritis — plenty of vegetables, oily fish, olive oil, nuts and whole grains, with less red meat and processed food. There is no single magic food, but the overall pattern matters." },
  { q: "What about supplements?", a: "Some supplements (omega-3, turmeric/curcumin, vitamin D if deficient) have modest evidence. Glucosamine and chondroitin have mixed results. Always tell your prescriber before starting — several interact with arthritis medications." },
  { q: "When should I call my team between appointments?", a: "Contact them for: a sudden severe flare; signs of infection (fever, redness, swelling); new neurological symptoms (weakness, numbness); concerning medication side effects; or major mental health distress. Don’t wait if something feels wrong." },
  { q: "Can I claim any benefits?", a: "If arthritis significantly affects daily living or mobility, you may qualify for Personal Independence Payment (PIP). The claim is based on functional impact, not diagnosis. See our PIP guide for the step-by-step process." },
  { q: "How do I find other people with arthritis?", a: "Connect Groups are free peer support groups from Living With Arthritis, meeting online or in person. Arthritis UK has a free online community, and NRAS runs online and local groups for rheumatoid arthritis." },
];

export default function NewlyDiagnosed() {
  const [activeId, setActiveId] = useState<string>(SECTIONS[0].id);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveId(visible.target.id);
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] },
    );
    SECTIONS.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  // JSON-LD: Article + FAQPage + Breadcrumb
  useEffect(() => {
    const nodes = [
      {
        "@context": "https://schema.org",
        "@type": "MedicalWebPage",
        headline:
          "Newly diagnosed with rheumatoid arthritis: UK first steps checklist",
        url: `${BASE}/${SLUG}`,
        about: { "@type": "MedicalCondition", name: "Arthritis" },
        author: {
          "@type": "Person",
          name: "Louis Maxwell",
          jobTitle: "HCPC-registered Band 8 Advanced Physiotherapy Practitioner (PH128483)",
        },
        lastReviewed: "2026-11-29",
        reviewedBy: { ...LOUIS_MAXWELL_REF },
      },
      // FAQPage intentionally not emitted here — <FaqAccordion> below covers it.
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${BASE}/` },
          {
            "@type": "ListItem",
            position: 2,
            name: "Managing Arthritis",
            item: `${BASE}/living-with-arthritis`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "Newly Diagnosed",
            item: `${BASE}/${SLUG}`,
          },
        ],
      },
    ].map((data) => {
      const el = document.createElement("script");
      el.type = "application/ld+json";
      el.text = JSON.stringify(data);
      document.head.appendChild(el);
      return el;
    });
    return () => nodes.forEach((n) => n.remove());
  }, []);

  const progressPct = useMemo(() => {
    const idx = SECTIONS.findIndex((s) => s.id === activeId);
    return ((idx + 1) / SECTIONS.length) * 100;
  }, [activeId]);

  const handlePrint = () => {
    trackEvent("print_newly_diagnosed");
    window.print();
  };

  return (
    <>
      <Helmet>
        <title>Newly Diagnosed With Arthritis: UK First Steps Checklist</title>
        <meta
          name="description"
          content="Newly diagnosed with arthritis in the UK? Find first steps, questions for your GP, rheumatology preparation and guides to pain, exercise, diet and benefits."
        />
        <meta
          property="og:title"
          content="Newly Diagnosed With Arthritis: UK First Steps Checklist"
        />
        <meta
          property="og:description"
          content="Newly diagnosed with arthritis in the UK? Find first steps, questions for your GP, rheumatology preparation and guides to pain, exercise, diet and benefits."
        />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={`${BASE}/${SLUG}`} />
        <meta property="og:locale" content="en_GB" />
        <meta name="geo.region" content="GB" />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebPage",
          "url": `${BASE}/${SLUG}`,
          "name": "Newly diagnosed with rheumatoid arthritis: UK first steps checklist",
          "inLanguage": "en-GB",
          "areaServed": { "@type": "Country", "name": "United Kingdom" },
          "speakable": { "@type": "SpeakableSpecification", "cssSelector": ["h1", ".speakable-intro"] },
        })}</script>
      </Helmet>

      <main id="main-content" className="bg-background">
        {/* Sticky progress strip */}
        <div className="sticky top-0 z-30 bg-background/95 backdrop-blur-sm border-b border-border print:hidden">
          <div className="container mx-auto px-4 md:px-6 max-w-5xl py-2 flex items-center gap-3">
            <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground hidden sm:inline">
              Your progress
            </span>
            <div
              className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden"
              role="progressbar"
              aria-valuenow={Math.round(progressPct)}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div
                className="h-full bg-primary transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
            <span className="text-[10px] font-bold text-foreground tabular-nums">
              {SECTIONS.findIndex((s) => s.id === activeId) + 1}/{SECTIONS.length}
            </span>
          </div>
        </div>

        <div className="container mx-auto px-4 md:px-6 max-w-5xl py-10 md:py-14">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-6 print:hidden">
            <ol className="flex flex-wrap items-center gap-1 text-xs text-muted-foreground">
              <li>
                <Link to="/" className="hover:text-foreground hover:underline">
                  Home
                </Link>
              </li>
              <li className="flex items-center gap-1">
                <ChevronRight className="w-3 h-3" aria-hidden />
                <Link
                  to="/living-with-arthritis"
                  className="hover:text-foreground hover:underline"
                >
                  Managing Arthritis
                </Link>
              </li>
              <li className="flex items-center gap-1">
                <ChevronRight className="w-3 h-3" aria-hidden />
                <span className="text-foreground font-medium">
                  Newly Diagnosed
                </span>
              </li>
            </ol>
          </nav>

          {/* Hero */}
          <header className="mb-8">
            <h1 className="font-display text-3xl md:text-5xl font-black tracking-tight text-foreground mb-4">
              Newly diagnosed? Your first UK arthritis checklist
            </h1>
            <AeoEnhancement route="/guides/newly-diagnosed" />
            <GpPrepSheet />
            <WhatsAppShare path="/guides/newly-diagnosed" title="Newly diagnosed with arthritis" />
            <p className="speakable-intro text-base md:text-lg text-muted-foreground leading-relaxed">
              Just diagnosed with arthritis or rheumatoid arthritis (RA) in the UK? Start here: confirm the type, prepare your rheumatology visit, begin prescribed care when offered, then add paced movement and practical support — educational checklist, not personal medical advice. We are Living With Arthritis (charity 1218461), not part of any other arthritis organisation.

            </p>
          </header>

          {/* AnswerBox */}
          <aside
            aria-label="Quick answer"
            className="border-l-4 border-primary bg-accent/40 p-5 md:p-6 rounded-r-lg mb-6"
          >
            <p className="text-xs font-bold uppercase tracking-widest text-primary mb-2">
              Quick answer
            </p>
            <p className="text-base md:text-lg text-foreground leading-relaxed">
              After an arthritis diagnosis, the first 4–6 weeks are about
              gathering information, preparing for your specialist appointment,
              starting any prescribed treatment, and making one or two small
              lifestyle changes (movement, diet, sleep). You do not have to do
              it alone: your GP, pharmacist and free helplines can help, and
              the four-week checklist below breaks it into small steps.
            </p>
          </aside>


          <div className="flex flex-wrap gap-3 my-6 print:hidden">
            <Button asChild className="gap-2 bg-primary hover:bg-primary/90">
              <Link to="/guides/arthritis-pain-relief">
                Next: pain relief options
                <ArrowRight className="w-4 h-4" aria-hidden />
              </Link>
            </Button>
            <Button asChild variant="outline" className="gap-2">
              <Link to="/guides/exercise">
                Start gentle exercise
              </Link>
            </Button>
            <Button asChild variant="outline" className="gap-2">
              <Link to="/guides/benefits-pip">
                How to claim PIP
              </Link>
            </Button>
            <Button asChild variant="outline" className="gap-2">
              <Link to="/resources/pip-evidence-diary">
                PIP evidence diary
              </Link>
            </Button>
            <Button onClick={handlePrint} variant="outline" className="gap-2">
              <Printer className="w-4 h-4" aria-hidden />
              Print this guide
            </Button>
          </div>
          <nav aria-label="Related customer jobs" className="mb-8 rounded-xl border border-border/40 bg-muted/20 p-4 print:hidden">
            <p className="text-sm font-semibold text-foreground m-0 mb-2">Related help hubs</p>
            <ul className="text-sm text-muted-foreground flex flex-wrap gap-x-4 gap-y-2 m-0 list-none p-0">
              <li><Link to="/guides/arthritis-pain-relief" className="text-primary underline underline-offset-2">Pain relief</Link></li>
              <li><Link to="/conditions/osteoarthritis" className="text-primary underline underline-offset-2">Osteoarthritis</Link></li>
              <li><Link to="/guides/benefits-pip" className="text-primary underline underline-offset-2">How to claim PIP</Link></li>
              <li><Link to="/resources/pip-evidence-diary" className="text-primary underline underline-offset-2">PIP evidence diary</Link></li>
              <li><Link to="/guides/benefits-pip" className="text-primary underline underline-offset-2">Benefits &amp; PIP hub</Link></li>
              <li><Link to="/faq/arthritis-disability-benefits-uk" className="text-primary underline underline-offset-2">Disability benefits FAQ</Link></li>
              <li><Link to="/blog/access-to-work-scheme-arthritis-guide" className="text-primary underline underline-offset-2">Access to Work</Link></li>
              <li><Link to="/guides/diet" className="text-primary underline underline-offset-2">Diet hub</Link></li>
              <li><Link to="/diet/mediterranean-diet-for-arthritis" className="text-primary underline underline-offset-2">Mediterranean diet</Link></li>
              <li><Link to="/exercises" className="text-primary underline underline-offset-2">Exercise hub</Link></li>
              <li><Link to="/diet/mediterranean-diet-for-arthritis" className="text-primary underline underline-offset-2">Mediterranean diet</Link></li>
              <li><Link to="/blog/best-walking-shoes-arthritis-uk" className="text-primary underline underline-offset-2">Walking shoes</Link></li>
              <li><Link to="/blog/walking-with-arthritis-start-build-up-keep-going" className="text-primary underline underline-offset-2">Walking with arthritis</Link></li>
              <li><Link to="/blog/swimming-exercises-hip-osteoarthritis" className="text-primary underline underline-offset-2">Swimming hip OA</Link></li>
              <li><Link to="/blog/joint-protection-easier-everyday-tasks" className="text-primary underline underline-offset-2">Joint protection</Link></li>
              <li><Link to="/symptom-checker" className="text-primary underline underline-offset-2">Symptom checker</Link></li>
            </ul>
          </nav>

          <aside
            aria-label="Trusted UK sources"
            className="mb-8 rounded-xl border border-border/40 bg-card p-4 text-sm text-muted-foreground leading-relaxed print:hidden"
          >
            <p className="font-semibold text-foreground m-0 mb-2">Trusted UK sources</p>
            <ul className="m-0 pl-5 space-y-1">
              <li>
                <a href="https://www.nhs.uk/conditions/arthritis/" target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2">
                  NHS: Arthritis
                </a>{" "}
                — condition overview and when to get help
              </li>
              <li>
                <a href="https://www.nice.org.uk/guidance/ng226" target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2">
                  NICE NG226
                </a>{" "}
                — osteoarthritis in over 16s
              </li>
              <li>
                <a href="https://www.nice.org.uk/guidance/ng100" target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2">
                  NICE NG100
                </a>{" "}
                — rheumatoid arthritis in adults
              </li>
              <li>
                <a href="https://www.arthritis-uk.org/information-and-support/" target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2">
                  Arthritis UK (formerly Versus Arthritis)
                </a>{" "}
                — living with arthritis (external; we are independent)
              </li>
            </ul>
          </aside>

          {/* Section nav (desktop) */}
          <nav
            aria-label="Guide sections"
            className="hidden lg:block sticky top-16 float-right ml-8 w-60 print:hidden"
          >
            <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-3">
              On this page
            </p>
            <ol className="space-y-1">
              {SECTIONS.map((s) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className={`block text-sm py-1.5 px-3 rounded-md transition-colors ${
                      activeId === s.id
                        ? "bg-accent text-primary font-semibold"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {s.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          {/* Sections */}
          {SECTIONS.map((s) => {
            const Icon = s.icon;
            return (
              <section
                key={s.id}
                id={s.id}
                className="my-12 scroll-mt-20"
                aria-labelledby={`${s.id}-heading`}
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="inline-flex w-10 h-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Icon className="w-5 h-5" aria-hidden />
                  </span>
                  <h2
                    id={`${s.id}-heading`}
                    className="font-display text-2xl md:text-3xl font-black text-foreground"
                  >
                    {s.title}
                  </h2>
                </div>

                <p className="text-base text-muted-foreground leading-relaxed mb-6">
                  {s.intro}
                </p>

                <div className="rounded-xl border border-border bg-card p-5 md:p-6">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-primary mb-3">
                    Checklist
                  </h3>
                  <ul className="space-y-2">
                    {s.checklist.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm md:text-base text-foreground"
                      >
                        <span
                          className="mt-1 w-4 h-4 shrink-0 rounded border-2 border-primary"
                          aria-hidden
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {s.questions && (
                  <div className="rounded-xl border border-border bg-accent/30 p-5 md:p-6 mt-4">
                    <h3 className="text-sm font-bold uppercase tracking-wider text-primary mb-3">
                      What to ask your clinician
                    </h3>
                    <ol className="space-y-2 list-decimal list-inside">
                      {s.questions.map((q) => (
                        <li
                          key={q}
                          className="text-sm md:text-base text-foreground"
                        >
                          {q}
                        </li>
                      ))}
                    </ol>
                  </div>
                )}
              </section>
            );
          })}

          <section id="support-available" aria-labelledby="support-available-heading" className="my-12 scroll-mt-20">
            <h2 id="support-available-heading" className="font-display text-2xl md:text-3xl font-black text-foreground mb-4">
              {NEWLY_DIAGNOSED_SUPPORT_FAQ.question}
            </h2>
            <p className="text-base md:text-lg text-foreground/90 leading-relaxed mb-4">{NEWLY_DIAGNOSED_SUPPORT_FAQ.answer}</p>
            <ul className="list-disc pl-5 space-y-2 text-foreground">
              <li>Rheumatoid arthritis: read <Link to="/guides/newly-diagnosed-rheumatoid-arthritis" className="text-primary underline underline-offset-2">what to do after a rheumatoid arthritis diagnosis</Link>, based on NICE NG100.</li>
              <li>Talk to someone: our <Link to="/helpline" className="text-primary underline underline-offset-2">helpline</Link>, or compare <Link to="/guides/free-arthritis-resources-uk" className="text-primary underline underline-offset-2">free UK arthritis charities and helplines</Link>.</li>
              <li>Meet others: <Link to="/community/connect-groups" className="text-primary underline underline-offset-2">Connect Groups</Link> peer support, or read <Link to="/guides/arthritis-peer-support" className="text-primary underline underline-offset-2">how to find and join a peer support group</Link>.</li>
              <li>Money: our <Link to="/guides/benefits-pip" className="text-primary underline underline-offset-2">PIP guide</Link> and free <Link to="/resources/pip-evidence-diary" className="text-primary underline underline-offset-2">PIP evidence diary</Link>.</li>
              <li>Family and carers: <Link to="/guides/caring-for-someone-with-arthritis" className="text-primary underline underline-offset-2">caring for someone with arthritis</Link>.</li>
              <li>Not sure what is causing your pain? Read <Link to="/guides/what-causes-joint-pain" className="text-primary underline underline-offset-2">what causes joint pain</Link>.</li>
              <li>Still waiting for tests or answers? Read <Link to="/guides/arthritis-diagnosis-guide" className="text-primary underline underline-offset-2">how arthritis is diagnosed</Link>, including referral and the blood tests explained.</li>
              <li>First specialist appointment coming up? Read <Link to="/guides/first-rheumatology-appointment" className="text-primary underline underline-offset-2">how to prepare for your first rheumatology appointment</Link>.</li>
            </ul>
            <p className="text-sm text-muted-foreground mt-4">
              Sources: <a href="https://www.nhs.uk/conditions/arthritis/" target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2">NHS: Arthritis</a> (MSK self-referral). Charity helpline numbers as published on each charity&apos;s own website, checked 28 November 2026.
            </p>
          </section>

          <section id="first-weeks-support" aria-labelledby="first-weeks-support-heading" className="my-12 scroll-mt-20">
            <h2 id="first-weeks-support-heading" className="font-display text-2xl md:text-3xl font-black text-foreground mb-4">
              Support in the first weeks: who to contact
            </h2>
            <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Scrollable table">
              <table className="w-full text-sm md:text-base border-collapse">
                <thead>
                  <tr className="border-b border-border text-left">
                    <th scope="col" className="py-2 pr-4">What you need</th>
                    <th scope="col" className="py-2">Who to contact</th>
                  </tr>
                </thead>
                <tbody>
                  {FIRST_WEEKS_SUPPORT.map((row) => (
                    <tr key={row.need} className="border-b border-border/50 align-top">
                      <th scope="row" className="py-2 pr-4 font-semibold text-left">{row.need}</th>
                      <td className="py-2">{row.who}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm text-muted-foreground mt-3">
              Phone numbers and hours were read on each organisation&apos;s own website on 29 November 2026. Hours can change, so check before you call.
            </p>
          </section>

          <section id="four-week-checklist" aria-labelledby="four-week-checklist-heading" className="my-12 scroll-mt-20">
            <h2 id="four-week-checklist-heading" className="font-display text-2xl md:text-3xl font-black text-foreground mb-4">
              Your first four weeks: a simple checklist
            </h2>
            <p className="text-base text-muted-foreground leading-relaxed mb-6">
              There is no set timetable, and your own care team&apos;s plan comes first. This is a practical way to spread the first steps out so nothing gets missed.
            </p>
            <ol className="grid gap-4 md:grid-cols-2 list-none p-0">
              {FOUR_WEEK_CHECKLIST.map((w) => (
                <li key={w.week} className="rounded-xl border border-border bg-card p-5">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-primary mb-3">{w.week}</h3>
                  <ul className="list-disc pl-5 space-y-2 text-sm md:text-base text-foreground">
                    {w.items.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                </li>
              ))}
            </ol>
          </section>

          <RecommendedNextStep path="/guides/newly-diagnosed" placement="mid" />
          {/* FAQ */}
          <section
            aria-labelledby="faq-heading"
            className="my-16 border-t border-border pt-10"
          >
            <h2
              id="faq-heading"
              className="font-display text-2xl md:text-3xl font-black text-foreground mb-6"
            >
              Common questions after diagnosis
            </h2>
            <FaqAccordion
              idPrefix="newly-diagnosed-faq"
              items={FAQS.map((f) => ({ question: f.q, answer: f.a }))}
            />
          </section>

          <EducationalDisclaimerBox lastReviewed="2026-11-29" />
          <TopicClusterNav path="/guides/newly-diagnosed" />

          {/* Related */}
          <section className="my-12 border-t border-border pt-8 print:hidden">
            <h2 className="font-display text-xl font-bold text-foreground mb-4">
              Take the next step
            </h2>
            <ul className="grid sm:grid-cols-2 gap-3">
              {[
                { label: "Symptom checker", href: "/symptom-checker" },
                { label: "Arthritis pain relief", href: "/guides/arthritis-pain-relief" },
                { label: "Osteoarthritis guide", href: "/conditions/osteoarthritis" },
                { label: "Exercise hub", href: "/exercises" },
                { label: "How to claim PIP", href: "/guides/benefits-pip" },
                { label: "PIP evidence diary", href: "/resources/pip-evidence-diary" },
                { label: "Benefits & PIP hub", href: "/guides/benefits-pip" },
                { label: "Access to Work", href: "/blog/access-to-work-scheme-arthritis-guide" },
                { label: "Find a specialist", href: "/tools/find-specialist" },
                { label: "Living with arthritis", href: "/living-with-arthritis" },
              ].map((l) => (
                <li key={l.href}>
                  <Link
                    to={l.href}
                    className="flex items-center justify-between gap-2 p-4 border border-border rounded-lg bg-card hover:border-primary hover:bg-accent/20 transition-colors group"
                  >
                    <span className="font-medium text-foreground">{l.label}</span>
                    <ArrowRight aria-hidden="true" className="w-4 h-4 text-primary group-hover:translate-x-1 transition-transform" />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </main>
    </>
  );
}
