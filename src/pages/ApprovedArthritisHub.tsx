import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SeoHead from '@/components/SeoHead';
import PageBreadcrumb from '@/components/ui/PageBreadcrumb';
import PageHero from '@/components/ui/PageHero';
import pages from '@/data/approvedHubPages.json';

type PagePath = keyof typeof pages;
export default function ApprovedArthritisHub({ path }: { path: PagePath }) {
  const page = pages[path];
  const faq = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: page.faqs.map(item => ({ '@type': 'Question', name: item.q, acceptedAnswer: { '@type': 'Answer', text: item.a } })) };
  return <>
    <SeoHead title={page.title} description={page.description} path={path} />
    {page.faqs.length > 0 && <Helmet><script type="application/ld+json">{JSON.stringify(faq)}</script></Helmet>}
    <Header />
    <main id="main-content">
      <PageBreadcrumb segments={[{ label: page.title }]} />
      <PageHero title={page.title} subtitle={page.description} />
      <div className="container mx-auto max-w-4xl px-6 py-10 space-y-10 text-foreground">
        <aside className="border-l-4 border-primary bg-muted/40 p-5 leading-relaxed" aria-label="Editorial status">{page.note}</aside>
        {page.sections.map((section, index) => <section aria-labelledby={`hub-section-${index}`} key={section.heading} className="space-y-4">
          <h2 id={`hub-section-${index}`} className="font-display text-2xl md:text-3xl font-bold">{section.heading}</h2>
          {section.paragraphs.map(paragraph => <p key={paragraph} className="text-base md:text-lg leading-relaxed">{paragraph}</p>)}
          {section.sources.length > 0 && <div className="text-sm leading-relaxed text-muted-foreground"><p>Sources</p><ul className="list-disc pl-5 space-y-2">{section.sources.map(source => <li key={source.url}><a className="underline underline-offset-4 hover:no-underline focus-visible:outline focus-visible:outline-2" href={source.url} target="_blank" rel="noopener noreferrer">{source.name}</a></li>)}</ul></div>}
        </section>)}
        <nav aria-label="Related support" className="border-t pt-8"><h2 className="font-display text-2xl mb-4">Related support</h2><ul className="space-y-3">{Object.entries(pages).filter(([route]) => route !== path).map(([route, item]) => <li key={route}><Link className="underline underline-offset-4" to={route}>{item.title}</Link></li>)}</ul></nav>
      </div>
    </main>
    <Footer />
  </>;
}
