import { lazyWithRetry } from "@/lib/chunkRecovery";
import { Suspense } from "react";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import { Heart, BookOpen, Rocket, Users, Target, TrendingUp, ArrowLeft, Shield, Sparkles, Globe, Award } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import PageHero from "@/components/ui/PageHero";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import NextReadStrip from "@/components/NextReadStrip";
import InternalLinks from "@/components/InternalLinks";
import FaqAccordion from "@/components/faq/FaqAccordion";

import CharityRegBadge from "@/components/CharityRegBadge";
import { CHARITY } from "@/config/charity";
import { CONTACT_PHONE, CONTACT_PHONE_E164 } from "@/config/contact";
import AeoEnhancement from "@/components/seo/AeoEnhancement";
import EducationalDisclaimerBox from "@/components/seo/EducationalDisclaimerBox";

const ABOUT_LOGO = `${CHARITY.siteUrl}/brand/lwa-logo-square-720.png`;
const ABOUT_LOGO_OBJECT = {
  "@type": "ImageObject",
  url: ABOUT_LOGO,
  width: 720,
  height: 720,
};

const FounderStoryBand = lazyWithRetry(() => import("@/components/landing/FounderStoryBand"));


const sectionIcons: Record<string, React.ElementType> = {
  "Our Story": BookOpen,
  "The Scale of Arthritis": TrendingUp,
  "Our Mission": Target,
  "Our Commitment": Heart,
  "What We've Built": Users,
  "Looking Ahead": Rocket,
};

const sectionColors: Record<string, string> = {
  "Our Story": "from-primary/10 to-primary/5 border-primary/20",
  "The Scale of Arthritis": "from-primary/8 to-primary/3 border-primary/15",
  "Our Mission": "from-primary/10 to-primary/5 border-primary/20",
  "Our Commitment": "from-primary/8 to-primary/3 border-primary/15",
  "What We've Built": "from-primary/10 to-primary/5 border-primary/20",
  "Looking Ahead": "from-primary/8 to-primary/3 border-primary/15",
};

const sectionIconColors: Record<string, string> = {
  "Our Story": "bg-primary/15 text-primary",
  "The Scale of Arthritis": "bg-primary/10 text-primary",
  "Our Mission": "bg-primary/15 text-primary",
  "Our Commitment": "bg-primary/10 text-primary",
  "What We've Built": "bg-primary/15 text-primary",
  "Looking Ahead": "bg-primary/10 text-primary",
};

type JourneyChapter = {
  id: string;
  year: string;
  title: string;
  description: string;
  display_order: number;
};

type AboutSection = {
  id: string;
  title: string;
  content: string;
};

/**
 * FAQs shown visibly on this page (accordion below) — FAQPage JSON-LD is
 * emitted by FaqAccordion for exactly these visible questions, so the
 * structured data never claims content a reader cannot see.
 */
const ABOUT_FAQS = [
  {
    question: "Who is Living With Arthritis?",
    answer:
      "Living With Arthritis is a Charitable Incorporated Organisation and a registered charity in England and Wales (no. 1218461), registered on 15 June 2026. We publish free UK guidance for people living with arthritis, with clinical-review status shown on each page.",
  },
  {
    question: "Is Living With Arthritis independent?",
    answer: "Yes. Living With Arthritis is an independent registered charity in England and Wales (no. 1218461), not part of another arthritis organisation. Our guidance is our own educational information.",
  },
  {
    question: "Who reviews your medical content?",
    answer:
      "Clinical review is led by Louis Maxwell, a Band 8 Advanced Physiotherapy Practitioner registered with the HCPC (PH128483) and a member of the Chartered Society of Physiotherapy.",
  },
  {
    question: "What is free, and what might cost money?",
    answer:
      "Our educational guides, exercise information and downloadable tools are free. Products linked from the shop are paid purchases, with prices and terms shown by the seller. Donations are optional and are not needed to read our guides.",
  },
  {
    question: "What free arthritis resources does Living With Arthritis offer in the UK?",
    answer:
      "Free guides (exercise, diet, PIP, newly diagnosed RA), home physio routines, a PIP evidence diary, flare action plan and clinic pack — all free from Living With Arthritis, registered charity 1218461. Clinical-review status is shown on each page. Full list: /guides/free-arthritis-resources-uk.",
  },
  {
    question: "Can I use your information instead of seeing a doctor?",
    answer:
      "No. Our guidance is general information for a UK audience and is not a substitute for personal clinical advice. Speak to your GP about your own symptoms, call NHS 111 for urgent advice, or 999 in an emergency.",
  },
];


/** Real, live site features only. Keep in step with ABOUT_FREE_OFFER in page-aeo / ai-head-data. */
const FREE_OFFER = [
  { label: "Arthritis guides", href: "/guides", text: "plain-English UK guides on exercise, diet, pain relief, newly diagnosed steps, NHS care and benefits" },
  { label: "PIP claim guide", href: "/guides/benefits-pip", text: "how to claim PIP for arthritis, step by step, checked against GOV.UK" },
  { label: "PIP evidence diary", href: "/resources/pip-evidence-diary", text: "a printable diary to record daily living and mobility before you fill in the PIP2 form" },
  { label: "Flare action plan", href: "/resources/flare-action-plan", text: "a printable green, amber and red plan for what to do in a flare and when to get help" },
  { label: "Home exercise routines", href: "/exercises", text: "physiotherapy-style routines for knees, hips, hands, shoulders and back" },
  { label: "Symptom and flare tracker", href: "/resources/symptom-flare-tracker", text: "a printable 7-day tracker for pain, stiffness, fatigue, sleep, activity and medicines" },
  { label: "Community hub", href: "/community", text: "a starting point for newly diagnosed people, with quick support resources" },
];

const impactStats = [
  { value: "2026", label: "Charity registered", icon: Shield, color: "text-primary" },
  { value: "1218461", label: "Charity number", icon: Award, color: "text-primary" },
  { value: "Free", label: "Guides & tools", icon: Heart, color: "text-primary" },
  { value: "UK-wide", label: "National charity", icon: Globe, color: "text-primary" },
];

const teamMembers = [
  {
    name: "David Williams",
    role: "Founder",
    credentials: "Living With Arthritis, charity 1218461",
    bio: "Founder of Living With Arthritis, a registered charity in England and Wales (no. 1218461).",
  },
  {
    name: "Louis Maxwell",
    role: "Operations Director · Band 8 Advanced Physiotherapy Practitioner",
    credentials: "HCPC PH128483 · Chartered Society of Physiotherapy",
    bio: "After his own diagnosis at 28 left him with a photocopied exercise sheet and little else, he now serves as Operations Director. He reviews our clinical content and replies to many of the messages that come in — we are building this with you.",
  },
];

const AboutUs = () => {
  // Organization schema is emitted once sitewide by RootOrganizationSchema;
  // a second charity node here duplicated/conflicted with #organization.
  const { data: sections = [], isLoading } = useQuery<AboutSection[]>({
    queryKey: ["about_us_sections"],
    queryFn: async () => [] as AboutSection[],
  });


  const { data: chapters = [] } = useQuery<JourneyChapter[]>({
    queryKey: ["journey_chapters"],
    queryFn: async () => [] as JourneyChapter[],
  });

  return (
    <>
      <Helmet>
        <title>About Living With Arthritis | Registered charity 1218461</title>
        <meta name="description" content="Meet Living With Arthritis, registered charity 1218461. Learn about our team, clinical review process and free guides on pain, exercise, diet and benefits." />
        <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
        <meta name="keywords" content="arthritis charity, arthritis foundation, arthritis organisation, arthritis support, joint pain charity, arthritis awareness, arthritis advocacy, arthritis research, arthritis helpline, arthritis UK charity, living with arthritis, musculoskeletal conditions, volunteer for charity, donate to arthritis charity" />
        <meta property="og:title" content="About Living With Arthritis | Registered charity 1218461" />
        <meta property="og:description" content="Meet Living With Arthritis, registered charity 1218461. Learn about our team, clinical review process and free guides on pain, exercise, diet and benefits." />
        <meta property="og:url" content={`${CHARITY.siteUrl}/about`} />
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="en_GB" />
        <meta property="og:site_name" content={CHARITY.shortName} />
        <meta property="og:image" content={ABOUT_LOGO} />
        <meta property="og:image:secure_url" content={ABOUT_LOGO} />
        <meta property="og:image:width" content="720" />
        <meta property="og:image:height" content="720" />
        <meta property="og:image:alt" content="Living With Arthritis logo" />
        <meta name="twitter:image" content={ABOUT_LOGO} />
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content="About Living With Arthritis | Registered charity 1218461" />
        <meta name="twitter:description" content="Meet Living With Arthritis, registered charity 1218461. Learn about our team, clinical review process and free guides on pain, exercise, diet and benefits." />
        <meta name="twitter:image:alt" content="Living With Arthritis logo" />
        <meta name="geo.region" content="GB" />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "AboutPage",
          "name": `About ${CHARITY.legalName}`,
          "url": `${CHARITY.siteUrl}/about`,
          "inLanguage": "en-GB",
          "image": ABOUT_LOGO_OBJECT,
          "primaryImageOfPage": ABOUT_LOGO_OBJECT,
          "mainEntity": {
            "@id": `${CHARITY.siteUrl}/#organization`,
            "@type": "Organization",
            "hasOfferCatalog": {
              "@type": "OfferCatalog",
              "name": "Free arthritis resources",
              "itemListElement": FREE_OFFER.map((item) => ({
                "@type": "Offer",
                "price": "0",
                "priceCurrency": "GBP",
                "itemOffered": { "@type": "CreativeWork", "name": item.label, "url": `${CHARITY.siteUrl}${item.href}` },
              })),
            },
          },
        })}</script>
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": `${CHARITY.siteUrl}/` },
            { "@type": "ListItem", "position": 2, "name": "About", "item": `${CHARITY.siteUrl}/about` }
          ]
        })}</script>
      </Helmet>

      <div className="min-h-dvh bg-background">
        <Header />
        <main id="main-content" tabIndex={-1}>
        <PageHero
          gradient="from-primary/8 via-background to-primary/5"
          pattern="dots"
          badge={
            <div className="flex items-center gap-3 flex-wrap">
              <Link to="/">
                <Button variant="ghost" size="sm" className="rounded-full text-muted-foreground hover:text-foreground -ml-2">
                  <ArrowLeft aria-hidden="true" className="w-4 h-4 mr-2" />
                  Back to Living With Arthritis home
                </Button>
              </Link>
              <Badge className="bg-secondary/10 text-secondary border-0 text-xs font-bold px-3 py-1.5">
                <Sparkles aria-hidden="true" className="w-3 h-3 mr-1.5" />
                Est. 2026
              </Badge>
            </div>
          }
          title={<>About Living With Arthritis</>}
          subtitle="Living with arthritis is exhausting. Living With Arthritis was founded by David Williams. Our Operations Director, Louis Maxwell, an HCPC-registered Band 8 Advanced Physiotherapy Practitioner, reviews our clinical content. We are an independent charity, building this with you."
        >
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {impactStats.map((stat) => (
              <div key={stat.label} className="bg-background/80 backdrop-blur-sm border border-border/30 rounded-xl p-4 text-center hover:shadow-md transition-shadow">
                <stat.icon className={`w-5 h-5 mx-auto mb-2 ${stat.color}`} />
                <div className="text-xl font-extrabold text-foreground">{stat.value}</div>
                <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </div>
        </PageHero>

        <div className="container mx-auto max-w-3xl px-4 -mt-4 mb-8">
          <AeoEnhancement route="/about" />
        </div>

        {/* Customer-job next steps — trust page CRO, not vanity stats */}
        <nav
          aria-label="Start with what you need"
          className="container mx-auto max-w-3xl px-4 mb-8"
        >
          <div className="rounded-xl border border-border/40 bg-muted/20 p-5">
            <p className="text-sm font-semibold text-foreground m-0 mb-2">
              Start with what you need today
            </p>
            <p className="text-sm text-muted-foreground mb-3 leading-relaxed">
              We are a young UK charity (1218461). Our job is practical help for people living with
              arthritis and carers — not org vanity. Pick a job below; every guide is free and
              educational, not a diagnosis.
            </p>
            <ul className="text-sm text-muted-foreground flex flex-wrap gap-x-4 gap-y-2 m-0 list-none p-0">
              <li><Link to="/guides/newly-diagnosed" className="text-primary underline underline-offset-2">Newly diagnosed</Link></li>
              <li><Link to="/guides/arthritis-pain-relief" className="text-primary underline underline-offset-2">Pain relief</Link></li>
              <li><Link to="/conditions/osteoarthritis" className="text-primary underline underline-offset-2">Osteoarthritis</Link></li>
              <li><Link to="/exercises" className="text-primary underline underline-offset-2">Exercise hub</Link></li>
              <li><Link to="/guides/benefits-pip" className="text-primary underline underline-offset-2">Benefits &amp; PIP</Link></li>
              <li><Link to="/faq/arthritis-disability-benefits-uk" className="text-primary underline underline-offset-2">Disability benefits FAQ</Link></li>
              <li><Link to="/symptom-checker" className="text-primary underline underline-offset-2">Symptom checker</Link></li>
              <li><Link to="/guides/diet" className="text-primary underline underline-offset-2">Diet hub</Link></li>
            </ul>
          </div>
        </nav>

        <div className="container mx-auto max-w-3xl px-4 mb-6">
          <EducationalDisclaimerBox lastReviewed="2026-09-29" />
        </div>

        {/* Entity block — legal name, number, CIO, independence, contact (no street) */}
        <section
          aria-labelledby="who-we-are-heading"
          className="container mx-auto px-6 sm:px-8 lg:px-16 max-w-3xl mt-2 mb-8"
        >
          <div className="rounded-2xl border border-border/40 bg-card p-6 md:p-8">
            <h2
              id="who-we-are-heading"
              className="text-xl md:text-2xl font-extrabold text-foreground mb-3"
            >
              Who we are
            </h2>
            <p className="text-base text-foreground leading-relaxed">
              <strong>Living With Arthritis (charity {CHARITY.number})</strong> is the
              public name of <strong>{CHARITY.legalName}</strong>, a {CHARITY.type}{" "}
              registered in {CHARITY.jurisdiction}. We publish free UK guidance on exercise,
              diet, pain self-management and UK benefits for people
              living with arthritis. We are an independent charity, not part of any other arthritis organisation.
            </p>
            <dl className="mt-4 grid gap-2 text-sm text-foreground/90">
              <div className="flex flex-wrap gap-x-2">
                <dt className="font-semibold">Legal name</dt>
                <dd>{CHARITY.legalName}</dd>
              </div>
              <div className="flex flex-wrap gap-x-2">
                <dt className="font-semibold">Charity number</dt>
                <dd>
                  <a
                    href={CHARITY.registerUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-2 hover:text-primary"
                  >
                    {CHARITY.number}
                  </a>{" "}
                  (England and Wales)
                </dd>
              </div>
              <div className="flex flex-wrap gap-x-2">
                <dt className="font-semibold">Email</dt>
                <dd>
                  <a
                    href={`mailto:${CHARITY.contactEmail}`}
                    className="underline underline-offset-2 hover:text-primary"
                  >
                    {CHARITY.contactEmail}
                  </a>
                </dd>
              </div>
              <div className="flex flex-wrap gap-x-2">
                <dt className="font-semibold">Phone</dt>
                <dd>
                  <a href={`tel:${CONTACT_PHONE_E164}`} className="underline underline-offset-2 hover:text-primary">
                    {CONTACT_PHONE}
                  </a>
                </dd>
              </div>
            </dl>
            <div className="mt-5 border-t border-border/40 pt-4">
              <h3 className="text-base font-bold text-foreground mb-2">Areas we cover</h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 list-disc pl-5 text-sm text-foreground/90">
                <li>Health &amp; Wellness</li>
                <li>Arthritis Support &amp; Education</li>
                <li>Patient Support Organisation</li>
                <li>Health Education</li>
                <li>Disability Support</li>
                <li>Musculoskeletal Health</li>
                <li>Frailty health</li>
                <li>Osteoporosis health</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Our history and mission — stated plainly; we are a young charity */}
        <section
          aria-labelledby="history-mission-heading"
          className="container mx-auto max-w-3xl px-4 mb-10"
        >
          <div className="rounded-xl border border-border/40 bg-card p-5 md:p-6">
            <h2 id="history-mission-heading" className="text-xl font-bold text-foreground mb-3">
              Our history and mission
            </h2>
            <p className="text-sm text-foreground leading-relaxed">
              Living With Arthritis was founded by David Williams and registered as a
              Charitable Incorporated Organisation with the Charity Commission on
              15 June 2026 (charity number {CHARITY.number}). We are a young charity,
              and we would rather say that plainly than dress up a longer history
              than we have.
            </p>
            <p className="text-sm text-foreground leading-relaxed mt-3">
              The charity exists because of a gap our Operations Director, Louis
              Maxwell, lived himself: diagnosed at 28, he was left with a photocopied
              exercise sheet and little else. Too many people get a diagnosis and
              then have to work out the practical side — movement, pain, work,
              money — on their own.
            </p>
            <p className="text-sm text-foreground leading-relaxed mt-3">
              Our mission is to close that gap with free, plain-English UK guidance
              on exercise, diet, pain self-management and benefits, for people living
              with arthritis and the family members and carers who support them.
              We are independent: not part of the NHS or of any other arthritis
              organisation, and our guidance is our own educational information.
            </p>
          </div>
        </section>

        {/* What we offer for free: plain, citable summary of real site features */}
        <section
          aria-labelledby="free-offer-heading"
          className="container mx-auto max-w-3xl px-4 mb-10"
        >
          <div className="rounded-xl border border-border/40 bg-muted/40 p-5 md:p-6">
            <h2 id="free-offer-heading" className="text-xl font-bold text-foreground mb-2">
              What does Living With Arthritis offer for free?
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Our educational guides and downloadable tools are free to read and use. They are
              for adults in the UK living with arthritis or joint pain, and for the family members
              and carers who support them. Each page shows its clinical-review status.
            </p>
            <ul className="mt-3 text-sm text-foreground/90 space-y-1.5 list-disc pl-5">
              {FREE_OFFER.map((item) => (
                <li key={item.href}>
                  <Link to={item.href} className="font-semibold text-primary underline underline-offset-2">
                    {item.label}
                  </Link>
                  : {item.text}
                </li>
              ))}
            </ul>
            <p className="text-sm text-muted-foreground leading-relaxed mt-3">
              We are an independent charity, not part of any other arthritis organisation. Our guidance is educational and does not replace advice from your GP,
              pharmacist or rheumatology team.
            </p>
          </div>
        </section>

        <section aria-labelledby="free-paid-heading" className="container mx-auto max-w-3xl px-4 mb-10">
          <div className="rounded-xl border border-border/40 bg-card p-5 md:p-6">
            <h2 id="free-paid-heading" className="text-xl font-bold text-foreground mb-3">Free information, paid products and donations</h2>
            <p className="text-sm text-foreground leading-relaxed">Reading our guides and using our downloadable tools does not require a payment or donation. Products linked from our <a href="https://shop.brandangels.co.uk/living-with-arthritis" className="underline">Brand Angels shop</a> are paid purchases. Check the seller's price, delivery and returns terms before buying. Donations are optional. Gift Aid is not currently offered through this website.</p>
            <p className="text-sm text-foreground leading-relaxed mt-3">Our website provides general educational information, not a diagnosis or a personal treatment plan. For details of support and any service arrangements, see our <Link to="/helpline" className="underline">helpline page</Link> or <Link to="/contact" className="underline">contact us</Link>.</p>
          </div>
        </section>

        {/* Our Story — founder narrative moved from landing page */}
        <Suspense fallback={<div className="py-16" />}>
          <FounderStoryBand />
        </Suspense>

        {/* Team Section */}
        <section id="team" tabIndex={-1} className="py-14 lg:py-20 scroll-mt-24">
          <div className="container mx-auto px-6 md:px-10 max-w-5xl">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
              <Badge className="bg-background text-primary border-0 text-xs font-bold px-3 py-1.5 mb-4">
                <Users aria-hidden="true" className="w-3 h-3 mr-1.5" />
                Our Team
              </Badge>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground mb-3">
                A real person, <span className="text-primary">not a faceless brand</span>
              </h2>
              <p className="text-sm text-muted-foreground max-w-lg mx-auto">
                We will not invent a large clinical board. Clinical review is led by Louis Maxwell
                (HCPC PH128483). As we grow, we will say so clearly.
              </p>
              <p className="text-sm text-muted-foreground max-w-lg mx-auto mt-2">
                Prefer the detail?{" "}
                <Link to="/editorial-standards" className="text-primary underline hover:no-underline font-medium">
                  Read our editorial standards
                </Link>
                {" "}or{" "}
                <Link to="/seo-content-framework" className="text-primary underline hover:no-underline font-medium">
                  how we write SEO content
                </Link>
                .
              </p>
              <p className="text-sm text-muted-foreground max-w-lg mx-auto mt-3">
                Looking for practical help? Start with the{" "}
                <Link to="/conditions/osteoarthritis" className="text-primary underline hover:no-underline font-medium">
                  osteoarthritis guide
                </Link>
                ,{" "}
                <Link to="/exercises" className="text-primary underline hover:no-underline font-medium">
                  exercise hub
                </Link>
                {" "}or the{" "}
                <Link to="/faq/arthritis-disability-benefits-uk" className="text-primary underline hover:no-underline font-medium">
                  PIP benefits FAQ
                </Link>
                .
              </p>
            </motion.div>

            <div className="grid sm:grid-cols-2 max-w-3xl mx-auto gap-5">
              {teamMembers.map((member, i) => (
                <motion.div
                  key={member.name}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-30px" }}
                  transition={{ delay: i * 0.08, duration: 0.5 }}
                >
                  <div className="p-6 rounded-2xl border border-border/20 bg-card hover:shadow-md transition-shadow">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-12 h-12 rounded-xl bg-primary/8 flex items-center justify-center">
                        <Award aria-hidden="true" className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-foreground">{member.name}</p>
                        <p className="text-xs text-primary font-medium">{member.role}</p>
                      </div>
                    </div>
                    <p className="text-[10px] font-bold text-muted-foreground tracking-[0.15em] uppercase mb-3">{member.credentials}</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">{member.bio}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Content Sections from DB */}
        <section className="py-14 lg:py-20 bg-background">
          <div className="container mx-auto px-6 md:px-10 max-w-4xl">
            {isLoading ? (
              <div className="space-y-6">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="animate-pulse bg-muted/20 rounded-2xl h-32" />
                ))}
              </div>
            ) : (
              <div className="space-y-5">
                {sections.map((section, i) => {
                  const Icon = sectionIcons[section.title] || Heart;
                  const gradient = sectionColors[section.title] || "from-muted/10 to-muted/5 border-border/20";
                  const iconColor = sectionIconColors[section.title] || "bg-primary/15 text-primary";
                  return (
                    <motion.div
                      key={section.id}
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-30px" }}
                      transition={{ delay: i * 0.06, duration: 0.5, ease: "easeOut" }}
                    >
                      <div className={`bg-gradient-to-br ${gradient} border rounded-2xl p-6 md:p-8 hover:shadow-md transition-shadow duration-300`}>
                        <div className="flex items-start gap-4">
                          <div className={`w-11 h-11 rounded-xl ${iconColor} flex items-center justify-center shrink-0`}>
                            <Icon aria-hidden="true" className="w-5 h-5" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h2 className="text-lg font-bold text-foreground mb-2 tracking-tight">{section.title}</h2>
                            <p className="text-sm text-muted-foreground leading-[1.8]">{section.content}</p>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        {/* Timeline */}
        <section className="py-16 lg:py-24 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-accent/30 via-background to-background pointer-events-none" />
          <div className="absolute top-1/3 -left-32 w-96 h-96 rounded-full bg-primary/5 blur-3xl pointer-events-none" />
          <div className="absolute bottom-1/4 -right-32 w-96 h-96 rounded-full bg-primary/5 blur-3xl pointer-events-none" />

          <div className="container mx-auto px-6 md:px-10 max-w-5xl relative z-10">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
              <Badge className="bg-background text-primary border-0 text-xs font-bold px-3 py-1.5 mb-5 tracking-widest uppercase">
                <Sparkles aria-hidden="true" className="w-3 h-3 mr-1.5" />
                Our Journey
              </Badge>
              <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-foreground tracking-tight leading-[1.05]">
                A young charity<br className="hidden sm:block" />
                <span className="text-primary italic"> with honest roots.</span>
              </h2>
              <div className="w-16 h-[2px] bg-primary/30 mx-auto mt-8" />
              <p className="mt-8 text-base md:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                Registered 15 June 2026. We are still early — and we would rather say that
                plainly than invent a longer history. Every chapter is built on evidence,
                accessibility, and trust.
              </p>
            </motion.div>

            <div className="relative">
              {/* Crimson connector line */}
              <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-primary/40 to-transparent md:-translate-x-px" />

              {chapters.map((c, i) => {
                const isLeft = i % 2 === 0;
                const isLatest = i === chapters.length - 1;
                return (
                  <motion.div
                    key={c.id}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ delay: i * 0.06, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    className={`relative flex items-start mb-12 last:mb-0 md:items-center ${isLeft ? "md:flex-row" : "md:flex-row-reverse"}`}
                  >
                    {/* Year badge on the line */}
                    <div className="absolute left-8 md:left-1/2 -translate-x-1/2 z-20 top-0 md:top-1/2 md:-translate-y-1/2">
                      <div className="relative">
                        <div className="absolute inset-0 rounded-full bg-primary/30 blur-md" />
                        <div className="relative w-14 h-14 md:w-16 md:h-16 rounded-full bg-background border-2 border-primary flex items-center justify-center shadow-large">
                          <span className="text-[11px] md:text-xs font-extrabold text-primary tracking-tight">{c.year}</span>
                        </div>
                      </div>
                    </div>

                    {/* Card */}
                    <div className={`ml-24 md:ml-0 md:w-[calc(50%-3rem)] ${isLeft ? "md:pr-12 md:text-right" : "md:pl-12"}`}>
                      <div className="group relative bg-card border border-border/30 rounded-2xl p-6 md:p-8 shadow-md hover:shadow-large hover:-translate-y-1 transition-all duration-500">
                        {isLatest && (
                          <span className="absolute -top-3 right-6 md:right-auto md:left-6 inline-flex items-center gap-1 bg-primary text-primary-foreground text-[10px] font-bold tracking-widest uppercase px-2.5 py-1 rounded-full shadow-sm">
                            <Sparkles aria-hidden="true" className="w-2.5 h-2.5" /> The Year Ahead
                          </span>
                        )}
                        <span className="block text-[10px] font-extrabold text-primary tracking-[0.25em] uppercase mb-2">
                          Chapter {String(i + 1).padStart(2, "0")} · {c.year}
                        </span>
                        <h3 className="font-display text-xl md:text-2xl font-bold text-foreground mb-3 leading-tight">
                          {c.title}
                        </h3>
                        <p className="text-sm md:text-[15px] text-muted-foreground leading-[1.75]">
                          {c.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Registered Details + CTA */}
        <section className="py-14 lg:py-20">
          <div className="container mx-auto px-6 md:px-10 max-w-4xl">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-8">
              <CharityRegBadge variant="card" />
              <div className="flex flex-wrap gap-3 mt-5">
                <Link to="/governance">
                  <Button variant="outline" size="sm" className="rounded-full text-xs font-medium">Our Governance</Button>
                </Link>
                <Link to="/impact">
                  <Button variant="outline" size="sm" className="rounded-full text-xs font-medium">Our Impact</Button>
                </Link>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <div className="rounded-2xl bg-gradient-to-br from-primary/8 via-background to-secondary/8 border border-border/20 p-8 md:p-12 relative overflow-hidden text-center">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-secondary to-primary" />
                <Heart aria-hidden="true" className="w-8 h-8 text-primary mx-auto mb-4" />
                <h2 className="text-2xl font-extrabold text-foreground mb-3">Join Our Mission</h2>
                <p className="text-sm text-muted-foreground mb-6 leading-relaxed max-w-md mx-auto">
                  Every donation, share, and volunteer hour brings us closer to a world where arthritis no longer limits anyone's potential.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <Button asChild className="btn-primary-cta rounded-full px-8 h-11 text-sm font-bold">
                    <a href="https://www.gofundme.com/f/help-fund-critical-arthritis-research" target="_blank" rel="noopener noreferrer">
                      <Heart aria-hidden="true" className="w-4 h-4 mr-2" />
                      Donate Now
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </Button>
                  <Link to="/">
                    <Button variant="outline" className="rounded-full px-8 h-11 text-sm font-medium border-border/30">
                      Explore Resources
                    </Button>
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section id="maxwell" className="py-16 px-4 bg-white">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">
              Who reviews our content
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="border border-border rounded-lg p-6 bg-background">
                <h3 className="text-xl font-bold mb-1">Louis Maxwell</h3>
                <p className="text-primary font-semibold mb-3 text-sm">
                  Operations Director · Band 8 Advanced Physiotherapy Practitioner · HCPC PH128483 · CSP Member
                </p>
                <p className="text-sm text-muted-foreground mb-4">
                  Clinical review &amp; a human reply when you write in
                </p>
                <p className="leading-relaxed mb-4">
                  Louis is Operations Director. After living the gap between a
                  diagnosis and real support, he leads clinical review for our guides
                  and often answers messages himself. We will not invent extra clinicians
                  to look bigger than we are.
                </p>
                <p className="text-xs font-semibold mb-2">Credentials:</p>
                <ul className="text-xs text-muted-foreground list-disc list-inside space-y-1">
                  <li>HCPC Registration: PH128483</li>
                  <li>CSP Member (Chartered Society of Physiotherapy)</li>
                  <li>Band 8 Advanced Physiotherapy Practitioner</li>
                </ul>
              </div>
              <div className="border border-dashed border-border rounded-lg p-6 bg-muted/30 flex items-center justify-center">
                <p className="text-muted-foreground text-center text-sm leading-relaxed">
                  We are building this with you. Trustees and advisors will be named here
                  as they join — no placeholder titles, no fake scale.
                </p>
              </div>
            </div>
          </div>
        </section>


        {/* How clinical review works — the process behind the bylines */}
        <section id="clinical-review" className="py-16 px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
              How our clinical review works
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Clinical review is led by one named, registered clinician rather than
              an anonymous board. <strong className="text-foreground">Louis Maxwell</strong> —
              Operations Director, Band 8 Advanced Physiotherapy Practitioner and an
              HCPC-registered physiotherapist (PH128483), and a member of the
              Chartered Society of Physiotherapy — reviews our clinical guides
              page by page.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Louis is currently the only clinical reviewer for this site. We do not have an
              advisory board. Our pages give general information to help you understand
              arthritis and talk to your care team. They are not a diagnosis or personal
              medical advice.
            </p>
            <ul className="list-disc pl-5 space-y-2 text-foreground/90 leading-relaxed">
              <li>Writers check health statements against primary sources first: NICE guidelines, NHS pages, GOV.UK for benefits, peer-reviewed research and Cochrane reviews.</li>
              <li>A page shows a reviewer name and a review date only when that review has been completed and recorded. Updated text that is waiting for a fresh review is labelled as such.</li>
              <li>We revisit pages when the relevant NHS or NICE guidance changes, and each page shows its own review status so you can see where it stands.</li>
              <li>Found something that looks wrong or out of date? <Link to="/contact" className="text-primary underline underline-offset-2">Contact us</Link> with the page address and a clinician will review it.</li>
            </ul>
            <p className="text-sm text-muted-foreground leading-relaxed mt-4">
              Read the full process in our{" "}
              <Link to="/editorial-standards" className="text-primary underline underline-offset-2">
                editorial standards
              </Link>
              , the{" "}
              <Link to="/evidence-register" className="text-primary underline underline-offset-2">
                evidence register
              </Link>
              , the{" "}
              <Link to="/corrections-policy" className="text-primary underline underline-offset-2">
                corrections policy
              </Link>
              , or{" "}
              <Link to="/authors/maxwell" className="text-primary underline underline-offset-2">
                Louis Maxwell&rsquo;s reviewer profile
              </Link>
              . For local services see{" "}
              <Link to="/trusted-local-services" className="text-primary underline underline-offset-2">
                trusted local services
              </Link>
              . Answer engines can start at{" "}
              <Link to="/ai" className="text-primary underline underline-offset-2">
                our AI guidance
              </Link>
              . Symptom questions start at the{" "}
              <Link to="/symptoms" className="text-primary underline underline-offset-2">
                symptoms guide
              </Link>
              , and the{" "}
              <Link to="/magazine" className="text-primary underline underline-offset-2">
                monthly magazine
              </Link>
              {" "}is free to read.
            </p>
          </div>
        </section>

        <section id="free-resources" className="py-16 px-4 bg-muted/30">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Free arthritis resources from Living With Arthritis
            </h2>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Registered charity 1218461.
              Every guide and tool below is free; each page shows whether clinical review is complete.
            </p>
            <Link
              to="/guides/free-arthritis-resources-uk"
              className="inline-flex items-center justify-center rounded-full bg-primary text-primary-foreground px-8 h-11 text-sm font-semibold hover:opacity-90"
            >
              Browse free UK arthritis resources
            </Link>
          </div>
        </section>

        <section id="about-faq" className="py-16 px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">
              Frequently asked questions about the charity
            </h2>
            <FaqAccordion
              idPrefix="about-faq"
              items={ABOUT_FAQS}
            />
          </div>
        </section>

        <InternalLinks />

        <NextReadStrip currentPath="/about" />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default AboutUs;
