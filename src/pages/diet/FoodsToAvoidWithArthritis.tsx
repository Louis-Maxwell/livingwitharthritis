import { LOUIS_MAXWELL_REF } from "@/lib/louisMaxwell";
import { useEffect } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  AlertTriangle,
  CheckCircle2,
  Beef,
  Cookie,
  Milk,
  Wine,
  Droplet,
  Leaf,
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SeoHead from "@/components/SeoHead";
import PageHero from "@/components/ui/PageHero";
import PageBreadcrumb from "@/components/ui/PageBreadcrumb";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import AnswerBox from "@/components/seo/AnswerBox";
import MedicalReviewBadge from "@/components/MedicalReviewBadge";
import EducationalDisclaimerBox from "@/components/seo/EducationalDisclaimerBox";
import TopicClusterNav from "@/components/seo/TopicClusterNav";

const SITE = "https://livingwitharthritis.org.uk";
const PATH = "/diet/foods-to-avoid-with-arthritis";
const URL = `${SITE}${PATH}`;

const heroImage =
  "/openverse/nutrition-04-healthy-meal-prep-with-fresh-salad-fruits-and-plan.webp";

const triggers = [
  {
    icon: Droplet,
    title: "Cooking oils",
    text:
      "Choose unsaturated oils such as olive or rapeseed oil in small amounts as part of a balanced diet. This is general nutrition advice, not a treatment for arthritis.",
  },
  {
    icon: Cookie,
    title: "Sugary drinks and refined carbs",
    text:
      "Try water instead of sugary drinks, or wholemeal bread and oats instead of lower-fibre options. These are general healthy eating swaps, not ways to stop arthritis flares.",
  },
  {
    icon: Beef,
    title: "Processed meats",
    text:
      "Try beans, lentils or other protein foods in place of some bacon, ham or sausages. The NHS advises eating less red and processed meat as part of a balanced diet.",
  },
  {
    icon: Wine,
    title: "Alcohol",
    text:
      "Excess alcohol may make gout flares worse. This is not the same as saying alcohol triggers every type of arthritis flare. If you take medicines, check what is safe for you with your pharmacist or prescribing team.",
  },
  {
    icon: AlertTriangle,
    title: "Ready meals and snacks",
    text:
      "If you buy ready meals, compare labels for salt, sugar and saturated fat. Try having foods high in fat, salt or sugar less often and in smaller amounts.",
  },
  {
    icon: Milk,
    title: "Dairy and alternatives",
    text:
      "You do not need to avoid dairy because you have arthritis. If you use a plant-based alternative, choose an unsweetened, calcium-fortified option.",
  },
];

const eatInstead = [
  "Small amounts of unsaturated oils, such as olive or rapeseed oil",
  "If you eat fish, aim for at least two portions a week, including one oily fish portion; NHS limits for oily fish apply to some people",
  "A range of vegetables and fruit, aiming for at least five portions a day",
  "Beans, lentils and chickpeas as alternatives to some meat",
  "Unsalted nuts, if suitable for you",
  "Higher-fibre foods such as oats, brown rice and wholemeal bread",
];

const myths = [
  {
    q: "Are nightshades (tomatoes, peppers, potatoes, aubergine) bad for arthritis?",
    a: "There is no routine recommendation to cut these vegetables out for arthritis. If you think a food repeatedly causes symptoms, discuss it with a GP or dietitian before restricting your diet.",
  },
  {
    q: "Should I avoid all red meat?",
    a: "You do not need to avoid all red meat because you have arthritis. The NHS recommends eating less red and processed meat, choosing lean cuts and varying your sources of protein.",
  },
  {
    q: "Is gluten a problem if I have arthritis?",
    a: "Arthritis alone is not a reason to stop eating gluten. If you think you may have coeliac disease, speak to your GP and keep eating gluten while being tested unless your specialist tells you otherwise.",
  },
  {
    q: "Does sugar cause arthritis flares?",
    a: "Do not assume sugar is causing a flare. Cutting back on sugary drinks can be part of a balanced diet, but there is no reliable basis for promising it will ease arthritis stiffness within a set number of weeks.",
  },
];

const faqs = [
  {
    q: "Do I need to avoid particular foods if I have arthritis?",
    a: "There is no single list of foods everyone with arthritis needs to avoid. If you have rheumatoid arthritis, NICE says there is no strong evidence that changing your diet improves the condition. It suggests Mediterranean-style eating as an option, with more fruit, vegetables and fish. Do not use diet changes in place of prescribed treatment.",
  },
  {
    q: "Can changing my diet help my joint symptoms?",
    a: "There is no reliable timeline for less joint pain or stiffness after changing what you eat. NICE says there is no strong evidence of benefit for rheumatoid arthritis. Keep taking your prescribed treatment and speak to your care team if symptoms are getting worse.",
  },
  {
    q: "Should I avoid red meat?",
    a: "You do not need to rule it out because you have arthritis. The NHS advises eating less red and processed meat and choosing lean cuts.",
  },
  {
    q: "Should I cut out dairy if I have arthritis?",
    a: "Not routinely. Dairy or unsweetened, calcium-fortified alternatives can be part of a balanced diet. Ask a dietitian if you need to avoid a food group and are unsure what to replace it with.",
  },
  {
    q: "Does coffee make arthritis worse?",
    a: "Do not treat coffee as a way to manage arthritis symptoms. If you have been advised to limit caffeine for another reason, follow that advice.",
  },
  {
    q: "Is alcohol safe with arthritis medication?",
    a: "Ask your pharmacist or prescribing team before drinking alcohol if you take medicines for arthritis. What is safe depends on which medicine you take and your individual circumstances. The general UK low-risk drinking guideline does not tell you whether alcohol is safe with your medicine.",
  },
];

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Arthritis and Diet: Foods to Limit and What to Eat",
  description:
    "Explore a Mediterranean-style approach to eating, with practical food swaps and a look at what the evidence does and does not say about arthritis symptoms.",
  inLanguage: "en-GB",
  image: heroImage,
  datePublished: "2026-06-21",
  dateModified: "2026-06-21",
  author: {
    "@type": "Organization",
    name: "Living With Arthritis Clinical Team",
    url: SITE,
  },
  publisher: {
    "@type": "Organization",
    name: "Living With Arthritis",
    url: SITE,
  },
};

const medicalWebPageJsonLd = {
  "@context": "https://schema.org",
  "@type": "MedicalWebPage",
  name: "Arthritis and Diet: Foods to Limit and What to Eat",
  description:
    "Explore a Mediterranean-style approach to eating, with practical food swaps and a look at what the evidence does and does not say about arthritis symptoms.",
  url: URL,
  inLanguage: "en-GB",
  lastReviewed: "2026-09-16",
  reviewedBy: { ...LOUIS_MAXWELL_REF },
  audience: {
    "@type": "MedicalAudience",
    audienceType: "Patient",
    geographicArea: { "@type": "Country", name: "United Kingdom" },
  },
  about: { "@type": "MedicalCondition", name: "Arthritis" },
  specialty: "Rheumatology",
  speakable: {
    "@type": "SpeakableSpecification",
    cssSelector: [".speakable-intro"],
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function FoodsToAvoidWithArthritis() {
  useEffect(() => {
    // BreadcrumbList intentionally not emitted here — <PageBreadcrumb> below covers it.
    const scripts = [
      articleJsonLd,
      medicalWebPageJsonLd,
      faqJsonLd,
    ].map((data) => {
      const s = document.createElement("script");
      s.type = "application/ld+json";
      s.text = JSON.stringify(data);
      document.head.appendChild(s);
      return s;
    });
    return () => scripts.forEach((s) => document.head.removeChild(s));
  }, []);

  return (
    <div className="min-h-dvh bg-background">
      <SeoHead
        title="Arthritis and Diet: Foods to Limit and What to Eat"
        description="Explore a Mediterranean-style approach to eating, with practical food swaps and a look at what the evidence does and does not say about arthritis symptoms."
        path={PATH}
        includeSiteName={false}
        type="article"
      />
      <Header />

      <PageBreadcrumb
        segments={[
          { label: "Diet", href: "/guides/diet" },
          { label: "Arthritis and Diet: Foods to Limit and What to Eat" },
        ]}
      />

      <PageHero
        badge={
          <Badge variant="secondary" className="bg-background text-primary border-0">
            Diet · UK · Evidence-based
          </Badge>
        }
        title="Arthritis and Diet: Foods to Limit and What to Eat"
        subtitle="Practical food swaps and Mediterranean-style eating ideas, with a look at what we know about diet and arthritis symptoms."
      >
        <div className="flex flex-wrap gap-3">
          <Button asChild size="lg">
            <a href="#triggers">
              See food choices <ArrowRight aria-hidden="true" className="ml-2 h-4 w-4" />
            </a>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link to="/diet/mediterranean-diet-for-arthritis">7-day eating plan</Link>
          </Button>
        </div>
      </PageHero>

      {/* Hero image */}
      <section className="bg-secondary/20 border-b border-border/15">
        <div className="container mx-auto px-6 md:px-12 max-w-[1200px] py-10">
          <figure className="rounded-xl overflow-hidden shadow-lg">
            <img
              src={heroImage}
              alt="An assortment of ultra-processed foods, sugary drinks and biscuits on a kitchen counter"
              className="w-full h-auto object-cover"
              loading="eager"
              fetchPriority="high"
              decoding="async"
              width={1600}
              height={900}
            />
          </figure>
        </div>
      </section>

      {/* Answer box */}
      <section className="py-12 bg-background">
        <div className="container mx-auto px-6 md:px-12 max-w-[900px]">
          <AnswerBox
            question="Do I need to avoid particular foods if I have arthritis?"
            reviewed="2026-06-21"
          >
            There is no single list of foods everyone with arthritis needs to avoid. If you have rheumatoid arthritis, NICE says there is no strong evidence that changing your diet improves the condition. It suggests Mediterranean-style eating as an option, with more fruit, vegetables and fish. Do not use diet changes in place of prescribed treatment.
          </AnswerBox>
          <MedicalReviewBadge
            reviewer="Maxwell"
            title="Band 8 Advanced Physiotherapy Practitioner"
            credential="HCPC PH128483"
            date="June 2026"
          />
        </div>
      </section>

      {/* Food choices */}
      <section id="triggers" className="py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-6 md:px-12 max-w-[1200px]">
          <div className="max-w-2xl mb-10">
            <Badge variant="secondary" className="mb-4 bg-background text-primary border-0">
              <AlertTriangle aria-hidden="true" className="h-3 w-3 mr-1 inline" /> Food choices
            </Badge>
            <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight mb-4">
              Food choices to consider when you have arthritis
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              These are options for balanced eating, not a list of proven arthritis triggers or foods everyone needs to cut out.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {triggers.map((t) => (
              <Card key={t.title} className="p-6 border border-border/40">
                <div className="rounded-lg bg-primary/10 p-3 w-fit mb-4">
                  <t.icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="font-display text-xl font-semibold mb-2">
                  {t.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {t.text}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* What to eat instead */}
      <section className="py-16 lg:py-24 bg-secondary/20 border-y border-border/15">
        <div className="container mx-auto px-6 md:px-12 max-w-[1000px]">
          <div className="max-w-2xl mb-10">
            <Badge variant="secondary" className="mb-4 bg-background text-primary border-0">
              <Leaf aria-hidden="true" className="h-3 w-3 mr-1 inline" /> Balanced eating
            </Badge>
            <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight mb-4">
              Ideas for your meals
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Try these ideas if they suit your needs and preferences. They are examples of balanced eating, not treatments for arthritis.
            </p>
          </div>
          <Card className="p-8 border border-border/40 bg-background">
            <ul className="space-y-4">
              {eatInstead.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2 aria-hidden="true" className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                  <span className="text-base leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 pt-6 border-t border-border/40">
              <Button asChild>
                <Link to="/diet/mediterranean-diet-for-arthritis">
                  See the full 7-day Mediterranean plan{" "}
                  <ArrowRight aria-hidden="true" className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </Card>
        </div>
      </section>

      {/* Myths */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-6 md:px-12 max-w-[900px]">
          <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight mb-8">
            Common questions about food and arthritis
          </h2>
          <div className="space-y-6">
            {myths.map((m) => (
              <div key={m.q} className="pl-5 border-l-4 border-primary">
                <h3 className="font-display text-xl font-semibold mb-2">
                  {m.q}
                </h3>
                <p className="text-base text-foreground leading-relaxed">
                  {m.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 lg:py-24 bg-secondary/20 border-y border-border/15">
        <div className="container mx-auto px-6 md:px-12 max-w-[900px]">
          <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight mb-8">
            Frequently asked questions
          </h2>
          <div className="space-y-6">
            {faqs.map((f) => (
              <Card key={f.q} className="p-6 border border-border/40 bg-background">
                <h3 className="font-display text-lg font-semibold mb-2">
                  {f.q}
                </h3>
                <p className="text-base text-foreground leading-relaxed">
                  {f.a}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Internal link cluster */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-6 md:px-12 max-w-[1200px]">
          <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight mb-8">
            Complete your arthritis strategy
          </h2>
          <div className="grid md:grid-cols-3 gap-5">
            <Link
              to="/diet/mediterranean-diet-for-arthritis"
              className="block p-6 border border-border/40 rounded-lg hover:bg-secondary/20 transition-colors"
            >
              <h3 className="font-display text-lg font-semibold mb-2">
                Mediterranean diet plan
              </h3>
              <p className="text-sm text-muted-foreground">
                The 7-day eating plan, UK shopping list and five
                anti-inflammatory recipes.
              </p>
            </Link>
            <Link
              to="/supplements"
              className="block p-6 border border-border/40 rounded-lg hover:bg-secondary/20 transition-colors"
            >
              <h3 className="font-display text-lg font-semibold mb-2">
                Arthritis supplements: evidence and safety
              </h3>
              <p className="text-sm text-muted-foreground">
                Evidence for omega-3, curcumin, glucosamine and collagen — and
                what to skip.
              </p>
            </Link>
            <Link
              to="/guides/exercise"
              className="block p-6 border border-border/40 rounded-lg hover:bg-secondary/20 transition-colors"
            >
              <h3 className="font-display text-lg font-semibold mb-2">
                Exercise for arthritis
              </h3>
              <p className="text-sm text-muted-foreground">
                Exercise ideas for people with arthritis.
              </p>
            </Link>
            <Link
              to="/conditions/knee-arthritis"
              className="block p-6 border border-border/40 rounded-lg hover:bg-secondary/20 transition-colors"
            >
              <h3 className="font-display text-lg font-semibold mb-2">
                Knee arthritis
              </h3>
              <p className="text-sm text-muted-foreground">
                Symptoms, exercises and treatment options for knee
                osteoarthritis.
              </p>
            </Link>
            <Link
              to="/conditions/osteoarthritis"
              className="block p-6 border border-border/40 rounded-lg hover:bg-secondary/20 transition-colors"
            >
              <h3 className="font-display text-lg font-semibold mb-2">
                Osteoarthritis overview
              </h3>
              <p className="text-sm text-muted-foreground">
                The full UK guide to osteoarthritis: causes, diagnosis and
                long-term management.
              </p>
            </Link>
            <Link
              to="/living-with-arthritis"
              className="block p-6 border border-border/40 rounded-lg hover:bg-secondary/20 transition-colors"
            >
              <h3 className="font-display text-lg font-semibold mb-2">
                Living with arthritis
              </h3>
              <p className="text-sm text-muted-foreground">
                Day-to-day strategies for pain, work, sleep, mood and
                relationships.
              </p>
            </Link>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-5 md:px-10 max-w-3xl pb-8">
        <EducationalDisclaimerBox lastReviewed="2026-09-16" />
        <TopicClusterNav path="/diet/foods-to-avoid-with-arthritis" />
      </div>
      <Footer />
    </div>
  );
}
