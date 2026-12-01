import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SeoHead from "@/components/SeoHead";
import { CHARITY } from "@/config/charity";
import { jsonLdScript } from "@/utils/sanitizeHtml";
import { CARDIAC_BOOKLET_COVER } from "@/data/cardiacBookletCover";

const PATH = "/resources/cardiac-friendly-exercise-booklet";
const URL = `https://livingwitharthritis.org.uk${PATH}`;
const PDF_NAME = "lwa-cardiac-friendly-exercise-booklet.pdf";
const COVER = CARDIAC_BOOKLET_COVER;

async function downloadBooklet() {
  const [{ CARDIAC_BOOKLET_PDF_A }, { CARDIAC_BOOKLET_PDF_B }, { CARDIAC_BOOKLET_PDF_C }] = await Promise.all([
    import("@/data/cardiacBookletPdfA"),
    import("@/data/cardiacBookletPdfB"),
    import("@/data/cardiacBookletPdfC"),
  ]);
  const bin = atob(CARDIAC_BOOKLET_PDF_A + CARDIAC_BOOKLET_PDF_B + CARDIAC_BOOKLET_PDF_C);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i += 1) bytes[i] = bin.charCodeAt(i);
  const url = window.URL.createObjectURL(new Blob([bytes], { type: "application/pdf" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = PDF_NAME;
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => window.URL.revokeObjectURL(url), 10000);
}

const FAQS = [
  {
    q: "What is the cardiac-friendly exercise booklet?",
    a: "It is a free 25-page home exercise booklet from Living With Arthritis for people living with arthritis and a heart condition. It has a simple routine, a guide to how hard an activity should feel, and stretches and breathing, each shown with start and move photos.",
  },
  {
    q: "Do I need to check with my cardiac team before I start?",
    a: "Yes. If you have a heart condition, check with your cardiac team or GP before you begin or change your activity, and ask about any limits that apply to you, especially if you also have painful or swollen joints. The booklet does not replace advice from your own cardiac rehabilitation team, GP or physiotherapist.",
  },
  {
    q: "How hard should the exercises feel?",
    a: "The booklet aims for a moderate effort. Your breathing and heart rate should feel stronger and quicker than at rest, but you should still be able to talk in short sentences. It includes a rating scale to help you judge this.",
  },
  {
    q: "Is the booklet free?",
    a: "Yes. You can download it as a PDF and print it. You do not need to sign in.",
  },
];

const pageLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${URL}#webpage`,
  url: URL,
  name: "Cardiac-friendly exercise booklet (free PDF)",
  inLanguage: "en-GB",
  datePublished: "2026-12-01",
  dateModified: "2026-12-01",
    publisher: { "@type": "Organization", name: "Living With Arthritis", url: "https://livingwitharthritis.org.uk" },
};

const bookLd = {
  "@context": "https://schema.org",
  "@type": "DigitalDocument",
  "@id": `${URL}#booklet`,
  name: "Cardiac-friendly exercise booklet",
  description:
    "A free 25-page home exercise booklet for people living with arthritis and a heart condition, with start and move photos, stretches and breathing.",
  inLanguage: "en-GB",
  encodingFormat: "application/pdf",
  url: URL,
  publisher: { "@type": "Organization", name: "Living With Arthritis", url: "https://livingwitharthritis.org.uk" },
};

const crumbLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://livingwitharthritis.org.uk/" },
    { "@type": "ListItem", position: 2, name: "Resources", item: "https://livingwitharthritis.org.uk/resource-centre" },
    { "@type": "ListItem", position: 3, name: "Cardiac-friendly exercise booklet", item: URL },
  ],
};

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": `${URL}#faq`,
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function CardiacFriendlyExerciseBooklet() {
  return (
    <div className="min-h-dvh bg-background">
      <SeoHead
        title="Cardiac-friendly exercise booklet"
        description="Free cardiac-friendly exercise booklet for people with arthritis and a heart condition. Check with your cardiac team or GP first."
        path={PATH}
        type="article"
      />
      <Helmet>
        <script type="application/ld+json">{jsonLdScript(pageLd)}</script>
        <script type="application/ld+json">{jsonLdScript(bookLd)}</script>
        <script type="application/ld+json">{jsonLdScript(crumbLd)}</script>
        <script type="application/ld+json">{jsonLdScript(faqLd)}</script>
      </Helmet>
      <Header />
      <main id="main-content" className="container mx-auto max-w-3xl px-6 py-12 md:px-10 md:py-16">
        <p className="mb-3 text-xs uppercase tracking-[0.2em] text-muted-foreground">Resources · Free PDF</p>
        <h1 className="font-display mb-4 text-3xl font-extrabold text-foreground md:text-4xl">
          Cardiac-friendly exercise booklet
        </h1>
        <p className="mb-4 text-lg leading-relaxed text-muted-foreground">
          A free 25-page home exercise booklet for people living with arthritis and a heart condition.
          It gives you a gentle, joint-friendly routine, a guide to how hard an activity should feel, and
          stretches and breathing, with a start and move photo for every exercise.
        </p>
        <p className="mb-6 rounded-lg border border-border bg-muted/40 p-4 text-sm leading-relaxed text-foreground">
          <strong>Check first.</strong> If you have a heart condition, check with your cardiac team or GP before you
          begin or change your activity. This booklet is general information and does not replace advice from your own
          cardiac rehabilitation team, GP or physiotherapist.
        </p>
        <div className="mb-8 grid gap-6 sm:grid-cols-[220px_1fr] sm:items-center">
          <img
            src={COVER}
            alt="Cover of the Living With Arthritis cardiac-friendly exercise booklet, showing a couple stretching together"
            width={408}
            height={579}
            loading="eager"
            className="w-full max-w-[220px] rounded-lg border border-border"
          />
          <div>
            <button
              type="button"
              onClick={() => void downloadBooklet()}
              className="inline-flex min-h-11 items-center rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground"
            >
              Download the booklet (PDF)
            </button>
            <p className="mt-3 text-sm text-muted-foreground">
              About 270 KB. Free to print. No sign-in needed. The photos are AI-generated illustrations of the
              exercises, not photographs of real people.
            </p>
          </div>
        </div>
        <h2 className="font-display mt-8 mb-3 text-2xl font-bold text-foreground">What is inside</h2>
        <ul className="list-disc space-y-1 pl-5">
          <li>A before you start page, and why gentle movement helps</li>
          <li>How hard it should feel: aim for a moderate effort where you can still talk in short sentences</li>
          <li>Exercises for arms, legs and balance, each with a start and a move photo</li>
          <li>Stretches and seated belly breathing</li>
          <li>Space to write your name and date, and to keep a note of how you feel</li>
        </ul>
        <h2 className="font-display mt-8 mb-3 text-2xl font-bold text-foreground">Joint-friendly tips</h2>
        <p className="mb-3">
          Move gently and let your joints guide you. A little muscle tiredness is normal. Sharp or lasting joint pain is
          not, so ease off if it happens. If you feel unwell, stop and contact your GP or NHS 111. In an emergency, call 999.
        </p>
        <h2 className="font-display mt-8 mb-3 text-2xl font-bold text-foreground">Common questions</h2>
        <div className="space-y-4">
          {FAQS.map((f) => (
            <div key={f.q}>
              <h3 className="font-display text-lg font-semibold text-foreground">{f.q}</h3>
              <p className="mt-1 leading-relaxed text-muted-foreground">{f.a}</p>
            </div>
          ))}
        </div>
        <h2 className="font-display mt-8 mb-3 text-2xl font-bold text-foreground">Related help</h2>
        <ul className="list-disc space-y-1 pl-5">
          <li><Link to="/guides/home-exercises-for-arthritis" className="text-primary underline">Home exercises for arthritis</Link></li>
          <li><Link to="/exercises" className="text-primary underline">Exercise hub</Link></li>
          <li><Link to="/resources/flare-action-plan" className="text-primary underline">Flare-up action plan</Link></li>
          <li><Link to="/resource-centre" className="text-primary underline">Resource centre</Link></li>
        </ul>
        <p className="mt-8 text-xs text-muted-foreground">
          {CHARITY.shortName} · Registered charity {CHARITY.number}. Educational information, not a diagnosis or treatment plan.
        </p>
      </main>
      <Footer />
    </div>
  );
}
