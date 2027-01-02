import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SeoHead from "@/components/SeoHead";
import PageHero from "@/components/ui/PageHero";
import { CHARITY } from "@/config/charity";
import MedicalDisclaimerStrip from "@/components/MedicalDisclaimerStrip";

const PATH = "/resource-centre";

const GROUPS = [
  {
    title: "Guides & starting points",
    links: [
      { title: "Guides hub", href: "/guides" },
      { title: "Newly diagnosed", href: "/guides/newly-diagnosed" },
      { title: "Pain relief guide", href: "/guides/arthritis-pain-relief" },
      { title: "Can you get PIP for arthritis?", href: "/blog/pip-for-arthritis-uk" },
      { title: "Benefits & PIP guide", href: "/guides/benefits-pip" },
    ],
  },
  {
    title: "Exercise & diet",
    links: [
      { title: "Exercise hub", href: "/exercises" },
      { title: "Diet hub", href: "/guides/diet" },
      { title: "Mediterranean diet for arthritis", href: "/diet/mediterranean-diet-for-arthritis" },
      { title: "Self-help tool", href: "/self-help" },
    ],
  },
  {
    title: "Tools & chat",
    links: [
      { title: "Symptom checker", href: "/symptom-checker" },
      { title: "Health tools", href: "/health-tools" },
      { title: "Educational chatbot", href: "/chat" },
      { title: "Waiting-list help", href: "/arthritis-waiting-list-help" },
    ],
  },
  {
    title: "Reading & downloads",
    links: [
      { title: "Blog library", href: "/blog" },
      { title: "Flare action plan", href: "/resources/flare-action-plan" },
      { title: "PIP evidence diary", href: "/resources/pip-evidence-diary" },
      { title: "Clinic pack (HCP)", href: "/resources/clinic-pack" },
      { title: "External resource directory", href: "/resources-directory" },
    ],
  },
] as const;

/**
 * Thin Resource Centre aggregator — existing routes only (P1-08).
 */
export default function ResourceCentre() {
  return (
    <div className="min-h-dvh bg-background">
      <SeoHead
        title="Resource Centre"
        description="One place for Living With Arthritis guides, exercise and diet hubs, PIP help, tools and chatbot — free educational resources. Charity 1218461."
        path={PATH}
      />
      <Header />
      <main id="main-content" role="main" tabIndex={-1} className="outline-none">
        <div className="container mx-auto max-w-5xl px-6 md:px-10 pt-4">
          <MedicalDisclaimerStrip variant="short" />
        </div>
        <PageHero
          badge="Resource Centre"
          title="Find guides, tools and downloads in one place"
          subtitle={`Browse existing Living With Arthritis resources — educational information only, reviewed for UK readers. Registered charity ${CHARITY.number}.`}
        >
          <div className="flex flex-wrap gap-3">
            <Link
              to="/healthcare-professionals"
              className="inline-flex min-h-11 items-center rounded-full border border-border bg-background px-5 text-sm font-semibold hover:border-primary/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              Healthcare professionals hub
            </Link>
            <Link
              to="/guides/newly-diagnosed"
              className="inline-flex min-h-11 items-center rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              Newly diagnosed guide
            </Link>
          </div>
        </PageHero>

        <div className="container mx-auto max-w-5xl px-6 md:px-10 pb-16 space-y-10">
          <section aria-labelledby="illustrated-printables-title" className="rounded-2xl border border-border/40 bg-card p-5 md:p-7">
            <h2 id="illustrated-printables-title" className="font-display text-xl md:text-2xl font-bold text-foreground">Illustrated printables</h2>
            <p className="mt-3 text-muted-foreground">Free two-page PDFs to read, print or keep on your phone. General information, not a personal exercise or treatment plan.</p>
            <ul className="mt-5 grid gap-4 sm:grid-cols-2">
              <li><a href="/resources/chair-exercise-guide.pdf" download className="block rounded-lg border border-border/40 px-4 py-4 font-semibold underline underline-offset-4 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">Chair exercise guide (PDF, 2 pages)</a><p className="mt-2 text-sm text-muted-foreground">Illustrated seated movements, chair setup and advice on when to stop or ask for help. Follow your own healthcare team's restrictions.</p></li>
              <li><a href="/resources/joint-friendly-eating-checklist.pdf" download className="block rounded-lg border border-border/40 px-4 py-4 font-semibold underline underline-offset-4 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">Joint-friendly eating checklist (PDF, 2 pages)</a><p className="mt-2 text-sm text-muted-foreground">A balanced-food shopping checklist with space for your own choices. No food or supplement is a cure for arthritis.</p></li>
            </ul>
          </section>
          <section aria-labelledby="pdf-guides-title" className="rounded-2xl border border-border/40 bg-card p-5 md:p-7">
            <h2 id="pdf-guides-title" className="font-display text-xl md:text-2xl font-bold text-foreground">Longer PDF guides</h2>
            <p className="mt-3 text-muted-foreground">Free guides to read, print or keep on your phone. General information, not personal medical advice.</p>
            <ul className="mt-5 grid gap-4 sm:grid-cols-2">
              <li>
                <a href="/downloads/gentle-hand-exercises.pdf" download className="block rounded-lg border border-border/40 px-4 py-4 font-semibold underline underline-offset-4 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">Gentle hand exercises booklet (PDF, 12 pages)</a>
                <p className="mt-2 text-sm text-muted-foreground">An illustrated booklet for adults with hand osteoarthritis.</p>
                <a href="/guides/hand-exercises-arthritis#gentle-hand-exercises-video" className="mt-1 inline-flex min-h-11 items-center text-sm font-semibold text-primary underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">Watch the narrated booklet video</a>
              </li>
              <li><Link to="/resources/cardiac-friendly-exercise-booklet" className="block rounded-lg border border-border/40 px-4 py-4 font-semibold underline underline-offset-4 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">Cardiac rehab booklet (PDF, 16 pages)</Link><p className="mt-2 text-sm text-muted-foreground">An illustrated exercise booklet for people living with arthritis and a heart condition.</p></li>
              <li><a href="/downloads/arthritis-health-guides-where-to-start.pdf" download className="block rounded-lg border border-border/40 px-4 py-4 font-semibold underline underline-offset-4 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">Arthritis health guides: where to start (PDF, 6 pages)</a><p className="mt-2 text-sm text-muted-foreground">A beginner-friendly overview of arthritis types, symptoms, diagnosis, treatment options, exercise and everyday support.</p></li>
              <li><a href="/downloads/blood-pressure-tablets-dizziness-falls-arthritis.pdf" download className="block rounded-lg border border-border/40 px-4 py-4 font-semibold underline underline-offset-4 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">Blood pressure tablets, dizziness and falls with arthritis (PDF, 6 pages)</a><p className="mt-2 text-sm text-muted-foreground">General information on possible medicine effects, balance and fall prevention. Never stop prescribed tablets without speaking to your GP or pharmacist.</p></li>
              <li><a href="/downloads/neck-osteoarthritis-frailty-balance-looking-down.pdf" download className="block rounded-lg border border-border/40 px-4 py-4 font-semibold underline underline-offset-4 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">Neck osteoarthritis, frailty and balance when looking down (PDF, 7 pages)</a><p className="mt-2 text-sm text-muted-foreground">What neck osteoarthritis is, why balance can feel different when looking down, warning signs and when to get assessed.</p></li>
              <li><a href="/downloads/knee-replacement-frail-rehabilitation-at-home.pdf" download className="block rounded-lg border border-border/40 px-4 py-4 font-semibold underline underline-offset-4 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">After knee replacement when you are frail: rehabilitation at home (PDF, 11 pages)</a><p className="mt-2 text-sm text-muted-foreground">General guidance for older adults, families and carers. Follow the plan from your surgeon and physiotherapist.</p></li>
              <li><a href="/downloads/gp-home-visit-arthritis-frailty.pdf" download className="block rounded-lg border border-border/40 px-4 py-4 font-semibold underline underline-offset-4 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">Asking for a GP home visit when arthritis and frailty keep you indoors (PDF, 10 pages)</a><p className="mt-2 text-sm text-muted-foreground">How to explain your situation to the practice and what to expect. Whether a visit is arranged is a clinical decision.</p></li>
              <li><a href="/downloads/pmr-steroid-tapering-frailty-muscle-weakness.pdf" download className="block rounded-lg border border-border/40 px-4 py-4 font-semibold underline underline-offset-4 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">PMR, steroid tapering, frailty and muscle weakness (PDF, 9 pages)</a><p className="mt-2 text-sm text-muted-foreground">General information for older adults, families and carers. Never reduce or stop steroid tablets without guidance from your prescribing clinician.</p></li>
              <li><a href="/downloads/grandparenting-with-arthritis-and-frailty.pdf" download className="block rounded-lg border border-border/40 px-4 py-4 font-semibold underline underline-offset-4 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">Grandparenting with arthritis and frailty (PDF, 10 pages)</a><p className="mt-2 text-sm text-muted-foreground">Practical ways to enjoy time with grandchildren while protecting your joints, strength and energy.</p></li>
              <li><a href="/downloads/thumb-base-osteoarthritis-frailty-daily-grip.pdf" download className="block rounded-lg border border-border/40 px-4 py-4 font-semibold underline underline-offset-4 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">Thumb base osteoarthritis, frailty and daily grip (PDF, 9 pages)</a><p className="mt-2 text-sm text-muted-foreground">How thumb base osteoarthritis can affect grip and everyday tasks, with practical ideas for joint protection and support.</p></li>
              <li><a href="/downloads/hand-therapy-rheumatoid-arthritis-frailty.pdf" download className="block rounded-lg border border-border/40 px-4 py-4 font-semibold underline underline-offset-4 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">Hand therapy for rheumatoid arthritis and frailty (PDF, 9 pages)</a><p className="mt-2 text-sm text-muted-foreground">What hand therapy can involve and how it may support hand function and everyday independence.</p></li>
              <li><a href="/downloads/seated-volunteering-arthritis-frailty.pdf" download className="block rounded-lg border border-border/40 px-4 py-4 font-semibold underline underline-offset-4 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">Seated volunteering with arthritis and frailty (PDF, 9 pages)</a><p className="mt-2 text-sm text-muted-foreground">Seated, flexible and home-based ways to stay involved, with notes on managing energy.</p></li>
              <li><a href="/downloads/remote-gp-apps-online-access-arthritis-frailty.pdf" download className="block rounded-lg border border-border/40 px-4 py-4 font-semibold underline underline-offset-4 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">Remote GP apps and online access with arthritis and frailty (PDF, 9 pages)</a><p className="mt-2 text-sm text-muted-foreground">A practical guide to the NHS App, online consultations, video appointments and carer support.</p></li>
              <li><a href="/downloads/community-strength-classes-frailty-osteoarthritis.pdf" download className="block rounded-lg border border-border/40 px-4 py-4 font-semibold underline underline-offset-4 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">Community strength classes for frailty and osteoarthritis (PDF, 9 pages)</a><p className="mt-2 text-sm text-muted-foreground">What to expect from community strength and balance classes and how to find one. Speak to your GP if you are unsure.</p></li>
              <li><a href="/downloads/jaw-arthritis-frailty-softer-meals.pdf" download className="block rounded-lg border border-border/40 px-4 py-4 font-semibold underline underline-offset-4 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">Jaw arthritis, frailty and softer meals (PDF, 8 pages)</a><p className="mt-2 text-sm text-muted-foreground">Easier chewing, nourishing food ideas and mealtime support. Seek professional advice for swallowing difficulties.</p></li>
              <li><a href="/downloads/accessible-short-breaks-arthritis-frailty.pdf" download className="block rounded-lg border border-border/40 px-4 py-4 font-semibold underline underline-offset-4 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">Accessible short breaks with arthritis and frailty (PDF, 8 pages)</a><p className="mt-2 text-sm text-muted-foreground">Planning accommodation, transport, rest, packing and carer support for a short break.</p></li>
              <li><a href="/downloads/podiatry-foot-care-arthritis-frailty.pdf" download className="block rounded-lg border border-border/40 px-4 py-4 font-semibold underline underline-offset-4 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">Podiatry and foot care with arthritis and frailty (PDF, 8 pages)</a><p className="mt-2 text-sm text-muted-foreground">Foot health, podiatry support, footwear and everyday foot care.</p></li>
              <li><a href="/downloads/orthotics-insoles-arthritis-frailty.pdf" download className="block rounded-lg border border-border/40 px-4 py-4 font-semibold underline underline-offset-4 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">Orthotics and insoles for arthritis and frailty (PDF, 8 pages)</a><p className="mt-2 text-sm text-muted-foreground">Types of insoles, assessment and fitting, and what older adults and carers should watch for.</p></li>
              <li><a href="/downloads/shoulder-osteoarthritis-frailty-washing-dressing.pdf" download className="block rounded-lg border border-border/40 px-4 py-4 font-semibold underline underline-offset-4 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">Shoulder osteoarthritis and frailty: washing and dressing (PDF, 11 pages)</a><p className="mt-2 text-sm text-muted-foreground">Practical ways to make washing and dressing safer, easier and more comfortable.</p></li>
            </ul>
          </section>
          <section aria-labelledby="article-pdfs-title">
            <h2 id="article-pdfs-title" className="font-display text-xl md:text-2xl font-bold text-foreground">Article guides to download</h2>
            <p className="mt-3 text-muted-foreground">PDF versions of popular articles. General information, not personal medical advice.</p>
            <ul className="mt-5 grid gap-4 sm:grid-cols-2">
              <li><a href="/downloads/knee-arthritis-exercises-what-to-do-and-avoid.pdf" download className="block rounded-lg border border-border/40 px-4 py-4 font-semibold underline underline-offset-4 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">Knee arthritis exercises: what to do and what to avoid (PDF, 6 pages)</a></li>
              <li><a href="/downloads/best-exercises-for-arthritis-safe-movements.pdf" download className="block rounded-lg border border-border/40 px-4 py-4 font-semibold underline underline-offset-4 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">Best exercises for arthritis: safe movements for painful joints (PDF, 6 pages)</a></li>
              <li><a href="/downloads/walking-with-arthritis-good-or-bad-for-joint-pain.pdf" download className="block rounded-lg border border-border/40 px-4 py-4 font-semibold underline underline-offset-4 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">Walking with arthritis: is it good or bad for joint pain? (PDF, 8 pages)</a></li>
              <li><a href="/downloads/arthritis-in-the-hands-symptoms-exercises-daily-tips.pdf" download className="block rounded-lg border border-border/40 px-4 py-4 font-semibold underline underline-offset-4 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">Arthritis in the hands: symptoms, exercises and daily tips (PDF, 10 pages)</a></li>
              <li><a href="/downloads/arthritis-pain-management-what-helps-day-to-day.pdf" download className="block rounded-lg border border-border/40 px-4 py-4 font-semibold underline underline-offset-4 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">Arthritis pain management: what actually helps day to day? (PDF, 6 pages)</a></li>
              <li><a href="/downloads/arthritis-in-the-knees-symptoms-treatment-self-care.pdf" download className="block rounded-lg border border-border/40 px-4 py-4 font-semibold underline underline-offset-4 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">Arthritis in the knees: symptoms, treatment and self-care (PDF, 10 pages)</a></li>
              <li><a href="/downloads/foods-to-avoid-with-arthritis.pdf" download className="block rounded-lg border border-border/40 px-4 py-4 font-semibold underline underline-offset-4 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">Foods to avoid with arthritis: a practical guide (PDF, 7 pages)</a></li>
              <li><a href="/downloads/morning-stiffness-with-arthritis-why-it-happens.pdf" download className="block rounded-lg border border-border/40 px-4 py-4 font-semibold underline underline-offset-4 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">Morning stiffness with arthritis: why it happens and what helps (PDF, 11 pages)</a></li>
              <li><a href="/downloads/early-signs-of-arthritis-when-joint-pain-should-not-be-ignored.pdf" download className="block rounded-lg border border-border/40 px-4 py-4 font-semibold underline underline-offset-4 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">Early signs of arthritis: when joint pain should not be ignored (PDF, 6 pages)</a></li>
              <li><a href="/downloads/exercise-with-arthritis-without-making-pain-worse.pdf" download className="block rounded-lg border border-border/40 px-4 py-4 font-semibold underline underline-offset-4 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">How to exercise with arthritis without making pain worse (PDF, 10 pages)</a></li>
              <li><a href="/downloads/osteoarthritis-vs-rheumatoid-arthritis-difference.pdf" download className="block rounded-lg border border-border/40 px-4 py-4 font-semibold underline underline-offset-4 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">Osteoarthritis vs rheumatoid arthritis: what is the difference? (PDF, 6 pages)</a></li>
              <li><a href="/downloads/manage-arthritis-flare-ups-at-home.pdf" download className="block rounded-lg border border-border/40 px-4 py-4 font-semibold underline underline-offset-4 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">How to manage arthritis flare-ups at home (PDF, 6 pages)</a></li>
              <li><a href="/downloads/what-causes-arthritis-pain-to-get-worse.pdf" download className="block rounded-lg border border-border/40 px-4 py-4 font-semibold underline underline-offset-4 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">What causes arthritis pain to get worse? (PDF, 7 pages)</a></li>
              <li><a href="/downloads/best-anti-inflammatory-foods-for-arthritis.pdf" download className="block rounded-lg border border-border/40 px-4 py-4 font-semibold underline underline-offset-4 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">Best anti-inflammatory foods for arthritis: what should you eat? (PDF, 7 pages)</a></li>
              <li><a href="/downloads/can-physiotherapy-help-arthritis.pdf" download className="block rounded-lg border border-border/40 px-4 py-4 font-semibold underline underline-offset-4 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">Can physiotherapy help arthritis? A patient guide (PDF, 8 pages)</a></li>
              <li><a href="/downloads/arthritis-in-the-hips-pain-relief-exercises-mobility.pdf" download className="block rounded-lg border border-border/40 px-4 py-4 font-semibold underline underline-offset-4 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">Arthritis in the hips: pain relief, exercises and mobility tips (PDF, 12 pages)</a></li>
            </ul>
          </section>
          {GROUPS.map((group) => {
            const headingId = `rc-${group.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
            return (
            <section key={group.title} aria-labelledby={headingId}>
              <h2
                id={headingId}
                className="font-display text-xl md:text-2xl font-bold text-foreground mb-4"
              >
                {group.title}
              </h2>
              <ul className="grid sm:grid-cols-2 gap-2">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      to={link.href}
                      className="block rounded-lg border border-border/40 bg-card px-4 py-3 text-sm font-semibold text-foreground hover:border-primary/50 hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                    >
                      {link.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          );
          })}
        </div>
      </main>
      <Footer />
    </div>
  );
}
