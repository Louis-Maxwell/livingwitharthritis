import { memo, useEffect, useState, type FormEvent } from "react";
import mostRead from "@/data/blogMostRead.generated.json";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, ArrowUp, HeartPulse, Search } from "lucide-react";
import { onCoverImgError } from "@/lib/coverFallback";
import { trackStartHereCard } from "@/lib/ga-events";
import { MEDICAL_DISCLAIMER_SHORT } from "@/lib/medicalDisclaimer";
import "./heroArticleSearch.css";

/**
 * Homepage hero — customer-first.
 *
 * - One H1 (brand line kept for branded search, audience line visually primary).
 * - Exactly one primary action (pain relief — the most urgent visitor job)
 *   and one secondary action (open the visitor-job router on the Blog index).
 * - No entrance animation on the copy or the LCP image: both paint on first
 *   frame instead of waiting for a fade-in or an IntersectionObserver.
 */

const HELP_LINK = "/blog#find-help";

// Hero photo, compressed locally to WebP at 400/800 square variants.
// Imported so the production URLs are content-hashed under /assets/* (the
// live host caches those; /openverse/* is not). Not preloaded from index.html:
// on mobile the LCP element is the paragraph below, not this image.
import hero800 from "../../../public/openverse/hero-friends-800.webp";
import hero400 from "../../../public/openverse/hero-friends-400.webp";
const HERO_IMG = hero800;
const HERO_SRCSET = `${hero400} 400w, ${hero800} 800w`;
const HERO_SIZES = "(min-width: 1024px) 300px, (min-width: 640px) 240px, 160px";

const BLOG_TITLES: string[] = (mostRead as { title: string }[]).slice(0, 5).map(item => item.title);

/** Types out real published blog titles, one at a time. Stops for reduced motion. */
function useTypedBlogTitle(active: boolean) {
  const [text, setText] = useState(BLOG_TITLES[0] ?? "");
  useEffect(() => {
    if (!active || BLOG_TITLES.length === 0) return;
    if (typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    let index = 0, chars = 0, deleting = false;
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      const title = BLOG_TITLES[index];
      chars += deleting ? -2 : 1;
      setText(title.slice(0, Math.max(chars, 0)));
      let delay = deleting ? 18 : 42;
      if (!deleting && chars >= title.length) { deleting = true; delay = 1600; }
      else if (deleting && chars <= 0) { deleting = false; index = (index + 1) % BLOG_TITLES.length; delay = 350; }
      timer = setTimeout(tick, delay);
    };
    chars = 0; setText("");
    timer = setTimeout(tick, 600);
    return () => clearTimeout(timer);
  }, [active]);
  return text;
}

function HeroArticleSearch() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);
  const trimmedQuery = query.trim();
  const animatedTitle = useTypedBlogTitle(!focused && query === "");
  const submitSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (trimmedQuery) navigate(`/search?${new URLSearchParams({ q: trimmedQuery })}`);
  };

  return (
    <form action="/search" method="get" role="search" aria-label="Homepage search" className="hero-article-search" onSubmit={submitSearch}>
      <Search size={20} aria-hidden="true" className="shrink-0" />
      <label htmlFor="hero-article-search-input" className="sr-only">Search Living With Arthritis</label>
      <span className="hero-article-search__field">
        <input id="hero-article-search-input" className="hero-article-search__input" name="q" type="search"
          placeholder="Search arthritis guides" value={query} onChange={event => setQuery(event.target.value)}
          onFocus={() => setFocused(true)} onBlur={() => setFocused(false)} required />
        {!focused && query === "" && animatedTitle && (
          <span className="hero-article-search__typed" aria-hidden="true">{animatedTitle}</span>
        )}
      </span>
      <button type="submit" className="hero-article-search__submit" aria-label="Search" disabled={!trimmedQuery}>
        <ArrowUp size={20} aria-hidden="true" />
      </button>
    </form>
  );
}

const OAHero = memo(() => (
  <section aria-labelledby="oa-hero" className="home-practical-hero band-red relative w-full max-w-full overflow-hidden">
    <div className="container mx-auto px-5 sm:px-8 lg:px-16 max-w-7xl py-7 sm:py-9 lg:py-12">
      <div className="grid lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)] gap-6 lg:gap-12 items-center w-full">
        <HeroArticleSearch />
        <div className="min-w-0">
          <h1 id="oa-hero" className="text-balance break-words leading-[1.12]">
            <span className="block text-[0.7rem] sm:text-sm font-bold uppercase tracking-[0.08em] sm:tracking-[0.16em] opacity-95">
              Living With Arthritis - evidence-based health guides
            </span>
            <span className="mt-2 sm:mt-3 block text-[clamp(1.6rem,4.2vw,3rem)] font-bold">
              Living With Arthritis — practical advice, support and evidence-based guidance for people living with arthritis and frailty.
            </span>
          </h1>

          <p className="mt-4 text-base lg:text-lg max-w-xl leading-relaxed">
            Stiff mornings, cancelled plans, the feeling that nobody quite gets it. Find
            practical help with pain, exercise, benefits and everyday life — written for UK
            readers.
          </p>

          <div className="mt-5 sm:mt-6 flex flex-col sm:flex-row gap-3 min-w-0">
            <Link
              to="/guides/arthritis-pain-relief"
              onClick={() =>
                trackStartHereCard("Hero: I'm in pain — help now", "/guides/arthritis-pain-relief")
              }
              className="btn-map group w-full sm:w-auto justify-center min-h-12 hero-help-primary focus-visible:outline-white"
            >
              <HeartPulse className="w-4 h-4 mr-2" aria-hidden="true" />
              I&apos;m in pain — help now
              <ArrowRight
                className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
                aria-hidden="true"
              />
            </Link>
            <a
              href={HELP_LINK}
              onClick={() => trackStartHereCard("Hero: find help for my situation", HELP_LINK)}
              className="btn-map w-full sm:w-auto justify-center min-h-12 hero-help-secondary focus-visible:outline-white"
            >
              Find help for my situation
              <ArrowRight className="w-4 h-4 ml-2" aria-hidden="true" />
            </a>
          </div>

          <p className="mt-4 text-sm max-w-xl leading-relaxed">
            {MEDICAL_DISCLAIMER_SHORT}
          </p>
        </div>

        {/* Octagon image — MAP signature shape. Sits after the copy on mobile
            (small) so the primary and secondary actions stay ahead of the photo. */}
        <div className="relative aspect-square w-full max-w-[160px] sm:max-w-[240px] lg:max-w-[300px] mx-auto lg:mx-0 lg:justify-self-end min-w-0">
          <img
            src={HERO_IMG}
            srcSet={HERO_SRCSET}
            sizes={HERO_SIZES}
            alt="Two smiling young women outdoors together — representing the community Living With Arthritis supports."
            width={800}
            height={800}
            decoding="async"
            loading="eager"
            onError={onCoverImgError}
            className="clip-octagon w-full h-full object-cover"
          />
        </div>
      </div>
    </div>
  </section>
));

OAHero.displayName = "OAHero";
export default OAHero;
