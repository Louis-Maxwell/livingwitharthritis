import { memo, useMemo, useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ClipboardCheck, Dumbbell, Stethoscope, Salad, HeartHandshake, Sparkles, X, ArrowRight } from "lucide-react";

type Action = {
  label: string;
  href: string;
  Icon: React.ComponentType<{ className?: string; "aria-hidden"?: boolean | "true" | "false" }>;
};

type StepConfig = {
  eyebrow: string;
  primary: Action;
  secondary?: Action;
};

// Hidden on these paths to avoid clutter on transactional/admin flows
const HIDDEN_PREFIXES = ["/donation-result", "/unsubscribe", "/chat"];

const titleCase = (s: string) =>
  s.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

function getStepConfig(pathname: string): StepConfig | null {
  // City + condition page: /arthritis-support/:city/:condition
  const cityCondition = pathname.match(/^\/arthritis-support\/([^/]+)\/([^/]+)\/?$/);
  if (cityCondition) {
    const [, city, condition] = cityCondition;
    return {
      eyebrow: `${titleCase(condition)} in ${titleCase(city)}`,
      primary: { label: "Check health service wait time", href: "/tools/waiting-time", Icon: Stethoscope },
      secondary: { label: "Symptom quiz", href: "/self-help", Icon: ClipboardCheck },
    };
  }

  // City page: /arthritis-support/:city
  const cityOnly = pathname.match(/^\/arthritis-support\/([^/]+)\/?$/);
  if (cityOnly) {
    return {
      eyebrow: `Help in ${titleCase(cityOnly[1])}`,
      primary: { label: "Find local healthcare help", href: "/arthritis-waiting-list-help", Icon: Stethoscope },
      secondary: { label: "Take symptom quiz", href: "/self-help", Icon: ClipboardCheck },
    };
  }

  // Condition pages
  if (pathname.startsWith("/conditions/")) {
    return {
      eyebrow: "Take the next step",
      primary: { label: "Try the symptom quiz", href: "/self-help", Icon: ClipboardCheck },
      secondary: { label: "Joint exercises", href: "/exercises", Icon: Dumbbell },
    };
  }

  // Exercise hub & joint pages
  if (pathname === "/exercises" || pathname.startsWith("/exercises/")) {
    return {
      eyebrow: "Build your routine",
      primary: { label: "Get exercise plan", href: "/self-help", Icon: ClipboardCheck },
      secondary: { label: "Anti-inflammatory diet", href: "/guides/diet", Icon: Salad },
    };
  }

  // Diet pages
  if (pathname === "/guides/diet" || pathname === "/guides/diet") {
    return {
      eyebrow: "Reduce inflammation",
      primary: { label: "Find local healthcare help", href: "/arthritis-waiting-list-help", Icon: Stethoscope },
      secondary: { label: "Symptom quiz", href: "/self-help", Icon: ClipboardCheck },
    };
  }

  // Blog posts use ContinueReadingBar (next article) — skip this overlay to avoid double sticky CTAs.
  if (pathname.startsWith("/blog/")) {
    return null;
  }

  if (pathname === "/blog") {
    return {
      eyebrow: "Where to next?",
      primary: { label: "Symptom quiz", href: "/self-help", Icon: ClipboardCheck },
      secondary: { label: "Joint exercises", href: "/exercises", Icon: Dumbbell },
    };
  }

  // the public health service pages
  if (pathname === "/arthritis-waiting-list-help" || pathname === "/tools/waiting-time") {
    return {
      eyebrow: "While you wait",
      primary: { label: "Try the symptom quiz", href: "/self-help", Icon: ClipboardCheck },
      secondary: { label: "Joint exercises", href: "/exercises", Icon: Dumbbell },
    };
  }

  // Self-help / health tools
  if (pathname === "/self-help" || pathname === "/health-tools") {
    return {
      eyebrow: "Keep going",
      primary: { label: "Joint exercises", href: "/exercises", Icon: Dumbbell },
      secondary: { label: "Local healthcare help", href: "/arthritis-waiting-list-help", Icon: Stethoscope },
    };
  }

  // Donate / ways to help
  if (pathname.startsWith("/donate") || pathname === "/ways-to-help") {
    return {
      eyebrow: "Support our mission",
      primary: { label: "Donate now", href: "https://www.gofundme.com/f/help-fund-critical-arthritis-research", Icon: HeartHandshake },
      secondary: { label: "Other ways to help", href: "/ways-to-help", Icon: Sparkles },
    };
  }

  // Pillar guides
  if (pathname.startsWith("/guides/")) {
    return {
      eyebrow: "Take action",
      primary: { label: "Symptom quiz", href: "/self-help", Icon: ClipboardCheck },
      secondary: { label: "Local healthcare help", href: "/arthritis-waiting-list-help", Icon: Stethoscope },
    };
  }

  // Home: no overlay. The homepage hero + visitor-job router already give
  // one primary next step, and a card pinned over the hero on first paint
  // hid the CTAs on phones (MobileBottomCTA takes over after scrolling).
  if (pathname === "/") {
    return null;
  }

  // Arthritis-support index
  if (pathname === "/arthritis-support") {
    return {
      eyebrow: "Get started in 30 seconds",
      primary: { label: "Take the symptom quiz", href: "/self-help", Icon: ClipboardCheck },
      secondary: { label: "Joint exercises", href: "/exercises", Icon: Dumbbell },
    };
  }

  // Sensible default for any other content page
  return {
    eyebrow: "Take the next step",
    primary: { label: "Symptom quiz", href: "/self-help", Icon: ClipboardCheck },
    secondary: { label: "Local healthcare help", href: "/arthritis-waiting-list-help", Icon: Stethoscope },
  };
}

const DISMISS_KEY = "nextStepBar:dismissedAt";
const DISMISS_HOURS = 12;

const MobileNextStepBar = memo(() => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(DISMISS_KEY);
      if (raw) {
        const ts = parseInt(raw, 10);
        if (Date.now() - ts < DISMISS_HOURS * 60 * 60 * 1000) {
          setDismissed(true);
          return;
        }
      }
      setDismissed(false);
    } catch {
      setDismissed(false);
    }
  }, [pathname]);

  const config = useMemo(() => getStepConfig(pathname), [pathname]);
  const hidden = HIDDEN_PREFIXES.some((p) => pathname.startsWith(p));

  if (hidden || !config || dismissed) return null;

  const handleDismiss = () => {
    try { localStorage.setItem(DISMISS_KEY, String(Date.now())); } catch { /* ignore */ }
    setDismissed(true);
  };

  const { primary, secondary, eyebrow } = config;

  return (
    <nav
      className="relative mx-auto w-full max-w-xl px-3 pt-4 lg:hidden"
      // Keep these actions in the document flow, above the fixed bottom nav
      // and help launcher, instead of masking the page's reading/link area.
      style={{ paddingBottom: "calc(68px + env(safe-area-inset-bottom, 0px) + 6rem)" }}
      aria-label="Suggested next step"
    >
      <div className="mb-2">
        <div className="rounded-2xl border border-border/40 bg-card/95 backdrop-blur-xl shadow-lg overflow-hidden">
          <div className="flex items-center justify-between px-3 pt-2">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground truncate">
              {eyebrow}
            </span>
            <button
              type="button"
              onClick={handleDismiss}
              aria-label="Dismiss"
              className="min-h-11 min-w-11 inline-flex items-center justify-center -mr-1 text-muted-foreground hover:text-foreground active:scale-95 transition"
            >
              <X aria-hidden="true" className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="flex flex-col items-stretch gap-2 px-2 pb-2 pt-1.5">
            {primary.href.startsWith("http") ? (
            <a
              href={primary.href}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full min-w-0 min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl bg-primary text-primary-foreground text-sm font-semibold px-3 active:scale-[0.98] transition"
            >
              <primary.Icon aria-hidden="true" className="w-4 h-4 shrink-0" />
              <span className="min-w-0 whitespace-normal break-words text-center">{primary.label}</span>
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            ) : (
            <button
              type="button"
              onClick={() => navigate(primary.href)}
              className="w-full min-w-0 min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl bg-primary text-primary-foreground text-sm font-semibold px-3 active:scale-[0.98] transition"
            >
              <primary.Icon aria-hidden="true" className="w-4 h-4 shrink-0" />
              <span className="min-w-0 whitespace-normal break-words text-center">{primary.label}</span>
              <ArrowRight aria-hidden="true" className="w-3.5 h-3.5 shrink-0 opacity-80" />
            </button>
            )}
            {secondary && (
              <button
                type="button"
                onClick={() => navigate(secondary.href)}
                className="w-full min-w-0 min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-xl bg-secondary text-secondary-foreground text-xs font-semibold px-2 active:scale-[0.98] transition"
              >
                <secondary.Icon aria-hidden="true" className="w-3.5 h-3.5 shrink-0" />
                <span className="min-w-0 whitespace-normal break-words text-center">{secondary.label}</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
});

MobileNextStepBar.displayName = "MobileNextStepBar";
export default MobileNextStepBar;
