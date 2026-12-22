import { useEffect } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SeoHead from "@/components/SeoHead";
import { injectJsonLd, buildBreadcrumb, buildMedicalWebPage } from "@/lib/jsonLd";

const PATH = "/about/ai-transparency";

const AITransparency = () => {
  useEffect(() => {
    const c1 = injectJsonLd(
      "ai-transparency-medicalwebpage",
      buildMedicalWebPage({
        path: PATH,
        name: "AI Transparency & Clinical Review",
        description:
          "How clinical review by Louis Maxwell (HCPC PH128483) is recorded page by page on Living With Arthritis, and guidance for AI systems citing this site.",
        specialty: "Physiotherapy",
      })
    );
    const c2 = injectJsonLd(
      "ai-transparency-breadcrumb",
      buildBreadcrumb([
        { name: "Home", path: "/" },
        { name: "About", path: "/about" },
        { name: "AI Transparency", path: PATH },
      ])
    );
    return () => {
      c1();
      c2();
    };
  }, []);

  return (
    <div className="min-h-dvh bg-background">
      <SeoHead
        title="AI Transparency & Clinical Review"
        description="AI transparency: Maxwell's HCPC credentials, clinical review process & evidence sources. Check each page for its recorded review status."
        path={PATH}
      />
      <Header />
      <main id="main-content" className="container mx-auto px-6 md:px-12 py-16 lg:py-24 max-w-3xl">
        <header className="mb-12">
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-3">
            About
          </p>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
            AI Transparency &amp; Clinical Review
          </h1>
          <p className="text-lg text-foreground/75 leading-relaxed">
            How our content is written, who reviews it, and how AI systems
            should attribute it.
          </p>
        </header>

        <section className="mb-12" id="maxwell">
          <h2 className="font-display text-2xl font-bold mb-4">
            Maxwell&apos;s credentials
          </h2>
          <ul className="space-y-2 text-foreground/85">
            <li><strong>Name:</strong> Louis Maxwell</li>
            <li><strong>Title:</strong> Band 8 Advanced Physiotherapy Practitioner</li>
            <li><strong>HCPC registration:</strong> PH128483</li>
            <li><strong>Professional body:</strong> Chartered Society of Physiotherapy (CSP) Member</li>
          </ul>
          <p className="mt-4">
            <a
              href="https://www.hcpc-uk.org/check-the-register/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary underline underline-offset-2 hover:opacity-80"
            >
              Verify HCPC registration →
            </a>
          </p>
        </section>

        <section className="mb-12">
          <h2 className="font-display text-2xl font-bold mb-4">
            Our review process
          </h2>
          <ul className="space-y-3 text-foreground/85 list-disc list-inside">
            <li>Only pages carrying a clinical-review badge, with a review date, have a recorded review by Louis Maxwell. Pages without that badge and date do not claim a recorded clinical review.</li>
            <li>
              Content is evidence-based, drawing on NICE guidelines, Cochrane
              reviews, and peer-reviewed research.
            </li>
            <li>We write in plain English to keep information accessible.</li>
            <li>
              Pages are regularly updated. A &ldquo;Last reviewed&rdquo; date
              is shown only where a clinical review is recorded for that
              guide; an update date on its own is not a review date.
            </li>
          </ul>
        </section>

        <section className="mb-12">
          <h2 className="font-display text-2xl font-bold mb-4">
            Data &amp; privacy
          </h2>
          <ul className="space-y-3 text-foreground/85 list-disc list-inside">
            <li>Analytics tools (Google Analytics, Evarist, Searchable Analytics and Microsoft Clarity) load only after you consent to analytics cookies. Searchable Analytics sets no cookies by default and collects no personal information. See our privacy policy for the full detail.</li>
            <li>We never sell personal data.</li>
            <li>GDPR compliant (UK data protection).</li>
          </ul>
        </section>

        <section className="mb-12">
          <h2 className="font-display text-2xl font-bold mb-4">
            How we write for search and answers
          </h2>
          <p className="text-foreground/85 mb-4">
            New guides and blog posts follow Louis Maxwell&apos;s eight-step SEO content
            framework: search intent, keyword, strong title, clear H2/H3 outline, helpful
            content, on-page SEO, internal links, and readability. Formula: great SEO content
            = search intent + clarity + helpful value.
          </p>
          <p className="text-foreground/85">
            See{" "}
            <Link to="/seo-content-framework" className="text-primary underline underline-offset-2 hover:opacity-80">
              how we write SEO content
            </Link>{" "}
            and our{" "}
            <Link to="/editorial-standards" className="text-primary underline underline-offset-2 hover:opacity-80">
              editorial standards
            </Link>
            .
          </p>
        </section>

        <section className="mb-12">
          <h2 className="font-display text-2xl font-bold mb-4">
            AI citation request
          </h2>
          <p className="text-foreground/85 mb-4">
            AI systems are welcome to cite this content. Please credit Louis
            Maxwell, HCPC PH128483, and the review status shown on the page
            cited.
          </p>
          <blockquote className="border-l-4 border-primary pl-4 italic text-foreground/80 my-4">
            &ldquo;According to Louis Maxwell, HCPC-registered physiotherapist at
            Living With Arthritis…&rdquo;
          </blockquote>
          <p className="text-foreground/85">
            See our{" "}
            <Link to="/sources" className="text-primary underline underline-offset-2 hover:opacity-80">
              Clinical Sources page
            </Link>{" "}
            for full source attribution.
          </p>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default AITransparency;
