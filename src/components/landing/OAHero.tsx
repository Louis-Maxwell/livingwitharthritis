import { memo } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, HeartPulse } from "lucide-react";
import { onCoverImgError } from "@/lib/coverFallback";
import { trackStartHereCard } from "@/lib/ga-events";
import { MEDICAL_DISCLAIMER_SHORT } from "@/lib/medicalDisclaimer";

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
const HERO_SIZES = "(min-width: 1024px) 380px, (min-width: 640px) 240px, 160px";

const OAHero = memo(() => (
  <section aria-labelledby="oa-hero" className="home-practical-hero band-red relative w-full max-w-full overflow-hidden">
    <div className="container mx-auto px-5 sm:px-8 lg:px-16 max-w-7xl py-7 sm:py-9 lg:py-12">
      <div className="grid lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)] gap-6 lg:gap-12 items-center w-full">
        <div className="min-w-0">
          <h1 id="oa-hero" className="text-balance break-words leading-[1.12]">
            <span className="block text-[0.7rem] sm:text-sm font-bold uppercase tracking-[0.08em] sm:tracking-[0.16em]">
              Registered Charity 1218461
            </span>
            <span className="mt-2 sm:mt-3 block text-[clamp(1.5rem,3.1vw,2.5rem)] font-bold">
              Living With Arthritis — practical advice, pain relief and support.
            </span>
          </h1>

          <p className="mt-4 text-base lg:text-lg max-w-xl leading-relaxed">
            Stiff mornings, cancelled plans, the feeling that nobody quite gets it. Find
            practical help with pain, exercise, benefits and everyday life — written for UK
            readers, including guidance where arthritis overlaps with frailty.
          </p>

          <div className="mt-5 sm:mt-6 flex flex-col sm:flex-row gap-3 min-w-0">
            <Link
              to="/guides/arthritis-pain-relief"
              onClick={() =>
                trackStartHereCard("Hero: I'm in pain — help now", "/guides/arthritis-pain-relief")
              }
              className="btn-map group w-full sm:w-auto justify-center min-h-12 hero-help-primary"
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
              className="btn-map w-full sm:w-auto justify-center min-h-12 hero-help-secondary"
            >
              Find help for my situation
              <ArrowRight className="w-4 h-4 ml-2" aria-hidden="true" />
            </a>
          </div>

        </div>

        {/* Octagon image — MAP signature shape. Sits after the copy on mobile
            (small) so the CTAs stay above the fold. */}
        <div className="relative aspect-square w-full max-w-[160px] sm:max-w-[240px] lg:max-w-[380px] mx-auto lg:mx-0 lg:justify-self-end min-w-0">
          <img
            src={HERO_IMG}
            srcSet={HERO_SRCSET}
            sizes={HERO_SIZES}
            alt="Two smiling young women outdoors together — representing the community Living With Arthritis supports."
            width={800}
            height={800}
            decoding="async"
            loading="eager"
            fetchPriority="low"
            onError={onCoverImgError}
            className="clip-octagon w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Safety note: shown in full, below the actions so they stay on the
          first screen. Mirrored in index.html's boot shell. */}
      <p className="hero-safety-note mt-6 lg:mt-8 border-t border-primary-foreground/40 pt-4 text-sm leading-relaxed">
        {MEDICAL_DISCLAIMER_SHORT}
      </p>
    </div>
  </section>
));

OAHero.displayName = "OAHero";
export default OAHero;
