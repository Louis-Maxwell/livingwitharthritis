import { ReactNode } from "react";

interface PageHeroProps {
  badge?: ReactNode;
  title: ReactNode;
  subtitle?: string;
  /** Optional answer-first content, directly after H1. */
  lead?: ReactNode;
  /** @deprecated Kept for backward compat — no longer used */
  gradient?: string;
  /** @deprecated Kept for backward compat — no longer used */
  pattern?: string;
  children?: ReactNode;
  /** Tighter padding and type — used by /blog. */
  compact?: boolean;
  /** Keep the blog masthead on the same white surface as the page in light mode. */
  whiteSurface?: boolean;
}

export default function PageHero({
  badge,
  title,
  subtitle,
  lead,
  children,
  compact = false,
  whiteSurface = false,
}: PageHeroProps) {
  return (
    <section className={`relative ${whiteSurface ? "bg-white dark:bg-background [.high-contrast_&]:!bg-background" : "bg-background"} overflow-x-hidden border-b border-border/15 ${compact ? "pt-6 pb-6 lg:pt-8 lg:pb-8" : "pt-10 pb-10 lg:pt-14 lg:pb-14"}`}>
      <div className={`absolute inset-0 bg-gradient-to-b from-primary/[0.015] via-transparent to-transparent pointer-events-none ${whiteSurface ? "hidden dark:block" : ""}`} />

      <div className="container mx-auto px-6 md:px-12 max-w-[1200px] relative z-10">
        {/* Above-fold: always visible (no opacity-0 / reveal hide — protects LCP text). */}
        <div>
          {badge && <div className={compact ? "mb-3" : "mb-5"}>{badge}</div>}

          <h1 style={{ lineHeight: 1.15 }} className={`font-display font-bold text-foreground tracking-[-0.025em] leading-[1.15] ${compact ? "text-[clamp(1.75rem,5vw,2.5rem)] md:text-[2.25rem] mb-3" : "text-[clamp(1.75rem,5vw,2.5rem)] sm:text-4xl md:text-[3.5rem] lg:text-[3.75rem] mb-4"}`}>
            {title}
          </h1>
          {lead}

          <div className="w-14 h-[2px] rounded-full bg-primary mb-5" />

          {subtitle && (
            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl leading-relaxed">{subtitle}</p>
          )}
        </div>

        {children && <div className={compact ? "mt-5" : "mt-8"}>{children}</div>}
      </div>
    </section>
  );
}
