import { useMemo, useState } from "react";
import REVIEW_RECORDS from "@/data/reviewRecords.json";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/ui/PageHero";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Search, ArrowRight } from "lucide-react";
import {
  healthTopics,
  healthTopicCategories,
  type HealthTopicCategory,
} from "@/data/healthTopics";
import EducationalDisclaimerBox from "@/components/seo/EducationalDisclaimerBox";
import TopicClusterNav from "@/components/seo/TopicClusterNav";

/** Consolidated topics whose primary page is the condition guide (301s in
    seoRedirects); library cards link straight to the primary. */
const LIBRARY_PRIMARY_LINKS: Record<string, string> = {
  arthritis: "/conditions/arthritis",
  osteoarthritis: "/conditions/osteoarthritis",
  "rheumatoid-arthritis": "/conditions/rheumatoid-arthritis",
};

const Library = () => {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] =
    useState<HealthTopicCategory | "All">("All");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return healthTopics
      .filter((t) =>
        activeCategory === "All" ? true : t.category === activeCategory,
      )
      .filter((t) => {
        if (!q) return true;
        if (t.title.toLowerCase().includes(q)) return true;
        if (t.subtitle.toLowerCase().includes(q)) return true;
        if (t.keywords.some((k) => k.includes(q))) return true;
        return t.sections.some(
          (s) =>
            s.heading.toLowerCase().includes(q) ||
            s.body.toLowerCase().includes(q),
        );
      })
      .sort((a, b) => a.title.localeCompare(b.title));
  }, [query, activeCategory]);

  const counts = useMemo(() => {
    const map: Record<string, number> = { All: healthTopics.length };
    for (const c of healthTopicCategories) {
      map[c] = healthTopics.filter((t) => t.category === c).length;
    }
    return map;
  }, []);

  return (
    <>
      <Helmet>
        <title>Arthritis Health Library UK | Pain, Exercise & PIP</title>
        <meta
          name="description"
          content="Explore our free UK arthritis health library: conditions, medicines, supplements and treatments, with links to exercise, pain relief and benefits guides."
        />
        <meta property="og:title" content="Arthritis Health Library UK | Pain, Exercise & PIP" />
        <meta property="og:description" content="Explore our free UK arthritis health library: conditions, medicines, supplements and treatments, with links to exercise, pain relief and benefits guides." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://livingwitharthritis.org.uk/library" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Arthritis Health Library UK | Pain, Exercise & PIP" />
        <meta name="twitter:description" content="Explore our free UK arthritis health library: conditions, medicines, supplements and treatments, with links to exercise, pain relief and benefits guides." />
        <meta property="og:site_name" content="Living With Arthritis" />
        <meta property="og:locale" content="en_GB" />
        <meta property="og:image" content="https://livingwitharthritis.org.uk/images/hero-walking-group-1600.webp" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content="Arthritis Health Library | Living With Arthritis" />
        <meta name="twitter:image" content="https://livingwitharthritis.org.uk/images/hero-walking-group-1600.webp" />
        <meta name="twitter:image:alt" content="Arthritis Health Library | Living With Arthritis" />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          "name": "Health Library",
          "url": "https://livingwitharthritis.org.uk/library",
          "inLanguage": "en-GB",
          "isPartOf": { "@type": "WebSite", "name": "Living With Arthritis", "url": "https://livingwitharthritis.org.uk" }
        })}</script>
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://livingwitharthritis.org.uk/" },
            { "@type": "ListItem", "position": 2, "name": "Health Library", "item": "https://livingwitharthritis.org.uk/library" }
          ]
        })}</script>
      </Helmet>

      <Header />

      <main id="main-content" className="min-h-dvh bg-background text-foreground">
        <PageHero
          badge={
            <span className="inline-block px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary bg-primary/10 rounded-full">
              Knowledge Base
            </span>
          }
          title="Arthritis health library for the UK"
          subtitle="Plain-English explanations of conditions, medications, supplements and treatments — including fibromyalgia, osteoarthritis and common UK medicines."
        />

        <section aria-labelledby="library-topics-heading" className="container mx-auto px-6 sm:px-8 lg:px-16 max-w-6xl py-12">
          <h2 id="library-topics-heading" className="text-2xl font-semibold mb-6">Browse health topics</h2>
          <div className="relative mb-6">
            <Search
              className="absolute start-4 top-1/2 -translate-y-1/2 text-muted-foreground"
              size={20}
              aria-hidden
            />
            <Input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search the library — e.g. naproxen, turmeric, plantar fasciitis"
              className="h-14 ps-12 text-base"
              aria-label="Search the health library"
            />
          </div>

          <div className="flex flex-wrap gap-2 mb-10">
            {(["All", ...healthTopicCategories] as const).map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-full text-sm font-medium border transition-colors ${
                    isActive
                      ? "bg-primary text-primary-foreground border-primary"
                      : "bg-background text-foreground border-border hover:border-primary/50"
                  }`}
                  aria-pressed={isActive}
                >
                  {cat}
                  <span className={isActive ? "ms-2" : "ms-2 opacity-70"}>{counts[cat] ?? 0}</span>
                </button>
              );
            })}
          </div>

          {filtered.length === 0 ? (
            <p className="text-muted-foreground py-12 text-center">
              No topics match "{query}". Try a different word.
            </p>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {filtered.map((topic) => (
                <Link
                  key={topic.slug}
                  to={LIBRARY_PRIMARY_LINKS[topic.slug] ?? `/library/${topic.slug}`}
                  className="group focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-2xl"
                >
                  <Card className="h-full transition-all duration-300 hover:-translate-y-1 hover:shadow-lg border-border/70 hover:border-primary/40">
                    <CardContent className="p-6 flex flex-col h-full">
                      <Badge
                        variant="secondary"
                        className="self-start mb-3 text-xs"
                      >
                        {topic.category}
                      </Badge>
                      <h2 className="font-serif text-xl font-semibold mb-2 text-foreground group-hover:text-primary transition-colors">
                        {topic.title}
                      </h2>
                      {topic.subtitle && (
                        <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
                          {topic.subtitle}
                        </p>
                      )}
                      <span className="mt-auto inline-flex items-center gap-1 text-sm font-medium text-primary">
                        Read topic
                        <ArrowRight aria-hidden="true"
                          size={14}
                          className="transition-transform group-hover:translate-x-1"
                        />
                      </span>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          )}
          <div className="mt-14 space-y-6 max-w-3xl">
            <EducationalDisclaimerBox lastReviewed={REVIEW_RECORDS.pages["/library"]} />
            <TopicClusterNav path="/library" />
            <nav
              aria-label="Related arthritis pillars"
              className="rounded-xl border border-border/50 bg-muted/20 p-5"
            >
              <p className="text-xs font-bold uppercase tracking-widest text-primary mb-3">
                Start with these pillars
              </p>
              <ul className="grid sm:grid-cols-2 gap-2 text-sm">
                <li>
                  <Link className="text-primary hover:underline font-medium" to="/conditions/osteoarthritis">
                    Osteoarthritis guide
                  </Link>
                </li>
                <li>
                  <Link className="text-primary hover:underline font-medium" to="/guides/exercise">
                    Exercise for arthritis
                  </Link>
                </li>
                <li>
                  <Link className="text-primary hover:underline font-medium" to="/guides/arthritis-pain-relief">
                    Arthritis pain relief
                  </Link>
                </li>
                <li>
                  <Link className="text-primary hover:underline font-medium" to="/guides/benefits-pip">
                    Benefits &amp; PIP
                  </Link>
                </li>
                <li>
                  <Link className="text-primary hover:underline font-medium" to="/guides/diet">
                    Diet pillar
                  </Link>
                </li>
                <li>
                  <Link className="text-primary hover:underline font-medium" to="/library/turmeric">
                    Turmeric library note
                  </Link>
                </li>
              </ul>
            </nav>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
};

export default Library;
