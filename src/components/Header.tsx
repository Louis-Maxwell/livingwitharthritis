import HomeSupportStrip from "@/components/landing/HomeSupportStrip";
import { useState, useEffect, useRef, createContext, useContext, Suspense, type MouseEvent, type KeyboardEvent, type ReactNode } from "react";
import { lazyWithRetry } from "@/lib/chunkRecovery";
import { Button } from "@/components/ui/button";
import { Menu, X, Heart, BookOpen, BookMarked, ChevronDown, Stethoscope, Activity, Newspaper, HandHeart, ArrowRight, Utensils, MessageCircle, Dumbbell, Bone, ShieldCheck, HeartPulse, Sparkles, Globe, Search, ShoppingBag } from "lucide-react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { createPortal } from "react-dom";
import ThemeToggle from "@/components/ThemeToggle";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import SiteLogo from "@/components/SiteLogo";


const SHOP_URL = "https://shop.brandangels.co.uk/living-with-arthritis";

const ResourceLibraryDrawer = lazyWithRetry(() => import("@/components/ResourceLibraryDrawer"));
const SiteSearch = lazyWithRetry(() => import("@/components/SiteSearch"));
import { useExclusiveOverlay } from "@/hooks/useExclusiveOverlay";
import { GOFUNDME_URL } from "@/components/landing/homeJobs";


type SubItem = {
  label: string;
  desc: string;
  icon: React.ElementType;
  href: string;
  action?: () => void;
  color?: string;
};

type NavLink = {
  label: string;
  href: string;
  action?: () => void;
  subs?: SubItem[];
};

const SiteHeaderContext = createContext(false);

export function SiteHeaderLayout({ children }: { children: ReactNode }) {
  return (
    <SiteHeaderContext.Provider value={true}>
      <HeaderContent />
      {children}
    </SiteHeaderContext.Provider>
  );
}

const HeaderContent = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [resourceDrawerOpen, setResourceDrawerOpen] = useState(false);
  // Mount the drawer on first open, then keep it mounted so its close
  // animation can play.
  const [resourceDrawerMounted, setResourceDrawerMounted] = useState(false);
  useExclusiveOverlay("mobile-menu", mobileMenuOpen, () => setMobileMenuOpen(false));
  useEffect(() => {
    if (resourceDrawerOpen) setResourceDrawerMounted(true);
  }, [resourceDrawerOpen]);
  
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [activeHash, setActiveHash] = useState<string>("");

  /* Track which in-page #section is currently in view (for hash links). */
  useEffect(() => {
    if (pathname !== "/") {
      setActiveHash("");
      return;
    }
    const ids = ["conditions", "involved", "resources"];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveHash(`#${visible.target.id}`);
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] }
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);



  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setActiveDropdown(null);
    setMobileMenuOpen(false);
    setMobileSearchOpen(false);
    setResourceDrawerOpen(false);
  }, [pathname]);

  const navLinks: NavLink[] = [
    {
      label: "Guides",
      href: "/guides",
      action: () => navigate("/guides"),
      subs: [
        { label: "Guides hub", desc: "Start here: every topic", icon: BookOpen, href: "/guides", action: () => navigate("/guides"), color: "text-primary bg-primary/10" },
        { label: "All guides A–Z", desc: "Browse the full archive", icon: BookOpen, href: "/blog/archive", action: () => navigate("/blog/archive"), color: "text-primary bg-primary/10" },
        { label: "Pain & flares", desc: "Flare plans and pain relief", icon: BookOpen, href: "/blog/category/pain-flares", action: () => navigate("/blog/category/pain-flares"), color: "text-primary bg-primary/10" },
        { label: "Exercise & movement", desc: "Physio routines and walking", icon: BookOpen, href: "/blog/category/exercise", action: () => navigate("/blog/category/exercise"), color: "text-primary bg-primary/10" },
        { label: "Conditions", desc: "OA, RA, PsA, gout and more", icon: BookOpen, href: "/blog/category/conditions", action: () => navigate("/blog/category/conditions"), color: "text-primary bg-primary/10" },
        { label: "Diet & daily living", desc: "Food, aids and home", icon: BookOpen, href: "/blog/category/diet-lifestyle", action: () => navigate("/blog/category/diet-lifestyle"), color: "text-primary bg-primary/10" },
        { label: "Benefits, PIP & work", desc: "Claims and your rights", icon: BookOpen, href: "/blog/category/benefits-work", action: () => navigate("/blog/category/benefits-work"), color: "text-primary bg-primary/10" },
        { label: "Symptom & flare tracker", desc: "Free printable PDF", icon: BookOpen, href: "/resources/symptom-flare-tracker", action: () => navigate("/resources/symptom-flare-tracker"), color: "text-primary bg-primary/10" },
      ],
    },
    {
      label: "About Arthritis",
      href: "/conditions/arthritis",
      action: () => navigate("/conditions/arthritis"),
      subs: [
        { label: "Symptoms", desc: "Signs and when to seek help", icon: Activity, href: "/symptoms", color: "text-primary bg-primary/10" },
        { label: "What Is Arthritis?", desc: "Overview of 100+ types", icon: Stethoscope, href: "/conditions/arthritis", action: () => navigate("/conditions/arthritis"), color: "text-primary bg-primary/10" },
        { label: "Osteoarthritis", desc: "The most common form", icon: Bone, href: "/conditions/osteoarthritis", action: () => navigate("/conditions/osteoarthritis"), color: "text-primary bg-primary/10" },
        { label: "Rheumatoid Arthritis", desc: "Autoimmune joint inflammation", icon: HeartPulse, href: "/conditions/rheumatoid-arthritis", action: () => navigate("/conditions/rheumatoid-arthritis"), color: "text-primary bg-primary/10" },
        { label: "Psoriatic Arthritis", desc: "Joint pain with psoriasis", icon: ShieldCheck, href: "/conditions/psoriatic-arthritis", action: () => navigate("/conditions/psoriatic-arthritis"), color: "text-primary bg-primary/10" },
        { label: "Gout", desc: "Crystal arthritis — sudden, severe pain", icon: Stethoscope, href: "/conditions/gout", action: () => navigate("/conditions/gout"), color: "text-primary bg-primary/10" },
        { label: "Ankylosing Spondylitis", desc: "Spine & back arthritis", icon: Stethoscope, href: "/conditions/ankylosing-spondylitis", action: () => navigate("/conditions/ankylosing-spondylitis"), color: "text-primary bg-primary/10" },
        { label: "Juvenile Arthritis", desc: "Arthritis in children", icon: Stethoscope, href: "/conditions/juvenile-arthritis", action: () => navigate("/conditions/juvenile-arthritis"), color: "text-primary bg-primary/10" },
        { label: "Fibromyalgia", desc: "Widespread pain & fatigue", icon: Stethoscope, href: "/conditions/fibromyalgia", action: () => navigate("/conditions/fibromyalgia"), color: "text-primary bg-primary/10" },
        { label: "Lupus (SLE)", desc: "Autoimmune disease", icon: Stethoscope, href: "/conditions/lupus", action: () => navigate("/conditions/lupus"), color: "text-primary bg-primary/10" },
        { label: "Trust & Credibility", desc: "Our evidence, authors & governance", icon: ShieldCheck, href: "/trust", action: () => navigate("/trust"), color: "text-primary bg-primary/10" },
      ],
    },
    {
      label: "Managing Arthritis",
      href: "/living-with-arthritis",
      action: () => navigate("/living-with-arthritis"),
      subs: [
        { label: "Newly Diagnosed", desc: "Your step-by-step first weeks", icon: Sparkles, href: "/guides/newly-diagnosed", action: () => navigate("/guides/newly-diagnosed"), color: "text-primary bg-primary/10" },
        { label: "Treatments & Pain Relief", desc: "Treatment options and pain management", icon: HeartPulse, href: "/guides/arthritis-pain-relief", action: () => navigate("/guides/arthritis-pain-relief"), color: "text-primary bg-primary/10" },
        { label: "Exercise & Movement", desc: "Knee, hand, tai chi & more", icon: Dumbbell, href: "/exercises", action: () => navigate("/exercises"), color: "text-primary bg-primary/10" },
        { label: "Nutrition & Diet", desc: "Anti-inflammatory eating", icon: Utensils, href: "/guides/diet", action: () => navigate("/guides/diet"), color: "text-primary bg-primary/10" },
        { label: "Emotional Wellbeing", desc: "Mental health support", icon: Heart, href: "/arthritis-mental-health", action: () => navigate("/arthritis-mental-health"), color: "text-primary bg-primary/10" },
        { label: "Work & Career", desc: "Rights, adjustments, flare plans", icon: ShieldCheck, href: "/guides/work-with-arthritis", action: () => navigate("/guides/work-with-arthritis"), color: "text-primary bg-primary/10" },
        { label: "Travel Tips", desc: "Flying, insurance, Blue Badge", icon: Globe, href: "/guides/travel-with-arthritis", action: () => navigate("/guides/travel-with-arthritis"), color: "text-primary bg-primary/10" },
        { label: "Drug Guide", desc: "NSAIDs, DMARDs, biologics", icon: Stethoscope, href: "/treatments/drug-guide", action: () => navigate("/treatments/drug-guide"), color: "text-primary bg-primary/10" },
        { label: "Surgery Options", desc: "Joint replacement & alternatives", icon: Bone, href: "/treatments/surgery-options", action: () => navigate("/treatments/surgery-options"), color: "text-primary bg-primary/10" },
        { label: "Complementary Therapies", desc: "Acupuncture, supplements", icon: Sparkles, href: "/treatments/complementary-therapies", action: () => navigate("/treatments/complementary-therapies"), color: "text-primary bg-primary/10" },
        { label: "Symptom Checker", desc: "Match your symptoms to conditions", icon: Activity, href: "/symptom-checker", action: () => navigate("/symptom-checker"), color: "text-primary bg-primary/10" },
        { label: "Find a Specialist", desc: "Rheumatologists, physios, OTs", icon: Stethoscope, href: "/tools/find-specialist", action: () => navigate("/tools/find-specialist"), color: "text-primary bg-primary/10" },
        { label: "Treatment Access & Costs", desc: "UK healthcare, private, PIP, grants", icon: ShieldCheck, href: "/guides/insurance-coverage", action: () => navigate("/guides/insurance-coverage"), color: "text-primary bg-primary/10" },
      ],
    },
    {
      label: "Community & Support",
      href: "/community",
      action: () => navigate("/community"),
      subs: [
        { label: "Connect Groups", desc: "Free peer-support communities", icon: HandHeart, href: "/community/connect-groups", action: () => navigate("/community/connect-groups"), color: "text-primary bg-primary/10" },
        { label: "Helpline & Support", desc: "Talk to a real person", icon: MessageCircle, href: "/helpline", action: () => navigate("/helpline"), color: "text-primary bg-primary/10" },
        { label: "Events & Webinars", desc: "Free monthly online events", icon: Globe, href: "/events", action: () => navigate("/events"), color: "text-primary bg-primary/10" },
        { label: "Patient Stories", desc: "Lived experience from real people", icon: Heart, href: "/stories", action: () => navigate("/stories"), color: "text-primary bg-primary/10" },
        { label: "Guides Hub", desc: "PIP, exercise, diet & pain relief", icon: BookOpen, href: "/guides", action: () => navigate("/guides"), color: "text-primary bg-primary/10" },
        { label: "Resource Centre", desc: "Guides, tools, PIP, exercise & chat", icon: BookOpen, href: "/resource-centre", action: () => navigate("/resource-centre"), color: "text-primary bg-primary/10" },
        { label: "Monthly Magazine", desc: "Free NGO magazine to download", icon: BookMarked, href: "/magazine", action: () => navigate("/magazine"), color: "text-primary bg-primary/10" },
        { label: "Healthcare Professionals", desc: "Clinic pack & shareable patient pages", icon: Stethoscope, href: "/healthcare-professionals", action: () => navigate("/healthcare-professionals"), color: "text-primary bg-primary/10" },
        { label: "Search articles", desc: "Filter by topic and length", icon: Search, href: "/search", action: () => navigate("/search"), color: "text-primary bg-primary/10" },
        { label: "Blog & Library", desc: "100+ evidence-based articles", icon: BookOpen, href: "/blog", action: () => navigate("/blog"), color: "text-primary bg-primary/10" },
        { label: "Glossary A–Z", desc: "Plain-English arthritis terms", icon: BookOpen, href: "/glossary", action: () => navigate("/glossary"), color: "text-primary bg-primary/10" },
        { label: "Pets & Arthritis", desc: "Dogs, cats, horses & more", icon: HeartPulse, href: "/pets", action: () => navigate("/pets"), color: "text-primary bg-primary/10" },
      ],
    },
    {
      label: "Get Involved",
      href: "/ways-to-help",
      action: () => navigate("/ways-to-help"),
      subs: [
        { label: "Donate", desc: "Power free arthritis support", icon: Heart, href: GOFUNDME_URL, color: "text-primary bg-primary/10" },
        { label: "Volunteer", desc: "Flexible UK roles around lived experience", icon: HandHeart, href: "/volunteer", action: () => navigate("/volunteer"), color: "text-primary bg-primary/10" },
        { label: "Advocacy", desc: "Share your story, shape research", icon: ShieldCheck, href: "/advocacy", action: () => navigate("/advocacy"), color: "text-primary bg-primary/10" },
        { label: "Corporate Giving", desc: "Partner with us as an organisation", icon: Globe, href: "/corporate-giving", action: () => navigate("/corporate-giving"), color: "text-primary bg-primary/10" },
        { label: "Corporate Partnerships", desc: "Formal partnership programme", icon: Globe, href: "/corporate-partnerships", action: () => navigate("/corporate-partnerships"), color: "text-primary bg-primary/10" },
        { label: "Ways to Help", desc: "All the ways you can support us", icon: Heart, href: "/ways-to-help", action: () => navigate("/ways-to-help"), color: "text-primary bg-primary/10" },
      ],
    },
    {
      label: "Research",
      href: "/research",
      action: () => navigate("/research"),
      subs: [
        { label: "Our Research", desc: "Patient-priority studies", icon: BookOpen, href: "/research", action: () => navigate("/research"), color: "text-primary bg-primary/10" },
        { label: "Clinical Trials", desc: "Find UK trials you can join", icon: Stethoscope, href: "/research/clinical-trials", action: () => navigate("/research/clinical-trials"), color: "text-primary bg-primary/10" },
        { label: "Grant Opportunities", desc: "Seed funding for UK researchers", icon: Sparkles, href: "/research/grants", action: () => navigate("/research/grants"), color: "text-primary bg-primary/10" },
        { label: "AI Transparency", desc: "How we use AI responsibly", icon: ShieldCheck, href: "/about/ai-transparency", action: () => navigate("/about/ai-transparency"), color: "text-primary bg-primary/10" },
        { label: "Clinical Sources", desc: "Our evidence base", icon: BookOpen, href: "/sources", action: () => navigate("/sources"), color: "text-primary bg-primary/10" },
      ],
    },
    { label: "Resources", href: "#resources", action: () => setResourceDrawerOpen(true) },
    { label: "Shop", href: SHOP_URL },
  ];

  /* Exactly one top-level nav item shows active at a time. Dropdowns share
     destinations (e.g. "Guides Hub" lives under both Guides and Community &
     Support), so per-item matching highlighted several items on most pages.
     Score every item and let the single best match win: an exact route match
     beats a prefix match, a longer href beats a shorter one, and ties go to
     the earliest item in nav order. Everything else stays neutral. Dropdown
     membership and routes are unchanged. */
  // Computed inline each render: navLinks is a per-render literal anyway,
  // so memoizing would add hook-deps noise without saving work.
  const activeNavLabel = (() => {
    const score = (href: string): number => {
      if (!href) return 0;
      if (href.startsWith("#")) return activeHash === href ? 1 : 0;
      if (href === "/") return pathname === "/" ? 1 : 0;
      if (pathname === href) return 1000 + href.length;
      if (pathname.startsWith(`${href}/`)) return href.length;
      return 0;
    };
    let winner: string | null = null;
    let best = 0;
    for (const link of navLinks) {
      let s = score(link.href);
      for (const sub of link.subs ?? []) s = Math.max(s, score(sub.href));
      if (s > best) {
        best = s;
        winner = link.label;
      }
    }
    return winner;
  })();

  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  useEffect(() => {
    if (!activeDropdown) return;
    const closeOnScroll = () => setActiveDropdown(null);
    window.addEventListener("scroll", closeOnScroll, { passive: true });
    return () => window.removeEventListener("scroll", closeOnScroll);
  }, [activeDropdown]);

  useEffect(() => {
    if (!activeDropdown) return;
    const handleClick = (e: globalThis.MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target.closest('[data-nav-dropdown]')) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [activeDropdown]);

  const scrollToSection = (href: string) => {
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  const mobileNavItems = [
    { label: "Newly Diagnosed", icon: Sparkles, desc: "Your essential first steps guide", href: "/guides/newly-diagnosed", action: () => navigate("/guides/newly-diagnosed") },
    { label: "Self Help Tool", icon: Activity, desc: "Interactive joint exercise diagram", href: "/self-help", action: () => navigate("/self-help") },
    { label: "Exercises & Diet", icon: Dumbbell, desc: "Physio exercises & nutrition plans", href: "/exercises", action: () => navigate("/exercises") },
    { label: "Conditions", icon: HeartPulse, desc: "Types of arthritis and where to start", href: "/conditions/arthritis" },
    { label: "Symptoms", icon: Activity, desc: "Signs and when to seek help", href: "/symptoms" },
    { label: "Treatments", icon: Stethoscope, desc: "Pain relief and treatment options", href: "/guides/arthritis-pain-relief" },
    { label: "Living Well", icon: Heart, desc: "Practical support for daily life", href: "/living-with-arthritis" },
    { label: "Blog & Stories", icon: Newspaper, desc: "Practical guides and personal stories", href: "/blog", action: () => navigate("/blog") },
    { label: "Pets & Arthritis", icon: HeartPulse, desc: "Dogs, cats, horses & more", href: "/pets", action: () => navigate("/pets") },
    { label: "Glossary", icon: BookOpen, desc: "Plain-English arthritis A–Z", href: "/glossary", action: () => navigate("/glossary") },
    { label: "Trust & Credibility", icon: ShieldCheck, desc: "Evidence, authors & governance", href: "/trust", action: () => navigate("/trust") },
    { label: "Donate", icon: HandHeart, desc: "Support the charity", href: "/donate" },
    { label: "About Us", icon: ShieldCheck, desc: "Meet the charity", href: "/about" },
    { label: "Shop", icon: ShoppingBag, desc: "Living With Arthritis merchandise", href: SHOP_URL },
    { label: "Corporate Partnerships", icon: Globe, desc: "Formal partnership programme", href: "/corporate-partnerships", action: () => navigate("/corporate-partnerships") },
    { label: "Resource Centre", icon: BookOpen, desc: "Guides, tools, PIP, exercise & chat", href: "/resource-centre", action: () => navigate("/resource-centre") },
    { label: "Healthcare Professionals", icon: Stethoscope, desc: "Clinic pack & shareable pages", href: "/healthcare-professionals", action: () => navigate("/healthcare-professionals") },
    { label: "Resources", icon: BookOpen, desc: "Care pathways, benefits & guides", href: "#resources", action: () => setResourceDrawerOpen(true) },
  ];

  // Lock page scroll and trap focus inside the mobile nav while open
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const panel = document.querySelector<HTMLElement>("[data-mobile-nav-panel]");
    const focusableSelector =
      'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';
    const focusFirst = () => {
      const first = panel?.querySelector<HTMLElement>(focusableSelector);
      first?.focus();
    };
    const t = window.setTimeout(focusFirst, 0);

    const onKeyDown = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileMenuOpen(false);
        // Return focus to the control that opened the menu.
        window.setTimeout(() => menuButtonRef.current?.focus(), 0);
        return;
      }
      if (e.key !== "Tab" || !panel) return;
      const nodes = Array.from(panel.querySelectorAll<HTMLElement>(focusableSelector)).filter(
        (el) => !el.hasAttribute("disabled") && el.offsetParent !== null,
      );
      if (nodes.length === 0) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(t);
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileMenuOpen]);

  return (
    <>
      {/* Scrolls away with the page so the sticky bar stays short on phones. */}
      <aside aria-label="Clinical review information" className="w-full border-b border-primary/20 bg-accent text-foreground">
        <p className="container mx-auto max-w-7xl px-3 py-1.5 text-center text-[11px] leading-snug sm:px-6 sm:py-2 sm:text-sm sm:leading-relaxed">Clinical review status and review dates are shown on each guide. We update content when relevant evidence or guidance changes.</p>
      </aside>
      {pathname === "/" && <HomeSupportStrip />}
      {/* â”€â”€ STICKY WRAPPER — entire header block sticks together â”€â”€ */}
      <header
        role="banner"
        className="sticky top-0 z-50 [@media(max-height:480px)]:static no-print print:hidden"
      >


        {/* Logo Bar */}
        <div
          className={`transition-all duration-300 ${
            scrolled
              ? "bg-background/95 backdrop-blur-xl border-b border-border/30 shadow-sm"
              : "bg-background border-b border-border/15"
          }`}
        >
          <div className="container mx-auto px-4 sm:px-6 md:px-10 py-2.5 flex items-center justify-between gap-2 sm:gap-4">
            {/* Logo — stick figure mark + wordmark. The tagline sits OUTSIDE the
                button on purpose: visible text on a control must be part of its
                accessible name (WCAG 2.5.3 Label in Name), so the button carries
                only the logo and names itself from its own content. */}
            <div data-wg-notranslate="true" className="flex flex-col items-start leading-none shrink-0 select-none">
              <Link
                to="/"
                className="group inline-flex min-h-8 items-center select-none transition-opacity hover:opacity-80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
              >
                <span className="sr-only">Go to homepage: </span>
                <SiteLogo
                  variant="full"
                  markClassName="h-7 sm:h-8 md:h-10"
                  textClassName="text-[15px] sm:text-xl md:text-2xl"
                />
              </Link>
              <span aria-hidden="true" className="mt-1 ms-9 sm:ms-11 md:ms-[3.25rem] text-[8px] sm:text-[9px] md:text-[10px] font-bold tracking-[0.18em] uppercase text-primary">
                Motion is Lotion
              </span>
            </div>


            {/* Desktop: search + theme on right of logo */}
            <div className="hidden xl:flex items-center gap-2 flex-1 justify-end">
              <Suspense fallback={null}><SiteSearch /></Suspense>
              <LanguageSwitcher />
              <ThemeToggle />
            </div>

            {/* Mobile: search icon + hamburger */}
            <div className="flex items-center gap-1.5 xl:hidden min-w-0">
              {/* Language + theme move into the drawer on narrow phones so the
                  header row never overflows the viewport. */}
              <span className="hidden sm:flex items-center gap-1.5">
                <LanguageSwitcher />
                <ThemeToggle />
              </span>
              <Button
                variant="ghost"
                size="icon"
                className="hidden sm:inline-flex rounded-lg h-11 w-11 min-h-11 min-w-11 shrink-0"
                onClick={() => setMobileSearchOpen((v) => !v)}
                aria-label="Open search"
              >
                <Search size={18} aria-hidden="true" />
              </Button>

              <Button
                variant="ghost"
                size="icon"
                className="rounded-lg h-11 w-11 min-h-11 min-w-11 shrink-0 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                ref={menuButtonRef}
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-primary-nav"
              >
                {mobileMenuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
              </Button>
            </div>
          </div>

          {/* Mobile search bar — slides in below logo */}
          {mobileSearchOpen && (
            <div className="xl:hidden px-4 pb-3 border-t border-border/20 pt-3 bg-background/95 backdrop-blur-xl">
              <Suspense fallback={null}><SiteSearch /></Suspense>
            </div>
          )}
        </div>



        {/* Nav Bar */}
        <div
          className={`transition-all duration-300 ${
            scrolled
              ? "bg-background/95 backdrop-blur-xl shadow-md border-b border-border/30"
              : "bg-background border-b border-border/20"
          }`}
        >
          <div className="mx-auto px-6 md:px-10 max-w-[1400px]">
            {/* Desktop-only row: on phones it held nothing but a spacer and
                left a 46px blank band above every page's first section. */}
            <div className="hidden xl:flex justify-between items-center h-[46px]">

              {/* Desktop nav */}
              <nav className="hidden xl:flex items-center gap-0.5 mx-auto tracking-normal" aria-label="Main navigation">
                {navLinks.map((link) => {
                  const active = link.label === activeNavLabel;
                  const open = activeDropdown === link.label;
                  const isHash = link.href.startsWith("#");
                  const isExternal = /^https?:\/\//.test(link.href);
                  const topLevelHandlers = {
                    onClick: (e: MouseEvent) => {
                      if (link.subs) {
                        e.preventDefault();
                        setActiveDropdown(activeDropdown === link.label ? null : link.label);
                      } else {
                        if (link.action) {
                          e.preventDefault();
                          link.action();
                        } else if (!isExternal) {
                          scrollToSection(link.href);
                        }
                        setActiveDropdown(null);
                      }
                    },
                    onKeyDown: (e: KeyboardEvent) => {
                      if (e.key === "Escape" && activeDropdown === link.label) {
                        setActiveDropdown(null);
                      }
                    },
                    "aria-expanded": link.subs ? open : undefined,
                    "aria-haspopup": link.subs ? ("true" as const) : undefined,
                    "aria-current": active ? ("page" as const) : undefined,
                    className: `relative shrink-0 whitespace-nowrap px-1.5 2xl:px-3 py-1.5 text-[12px] 2xl:text-[13px] font-semibold rounded-lg transition-all duration-200 cursor-pointer flex items-center gap-1 ${
                      open
                        ? "text-primary bg-primary/5"
                        : active
                          ? "text-primary"
                          : "text-muted-foreground hover:text-foreground hover:bg-accent"
                    }`,
                  };
                  const topLevelContent = (
                    <>
                      {link.label}
                      {isExternal && <span className="sr-only"> (opens in a new tab)</span>}
                      {link.subs && <ChevronDown className={`w-3 h-3 transition-transform duration-200 ${open ? "rotate-180" : ""}`} aria-hidden="true" />}
                      {/* Magazine-style active indicator */}
                      <span
                        aria-hidden="true"
                        className={`pointer-events-none absolute left-3.5 right-3.5 -bottom-[7px] h-[2px] bg-primary rounded-full origin-center transition-transform duration-300 ease-out ${
                          active ? "scale-x-100" : "scale-x-0"
                        }`}
                      />
                    </>
                  );
                  return (
                  <div key={link.label} className="relative" data-nav-dropdown>
                    {/* A real <Link>/<a href> is required here (not a <button>) so
                        crawlers that parse hrefs — not just those that execute JS —
                        can discover every hub page linked from this mega-menu. A
                        <button onClick={navigate(...)}> has no href at all and is
                        invisible to link-discovery crawling regardless of JS
                        rendering support. Hash-only items (e.g. "Resources", which
                        opens a drawer, not a real route) stay buttons since there's
                        no destination URL to expose. */}
                    {isExternal ? (
                      <a href={link.href} target="_blank" rel="noopener noreferrer" {...topLevelHandlers}>{topLevelContent}</a>
                    ) : isHash ? (
                      <button {...topLevelHandlers}>{topLevelContent}</button>
                    ) : (
                      <Link to={link.href} {...topLevelHandlers}>{topLevelContent}</Link>
                    )}

                    {/* Rich sub-menu dropdown — always rendered in the DOM (not
                        conditionally mounted) so every link inside it is
                        crawlable even though it's only visually revealed on
                        hover/click. Visibility toggles via CSS, not JSX mount. */}
                    {link.subs && (
                      <div
                        className={`absolute top-full left-1/2 -translate-x-1/2 pt-3 z-[90] transition-all duration-200 ${
                          open ? "opacity-100 visible translate-y-0" : "opacity-0 invisible -translate-y-1 pointer-events-none"
                        }`}
                        role="menu"
                        aria-label={`${link.label} submenu`}
                        aria-hidden={!open}
                      >
                        <div className="relative bg-background border border-border/30 rounded-xl shadow-2xl shadow-primary/8 p-1.5 w-[min(340px,calc(100vw-1.5rem))] max-w-[calc(100vw-1.5rem)] max-h-[min(70vh,32rem)] overflow-y-auto overscroll-contain scrollbar-thin">
                          {/* Top notch */}
                          <div className="absolute -top-[6px] left-1/2 -translate-x-1/2 w-3 h-3 rotate-45 bg-background border-l border-t border-border/30" />
                          {link.subs.map((sub, idx) => {
                            const Icon = sub.icon;
                            const itemClass = `w-full text-left flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-accent/60 transition-all duration-150 cursor-pointer group/item ${idx > 0 ? "mt-0.5" : ""}`;
                            const itemBody = (
                              <>
                                <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-transform duration-200 group-hover/item:scale-110 ${sub.color || "text-primary bg-primary/10"}`}>
                                  <Icon className="w-4 h-4" />
                                </div>
                                <div className="flex-1 min-w-0">
                                  <span className="block text-[13px] font-semibold text-foreground group-hover/item:text-primary transition-colors">{sub.label}</span>
                                  <span className="block text-[11px] text-muted-foreground leading-snug">{sub.desc}</span>
                                </div>
                                <ArrowRight aria-hidden="true" className="w-3.5 h-3.5 text-muted-foreground opacity-0 group-hover/item:opacity-100 group-hover/item:text-primary transition-all duration-150 group-hover/item:translate-x-0.5 rtl:rotate-180 rtl:group-hover/item:-translate-x-0.5" />
                              </>
                            );
                            if (sub.href.startsWith("http")) {
                              return (
                                <a
                                  key={sub.label}
                                  href={sub.href}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  onClick={() => setActiveDropdown(null)}
                                  tabIndex={open ? 0 : -1}
                                  className={itemClass}
                                  role="menuitem"
                                >
                                  {itemBody}
                                  <span className="sr-only"> (opens in a new tab)</span>
                                </a>
                              );
                            }
                            return (
                              <Link
                                key={sub.label}
                                to={sub.href.startsWith("#") ? link.href : sub.href}
                                onClick={(e) => {
                                  setActiveDropdown(null);
                                  if (sub.href.startsWith("#")) {
                                    e.preventDefault();
                                    if (sub.action) sub.action();
                                    else scrollToSection(sub.href);
                                  } else if (sub.action) {
                                    e.preventDefault();
                                    sub.action();
                                  }
                                }}
                                tabIndex={open ? 0 : -1}
                                className={itemClass}
                                role="menuitem"
                              >
                                <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-transform duration-200 group-hover/item:scale-110 ${sub.color || "text-primary bg-primary/10"}`}>
                                  <Icon className="w-4 h-4" />
                                </div>
                                <div className="flex-1 min-w-0">
                                  <span className="block text-[13px] font-semibold text-foreground group-hover/item:text-primary transition-colors">{sub.label}</span>
                                  <span className="block text-[11px] text-muted-foreground leading-snug">{sub.desc}</span>
                                </div>
                                <ArrowRight aria-hidden="true" className="w-3.5 h-3.5 text-muted-foreground opacity-0 group-hover/item:opacity-100 group-hover/item:text-primary transition-all duration-150 group-hover/item:translate-x-0.5 rtl:rotate-180 rtl:group-hover/item:-translate-x-0.5" />
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                  );
                })}

                <a
                  href={GOFUNDME_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ms-2 inline-flex min-h-11 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-destructive px-3 2xl:px-4 text-[12px] font-bold text-destructive-foreground hover:bg-destructive/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                >
                  <Heart className="h-3.5 w-3.5" aria-hidden="true" />
                  Donate Now
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
                {/* Ways to Help */}
                <Link
                  to="/ways-to-help"
                  className="ms-2 inline-flex min-h-11 shrink-0 items-center gap-1 whitespace-nowrap text-[12px] font-semibold text-muted-foreground hover:text-primary underline-offset-4 hover:underline transition-colors duration-200"
                >
                  Ways to Help
                </Link>
                <Link to="/about" className="ms-2 inline-flex min-h-11 shrink-0 items-center whitespace-nowrap text-[12px] font-semibold hover:underline">About Us</Link>
              </nav>

            </div>
          </div>
        </div>
      </header>

      {/* Mobile menu — id ties to menu button aria-controls */}
      {/* Portalled to <body>: a transformed ancestor would otherwise make this
          "fixed" drawer page-tall, and it must sit above the bottom nav (z-80). */}
      {mobileMenuOpen && typeof document !== "undefined" && createPortal(
        <>
          <div
            className="fixed inset-0 bg-foreground/20 backdrop-blur-sm z-[85] xl:hidden animate-in fade-in duration-200"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
          <div className="fixed inset-y-0 end-0 w-[min(88%,24rem)] max-w-sm bg-background z-[90] xl:hidden shadow-2xl flex flex-col border-s border-border/30 animate-in slide-in-from-right rtl:slide-in-from-left duration-300 pt-[env(safe-area-inset-top,0px)] pb-[env(safe-area-inset-bottom,0px)]" id="mobile-primary-nav" role="dialog" aria-modal="true" aria-label="Navigation menu" data-mobile-nav-panel>
            <div className="flex items-center justify-between gap-2 px-4 py-4 sm:p-6 border-b border-border/20">
              <div className="flex min-w-0 items-center gap-2.5">
                <SiteLogo variant="mark" markClassName="h-8 w-auto" />
                <span className="text-lg font-extrabold text-primary max-[359px]:sr-only">Menu</span>
              </div>
              <div className="flex items-center gap-1.5">
                {/* On narrow phones these controls live here instead of the
                    header row, which would otherwise overflow the viewport. */}
                <span className="flex sm:hidden items-center gap-1.5">
                  <LanguageSwitcher />
                  <ThemeToggle />
                  <Button
                    variant="ghost"
                    size="icon"
                    className="rounded-lg h-11 w-11 min-h-11 min-w-11"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      setMobileSearchOpen(true);
                    }}
                    aria-label="Open search"
                  >
                    <Search size={18} aria-hidden="true" />
                  </Button>
                </span>
                <Button variant="ghost" size="icon" className="rounded-lg h-11 w-11 min-h-11 min-w-11" onClick={() => setMobileMenuOpen(false)} aria-label="Close menu">
                  <X size={18} />
                </Button>
              </div>

            </div>

            <nav className="flex-1 overflow-y-auto px-5 py-6 space-y-1" aria-label="Mobile navigation">
              {mobileNavItems.map((item, index) => {
                const Icon = item.icon;
                const active = item.href.startsWith("#")
                  ? activeHash === item.href && pathname === "/"
                  : item.href === "/"
                    ? pathname === "/"
                    : pathname === item.href || pathname.startsWith(`${item.href}/`);
                const isHashItem = item.href.startsWith("#");
                const isExternalItem = /^https?:\/\//.test(item.href);
                const commonProps = {
                  "aria-current": active ? ("page" as const) : undefined,
                  onClick: () => {
                    setMobileMenuOpen(false);
                    // Hash items (no real route) still need their own handler —
                    // either a custom action (e.g. opening the resource drawer)
                    // or a scroll-to-section fallback. Non-hash items are real
                    // <Link> elements now; every mobileNavItems action for those
                    // is just `() => navigate(item.href)`, redundant with what
                    // the Link's href already does, so it's intentionally not
                    // called here to avoid a double-navigation.
                    if (isHashItem) {
                      if (item.action) item.action();
                      else scrollToSection(item.href);
                    }
                  },
                  className: `relative flex items-center gap-3 w-full text-left px-4 py-4 text-[15px] font-semibold rounded-xl transition-all cursor-pointer group min-h-[56px] ${
                    active
                      ? "text-primary bg-primary/5 ring-1 ring-primary/15"
                      : "text-foreground hover:bg-accent active:bg-accent/80"
                  }`,
                  style: { animationDelay: `${index * 50}ms` },
                };
                const content = (
                  <>
                    {active && (
                      <span aria-hidden="true" className="absolute left-0 top-3 bottom-3 w-[3px] rounded-r bg-primary" />
                    )}
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 transition-colors ${active ? "bg-primary/15" : "bg-primary/8 group-hover:bg-primary/15"}`}>
                      <Icon className="w-[18px] h-[18px] text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className="block truncate">{item.label}{isExternalItem && <span className="sr-only"> (opens in a new tab)</span>}</span>
                      <span className="text-sm font-normal text-foreground leading-relaxed block">{item.desc}</span>
                    </div>
                  </>
                );
                return isExternalItem ? (
                  <a key={item.label} href={item.href} target="_blank" rel="noopener noreferrer" {...commonProps}>{content}</a>
                ) : isHashItem ? (
                  <button key={item.label} {...commonProps}>{content}</button>
                ) : (
                  <Link key={item.label} to={item.href} {...commonProps}>{content}</Link>
                );
              })}
            </nav>

            <div className="p-6 space-y-3 border-t border-border/20">
              <Button
                className="w-full btn-secondary-cta h-14 rounded-full text-sm font-bold tracking-wide"
                onClick={() => {
                  setMobileMenuOpen(false);
                  navigate("/chat");
                }}
              >
                <MessageCircle className="w-4 h-4 mr-2" />
                Start a chat
              </Button>
            </div>
          </div>
        </>,
        document.body,
      )}

      {resourceDrawerMounted && <Suspense fallback={null}><ResourceLibraryDrawer open={resourceDrawerOpen} onOpenChange={setResourceDrawerOpen} /></Suspense>}
    </>
  );
};

/** Older page templates can still render in isolation without duplicating the app header. */
export default function Header() {
  const insideSiteLayout = useContext(SiteHeaderContext);
  return insideSiteLayout ? null : <HeaderContent />;
}
