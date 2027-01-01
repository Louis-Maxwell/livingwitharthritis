import { Helmet } from "react-helmet-async";
import { lazyWithRetry } from "@/lib/chunkRecovery";
import Header from "@/components/Header";
import { Suspense, useEffect, useState } from "react";
import { Link2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link, useLocation } from "react-router-dom";
import PageHero from "@/components/ui/PageHero";
import TableOfContents, { addHeadingIds } from "@/components/TableOfContents";
import PageSchema from "@/components/seo/PageSchema";
import GuideOnwardJourney from "@/components/guides/GuideOnwardJourney";
import ArticleHtmlWithNextStep from "@/components/ArticleHtmlWithNextStep";
import TopicClusterNav from "@/components/seo/TopicClusterNav";
import EducationalDisclaimerBox from "@/components/seo/EducationalDisclaimerBox";
import ArticleCitations from "@/components/blog/ArticleCitations";
import { CITATIONS_PAINKILLERS_NSAIDS } from "@/data/clinical/ukCitations";
import AeoEnhancement from "@/components/seo/AeoEnhancement";
import { sanitizeHtml } from "@/utils/sanitizeHtml";
import HealthInformationDisclaimer from "@/components/seo/HealthInformationDisclaimer";

const Footer = lazyWithRetry(() => import("@/components/Footer"));

const CONTENT = `
<h2 id="overview">Painkillers and NSAIDs for arthritis: an overview</h2>
<p>Painkillers are the most widely used treatments for arthritis in the UK — and the most widely misunderstood. The right medication, at the right dose, for the right length of time can transform daily life. The wrong one, used for too long, can cause stomach bleeding, kidney damage and avoidable cardiovascular events.</p>
<p>This guide covers the four main groups: <strong>topical NSAIDs</strong>, <strong>oral NSAIDs</strong>, <strong>paracetamol</strong>, and <strong>weak opioids</strong>. It follows NICE guidance (NG226 for osteoarthritis) and the British National Formulary recommendations used in UK clinical practice.</p>

<h2 id="first-line">Topical NSAID gels</h2>
<p>For knee osteoarthritis, NICE recommends offering a topical NSAID if medicine is needed. For hand osteoarthritis or osteoarthritis in other joints, a topical NSAID is an option to consider.</p>
<p>Diclofenac gel can cause fewer side effects than tablets because less medicine gets into your body, but side effects can still occur. Check with a pharmacist or prescriber before using an NSAID gel if you have kidney, heart or stomach problems, high blood pressure, or take other medicines.</p>
<p>To get the most from a topical NSAID:</p>
<ul>
<li>Follow the product leaflet for how much gel to apply and how often</li>
<li>Massage in as directed; wash hands after applying</li>
<li>Give topical treatment a fair trial (often around two weeks) unless your clinician advises otherwise</li>
<li>Do not apply to broken skin</li>
</ul>

<h2 id="oral-nsaids">Oral NSAIDs: ibuprofen, naproxen, diclofenac</h2>
<p>If topical NSAIDs and exercise have not controlled symptoms, your GP or rheumatology team may discuss an oral NSAID. Common UK options (see current BNF / SmPC — <strong>do not self-dose from this page</strong>) include:</p>
<ul>
<li><strong>Ibuprofen</strong> — short-acting; often used for short flares when a clinician or pharmacist confirms it is suitable.</li>
<li><strong>Naproxen</strong> — longer-acting; sometimes preferred for ongoing arthritis pain when cardiovascular and stomach risks are acceptable.</li>
<li><strong>Diclofenac</strong> — potent but higher cardiovascular risk in tablet form, so often used as a topical gel rather than oral tablets.</li>
</ul>
<p>All oral NSAIDs share risks: stomach ulcers and bleeding, kidney injury, raised blood pressure, fluid retention, and a small increase in heart attack and stroke risk. Risks rise with dose, age and duration. Exact dose and duration must come from your clinician or the product label — not from educational websites.</p>
<p>People who need an oral NSAID for more than a few weeks are often also prescribed a <strong>proton-pump inhibitor</strong> to protect the stomach — especially if over 65, with ulcer history, or on blood-thinners. Ask your GP or pharmacist what applies to you.</p>

<h2 id="naproxen" tabindex="-1" class="scroll-mt-28">Naproxen for arthritis: uses and safety</h2>
<p>Naproxen is an NSAID that can ease pain and inflammation in conditions including osteoarthritis, rheumatoid arthritis and gout. Whether it is suitable depends on your health and other medicines.</p>
<p>Follow your prescription or the product leaflet. Take it with or after food, using the lowest effective dose for the shortest time needed. Ask a pharmacist or prescriber about stomach protection.</p>
<p>Do not combine naproxen with ibuprofen or another NSAID. If you take prescribed aspirin, blood thinners or other regular medicines, ask your pharmacist before taking naproxen; do not stop prescribed medicines yourself.</p>
<p>Check first if you have had a stomach ulcer, have kidney, heart or liver problems, have reacted to NSAIDs, or are pregnant or breastfeeding. Seek urgent advice for suspected serious side effects, including black, tar-like stools or vomiting blood. Call 999 for difficulty breathing or swelling of the tongue or throat.</p>
<p>Read the <a href="https://www.nhs.uk/medicines/naproxen/">NHS naproxen information</a> and ask a pharmacist about your own circumstances.</p>

<h2 id="paracetamol">Paracetamol: useful but limited</h2>
<p>Paracetamol used to be the standard first-line painkiller for osteoarthritis. NICE downgraded it in 2022 after evidence reviews showed only modest benefit at best. It remains useful for:</p>
<ul>
<li>Short-term, mild pain</li>
<li>Topping up an NSAID at flare-ups</li>
<li>People who can't take NSAIDs (kidney disease, ulcer history, certain heart conditions)</li>
</ul>
<p>Adult labelled maximums are on the pack and in the BNF (commonly discussed as up to 4 g in 24 hours for healthy adults, with gaps between doses). Older adults, lower body weight and liver disease often need lower limits — follow the label and ask a pharmacist or GP; do not exceed labelled maximums.</p>

<h2 id="opioids">Codeine, tramadol and stronger opioids</h2>
<p>NICE no longer recommends routine opioid use for osteoarthritis. The benefits are small, and the risks — constipation, drowsiness, falls in older adults, dependence — are significant. Weak opioids (codeine, dihydrocodeine, tramadol) are reserved for short courses when:</p>
<ul>
<li>Other treatments have genuinely been tried and failed</li>
<li>A specific event (e.g. waiting for joint replacement) requires temporary cover</li>
<li>A clear plan to stop within weeks is agreed</li>
</ul>
<p>Strong opioids (morphine, oxycodone, fentanyl patches) have no routine place in arthritis care. If you have been on opioids for joint pain for more than a few months, a structured review with your GP or pain clinic is the right next step.</p>

<h2 id="who-should-not">Who should avoid which painkiller</h2>
<ul>
<li><strong>Kidney disease</strong> — avoid oral NSAIDs; topical NSAIDs and paracetamol are usually safer.</li>
<li><strong>Heart failure or recent heart attack</strong> — avoid oral NSAIDs (especially diclofenac).</li>
<li><strong>Stomach ulcer or bleeding history</strong> — avoid oral NSAIDs unless essential, always with a stomach-protector.</li>
<li><strong>Asthma triggered by aspirin or NSAIDs</strong> — avoid all NSAIDs.</li>
<li><strong>Liver disease</strong> — paracetamol dosing may need to be reduced; check with your prescriber or pharmacist before use.</li>
<li><strong>Pregnancy</strong> — avoid NSAIDs (especially after 20 weeks); paracetamol is usually preferred.</li>
<li><strong>Anticoagulants (warfarin, DOACs)</strong> — combining with NSAIDs significantly raises bleeding risk.</li>
</ul>

<h2 id="combining">Combining painkillers safely</h2>
<p>Combinations clinicians sometimes discuss (always check suitability for you):</p>
<ul>
<li><strong>Topical NSAID + paracetamol</strong> — often lower systemic risk than two oral NSAIDs</li>
<li><strong>Oral NSAID + paracetamol</strong> — different mechanisms; stay within labelled maxima</li>
<li><strong>Short-course weak opioid with a clear stop plan</strong> — only when a clinician recommends it</li>
</ul>
<p>Do not combine two oral NSAIDs (e.g. ibuprofen and naproxen) unless a clinician explicitly directs it — risks rise without clear extra benefit. Check with a pharmacist before adding any over-the-counter painkiller to prescribed medication.</p>

<h2 id="alternatives">What works alongside painkillers</h2>
<p>Painkillers are most effective when they enable the things that actually change arthritis over the long term:</p>
<ul>
<li><strong>Strengthening and aerobic exercise</strong> — the strongest evidence base for reducing arthritis pain</li>
<li><strong>Weight management</strong> — every 1 kg lost reduces force across the knee by about 4 kg with each step</li>
<li><strong>Heat, cold and pacing</strong> — simple, cheap and effective for daily flares</li>
<li><strong>Steroid injections</strong> — strategic short-term relief that enables rehabilitation (see our <a href="/guides/steroids-for-arthritis">steroids guide</a>)</li>
<li><strong>Disease-modifying drugs</strong> — for inflammatory arthritis, the foundation of long-term control</li>
</ul>

<h2 id="when-to-review">When to ask for a medication review</h2>
<ul>
<li>You've been on a daily NSAID for more than 3 months without a recent kidney and blood-pressure check</li>
<li>You're on an opioid for arthritis pain and haven't had a structured review</li>
<li>Your painkillers aren't working as well as they did</li>
<li>You're getting indigestion, black stools, or unusual bruising</li>
<li>You're stacking over-the-counter painkillers on top of prescribed ones</li>
</ul>

<h2 id="key-takeaways">Key takeaways</h2>
<ul>
<li>For knee osteoarthritis, NICE recommends offering a topical NSAID if medicine is needed. For hand osteoarthritis or osteoarthritis in other joints, consider whether a topical NSAID is suitable. Gels can still cause side effects.</li>
<li>Oral NSAIDs work but should be used at the lowest dose for the shortest time, almost always with a stomach-protector.</li>
<li>Paracetamol is helpful as a top-up or for people who can't take NSAIDs; it is no longer first-line.</li>
<li>Opioids have a very limited role in arthritis pain — short courses only, with a stop plan.</li>
<li>The right combination depends on your kidneys, your heart, your stomach and the rest of your medication list.</li>
<li>Painkillers buy time for the treatments that actually change arthritis: movement, strength, weight management and disease-modifying drugs.</li>
</ul>
`;

const NAPROXEN_SECTION_URL = "https://livingwitharthritis.org.uk/guides/painkillers-and-nsaids#naproxen";

function NaproxenSectionLink() {
  const [status, setStatus] = useState<"idle" | "copied" | "manual">("idle");
  async function copySectionLink() {
    try {
      await navigator.clipboard.writeText(NAPROXEN_SECTION_URL);
      setStatus("copied");
    } catch {
      setStatus("manual");
    }
  }
  return (
    <div className="not-prose mt-3 mb-5 print:hidden">
      <Button type="button" variant="outline" className="min-h-11" onClick={copySectionLink}>
        <Link2 className="mr-2 h-4 w-4" aria-hidden="true" />
        Copy section link
      </Button>
      <div role="status" className="mt-1 text-sm">
        {status === "copied" && "Section link copied."}
        {status === "manual" && "Copy this link manually:"}
      </div>
      {status === "manual" && (
        <input
          aria-label="Naproxen section link"
          className="mt-1 w-full rounded-md border border-input px-3 py-2 text-sm"
          onFocus={(event) => event.currentTarget.select()}
          readOnly
          value={NAPROXEN_SECTION_URL}
        />
      )}
    </div>
  );
}

export default function PainkillersNsaidsGuide() {
  const { hash } = useLocation();
  useEffect(() => {
    if (hash !== "#naproxen") return;
    const frame = requestAnimationFrame(() => {
      const heading = document.getElementById("naproxen");
      heading?.scrollIntoView({ block: "start", behavior: "auto" });
      heading?.focus({ preventScroll: true });
    });
    return () => cancelAnimationFrame(frame);
  }, [hash]);
  const html = addHeadingIds(CONTENT);
  return (
    <>
      <Helmet>
        <title>Painkillers & NSAIDs for Arthritis | UK Guide</title>
        <meta name="description" content="UK guide to painkillers and NSAIDs for arthritis: topical gels, ibuprofen, naproxen, paracetamol, codeine — what to use, avoid, and review." />
        <meta property="og:type" content="article" />
        <meta property="og:locale" content="en_GB" />
        <meta property="og:title" content="Painkillers & NSAIDs for Arthritis – UK Guide to Safer Pain Relief" />
        <meta property="og:description" content="Topical gels, oral NSAIDs, paracetamol and opioids for arthritis — what works, what to avoid, when to ask for a review." />
        <meta property="og:url" content="https://livingwitharthritis.org.uk/guides/painkillers-and-nsaids" />
        <meta property="og:site_name" content="Living With Arthritis" />
        <meta property="og:image" content="https://livingwitharthritis.org.uk/images/hero-walking-group-1600.webp" />
        <meta name="twitter:card" content="summary_large_image" />
      </Helmet>
      <PageSchema
        url="/guides/painkillers-and-nsaids"
        name="Painkillers & NSAIDs for Arthritis: UK Guide"
        description="Topical gels, oral NSAIDs, paracetamol and opioids for arthritis — what works, what to avoid, when to ask for a review."
        medical={{ condition: "Arthritis" }}
        speakableSelector=".speakable-intro"
        breadcrumbs={[
          { name: "Home", item: "/" },
          { name: "Guides", item: "/guides" },
          { name: "Painkillers & NSAIDs" },
        ]}
        lastReviewed="2026-09-15"
        idPrefix="nsaids-guide"
      />
      <Header />
      <main id="main-content" className="min-h-dvh bg-background">
        <PageHero
          title="Painkillers & NSAIDs for Arthritis"
          subtitle="Topical gels, oral NSAIDs, paracetamol and opioids — what works, what to avoid, and how to use them safely."
          badge="Pillar Guide"
        />
        <div className="container mx-auto px-5 md:px-10 max-w-3xl py-16">
          <AeoEnhancement route="/guides/painkillers-and-nsaids" injectSchema={false} hideReviewBadge />
          <p className="speakable-intro text-lg md:text-xl text-foreground/85 leading-relaxed mb-8">
            Painkillers and NSAIDs are among the most used arthritis treatments in the UK.
            This guide explains topical gels, oral NSAIDs, paracetamol and weak opioids —
            what NICE recommends, what to avoid long-term, and when to ask for a review.
            Educational information only; check with your GP or pharmacist before changing medicines.
          </p>
          <TableOfContents html={html} />
          <ArticleHtmlWithNextStep html={html} path="/guides/painkillers-and-nsaids" afterHeading={{ id: "naproxen", content: <NaproxenSectionLink /> }} className="prose prose-lg dark:prose-invert max-w-none prose-headings:font-display prose-headings:tracking-tight prose-a:text-primary" />
          <div className="mt-16 pt-8 border-t border-border/30">
            <h3 className="font-display font-bold text-lg mb-4">Continue Reading</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              <Link to="/blog/nsaids-and-arthritis-benefits-risks-and-safer-use" className="p-5 rounded-xl border border-border/30 bg-card hover:shadow-md transition-all hover:-translate-y-0.5">
                <p className="text-xs text-primary font-bold mb-1">Related Guide →</p>
                <p className="font-bold text-foreground">NSAIDs for Arthritis: Benefits, Risks and Safer Use</p>
              </Link>
              <Link to="/guides/steroids-for-arthritis" className="p-5 rounded-xl border border-border/30 bg-card hover:shadow-md transition-all hover:-translate-y-0.5">
                <p className="text-xs text-primary font-bold mb-1">Related Guide →</p>
                <p className="font-bold text-foreground">Steroids for Arthritis</p>
              </Link>
              <Link to="/guides/febuxostat-for-gout" className="p-5 rounded-xl border border-border/30 bg-card hover:shadow-md transition-all hover:-translate-y-0.5">
                <p className="text-xs text-primary font-bold mb-1">Medication Guide →</p>
                <p className="font-bold text-foreground">Febuxostat for Gout</p>
              </Link>
              <Link to="/guides/azathioprine-for-arthritis" className="p-5 rounded-xl border border-border/30 bg-card hover:shadow-md transition-all hover:-translate-y-0.5">
                <p className="text-xs text-primary font-bold mb-1">Medication Guide →</p>
                <p className="font-bold text-foreground">Azathioprine for Arthritis</p>
              </Link>
            </div>
          </div>
        </div>
      </main>
      <div className="container mx-auto px-5 md:px-10 max-w-3xl pb-8">
        <ArticleCitations citations={CITATIONS_PAINKILLERS_NSAIDS} />
        <EducationalDisclaimerBox lastReviewed="2026-09-15" />
        <HealthInformationDisclaimer />
        <TopicClusterNav path="/guides/painkillers-and-nsaids" />
      </div>
      <GuideOnwardJourney currentPath="/guides/painkillers-and-nsaids" />
      <Suspense fallback={null}><Footer /></Suspense>
    </>
  );
}

