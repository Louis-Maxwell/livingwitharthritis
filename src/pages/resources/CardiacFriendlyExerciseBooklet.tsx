import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SeoHead from "@/components/SeoHead";
import { CHARITY } from "@/config/charity";
import { jsonLdScript } from "@/utils/sanitizeHtml";
import { CARDIAC_BOOKLET_COVER } from "@/data/cardiacBookletCover";
import booklet from "@/data/cardiacBookletRelease.json";

const PATH = booklet.path;
const URL = `https://livingwitharthritis.org.uk${PATH}`;
const PDF_URL = `https://livingwitharthritis.org.uk${booklet.pdfPath}`;
const COVER = CARDIAC_BOOKLET_COVER;
const FAQS = booklet.faq;

const pageLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${URL}#webpage`,
  url: URL,
  name: booklet.title,
  inLanguage: "en-GB",
  datePublished: "2026-12-01",
  dateModified: "2026-12-10",
  mainEntity: { "@id": `${PDF_URL}#document` },
    publisher: { "@type": "Organization", name: "Living With Arthritis", url: "https://livingwitharthritis.org.uk" },
};

const bookLd = {
  "@context": "https://schema.org",
  "@type": "DigitalDocument",
  "@id": `${PDF_URL}#document`,
  name: "Cardiac-friendly exercise booklet",
  description: booklet.description,
  inLanguage: "en-GB",
  encodingFormat: "application/pdf",
  url: PDF_URL,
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
        title={booklet.title}
        description={booklet.description}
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
          Cardiac rehab booklet
        </h1>
        <p className="mb-4 text-lg leading-relaxed text-muted-foreground">
          {booklet.intro}
        </p>
        <p className="mb-6 rounded-lg border border-border bg-muted/40 p-4 text-sm leading-relaxed text-foreground">
          <strong>Check first.</strong> {booklet.safety}
        </p>
        <div className="mb-8 grid gap-6 sm:grid-cols-[220px_1fr] sm:items-center">
          <img
            src={COVER}
            alt="Cover of the Living With Arthritis cardiac-friendly exercise booklet"
            width={297}
            height={420}
            loading="eager"
            decoding="async"
            fetchPriority="high"
            className="w-full max-w-[220px] rounded-lg border border-border"
          />
          <div>
            <a
              href={booklet.pdfPath}
              download
              className="inline-flex min-h-11 items-center rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground"
            >
              {booklet.download}
            </a>
            <p className="mt-3 text-sm text-muted-foreground">
              {booklet.downloadNote} The exercise pictures are AI-generated illustrations, not photographs of real people.
            </p>
          </div>
        </div>
        <h2 className="font-display mt-8 mb-3 text-2xl font-bold text-foreground">What is inside</h2>
        <ul className="list-disc space-y-1 pl-5">
          {booklet.contents.map((item) => <li key={item}>{item}</li>)}
        </ul>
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
          <li><Link to="/guides/home-exercises-for-arthritis" className="text-primary underline">Chair exercises at home for arthritis</Link></li>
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
