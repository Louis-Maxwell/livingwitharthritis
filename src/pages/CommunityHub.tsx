import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/ui/PageHero";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import InternalLinks from "@/components/InternalLinks";
import ContextualLinks from "@/components/ContextualLinks";
import PageBreadcrumb from "@/components/ui/PageBreadcrumb";
import { dailyTips } from "@/data/dailyTips";
import { FACEBOOK_GROUP_URL } from "@/config/social-media";
import { CONTENT_INVENTORY, formatInventoryCount } from "@/config/contentInventory";
import {
  Users, MessageCircle, Sparkles, ArrowRight,
  Heart, Globe, BookOpen, Download
} from "lucide-react";
import {
  StatCounter,
  WaveDivider,
  HighlightCard,
} from "@/components/graphics/InfographicElements";

const communityFeatures = [
  {
    icon: BookOpen,
    title: "Free guides",
    description: "Browse practical UK guides on movement, pain, benefits and everyday self-management.",
    color: "text-primary bg-primary/10",
    href: "/guides",
    cta: "Browse free guides",
  },
  {
    icon: Download,
    title: "Printable resources",
    description: "Download free trackers and action plans to use at home or discuss with your healthcare team.",
    color: "text-primary bg-primary/10",
    href: "/resource-centre",
    cta: "Download free resources",
  },
  {
    icon: MessageCircle,
    title: "Help chat",
    description: "Use the local information assistant for general signposting. It does not diagnose or provide a personal treatment plan.",
    color: "text-primary bg-primary/10",
    href: "/chat",
    cta: "Start a chat",
  },
  {
    icon: Users,
    title: "Free Facebook support group",
    description: "Ask questions and swap day-to-day tips with others who understand life with arthritis.",
    color: "text-primary bg-primary/10",
    href: FACEBOOK_GROUP_URL,
    cta: "Join the group",
    external: true,
  },
];

const newlyDiagnosedSteps = [
  { step: "1", title: "Learn About Your Condition", desc: "Start with our condition guides for osteoarthritis, RA or PsA.", href: "#conditions" },
  { step: "2", title: "Try Gentle Exercises", desc: "Visit the Exercise Hub for knee, hand and chair-based routines.", href: "/exercises" },
  { step: "3", title: "Plan Everyday Habits", desc: "Use our diet, pacing and symptom-tracking guides to plan manageable changes.", href: "/guides/diet" },
  { step: "4", title: "Start a Chat", desc: "Use the general information assistant for UK signposting and relevant guides.", href: "/chat" },
  { step: "5", title: "Connect with Community", desc: "Browse practical resources for common day-to-day situations.", href: "#community-features" },
];

const situationCards = [
  { title: "Newly diagnosed", text: "Start with a plain-English condition guide, questions for your appointment and gentle activity options.", href: "/guides/newly-diagnosed" },
  { title: "Sore knees after activity", text: "Explore general information on pacing, swimming and knee-strengthening exercises.", href: "/exercises" },
  { title: "Living with rheumatoid arthritis", text: "Find information on pacing, movement, daily routines and when to contact your healthcare team.", href: "/conditions/rheumatoid-arthritis" },
];

const CommunityHub = () => {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Arthritis Community Hub UK",
    description: "Free UK arthritis guides, printable resources and a guided pathway for people who are newly diagnosed.",
    url: "https://livingwitharthritis.org.uk/community",
  };

  return (
    <>
      <Helmet>
        <title>Arthritis Community {'&'} Support UK | Living With Arthritis</title>
        <meta name="description" content="Free UK arthritis guides, printable resources and general information tools for everyday self-management of arthritis at home." />
        <meta name="keywords" content="arthritis information UK, newly diagnosed arthritis, arthritis self-management, arthritis exercise guides, arthritis printable resources" />
        <meta property="og:title" content="Arthritis Community & Support UK" />
        <meta property="og:description" content="Free UK arthritis guides, printable resources and general information tools for everyday self-management of arthritis at home." />
        <meta property="og:url" content="https://livingwitharthritis.org.uk/community" />
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="en_GB" />
        <meta property="og:site_name" content="Living With Arthritis" />
        <meta property="og:image" content="https://livingwitharthritis.org.uk/images/hero-walking-group-1600.webp" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content="Arthritis Community & Support UK" />
        <meta name="twitter:image" content="https://livingwitharthritis.org.uk/images/hero-walking-group-1600.webp" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Arthritis Community & Support UK" />
        <meta name="twitter:description" content="Free UK arthritis guides, printable resources and general information tools for everyday self-management of arthritis at home." />
        <meta name="geo.region" content="GB" />
        <meta name="geo.placename" content="United Kingdom" />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>

      <Header />
      <PageBreadcrumb segments={[{ label: "Community Hub" }]} />

      <PageHero
        badge={<Badge variant="outline" className="bg-primary/5 text-primary border-primary/20"><Users aria-hidden="true" className="w-3.5 h-3.5 mr-1.5" /> Community</Badge>}
        title={<>You're Not <span className="text-primary">Alone</span></>}
        subtitle="Find free, practical arthritis information and printable resources, whether you are newly diagnosed or managing symptoms over time."
      />

      <main id="main-content">
        {/* ─── Community Impact Stats ─── */}
        <section className="py-12 lg:py-16 bg-tint-rose">
          <div className="container mx-auto px-6 md:px-10 max-w-5xl">
            <p className="section-label text-primary mb-6">Information at a glance</p>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <StatCounter value={formatInventoryCount(CONTENT_INVENTORY.blogArticles)} label="Free articles to read" icon={<Users aria-hidden="true" className="w-6 h-6" />} color="primary" />
              <StatCounter value="Free" label="No sign-up needed to read" icon={<MessageCircle aria-hidden="true" className="w-6 h-6" />} color="sky" />
              <StatCounter value={formatInventoryCount(CONTENT_INVENTORY.pillarGuides)} label="Free written guides" icon={<BookOpen aria-hidden="true" className="w-6 h-6" />} color="emerald" />
              <StatCounter value={formatInventoryCount(CONTENT_INVENTORY.downloadablePdfs)} label="Starter PDF you can download" icon={<Download aria-hidden="true" className="w-6 h-6" />} color="amber" />
            </div>
          </div>
        </section>

        <WaveDivider color="hsl(var(--background))" />

        {/* Evidence and scope */}
        <section className="py-12 lg:py-16">
          <div className="container mx-auto px-6 md:px-10 max-w-5xl">
            <div className="max-w-3xl">
              <p className="section-label text-primary mb-3">Evidence and scope</p>
              <h2 className="text-2xl font-bold text-foreground mb-4">Practical information without invented outcomes</h2>
              <p className="text-muted-foreground leading-relaxed">
                This hub brings together free educational guides and tools. We do not publish
                patient outcome percentages, testimonials or service claims without documented
                sources, consent and governance approval.
              </p>
              <Link to="/about/editorial-claims-policy" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">
                Read our public claims policy <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* Newly diagnosed pathway */}
        <section className="py-12 lg:py-16 bg-tint-blue">
          <div className="container mx-auto px-6 md:px-10 max-w-5xl">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <Sparkles aria-hidden="true" className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-foreground">Newly Diagnosed? Start Here</h2>
                <p className="text-sm text-muted-foreground">A step-by-step guide to managing your arthritis from day one</p>
              </div>
            </div>
            <div className="space-y-4">
              {newlyDiagnosedSteps.map((s, i) => (
                <motion.div
                  key={s.step}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                >
                  <Link to={s.href} className="block group">
                    <Card className="border border-border/40 hover:border-primary/30 transition-all hover:shadow-sm">
                      <CardContent className="p-5 flex items-start gap-4">
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                          <span className="text-sm font-bold text-primary">{s.step}</span>
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">{s.title}</h3>
                          <p className="text-sm text-muted-foreground mt-0.5">{s.desc}</p>
                        </div>
                        <ArrowRight aria-hidden="true" className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors mt-1 shrink-0" />
                      </CardContent>
                    </Card>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <WaveDivider color="hsl(var(--background))" />

        {/* ─── Emoji Quick Resources ─── */}
        <section className="py-12 lg:py-16">
          <div className="container mx-auto px-6 md:px-10 max-w-5xl">
            <h2 className="text-2xl font-bold text-foreground mb-2">Quick Support Resources</h2>
            <p className="text-sm text-muted-foreground mb-8">Instant access to key areas of support.</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              <HighlightCard title="Exercise Hub" description="Knee, hand, chair and tai chi routines you can start at home." />
              <HighlightCard title="Diet Hub" description="Anti-inflammatory and Mediterranean ideas for a real UK kitchen." />
              <HighlightCard title="Help Chat" description="Ask about pain, flares, diet, exercises or PIP — UK-safe, no diagnosis." />
              <HighlightCard title="Written Guides" description={`${formatInventoryCount(CONTENT_INVENTORY.pillarGuides)} free guides, with clinical review status shown on each page.`} />
              <HighlightCard title="Self-Help Tool" description="Tap a joint on the diagram for a short home exercise plan." />
              <HighlightCard title="Supplements" description="What the evidence actually says about turmeric, omega-3 and glucosamine." />
            </div>
          </div>
        </section>

        {/* Patient stories */}
        <section className="py-12 lg:py-16 bg-tint-peach">
          <div className="container mx-auto px-6 md:px-10 max-w-5xl">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <Heart aria-hidden="true" className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-foreground">Situations we write for</h2>
                <p className="text-sm text-muted-foreground">General information for common situations and day-to-day questions.</p>
              </div>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {situationCards.map((s, i) => (
                <motion.div
                  key={s.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Card className="h-full border border-border/40">
                    <CardContent className="p-6">
                      <h3 className="font-semibold text-foreground mb-2">{s.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed mb-3">{s.text}</p>
                      <Link to={s.href} className="text-sm font-semibold text-primary hover:underline">Open the guide</Link>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <WaveDivider color="hsl(var(--background))" />

        {/* Community features */}
        <section id="community-features" className="py-12 lg:py-16 bg-tint-violet">
          <div className="container mx-auto px-6 md:px-10 max-w-5xl">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <Globe aria-hidden="true" className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-foreground">More Community Features</h2>
                <p className="text-sm text-muted-foreground">Free information and resources from a young UK charity</p>
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              {communityFeatures.filter(f => f.title !== "Peer Support Forum").map((f, i) => (
                <motion.div
                  key={f.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Card className="h-full border border-border/40">
                    <CardContent className="p-6">
                      <div className={`w-11 h-11 rounded-xl ${f.color} flex items-center justify-center mb-4`}>
                        <f.icon className="w-5 h-5" />
                      </div>
                      <h3 className="font-semibold text-foreground mb-2">{f.title}</h3>
                      <p className="text-sm text-muted-foreground mb-3">{f.description}</p>
                      {"external" in f && f.external ? (
                        <a
                          href={f.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
                        >
                          {f.cta} <ArrowRight className="w-4 h-4" aria-hidden="true" />
                          <span className="sr-only"> (opens in a new tab)</span>
                        </a>
                      ) : (
                        <Link
                          to={f.href}
                          className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
                        >
                          {f.cta} <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </Link>
                      )}
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <WaveDivider color="hsl(var(--background))" />

        {/* Downloadable resources */}
        <section className="py-12 lg:py-16">
          <div className="container mx-auto px-6 md:px-10 max-w-5xl">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <BookOpen aria-hidden="true" className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-foreground">Free Downloadable Resources</h2>
                <p className="text-sm text-muted-foreground">Print-friendly guides you can use at home</p>
              </div>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {[
                { title: "Knee Exercise Routine", desc: "10-minute daily programme for knee osteoarthritis, including 7 targeted exercises with coaching tips.", pages: "3 pages", fn: "generateKneeExercisePdf" },
                { title: "Hand Exercise Guide", desc: "Grip strength & flexibility exercises for hand OA. 7 exercises with step-by-step instructions.", pages: "2 pages", fn: "generateHandExercisePdf" },
                { title: "Shoulder Exercise Guide", desc: "7 rotator cuff & mobility exercises for shoulder arthritis with daily living tips.", pages: "3 pages", fn: "generateShoulderExercisePdf" },
                { title: "Hip Exercise Guide", desc: "7 strengthening & flexibility exercises for hip OA plus daily living adaptations.", pages: "3 pages", fn: "generateHipExercisePdf" },
                { title: "Chair Exercise Guide", desc: "8 seated routines requiring no equipment — suitable for all ability levels and flare-ups.", pages: "2 pages", fn: "generateChairExercisePdf" },
                { title: "7-Day Meal Plan", desc: "Full Mediterranean-style anti-inflammatory weekly menu with breakfast, lunch, dinner & snacks.", pages: "3 pages", fn: "generateMealPlanPdf" },
                { title: "Anti-Inflammatory Foods List", desc: "Printable tick-box shopping checklist covering 9 food groups with foods to limit.", pages: "2 pages", fn: "generateFoodsListPdf" },
                { title: "Joint Pain Tracker", desc: "Daily symptom diary worksheet with a weekly log table and reflection prompts.", pages: "2 pages", fn: "generatePainTrackerPdf" },
                { title: "Weekly Exercise Tracker", desc: "Log your exercises, track pain before/after, set goals and celebrate weekly wins.", pages: "2 pages", fn: "generateProgressTrackerPdf" },
              ].map((r, i) => (
                <motion.div
                  key={r.title}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06 }}
                >
                  <Card className="h-full border border-border/40 hover:border-primary/30 transition-all hover:shadow-md group">
                    <CardContent className="p-5 flex flex-col h-full">
                      <h3 className="font-semibold text-foreground text-sm mb-1">{r.title}</h3>
                      <p className="text-xs text-muted-foreground mb-3 flex-1">{r.desc}</p>
                      <div className="flex items-center justify-between mt-auto">
                        <span className="text-xs text-muted-foreground">{r.pages} · PDF</span>
                        <Button
                          size="sm"
                          variant="outline"
                          className="text-xs h-8 gap-1.5 border-primary/30 text-primary hover:bg-primary hover:text-primary-foreground min-h-[44px]"
                          onClick={async () => { const mod = await import("@/lib/generatePdf"); (mod as Record<string, () => void>)[r.fn](); }}
                          aria-label={`Download ${r.title} PDF`}
                        >
                          <Download aria-hidden="true" className="w-3.5 h-3.5" />
                          Download PDF
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 lg:py-20 bg-tint-mint">
          <div className="container mx-auto px-6 md:px-10 max-w-3xl text-center">
            <Heart aria-hidden="true" className="w-8 h-8 text-primary mx-auto mb-4" />
            <h2 className="text-3xl font-bold text-foreground mb-4">Help Us Build This Community</h2>
            <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
              Donations support the publication and accessibility of free arthritis information and resources.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button asChild size="lg" className="min-h-[44px]">
                <a href="https://www.gofundme.com/f/help-fund-critical-arthritis-research" target="_blank" rel="noopener noreferrer">Donate Now <ArrowRight aria-hidden="true" className="w-4 h-4 ml-2" /><span className="sr-only"> (opens in a new tab)</span></a>
              </Button>
              <Button asChild variant="outline" size="lg" className="min-h-[44px]">
                <Link to="/chat">Start a Chat</Link>
              </Button>
            </div>
          </div>
        </section>

        <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pb-12">
          <ContextualLinks
            heading="Keep exploring our community resources"
            intro="Connect, learn and act — useful starting points for people newly diagnosed, long-term patients, family members and supporters."
            groups={[
              {
                title: "Living well with arthritis",
                links: [
                  { label: "Arthritis and mental health", to: "/blog/category/mental-health-fatigue" },
                  { label: "Working with arthritis", to: "/blog/category/benefits-work" },
                  { label: "How to support someone with chronic pain", to: "/community" },
                  { label: "Arthritis in cold weather — practical tips", to: "/blog/category/diet-lifestyle" },
                ],
              },
              {
                title: "Condition guides",
                links: [
                  { label: "Osteoarthritis", to: "/conditions/osteoarthritis" },
                  { label: "Rheumatoid arthritis", to: "/conditions/rheumatoid-arthritis" },
                  { label: "Juvenile arthritis — for parents", to: "/conditions/juvenile-arthritis" },
                  { label: "Fibromyalgia information", to: "/conditions/fibromyalgia" },
                  { label: "Lupus support", to: "/conditions/lupus" },
                ],
              },
              {
                title: "Take action",
                links: [
                  { label: "Donate to arthritis charity", to: "https://www.gofundme.com/f/help-fund-critical-arthritis-research" },
                  { label: "Volunteer for our charity", to: "/ways-to-help" },
                  { label: "Fundraising ideas", to: "/ways-to-help" },
                  { label: "Help while waiting for rheumatology", to: "/arthritis-waiting-list-help" },
                  { label: "Browse the Advice Hub", to: "/blog-hub" },
                ],
              },
            ]}
          />
        </div>

        <section aria-labelledby="daily-tips-heading" className="container mx-auto px-6 md:px-10 max-w-6xl py-12 border-t border-border">
          <h2 id="daily-tips-heading" className="text-2xl md:text-3xl font-bold text-foreground mb-3">Daily tips for joint health</h2>
          <p className="text-muted-foreground mb-6 max-w-2xl">Small, everyday habits that ease stiffness, support mobility, and help you live well with arthritis.</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {dailyTips.map((tip) => (
              <Link
                key={tip.slug}
                to={`/daily-tips/${tip.slug}`}
                className="block bg-card border border-border rounded-xl p-5 hover:border-primary/50 hover:shadow-md transition-all group"
              >
                <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors mb-1">{tip.title}</h3>
                <p className="text-sm text-muted-foreground line-clamp-3">{tip.desc}</p>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <InternalLinks />
      <Footer />
    </>
  );
};

export default CommunityHub;
