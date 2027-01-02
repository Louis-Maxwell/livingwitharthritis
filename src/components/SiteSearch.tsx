import { useState, useMemo, useRef, useEffect, useCallback } from "react";
import { Search, X, ArrowRight, FileText, Dumbbell, Utensils, Sun, Stethoscope } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useNavigate, Link } from "react-router-dom";
import { trackSearch } from "@/lib/analytics";

interface SearchItem {
  label: string;
  href: string;
  category: string;
  icon: React.ElementType;
}

// Internal indexed item: pre-lowercased label for O(1)-per-compare matching.
interface IndexedItem extends SearchItem {
  l: string; // lowercase label, computed once
}

// Joint-exercise results are built from the same data that generates the
// /exercises/:slug routes (so a result can never point at a URL the router
// does not serve). That dataset is ~28 KB, so it is only fetched when the
// visitor opens search — not on every page load.
let catalogPromise: Promise<IndexedItem[]> | null = null;
function loadCatalogItems(): Promise<IndexedItem[]> {
  catalogPromise ??= import("@/lib/siteSearchCatalog").then(({ getSiteSearchCatalog }) => getSiteSearchCatalog().map(item => ({ label: item.title, href: item.href, category: item.topic, icon: FileText, l: [item.title, item.excerpt, ...(item.keywords || [])].join(" ").toLowerCase() })));
  return catalogPromise;
}

let jointItemsPromise: Promise<IndexedItem[]> | null = null;
function loadJointExerciseItems(): Promise<IndexedItem[]> {
  jointItemsPromise ??= import("@/data/exerciseJointMatrix").then(({ exerciseJointPages }) =>
    exerciseJointPages.map((page) => {
      const label = `${page.exercise} for ${page.joint} Arthritis`;
      return { label, l: label.toLowerCase(), href: `/exercises/${page.slug}`, category: "Joint Exercises", icon: Dumbbell };
    }),
  );
  return jointItemsPromise;
}

const headIndex: SearchItem[] = [
  { label: "Home", href: "/", category: "Pages", icon: FileText },
  { label: "About Us", href: "/about", category: "Pages", icon: FileText },
  { label: "Exercise Hub", href: "/exercises", category: "Pages", icon: Dumbbell },
  { label: "Diet & Nutrition Hub", href: "/guides/diet", category: "Pages", icon: Utensils },
  { label: "Self Help Tool", href: "/self-help", category: "Pages", icon: Dumbbell },
  { label: "Virtual Assistant", href: "/chat", category: "Pages", icon: FileText },
  { label: "Trust & Credibility", href: "/trust", category: "Pages", icon: FileText },
  { label: "Community Hub", href: "/community", category: "Pages", icon: FileText },
  { label: "Blog", href: "/blog", category: "Pages", icon: FileText },
  { label: "Health Tools", href: "/health-tools", category: "Pages", icon: Dumbbell },
  { label: "Osteoarthritis", href: "/conditions/osteoarthritis", category: "Conditions", icon: Stethoscope },
  { label: "Rheumatoid Arthritis", href: "/conditions/rheumatoid-arthritis", category: "Conditions", icon: Stethoscope },
  { label: "Psoriatic Arthritis", href: "/conditions/psoriatic-arthritis", category: "Conditions", icon: Stethoscope },
];

const tailIndex: SearchItem[] = [
  { label: "Best Diet for Joint Pain UK", href: "/blog/best-diet-for-joint-pain-uk", category: "Blog", icon: Utensils },
  { label: "Turmeric for Arthritis (UK)", href: "/blog/turmeric-for-arthritis", category: "Blog", icon: Utensils },
  { label: "Omega-3 & Fish Oil", href: "/blog/arthritis-and-omega-3-fish-oil", category: "Blog", icon: Utensils },
  { label: "Free Knee Exercises for Osteoarthritis UK", href: "/guides/knee-exercises-for-osteoarthritis", category: "Guides", icon: Dumbbell },
  { label: "Hand Exercises for Arthritis", href: "/blog/hand-exercises-for-arthritis", category: "Blog", icon: Dumbbell },
  { label: "Shoulder Arthritis Exercises UK", href: "/blog/shoulder-arthritis-exercises-uk", category: "Blog", icon: Dumbbell },
  { label: "Arthritis Exercises", href: "/blog/arthritis-exercises-uk-clinical", category: "Blog", icon: Dumbbell },
  { label: "Swimming for Arthritis (UK)", href: "/blog/swimming-for-arthritis", category: "Blog", icon: Dumbbell },
  { label: "Arthritis & Sleep Problems", href: "/blog/arthritis-and-sleep-problems", category: "Blog", icon: FileText },
  { label: "Arthritis & Mental Health", href: "/blog/arthritis-and-mental-health-uk", category: "Blog", icon: FileText },
  { label: "Natural Arthritis Pain Relief (UK)", href: "/blog/arthritis-pain-relief-natural", category: "Blog", icon: FileText },
  { label: "Anti-Inflammatory Herbs & Spices", href: "/blog/anti-inflammatory-herbs-spices-arthritis", category: "Blog", icon: Utensils },
  { label: "Gut Health & Arthritis", href: "/blog/gut-health-arthritis-connection", category: "Blog", icon: Utensils },
  { label: "Meal Planning for Arthritis (UK)", href: "/blog/arthritis-meal-planning-uk", category: "Blog", icon: Utensils },
  { label: "Arthritis Supplements UK", href: "/blog/best-supplements-arthritis-uk", category: "Blog", icon: FileText },
  { label: "Cold Weather & Joint Pain", href: "/blog/cold-weather-arthritis-uk-winter", category: "Blog", icon: FileText },
  { label: "Cycling for Arthritis (UK)", href: "/blog/arthritis-and-cycling-uk", category: "Blog", icon: Dumbbell },
  { label: "Tai Chi for Arthritis (UK)", href: "/blog/tai-chi-for-arthritis-uk", category: "Blog", icon: Dumbbell },
  { label: "Hydrotherapy for Arthritis (UK)", href: "/blog/hydrotherapy-arthritis-uk", category: "Blog", icon: Dumbbell },
  { label: "Morning Stretches", href: "/daily-tips/morning-stretches", category: "Tips", icon: Sun },
  { label: "Stay Hydrated", href: "/daily-tips/stay-hydrated", category: "Tips", icon: Sun },
  { label: "Anti-inflammatory Snacks", href: "/daily-tips/anti-inflammatory-snacks", category: "Tips", icon: Sun },
  { label: "Walk 20 Minutes", href: "/daily-tips/walk-20-minutes", category: "Tips", icon: Sun },
  { label: "Prioritise Sleep", href: "/daily-tips/prioritise-sleep", category: "Tips", icon: Sun },
  { label: "Pace Yourself", href: "/daily-tips/pace-yourself", category: "Tips", icon: Sun },
];

// Module-level: built once for the app lifetime, shared across mounts.
const toIndexed = (items: SearchItem[]): IndexedItem[] => items.map((it) => ({ ...it, l: it.label.toLowerCase() }));
const HEAD_INDEX = toIndexed(headIndex);
const TAIL_INDEX = toIndexed(tailIndex);
const MAX_RESULTS = 8;
const MIN_QUERY = 2;
const DEBOUNCE_MS = 120;

export default function SiteSearch() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [debounced, setDebounced] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const [catalogItems, setCatalogItems] = useState<IndexedItem[]>([]);
  const [jointItems, setJointItems] = useState<IndexedItem[]>([]);
  const searchIndex = useMemo(() => {
    const seen = new Set<string>();
    return [...catalogItems, ...HEAD_INDEX, ...jointItems, ...TAIL_INDEX].filter(item => {
      if (seen.has(item.href)) return false;
      seen.add(item.href); return true;
    });
  }, [catalogItems, jointItems]);

  // Fetch the joint-exercise dataset the first time search is used.
  useEffect(() => {
    if (!open && query.length === 0) return;
    let cancelled = false;
    Promise.allSettled([loadJointExerciseItems(), loadCatalogItems()])
      .then(([items, catalog]) => {
        if (!cancelled) {
          if (items.status === "fulfilled") setJointItems(items.value);
          if (catalog.status === "fulfilled") setCatalogItems(catalog.value);
        }
      })
      .catch(() => {
        // Search still works over the static index if the chunk fails.
      });
    return () => {
      cancelled = true;
    };
  }, [open, query.length]);

  // Debounce query → debounced. Avoids running the filter on every keystroke.
  useEffect(() => {
    if (query.length < MIN_QUERY) {
      setDebounced("");
      return;
    }
    const t = window.setTimeout(() => setDebounced(query), DEBOUNCE_MS);
    return () => window.clearTimeout(t);
  }, [query]);

  const results = useMemo(() => {
    if (debounced.length < MIN_QUERY) return [];
    const q = debounced.trim().toLowerCase();
    const words = q.split(/\s+/);
    const out: IndexedItem[] = [];
    // Manual loop with early exit at MAX_RESULTS — avoids allocating a full filtered array.
    for (let i = 0; i < searchIndex.length; i++) {
      if (words.every(word => searchIndex[i].l.includes(word))) {
        out.push(searchIndex[i]);
        if (out.length >= MAX_RESULTS) break;
      }
    }
    return out;
  }, [debounced, searchIndex]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  // Combined outside-click + keyboard handler. Only attached while open
  // (except the global Ctrl/Cmd+K opener), so idle cost is zero.
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === "Escape" && open) {
        setOpen(false);
        setQuery("");
      }
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const handleClick = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
        setQuery("");
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [open]);

  const goTo = useCallback(
    (href: string) => {
      // A suggestion click goes straight to the page and never reaches /search,
      // so it has to report itself or the search is invisible in analytics.
      // Only the result count is sent, never the typed term.
      trackSearch("", 1);
      setOpen(false);
      setQuery("");
      navigate(href);
    },
    [navigate]
  );

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        className="flex min-h-11 min-w-11 items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-border/50 bg-muted/30 text-muted-foreground hover:bg-muted/60 transition-colors text-xs"
        title="Search the site (Ctrl+K)"
      >
        <Search className="w-3.5 h-3.5" aria-hidden="true" />
        <span className="hidden sm:inline">Search</span>
        <span className="sr-only sm:hidden">Search the site</span>
        <kbd aria-hidden="true" className="hidden sm:inline text-[10px] bg-background/60 border border-border/40 px-1 py-0.5 rounded font-mono ml-1">⌘K</kbd>
      </button>
    );
  }

  return (
    <div ref={containerRef} className="relative w-full max-w-[420px]">
      <div className="flex w-full items-center gap-2 bg-background border border-primary/30 rounded-lg px-3 py-1.5 shadow-lg">
        <Search aria-hidden="true" className="w-4 h-4 text-muted-foreground shrink-0" />
        <Input
          ref={inputRef}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Search the site"
          placeholder="Search exercises, joints, articles..."
          className="min-w-0 flex-1 border-0 bg-transparent p-0 h-auto text-sm focus-visible:ring-0 focus-visible:ring-offset-0"
        />
        <button onClick={() => { setOpen(false); setQuery(""); }} className="grid min-h-11 min-w-11 shrink-0 place-items-center" aria-label="Close search">
          <X aria-hidden="true" className="w-4 h-4 text-muted-foreground hover:text-foreground" />
        </button>
      </div>

      <p className="sr-only" role="status" aria-live="polite" aria-atomic="true">
        {debounced.length >= MIN_QUERY
          ? results.length > 0
            ? `${results.length} search ${results.length === 1 ? "result" : "results"} for ${debounced}`
            : `No search results for ${debounced}`
          : ""}
      </p>

      {results.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-1.5 bg-background border border-border/60 rounded-xl shadow-xl z-50 overflow-hidden max-h-[360px] overflow-y-auto">
          {results.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.href}
                onClick={() => goTo(item.href)}
                className="w-full flex items-center gap-3 px-4 py-3 hover:bg-muted/50 transition-colors text-left border-b border-border/20"
              >
                <Icon aria-hidden="true" className="w-4 h-4 text-primary shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium leading-snug text-foreground break-words">{item.label}</p>
                  <p className="text-xs text-muted-foreground break-words">{item.category}</p>
                </div>
                <ArrowRight aria-hidden="true" className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
              </button>
            );
          })}
          <Link
            to={`/search?q=${encodeURIComponent(debounced || query)}`}
            className="flex min-h-11 items-center justify-center break-words px-4 py-2.5 text-center text-xs font-medium text-primary hover:bg-muted/40"
            onClick={() => setOpen(false)}
          >
            View all results for &ldquo;{debounced || query}&rdquo; on Search
          </Link>
        </div>
      )}

      {debounced.length >= MIN_QUERY && results.length === 0 && (
        <div className="absolute top-full left-0 right-0 mt-1.5 bg-background border border-border/60 rounded-xl shadow-xl z-50 p-4 text-center">
          <p className="text-sm text-muted-foreground">No results for "{debounced}" — sorry about that.</p>
          <p className="text-xs text-muted-foreground mt-1">Try a joint (knee, hip) or a gentler word like exercise, diet or PIP. We are still growing this library with you.</p>
          <Link
            to={`/search?q=${encodeURIComponent(debounced)}`}
            className="mt-2 inline-flex min-h-11 items-center px-2 text-xs font-medium text-primary underline underline-offset-2"
            onClick={() => setOpen(false)}
          >
            Open full search
          </Link>
        </div>
      )}
    </div>
  );
}
