import type { ReactNode } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SeoHead from '@/components/SeoHead';
import PageBreadcrumb from '@/components/ui/PageBreadcrumb';
import PageHero from '@/components/ui/PageHero';
import FaqAccordion from '@/components/faq/FaqAccordion';
import AnswerBox from '@/components/seo/AnswerBox';
import pages from '@/data/approvedHubPages.json';
import { CONTACT_PHONE, CONTACT_PHONE_TEL, HELPLINE_HOURS_SHORT } from '@/config/contact';
import HealthInformationDisclaimer from "@/components/seo/HealthInformationDisclaimer";

type PagePath = keyof typeof pages;

/** Paragraphs support one inline link form without changing the visible words: [label](/internal-path).
    Only internal absolute paths are linkified; every other character renders as plain text exactly as before. */
function renderInlineLinks(text: string) {
  return text.split(/(\[[^\]]+\]\(\/[^)]+\))/g).map((part, i) => {
    const m = part.match(/^\[([^\]]+)\]\((\/[^)]+)\)$/);
    return m
      ? <Link key={i} className="underline underline-offset-4 hover:no-underline" to={m[2]}>{m[1]}</Link>
      : part;
  });
}

/** A section may carry internal links (the JSON type is inferred per page, so the shape is stated here). */
interface HubSection {
  heading: string;
  paragraphs: string[];
  sources: { name: string; url: string }[];
  links?: { label: string; href: string }[];
}
interface HubPage {
  title: string;
  seoTitle?: string;
  description: string;
  /** Optional 45-65 word Quick Answer summarising the page's own sections.
      No reviewer is claimed: the editorial-status note still applies. */
  quickAnswer?: { question: string; answer: string };
  note: string;
  sections: HubSection[];
  faqs: { q: string; a: string }[];
}

export default function ApprovedArthritisHub({ path, children }: { path: PagePath; children?: ReactNode }) {
  const page = (pages as unknown as Record<string, HubPage>)[path];
  const faq = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: page.faqs.map(item => ({ '@type': 'Question', name: item.q, acceptedAnswer: { '@type': 'Answer', text: item.a } })) };
  const faqIdPrefix = `hub-faq-${path.replace(/[^a-z0-9]+/gi, '-').replace(/(^-|-$)/g, '')}`;
  return <>
    <SeoHead title={page.seoTitle ?? page.title} description={page.description} path={path} includeSiteName={!page.seoTitle} />
    {page.faqs.length > 0 && <Helmet><script type="application/ld+json">{JSON.stringify(faq)}</script></Helmet>}
    <Header />
    <main id="main-content">
      <PageBreadcrumb segments={[{ label: page.title }]} />
      <PageHero title={page.title} subtitle={page.description} />
      <div className="container mx-auto max-w-4xl px-6 py-10 space-y-10 text-foreground">
        <aside className="border-l-4 border-primary bg-muted/40 p-5 leading-relaxed" aria-label="Editorial status">{page.note}</aside>
        {page.quickAnswer && (
          <AnswerBox question={page.quickAnswer.question}>
            <p>{page.quickAnswer.answer}</p>
          </AnswerBox>
        )}
        <nav aria-label="On this page" className="border rounded-lg p-5 bg-muted/20">
          <h2 className="font-display text-xl font-bold mb-3">On this page</h2>
          <ul className="space-y-2 list-disc pl-5">
            {page.sections.map((section, index) => <li key={section.heading}><a className="underline underline-offset-4 hover:no-underline" href={`#hub-section-${index}`}>{section.heading}</a></li>)}
            {page.faqs.length > 0 && <li><a className="underline underline-offset-4 hover:no-underline" href="#hub-faq-heading">Frequently asked questions</a></li>}
          </ul>
        </nav>
        {page.sections.map((section, index) => <section aria-labelledby={`hub-section-${index}`} key={section.heading} className="space-y-4">
          <h2 id={`hub-section-${index}`} className="font-display text-2xl md:text-3xl font-bold">{section.heading}</h2>
          {section.paragraphs.map(paragraph => <p key={paragraph} className="text-base md:text-lg leading-relaxed">{renderInlineLinks(paragraph)}</p>)}
          {section.links?.map(link => <p key={link.href} className="text-base md:text-lg leading-relaxed"><Link className="underline underline-offset-4 hover:no-underline font-medium" to={link.href}>{link.label}</Link></p>)}
          {section.sources.length > 0 && <div className="text-sm leading-relaxed text-muted-foreground"><p>Sources</p><ul className="list-disc pl-5 space-y-2">{section.sources.map(source => <li key={source.url}><a className="underline underline-offset-4 hover:no-underline focus-visible:outline focus-visible:outline-2" href={source.url} target="_blank" rel="noopener noreferrer">{source.name}</a></li>)}</ul></div>}
        </section>)}
        {page.faqs.length > 0 && <section aria-labelledby="hub-faq-heading" className="space-y-4">
          <h2 id="hub-faq-heading" className="font-display text-2xl md:text-3xl font-bold">Frequently asked questions</h2>
          {/* FAQPage JSON-LD is emitted above via Helmet; the accordion only renders the visible questions and answers so the schema matches the page content. */}
          <FaqAccordion idPrefix={faqIdPrefix} items={page.faqs.map(item => ({ question: item.q, answer: item.a }))} injectSchema={false} />
        </section>}
        {children}
        <nav aria-label="Talk to us" className="border-t pt-8">
          <h2 className="font-display text-2xl mb-4">Talk to Living With Arthritis</h2>
          <p className="leading-relaxed mb-4">
            Helpline {HELPLINE_HOURS_SHORT}: call{' '}
            <a className="underline" href={`tel:${CONTACT_PHONE_TEL}`}>{CONTACT_PHONE}</a>{' '}
            for help finding information and support. For urgent medical help,
            contact NHS 111 or call 999 in an emergency.
          </p>
          <ul className="space-y-3">
            <li><Link className="underline underline-offset-4" to="/helpline">Helpline details</Link></li>
            <li><Link className="underline underline-offset-4" to="/contact">Contact us</Link></li>
            <li><Link className="underline underline-offset-4" to="/guides/benefits-pip">PIP and benefits guide</Link></li>
            <li><Link className="underline underline-offset-4" to="/donate">Support our free guides with a donation</Link></li>
          </ul>
        </nav>
        <nav aria-label="Related support" className="border-t pt-8"><h2 className="font-display text-2xl mb-4">Related support</h2><ul className="space-y-3"><li><Link className="underline underline-offset-4" to="/conditions/arthritis">Arthritis guide: types, symptoms, causes and treatment</Link></li>{Object.entries(pages).filter(([route]) => route !== path).map(([route, item]) => <li key={route}><Link className="underline underline-offset-4" to={route}>{item.title}</Link></li>)}</ul></nav>
        <HealthInformationDisclaimer />
      </div>
    </main>
    <Footer />
  </>;
}
