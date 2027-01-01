import PublisherLine from "@/components/seo/PublisherLine";
import { useEffect } from "react";
import TECHNICAL from "@/data/priorityPageTechnical.json";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SeoHead from "@/components/SeoHead";
import EducationalDisclaimerBox from "@/components/seo/EducationalDisclaimerBox";
import TopicClusterNav from "@/components/seo/TopicClusterNav";
import { CONTACT_EMAILS, CONTACT_PHONE } from "@/config/contact";
import { CHARITY } from "@/config/charity";
import { sanitizeHtml } from "@/utils/sanitizeHtml";
import {
  PIP_DIARY_DESCRIPTION,
  PIP_DIARY_FAQS,
  PIP_DIARY_HTML_AFTER,
  PIP_DIARY_HTML_BEFORE,
  PIP_DIARY_META_TITLE,
  PIP_DIARY_QUICK_ANSWER,
} from "@/data/benefitsGuides/pipDiaryContent";

const PROSE =
  "prose prose-sm md:prose-base dark:prose-invert max-w-none prose-headings:font-display prose-a:text-primary prose-table:text-xs mb-10";

const PATH = "/resources/pip-evidence-diary";
const PRINT_UTM =
  "?utm_source=print-pip-diary&utm_medium=print&utm_campaign=month1-linkable&utm_content=pip-evidence-diary";

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const PROMPTS = [
  "Pain / stiffness (0–10)",
  "Preparing food",
  "Eating and drinking",
  "Medicines / injections",
  "Washing and bathing",
  "Using the toilet",
  "Dressing / undressing",
  "Moving around (distance, aid, rests)",
  "Going out / journeys",
  "Help needed from someone else",
  "Falls, near misses, dropped items",
];

export default function PipEvidenceDiary() {
  useEffect(() => {
    const id = "pip-diary-faq-jsonld";
    document.getElementById(id)?.remove();
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.id = id;
    script.text = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `https://livingwitharthritis.org.uk${PATH}#faq`,
      mainEntity: PIP_DIARY_FAQS.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    });
    document.head.appendChild(script);
    return () => document.getElementById(id)?.remove();
  }, []);

  return (
    <div className="min-h-dvh bg-background">
      <SeoHead
        title={PIP_DIARY_META_TITLE}
        description={PIP_DIARY_DESCRIPTION}
        type="article"
        keywords="pip evidence diary, pip diary template, pip diary arthritis, printable pip diary uk, pip evidence"
        path={PATH}
      />
      <Header />
      <main id="main-content" className="container mx-auto max-w-3xl px-6 py-12 md:px-10 md:py-16">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 print:hidden">
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Resources · Linkable asset</p>
          <button
            type="button"
            onClick={() => window.print()}
            className="min-h-11 rounded-full border border-border bg-background px-5 text-sm font-semibold hover:border-primary/40"
          >
            Print / save as PDF
          </button>
        </div>

        <h1 className="font-display mb-3 text-3xl font-extrabold text-foreground md:text-4xl">
          PIP evidence diary for arthritis: free templates
        </h1>
        <p className="speakable-intro mb-6 text-lg text-muted-foreground leading-relaxed">
          <strong>Quick answer:</strong> {PIP_DIARY_QUICK_ANSWER}
        </p>

        <p className="mb-3 text-sm text-foreground">Published by <Link to="/about" className="underline">Living With Arthritis</Link>. Contact <a href="mailto:info@livingwitharthritis.org.uk" className="underline">info@livingwitharthritis.org.uk</a> about corrections. A named original author and specialist welfare-rights review are not recorded for this resource.</p>
        <p className="mb-4 text-sm text-muted-foreground">{TECHNICAL[PATH].note}</p>
        <div className="mb-4"><PublisherLine /></div>
        <EducationalDisclaimerBox reviewStatus="pending" pendingText="A historical clinical self-review label was shown for 23 October 2026. It does not establish a specialist benefits review or approval of this technical update." />
        <TopicClusterNav path="/guides/benefits-pip" />

        <div className={PROSE} dangerouslySetInnerHTML={{ __html: sanitizeHtml(PIP_DIARY_HTML_BEFORE) }} />

        <section className="mb-10 rounded-xl border border-border/50 bg-muted/20 p-5" aria-labelledby="pip-diary-example">
          <h2 id="pip-diary-example" className="font-display mb-2 text-2xl font-bold">Worked example — review before you print</h2>
          <p className="mb-3 leading-relaxed text-foreground/80">This filled-in example shows the level of detail that helps. It is an illustration, not a real person&apos;s diary — write your own days honestly, including better days.</p>
          <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Example PIP diary entry">
            <table className="w-full min-w-[560px] border-collapse text-left text-sm">
              <thead><tr><th className="border border-border bg-muted/40 p-2">Activity</th><th className="border border-border bg-muted/40 p-2">Example entry (Tuesday)</th></tr></thead>
              <tbody>
                <tr><td className="border border-border p-2 font-medium">Pain / stiffness (0–10)</td><td className="border border-border p-2">7 on waking; hands stiff for about 90 minutes.</td></tr>
                <tr><td className="border border-border p-2 font-medium">Preparing food</td><td className="border border-border p-2">Could not open jars or lift the kettle safely; partner made breakfast. Used a perching stool to butter toast at lunch, took 15 minutes.</td></tr>
                <tr><td className="border border-border p-2 font-medium">Dressing / undressing</td><td className="border border-border p-2">Needed help with buttons and socks; wore slip-on shoes because laces were too painful.</td></tr>
                <tr><td className="border border-border p-2 font-medium">Moving around</td><td className="border border-border p-2">Walked about 40 metres to the car with a stick, rested twice; could not repeat it later that day.</td></tr>
                <tr><td className="border border-border p-2 font-medium">Help needed</td><td className="border border-border p-2">Partner helped morning and evening, about 45 minutes in total.</td></tr>
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-foreground/80"><strong>Review checklist before printing:</strong> dates on every page; good and bad days included; help, aids, rests and time taken noted; anything you could not do safely, repeatedly or in reasonable time written down.</p>
        </section>

        <div className="mb-10 overflow-x-auto print:overflow-visible" tabIndex={0} role="region" aria-label="PIP evidence diary table">
          <table className="w-full min-w-[640px] border-collapse text-left text-xs">
            <thead>
              <tr>
                <th className="border border-border bg-muted/40 p-2 font-semibold">Activity</th>
                {DAYS.map((d) => (
                  <th key={d} className="border border-border bg-muted/40 p-2 font-semibold">
                    {d}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {PROMPTS.map((p) => (
                <tr key={p} className="print:break-inside-avoid">
                  <td className="border border-border p-2 font-medium text-foreground">{p}</td>
                  {DAYS.map((d) => (
                    <td key={`${p}-${d}`} className="border border-border p-2 h-12">
                      &nbsp;
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className={PROSE} dangerouslySetInnerHTML={{ __html: sanitizeHtml(PIP_DIARY_HTML_AFTER) }} />

        <section className="mb-10 print:hidden" aria-labelledby="pip-diary-faq">
          <h2 id="pip-diary-faq" className="font-display mb-4 text-2xl font-bold">Frequently asked questions</h2>
          <div className="space-y-5">
            {PIP_DIARY_FAQS.map((f) => (
              <div key={f.question}>
                <h3 className="mb-1 font-semibold">{f.question}</h3>
                <p className="leading-relaxed text-foreground/80">{f.answer}</p>
              </div>
            ))}
          </div>
        </section>

        <nav aria-label="Related PIP help" className="mb-4 rounded-xl border border-border/50 bg-muted/20 p-4 text-sm text-foreground/80 print:hidden">
          <p className="font-semibold text-foreground m-0 mb-2">Next steps</p>
          <ul className="m-0 list-disc space-y-1 pl-5">
            <li>
              <Link to="/blog/pip-for-arthritis-uk" className="text-primary underline underline-offset-2">
                Can you get PIP for arthritis?
              </Link>
              {" — "}eligibility, points and rates. Separate from the claim steps.
            </li>
            <li>
              <Link to="/guides/benefits-pip" className="text-primary underline underline-offset-2">
                How to claim PIP for arthritis: step-by-step guide
              </Link>
              {" — "}the phone call, the form, the assessment and appeals
            </li>
            <li>
              <Link to="/about" className="text-primary underline underline-offset-2">
                About Living With Arthritis
              </Link>
              {" — "}who we are, charity 1218461, and how this diary is produced
            </li>
            <li>
              <a
                href="https://www.gov.uk/pip"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary underline underline-offset-2"
              >
                GOV.UK Personal Independence Payment
              </a>
              {" — "}official rules and claim routes
            </li>
            <li>
              <Link to="/guides/benefits-pip" className="text-primary underline underline-offset-2">
                Benefits &amp; PIP hub
              </Link>
              {" — "}related finances and work links
            </li>
          </ul>
        </nav>
        <p className="text-xs text-muted-foreground">
          {CHARITY.shortName} · Charity {CHARITY.number} · {CONTACT_PHONE} · {CONTACT_EMAILS.info}
          <span className="print-only">
            {" "}
            · livingwitharthritis.org.uk{PATH}
            {PRINT_UTM}
          </span>
        </p>
      </main>
      <Footer />
    </div>
  );
}
