import { useEffect, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import SeoHead from '@/components/SeoHead';
import SocialShareButtons from '@/components/SocialShareButtons';
import { injectJsonLd } from '@/lib/jsonLd';
import copy from '@/data/arthritisTreatmentApproved.json';
import { CONTACT_PHONE, CONTACT_PHONE_TEL, HELPLINE_HOURS_SHORT } from '@/config/contact';
import ReviewBlock from '@/components/ReviewBlock';

// Renders the approved copy's lightweight markup: **bold** and
// [label](/internal-path) / [label](https://external) links. The same JSON
// feeds the static HTML injection in scripts/inject-canonicals.mjs, so the
// React page and the first HTML response carry identical wording.
function renderInline(text: string): ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g).filter(Boolean);
  return parts.map((part, i) => {
    const bold = part.match(/^\*\*([^*]+)\*\*$/);
    if (bold) return <strong key={i}>{bold[1]}</strong>;
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) {
      const [, label, href] = link;
      return href.startsWith('/') ? (
        <Link key={i} to={href} className="underline">{label}</Link>
      ) : (
        <a key={i} href={href} target="_blank" rel="noopener noreferrer" className="underline">{label}</a>
      );
    }
    return part;
  });
}

export default function ArthritisTreatment() {
  useEffect(() => {
    const clearArticle = injectJsonLd('arthritis-treatment-article', {
      '@context': 'https://schema.org',
      '@type': 'MedicalWebPage',
      headline: copy.h1,
      name: copy.title,
      description: copy.description,
      inLanguage: 'en-GB',
      dateModified: '2026-12-12',
      lastReviewed: '2026-12-12',
      mainEntityOfPage: 'https://livingwitharthritis.org.uk/conditions/arthritis-treatment',
      about: { '@type': 'MedicalCondition', name: 'Arthritis' },
      reviewedBy: {
        '@type': 'Person',
        '@id': 'https://livingwitharthritis.org.uk/authors/maxwell#person',
        name: 'Louis Maxwell',
        jobTitle: 'Band 8 Advanced Physiotherapy Practitioner',
        identifier: { '@type': 'PropertyValue', propertyID: 'HCPC', value: 'PH128483' },
        url: 'https://livingwitharthritis.org.uk/authors/maxwell',
      },
      publisher: { '@type': 'Organization', name: 'Living With Arthritis' },
      citation: copy.sources.map((s) => ({ '@type': 'CreativeWork', name: s.name, url: s.url })),
    });
    const clearFaq = injectJsonLd('arthritis-treatment-faq', {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: copy.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    });
    return () => { clearArticle(); clearFaq(); };
  }, []);
  return (
    <article className="max-w-4xl mx-auto py-12 px-4">
      <SeoHead title={copy.title} includeSiteName={false} description={copy.description} path="/conditions/arthritis-treatment" type="article" image="https://livingwitharthritis.org.uk/og/conditions-arthritis.png" />
      <nav aria-label="Breadcrumb" className="text-sm mb-4">
        <Link to="/" className="underline">Home</Link> / <Link to="/conditions/arthritis" className="underline">Conditions</Link> / Arthritis treatment
      </nav>
      <h1 className="text-4xl md:text-5xl font-bold mb-6">{copy.h1}</h1>
      <aside aria-label="Quick answer" className="my-8 pl-5 border-l-4 border-primary">
        <h2 className="text-lg font-semibold mb-2">Quick answer</h2>
        <p className="leading-relaxed">{copy.answer}</p>
      </aside>
      <div className="my-6 no-print print:hidden">
        <SocialShareButtons title={copy.h1} path="/conditions/arthritis-treatment" instance="header" variant="compact" />
      </div>
      <aside aria-label="Editorial and clinical review status" className="my-6 rounded-lg border p-5 text-sm">{copy.note}</aside>
      {copy.sections.map((section) => (
        <section key={section.heading} className="mb-10">
          <h2 className="text-2xl font-bold mb-4">{section.heading}</h2>
          {section.paragraphs.map((p) => p.startsWith('- ') ? (
            <ul key={p} className="list-disc pl-6 space-y-2 mb-4">
              {p.split('\n').map((item) => <li key={item}>{renderInline(item.slice(2))}</li>)}
            </ul>
          ) : (
            <p key={p} className="mb-4 leading-relaxed">{renderInline(p)}</p>
          ))}
        </section>
      ))}
      <section aria-labelledby="related-treatment-guides" className="mb-10">
        <h2 id="related-treatment-guides" className="text-2xl font-bold mb-4">Related arthritis guides</h2>
        <ul className="flex flex-col gap-3">
          {copy.links.map((l) => (
            <li key={l.path}><Link to={l.path} className="text-foreground underline">{l.title}</Link></li>
          ))}
        </ul>
      </section>
      <section className="mb-10">
        <h2 className="text-2xl font-bold mb-4">Frequently asked questions</h2>
        {copy.faqs.map((f) => (
          <div key={f.q} className="mb-6">
            <h3 className="text-lg font-semibold mb-2">{f.q}</h3>
            <p>{f.a}</p>
          </div>
        ))}
      </section>
      <section aria-labelledby="treatment-support" className="mb-10 rounded-lg border p-5">
        <h2 id="treatment-support" className="text-2xl font-bold mb-3">Talk to Living With Arthritis</h2>
        <p className="leading-relaxed mb-4">
          Our helpline is open {HELPLINE_HOURS_SHORT}. Call <a className="underline" href={`tel:${CONTACT_PHONE_TEL}`}>{CONTACT_PHONE}</a> for general information and support. The helpline cannot diagnose you or change your treatment. For urgent medical help, contact NHS 111 or call 999 in an emergency.
        </p>
        <p className="flex flex-wrap gap-4">
          <Link className="underline font-medium" to="/helpline">Helpline details</Link>
          <Link className="underline font-medium" to="/donate">Support our free guides with a donation</Link>
        </p>
      </section>
      <section className="mb-10">
        <h2 className="text-2xl font-bold mb-4">Sources</h2>
        <ul className="list-disc pl-6 space-y-2">
          {copy.sources.map((s) => (
            <li key={s.url}>
              <a href={s.url} target="_blank" rel="noopener noreferrer" className="text-foreground underline">{s.name}</a>
            </li>
          ))}
        </ul>
      </section>
      <ReviewBlock className="mt-8 text-sm text-muted-foreground" />
      <p className="text-sm text-muted-foreground">General information from Living With Arthritis, not a diagnosis or personal treatment plan.</p>
    </article>
  );
}

