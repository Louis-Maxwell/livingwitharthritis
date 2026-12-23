import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import InternalLinks from "@/components/InternalLinks";
import PageHero from "@/components/ui/PageHero";
import PageBreadcrumb from "@/components/ui/PageBreadcrumb";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, BookOpen } from "lucide-react";
import { dailyTips } from "@/data/dailyTips";
import {
  GUIDE_REGISTRY,
  type GuideCluster,
  type GuideEntry,
} from "@/lib/guideRegistry";

const CLUSTER_LABELS: Record<GuideCluster, string> = {
  medication: "Medication",
  msk: "Movement & MSK",
  lifestyle: "Lifestyle",
  support: "Support & benefits",
  surgery: "Surgery",
  condition: "Conditions",
};

const CLUSTER_ORDER: GuideCluster[] = [
  "support",
  "msk",
  "lifestyle",
  "medication",
  "surgery",
  "condition",
];

function byCluster(cluster: GuideCluster): GuideEntry[] {
  return GUIDE_REGISTRY.filter((g) => g.cluster === cluster);
}

const GuidesHub = () => {
  return (
    <>
      <Helmet>
        <title>Arthritis Guides: Exercise, Diet and Pain Relief</title>
        <meta
          name="description"
          content="Browse clinician-written UK arthritis guides: PIP and benefits, exercise, diet, pain relief, newly diagnosed steps, and navigating NHS care."
        />
        <meta property="og:title" content="Arthritis Guides Hub | Living With Arthritis" />
        <meta
          property="og:description"
          content="Browse clinician-written UK arthritis guides covering benefits, movement, diet, medication and support."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://livingwitharthritis.org.uk/guides" />
        <meta name="twitter:card" content="summary_large_image" />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Arthritis Guides Hub",
          url: "https://livingwitharthritis.org.uk/guides",
          inLanguage: "en-GB",
          isPartOf: {
            "@type": "WebSite",
            name: "Living With Arthritis",
            url: "https://livingwitharthritis.org.uk",
          },
        })}</script>
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "https://livingwitharthritis.org.uk/" },
            { "@type": "ListItem", position: 2, name: "Guides", item: "https://livingwitharthritis.org.uk/guides" },
          ],
        })}</script>
        <meta property="og:locale" content="en_GB" />
        <meta name="geo.region" content="GB" />
        <meta name="geo.placename" content="United Kingdom" />
      </Helmet>

      <Header />
      <main id="main-content" className="min-h-dvh bg-background text-foreground">
        <PageBreadcrumb segments={[{ label: "Guides" }]} />
        <PageHero
          badge={
            <span className="inline-block px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary bg-primary/10 rounded-full">
              Guides
            </span>
          }
          title="Arthritis guides hub"
          subtitle="Practical UK guides for living with arthritis — benefits and PIP, exercise, diet, pain relief, and finding your way through NHS care."
        />

        <section className="container mx-auto px-6 sm:px-8 lg:px-16 max-w-6xl py-12 space-y-12">
          <nav aria-labelledby="guides-start-heading" className="rounded-xl border border-border bg-card px-4 py-3 sm:px-6">
            <h2 id="guides-start-heading" className="text-lg font-semibold">Choose where to start</h2>
            <ul className="mt-1 flex flex-wrap gap-x-5 gap-y-0">
              {[
                { to: "/guides/newly-diagnosed", label: "Newly diagnosed" },
                { to: "/conditions/arthritis", label: "Understand arthritis" },
                { to: "/resource-centre", label: "Tools and downloads" },
                { to: "/helpline", label: "Helpline and support" },
              ].map(({ to, label }) => (
                <li key={to}>
                  <Link to={to} className="inline-flex min-h-11 items-center rounded-sm px-1 text-sm font-medium text-foreground underline underline-offset-4 hover:bg-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <p className="text-muted-foreground max-w-3xl leading-relaxed">
            Living with arthritis is exhausting — and hunting for trustworthy answers should not
            be another job. This hub is for UK readers who want clear next steps: benefits and PIP,
            safe movement, anti-inflammatory eating, and finding your way through NHS care.
            Prefer to search by topic? Use the{" "}
            <Link to="/search" className="text-primary underline underline-offset-2">
              site search
            </Link>
            , browse the{" "}
            <Link to="/blog" className="text-primary underline underline-offset-2">
              arthritis blog
            </Link>
            , or jump to the{" "}
            <Link to="/guides/benefits-pip" className="text-primary underline underline-offset-2">
              Benefits &amp; PIP guide
            </Link>
            . You are not alone in figuring this out.
          </p>
          <nav aria-label="Related hubs" className="flex flex-wrap gap-2 text-sm">
            <Link to="/exercises" className="rounded-full border border-border/60 px-3 py-1.5 hover:border-primary/40 hover:text-primary">Exercise hub</Link>
            <Link to="/guides/diet" className="rounded-full border border-border/60 px-3 py-1.5 hover:border-primary/40 hover:text-primary">Diet hub</Link>
            <Link to="/guides/benefits-pip" className="rounded-full border border-border/60 px-3 py-1.5 hover:border-primary/40 hover:text-primary">Benefits &amp; PIP</Link>
            <Link to="/blog" className="rounded-full border border-border/60 px-3 py-1.5 hover:border-primary/40 hover:text-primary">Blog</Link>
            <Link to="/editorial-standards" className="rounded-full border border-border/60 px-3 py-1.5 hover:border-primary/40 hover:text-primary">How we write</Link>
          </nav>

          <section aria-labelledby="popular-guides-heading" className="rounded-2xl border border-primary/20 bg-primary/5 p-5 sm:p-6">
            <h2 id="popular-guides-heading" className="text-lg font-semibold mb-1">
              Popular guides
            </h2>
            <p className="text-sm text-muted-foreground mb-4 max-w-2xl">
              Free starting points most UK readers ask for — each guide shows its review status, no sign-up.
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              <Link
                to="/guides/knee-exercises-for-osteoarthritis"
                className="group rounded-xl border border-border/60 bg-card p-4 hover:border-primary/50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                <p className="text-xs font-bold uppercase tracking-wide text-primary mb-1">Movement</p>
                <p className="font-semibold text-foreground group-hover:text-primary">
                  Free knee exercises for osteoarthritis
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  NICE-aligned 8-move home routine for knee OA.
                </p>
              </Link>
              <Link
                to="/guides/free-arthritis-resources-uk"
                className="group rounded-xl border border-border/60 bg-card p-4 hover:border-primary/50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                <p className="text-xs font-bold uppercase tracking-wide text-primary mb-1">Support</p>
                <p className="font-semibold text-foreground group-hover:text-primary">
                  Free arthritis resources UK
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  Guides, home physio, PIP diary and flare tools — charity 1218461.
                </p>
              </Link>
              <Link
                to="/guides/benefits-pip"
                className="group rounded-xl border border-border/60 bg-card p-4 hover:border-primary/50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                <p className="text-xs font-bold uppercase tracking-wide text-primary mb-1">Money</p>
                <p className="font-semibold text-foreground group-hover:text-primary">
                  How to claim PIP for arthritis in the UK
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  Eligibility, PIP2 form tips, assessment and appeals.
                </p>
              </Link>
              <Link
                to="/resources/pip-evidence-diary"
                className="group rounded-xl border border-border/60 bg-card p-4 hover:border-primary/50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                <p className="text-xs font-bold uppercase tracking-wide text-primary mb-1">Tool</p>
                <p className="font-semibold text-foreground group-hover:text-primary">
                  Printable PIP evidence diary
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  One-week checklist to support a PIP discussion with an adviser.
                </p>
              </Link>
            </div>
          </section>

          <section aria-labelledby="condition-guides-heading" className="rounded-2xl border border-border bg-card p-5 sm:p-6">
            <h2 id="condition-guides-heading" className="text-lg font-semibold mb-1">
              Condition guides
            </h2>
            <p className="text-sm text-muted-foreground mb-4 max-w-2xl">
              Start with the two main types of arthritis, then explore the topic guides below.
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              <Link
                to="/conditions/osteoarthritis"
                className="group rounded-xl border border-border/60 bg-background p-4 hover:border-primary/50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                <p className="text-xs font-bold uppercase tracking-wide text-primary mb-1">Condition</p>
                <p className="font-semibold text-foreground group-hover:text-primary">
                  Osteoarthritis: symptoms, causes and treatment
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  Symptoms, causes and diagnosis, treatment options, and when to seek help.
                </p>
              </Link>
              <Link
                to="/conditions/rheumatoid-arthritis"
                className="group rounded-xl border border-border/60 bg-background p-4 hover:border-primary/50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                <p className="text-xs font-bold uppercase tracking-wide text-primary mb-1">Condition</p>
                <p className="font-semibold text-foreground group-hover:text-primary">
                  Rheumatoid arthritis: symptoms, causes and treatment
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  Symptoms, causes and diagnosis, treatment options, and when to seek help.
                </p>
              </Link>
            </div>
          </section>

          <section aria-labelledby="daily-tips-heading" className="rounded-2xl border border-border bg-card p-5 sm:p-6">
            <h2 id="daily-tips-heading" className="text-lg font-semibold mb-1">
              Daily tips for joint health
            </h2>
            <p className="text-sm text-muted-foreground mb-4 max-w-2xl">
              Short daily-living ideas for mornings, movement, food, hydration, sleep and pacing.
            </p>
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              <li>
                <Link to="/daily-tips/overview" className="group block h-full rounded-xl border border-border/60 bg-background p-4 hover:border-primary/50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2">
                  <span className="font-semibold text-foreground group-hover:text-primary">Daily tips overview: small habits for joint health</span>
                  <span className="mt-1 block text-sm text-muted-foreground">Start here for the full set of daily-living tips.</span>
                </Link>
              </li>
              <li>
                <Link to="/daily-tips/daily-living" className="group block h-full rounded-xl border border-border/60 bg-background p-4 hover:border-primary/50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2">
                  <span className="font-semibold text-foreground group-hover:text-primary">Daily living for joint health</span>
                  <span className="mt-1 block text-sm text-muted-foreground">Movement, food, hydration, rest and pacing habits for everyday life.</span>
                </Link>
              </li>
              <li>
                <Link to="/daily-tips/health-tips" className="group block h-full rounded-xl border border-border/60 bg-background p-4 hover:border-primary/50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2">
                  <span className="font-semibold text-foreground group-hover:text-primary">Health tips for living with arthritis</span>
                  <span className="mt-1 block text-sm text-muted-foreground">Everyday health habits to support joints, energy and mood.</span>
                </Link>
              </li>
              {dailyTips.map((tip) => (
                <li key={tip.slug}>
                  <Link to={`/daily-tips/${tip.slug}`} className="group block h-full rounded-xl border border-border/60 bg-background p-4 hover:border-primary/50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2">
                    <span className="font-semibold text-foreground group-hover:text-primary">{tip.title} daily tip for arthritis</span>
                    <span className="mt-1 block text-sm text-muted-foreground">{tip.desc}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          {CLUSTER_ORDER.map((cluster) => {
            const guides = byCluster(cluster);
            if (!guides.length) return null;
            return (
              <div key={cluster}>
                <div className="flex items-center gap-3 mb-4">
                  <BookOpen className="text-primary" size={20} aria-hidden="true" />
                  <h2 className="text-xl font-semibold">{CLUSTER_LABELS[cluster]}</h2>
                  <Badge variant="secondary">{guides.length}</Badge>
                </div>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {guides.map((guide) => (
                    <Card key={guide.path} className="hover:border-primary/40 transition-colors">
                      <CardContent className="p-5 flex flex-col h-full">
                        <h3 className="font-semibold mb-2">
                          <Link to={guide.path} className="hover:text-primary">
                            {guide.title}
                          </Link>
                        </h3>
                        <p className="text-sm text-muted-foreground flex-1">{guide.description}</p>
                        <Link
                          to={guide.path}
                          className="inline-flex items-center gap-1 text-sm font-medium text-primary mt-4"
                        >
                          Read guide <ArrowRight size={14} aria-hidden="true" />
                        </Link>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            );
          })}
        </section>
      </main>
      <InternalLinks />
      <Footer />
    </>
  );
};

export default GuidesHub;
