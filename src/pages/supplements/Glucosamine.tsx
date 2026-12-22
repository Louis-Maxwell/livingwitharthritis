import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SeoHead from '@/components/SeoHead';
import AnswerBox from '@/components/seo/AnswerBox';
import EducationalDisclaimerBox from '@/components/seo/EducationalDisclaimerBox';
import PageBreadcrumb from '@/components/ui/PageBreadcrumb';
import guide from '@/data/glucosamineApproved.json';

const path = '/supplements/glucosamine';
const url = `https://livingwitharthritis.org.uk${path}`;
const illustrations = [
  {
    "src": "/images/glucosamine-capsule-knee-joint-illustration.webp",
    "alt": "Illustration of a supplement capsule beside a knee joint with the cartilage layer highlighted."
  },
  {
    "src": "/images/glucosamine-supplement-bottle-illustration.webp",
    "alt": "Illustration of a plain supplement bottle, capsules and a shopping basket."
  },
  {
    "src": "/images/glucosamine-research-evidence-illustration.webp",
    "alt": "Illustration of a magnifying glass over research papers with simple charts, representing weighing up mixed evidence."
  },
  {
    "src": "/images/glucosamine-pharmacist-check-illustration.webp",
    "alt": "Illustration of a pharmacist showing a supplement bottle to a customer holding a medicines list."
  },
  {
    "src": "/images/glucosamine-seated-exercise-illustration.webp",
    "alt": "Illustration of a person doing a gentle seated leg-strengthening exercise at home."
  },
  {
    "src": "/images/glucosamine-park-walk-illustration.webp",
    "alt": "Illustration of a person walking comfortably on a park path with a walking stick."
  }
];
const article = { '@context': 'https://schema.org', '@type': 'Article', headline: guide.title, description: guide.description, mainEntityOfPage: url, about: { "@type": "MedicalEntity", name: "Glucosamine" }, inLanguage: 'en-GB', citation: guide.sources.map(source => source.url), author: { '@type': 'Organization', name: 'Living With Arthritis' }, reviewedBy: { '@type': 'Person', name: 'Louis Maxwell', jobTitle: 'Band 8 Advanced Physiotherapy Practitioner', identifier: 'HCPC PH128483' }, lastReviewed: '2026-12-12' };
const faq = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: guide.faqs.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) };
const partHeadings: Record<number, string> = { 2: 'What the claims mean', 7: 'Before you take glucosamine', 10: 'What to do about joint pain' };

function Illustration({ index }: { index: number }) {
  const image = illustrations[index];
  return <figure className="my-8"><img src={image.src} alt={image.alt} width={1672} height={941} loading={index === 0 ? 'eager' : 'lazy'} decoding="async" fetchPriority={index === 0 ? 'high' : undefined} className="w-full h-auto rounded-xl" /></figure>;
}

function DecisionTable() {
  return <div className="overflow-x-auto my-6" tabIndex={0} role="region" aria-label="Glucosamine evidence table"><table className="w-full border-collapse text-left">
    <caption className="text-lg font-semibold text-left mb-3">{guide.tableTitle}</caption>
    <thead className="bg-muted"><tr>{guide.tableColumns.map(label => <th className="p-3 border" scope="col" key={label}>{label}</th>)}</tr></thead>
    <tbody>{guide.tableRows.map(([situation, action]) => <tr key={situation}><th className="p-3 border align-top" scope="row">{situation}</th><td className="p-3 border align-top">{action}</td></tr>)}</tbody>
  </table></div>;
}

export default function Glucosamine() {
  return <>
    <SeoHead title="What Is Glucosamine? Does It Really Work for Joint Pain?" description={guide.description} path={path} type="article" includeSiteName={false} />
    <Helmet><script type="application/ld+json">{JSON.stringify(article)}</script><script type="application/ld+json">{JSON.stringify(faq)}</script></Helmet>
    <Header /><PageBreadcrumb segments={[{ label: 'Supplements', href: '/supplements' }, { label: guide.title }]} />
    <main id="main-content" className="container mx-auto max-w-3xl px-6 py-12 text-foreground"><article>
      <h1 className="font-display text-3xl md:text-5xl font-bold mb-6">{guide.title}</h1>
      <p className="text-lg mb-6">{guide.subtitle}</p>
      <EducationalDisclaimerBox lastReviewed="2026-12-12" reviewer="Louis Maxwell, Band 8 Advanced Physiotherapy Practitioner, HCPC PH128483" />
      <Illustration index={0} />
      <AnswerBox question="Quick Answer"><p>{guide.answer}</p></AnswerBox>
      <p className="mt-6 leading-relaxed">{guide.intro}</p>
      {guide.sections.map(({ heading, text }, i) => <section className={i === 12 ? 'my-8 rounded-xl border bg-muted p-5' : 'my-8'} key={heading}>
        {partHeadings[i] && <h2 className="font-display text-2xl font-bold mb-3">{partHeadings[i]}</h2>}
         {i === 2 && <Illustration index={2} />}{i === 7 && <Illustration index={3} />}{i === 10 && <Illustration index={4} />}
        {i < 2 ? <h2 className="font-display text-xl font-bold mb-3">{heading}</h2> : <h3 className="font-display text-xl font-bold mb-3">{heading}</h3>}{i === 1 && <Illustration index={1} />}<p className="leading-relaxed">{text}</p>
         {i === 13 && <Illustration index={5} />}
        {i === 7 && <DecisionTable />}
        {i === 13 && <ul className="list-disc pl-6 mt-3">{guide.links.map(({ label, href }) => <li key={href}><Link className="underline" to={href}>{label}</Link></li>)}</ul>}
      </section>)}
      <section className="my-8"><h2 className="font-display text-2xl font-bold mb-3">The short version</h2><ul className="list-disc pl-6 space-y-2">{guide.takeaways.map(text => <li key={text}>{text}</li>)}</ul></section>
      <section className="my-8"><h2 className="font-display text-2xl font-bold mb-3">Frequently asked questions</h2>{guide.faqs.map(({ q, a }) => <div className="my-4" key={q}><h3 className="font-semibold">{q}</h3><p className="leading-relaxed">{a}</p></div>)}</section>
      <section className="my-8"><h2 className="font-display text-2xl font-bold mb-3">Final thoughts</h2><p className="leading-relaxed">{guide.conclusion}</p></section>
      <aside className="my-8 rounded-xl border bg-muted p-5"><h2 className="font-semibold">Medical disclaimer</h2><p>{guide.disclaimer}</p></aside>
      <section className="my-8" id="references"><h2 className="font-display text-2xl font-bold mb-3">References and further reading</h2><ol className="list-decimal pl-6 space-y-2">{guide.sources.map(({ name, url: href }) => <li key={href}><a className="underline" href={href}>{name}</a></li>)}</ol><p className="mt-4 text-sm">{guide.sourceNote}</p></section>
    </article></main>
    <Footer />
  </>;
}
