import PetShareLink from "@/components/pets/PetShareLink";
import PetPhotoCredits from "@/components/pets/PetPhotoCredits";
import PageBreadcrumb from "@/components/ui/PageBreadcrumb";
import { useState } from "react";
import { Link } from "react-router-dom";
import { PawPrint, AlertTriangle } from "lucide-react";
import PET_ARTICLES from "@/data/pets-arthritis.generated";
import SeoHead from "@/components/SeoHead";
import FaqAccordion from "@/components/faq/FaqAccordion";

const HUB_FAQS = [
  {
    question: "What pets get arthritis?",
    answer:
      "Dogs, cats, horses, llamas, alpacas and rabbits all commonly develop arthritis, especially with age, excess weight or previous joint injury.",
  },
  {
    question: "Can I give my pet human painkillers?",
    answer:
      "Never. Paracetamol and ibuprofen are toxic to dogs and cats — paracetamol can be fatal to a cat in one dose. Only use medication prescribed by your vet.",
  },
];

/**
 * /pets — Pets & Arthritis Hub
 * Card grid of all pet arthritis articles with cover images and species filter.
 */
export default function PetsHub() {
  const species = ["All guides", ...Array.from(new Set(PET_ARTICLES.map((a) => a.species)))];
  const [filter, setFilter] = useState("All guides");
  const shown = filter === "All guides" ? PET_ARTICLES : PET_ARTICLES.filter((a) => a.species === filter);

  return (
    <>
      <SeoHead
        title="Pets & Arthritis Hub"
        description="Free UK guides to arthritis in dogs, cats, horses, llamas and alpacas — signs, vet treatments, weight, exercise and home adaptations."
        path="/pets"
      />

      <main id="main-content" className="bg-white">
        <PageBreadcrumb segments={[{ label: "Pets" }]} />
        {/* Hero */}
        <section className="border-y border-border bg-red-50 px-5 py-7 sm:px-6 md:py-10">
          <div className="mx-auto max-w-5xl">
            <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-red-200 bg-white text-red-800"><PawPrint className="h-5 w-5" aria-hidden="true" /></div>
            <h1 className="mb-2 text-3xl font-bold text-foreground md:text-5xl">Pets Get Arthritis Too</h1>
            <p className="max-w-2xl text-base leading-relaxed text-foreground md:text-lg">
              Around 80% of dogs over 8 and up to 90% of cats over 12 show arthritic changes.
              Practical, vet-aligned guides for dogs, cats, horses, llamas and alpacas.
            </p>
            <div className="mt-5 flex flex-wrap items-start gap-2">
              <a href="#pet-guides" className="inline-flex min-h-11 items-center rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">Browse pet guides</a>
              <PetShareLink path="/pets" title="Pets Get Arthritis Too" />
            </div>
          </div>
        </section>

        {/* Safety banner — shown site-wide on pet content */}
        <div className="bg-red-50 border-y border-red-200 px-6 py-3">
          <p className="max-w-5xl mx-auto text-sm text-red-800 flex items-start gap-2">
            <AlertTriangle className="w-4 h-4 mt-0.5 flex-shrink-0" aria-hidden="true" />
            <span>
              <strong>Never give pets human painkillers.</strong> Paracetamol and ibuprofen are
              toxic to dogs and cats — paracetamol can be fatal to a cat in a single dose. Always
              consult your vet.
            </span>
          </p>
        </div>

        {/* Species filter */}
        <section id="pet-guides" aria-labelledby="pet-guides-heading" className="mx-auto max-w-5xl scroll-mt-44 px-5 pt-7 sm:px-6 lg:scroll-mt-56">
          <h2 id="pet-guides-heading" className="mb-3 text-2xl font-bold">Pet arthritis guides</h2>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by species">
            {species.map((s) => (
              <button
                key={s}
                type="button"
                aria-pressed={filter === s}
                onClick={() => setFilter(s)}
                className={`min-h-11 rounded-full border px-4 py-2 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${
                  filter === s
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-white text-gray-700 border-gray-300 hover:border-primary"
                }`}
              >
                {s === "All pets" ? "General care" : s}
              </button>
            ))}
          </div>
          <p className="mt-3 text-sm text-muted-foreground" role="status">{shown.length} {shown.length === 1 ? "guide" : "guides"}</p>
          <div className="grid gap-5 pb-8 pt-4 md:grid-cols-2 md:gap-6">
            {shown.map((a) => (
              <article key={a.slug} className="flex min-w-0 flex-col overflow-hidden rounded-xl border bg-background shadow-sm">
                <Link to={`/pets/${a.slug}`} className="group block flex-1 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring">
                  <img
                    src={a.images[0].url}
                    style={{ objectPosition: a.species === "Llamas & Alpacas" ? "center top" : "center" }}
                    alt={a.images[0].alt}
                    width={a.images[0].width}
                    height={a.images[0].height}
                    loading="lazy"
                    decoding="async"
                    className="h-44 w-full object-cover md:h-52"
                  />
                  <div className="p-5">
                    <span className="text-xs font-bold uppercase tracking-wide text-primary">
                      {a.species}
                    </span>
                    <h3 className="mt-1 mb-2 text-xl font-bold group-hover:text-primary transition">
                      {a.title}
                    </h3>
                    <p className="text-sm text-gray-600 line-clamp-3">{a.summary}</p>
                    <span className="inline-block mt-3 text-primary font-semibold text-sm">
                      Read the guide →
                    </span>
                  </div>
                </Link>
                <div className="border-t border-border px-5 py-3">
                  <PetShareLink path={`/pets/${a.slug}`} title={a.title} card />
                </div>
              </article>
            ))}
          </div>
        </section>

        <div className="max-w-5xl mx-auto px-6 pb-10"><PetPhotoCredits images={shown.flatMap(article => article.images)} /></div>

        {/* FAQs — the same questions answered in this page's structured data */}
        <section className="max-w-5xl mx-auto px-6 pb-12">
          <h2 className="text-2xl font-bold mb-4">Frequently asked questions</h2>
          <FaqAccordion idPrefix="pets-hub-faq" items={HUB_FAQS} />
        </section>

        {/* Cross-link to human content — internal linking reduces bounce */}
        <section className="bg-gray-50 px-6 py-12">
          <div className="max-w-5xl mx-auto text-center">
            <h2 className="text-2xl font-bold mb-3">Living with arthritis yourself?</h2>
            <p className="text-gray-600 mb-6">
              Caring for an arthritic pet while managing your own joints is common — our human
              guides cover gentle exercise, pain relief and daily living aids.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link to="/exercises" className="px-5 py-2.5 rounded-lg bg-primary text-primary-foreground font-semibold hover:bg-secondary">
                Exercise Hub
              </Link>
              <Link to="/glossary" className="px-5 py-2.5 rounded-lg border border-gray-300 font-semibold hover:border-primary">
                Arthritis Glossary
              </Link>
              <Link to="/guides/heat-vs-cold-arthritis-pain" className="px-5 py-2.5 rounded-lg border border-gray-300 font-semibold hover:border-primary">
                Heat vs Cold Therapy
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
