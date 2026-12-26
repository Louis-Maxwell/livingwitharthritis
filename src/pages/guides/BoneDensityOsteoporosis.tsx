import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import SeoHead from '@/components/SeoHead';
import AnswerBox from '@/components/seo/AnswerBox';
import { injectJsonLd, buildBreadcrumb } from '@/lib/jsonLd';
import AeoEnhancement from "@/components/seo/AeoEnhancement";
import GpPrepSheet from "@/components/tools/GpPrepSheet";
import WhatsAppShare from "@/components/share/WhatsAppShare";
import RecommendedNextStep from "@/components/RecommendedNextStep";

const FAQS = [
  { q: 'What is the difference between osteoporosis and osteoarthritis?', a: 'Osteoporosis weakens bones, raising fracture risk. Osteoarthritis wears the cartilage in joints, causing pain and stiffness. Both can co-exist but have different causes and treatments.' },
  { q: 'Can I have both at the same time?', a: 'Yes — and many post-menopausal women do. Hormonal change, reduced activity from joint pain, and shared risk factors mean dual diagnosis is common.' },
  { q: 'How much calcium do I need?', a: "The NHS recommends 700 mg of calcium a day for adults. Good food sources include dairy, calcium-fortified plant drinks and sardines with edible bones. If you struggle to get enough calcium from food or are being treated for osteoporosis, ask your healthcare team whether you need a supplement." },
  { q: 'Is weight-bearing exercise safe with arthritis?', a: "Weight-bearing activity and strength exercises can help maintain bone and muscle strength. Choose activities that suit your joints, balance and fracture risk. If you have had a spine fracture or several fractures, or you often feel unsteady, ask a physiotherapist or your healthcare team how to start safely." },
  { q: 'When should I get a bone density scan?', a: "Age alone does not mean you need a scan. Ask your healthcare team whether you need a fracture-risk assessment, especially if you have broken a bone after a minor fall or take steroid tablets regularly. They can advise whether a DXA scan would help." },
  { q: 'Do I need bone medication?', a: "It depends on your overall risk of breaking a bone. Your GP or specialist can discuss the benefits and risks of treatment with you, using your medical history and a scan result if it is available." },
  { q: 'What are the symptoms of osteoporosis?', a: 'Osteoporosis is often called a "silent" condition because it typically has no symptoms until a fracture occurs — most commonly in the wrist, hip or spine. Loss of height over time, a stooped posture, or back pain from a spinal compression fracture can be later warning signs.' },
  { q: 'What are the main risk factors for osteoporosis?', a: 'Being female and post-menopausal, family history of fracture, low body weight, smoking, high alcohol intake, long-term steroid use, and conditions that reduce mobility all raise risk. Early menopause and some inflammatory arthritis conditions also increase risk independently.' },
  { q: 'How does osteoporosis connect to falls and frailty?', a: 'Osteoporosis itself does not cause falls, but it turns a minor fall into a serious fracture. That is why bone density, muscle strength and falls prevention are usually managed together in older adults — see our falls prevention and frailty guides below.' },
  { q: 'Can osteoporosis be reversed?', a: 'Bone density loss can be slowed, partially rebuilt, and fracture risk substantially reduced with the right combination of nutrition, weight-bearing exercise and, where indicated, medication — but full reversal to youthful bone density is not generally realistic. Early action gives the best results.' },
  { q: 'Do steroid medicines affect my bones?', a: "Taking steroid tablets regularly or having repeated courses can increase your risk of breaking a bone. Ask the person who prescribes your steroids if you need a fracture-risk assessment and whether a scan or bone-protection treatment would help. Do not stop or change your steroid tablets without advice from your prescriber." },
];

export default function BoneDensityOsteoporosis() {
  useEffect(() => {
    const article = {
      '@context': 'https://schema.org', '@type': 'Article',
      headline: 'Bone Density & Osteoarthritis: Managing Both Conditions',
      description: 'Dual management for osteoarthritis and osteoporosis. Calcium, vitamin D, magnesium, exercise and screening — UK guide.',
      author: { '@type': 'Person', '@id': 'https://livingwitharthritis.org.uk/authors/maxwell#person', name: 'Louis Maxwell', jobTitle: 'Band 8 Advanced Physiotherapy Practitioner', identifier: 'HCPC PH128483' },
      publisher: { '@id': 'https://livingwitharthritis.org.uk/#organization' },
      datePublished: '2026-06-21',
      mainEntityOfPage: 'https://livingwitharthritis.org.uk/guides/bone-density-osteoporosis',
    };
    const faq = {
      '@context': 'https://schema.org', '@type': 'FAQPage',
      mainEntity: FAQS.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    };
    const breadcrumb = buildBreadcrumb([
      { name: 'Home', path: '/' },
      { name: 'Bone Density & Osteoporosis', path: '/guides/bone-density-osteoporosis' },
    ]);
    const c1 = injectJsonLd('bone-density-article', article);
    const c2 = injectJsonLd('bone-density-faq', faq);
    const c3 = injectJsonLd('bone-density-breadcrumb', breadcrumb);
    return () => { c1(); c2(); c3(); };
  }, []);

  return (
    <article className="max-w-4xl mx-auto py-12 px-4">
      <SeoHead
        title="Bone density"
        description="Bone density & osteoarthritis: Manage both conditions together. Symptoms, risk factors, calcium, vitamin D, exercise & screening guidance from HCPC."
        path="/guides/bone-density-osteoporosis"
        type="article"
        keywords="osteoporosis osteoarthritis, bone density arthritis, osteoporosis symptoms, osteoporosis risk factors, calcium vitamin d, dexa scan, weight bearing exercise"
      />

      <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground mb-4">
        <Link to="/" className="hover:text-primary">Home</Link> / <span>Bone Density &amp; Osteoporosis</span>
      </nav>

      <h1 className="text-4xl md:text-5xl font-bold mb-6">Bone Density &amp; Osteoarthritis: Managing Both Conditions</h1>
      <a href="#share-bone-density-guide" className="mb-4 inline-flex min-h-11 items-center text-sm font-semibold text-primary underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring print:hidden">
        Share or copy this guide's link
      </a>
            <AeoEnhancement route="/guides/bone-density-osteoporosis" hideReviewBadge />

            <GpPrepSheet />
            <WhatsAppShare path="/guides/bone-density-osteoporosis" title="Bone density and osteoporosis" />
      <AnswerBox question="Can you have osteoarthritis and osteoporosis at the same time?">
        Yes. Osteoarthritis affects joints; osteoporosis weakens bones. You can have both, and the care you need depends on your symptoms, activity and risk of breaking a bone.
      </AnswerBox>

      <section id="difference" className="mb-12">
        <h2 className="text-2xl font-bold mb-4">1. Osteoporosis vs osteoarthritis: what is the difference?</h2>
        <p className="leading-relaxed mb-4"><strong>Osteoarthritis</strong> is a joint disease: cartilage thins, bones rub, pain and stiffness follow. <strong>Osteoporosis</strong> is a bone disease: bones lose density and become fragile, raising fracture risk — often silently until a fall.</p>
      </section>

      <section id="symptoms-risk" className="mb-12">
        <h2 className="text-2xl font-bold mb-4">2. Symptoms and risk factors</h2>
        <p className="leading-relaxed mb-4">Osteoporosis is often called a "silent" condition because there are usually no symptoms until a fracture happens — most commonly in the wrist, hip or spine. Gradual loss of height, a stooped or curved upper back, and unexplained back pain from a spinal compression fracture can be later warning signs.</p>
        <p className="leading-relaxed">Key risk factors include being female and post-menopausal, a family history of hip fracture, low body weight, smoking, high alcohol intake, long-term oral steroid use, early menopause, and reduced mobility from another condition. Some inflammatory arthritis conditions also raise risk independently of steroid use.</p>
      </section>

      <section id="overlap" className="mb-12">
        <h2 className="text-2xl font-bold mb-4">3. Why arthritis and weak bones often occur together</h2>
        <p className="leading-relaxed mb-4">Pain reduces activity, and inactivity weakens bones. Steroid medications used in inflammatory arthritis directly reduce bone density. Post-menopausal oestrogen loss accelerates both conditions. Sarcopenia and low body weight magnify the risk.</p>
      </section>

      <section id="minerals" className="mb-12">
        <h2 className="text-2xl font-bold mb-4">4. Calcium, vitamin D, magnesium: the mineral strategy</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li><strong>Calcium:</strong> The NHS recommends 700 mg of calcium a day for adults. Good food sources include dairy, calcium-fortified plant drinks and sardines with edible bones. If you struggle to get enough calcium from food or are being treated for osteoporosis, ask your healthcare team whether you need a supplement.</li>
          <li><strong>Vitamin D:</strong> Most adults should consider taking 10 micrograms of vitamin D daily in autumn and winter. Some people, such as those who get very little sun, need it year-round. If you have been told you are deficient, ask your GP or pharmacist what dose to take and for how long. A routine supplement may not treat a deficiency.</li>
          <li><strong>Magnesium:</strong> 300 mg/day (men), 270 mg/day (women) from nuts, seeds, wholegrains.</li>
          <li><strong>Vitamin K2:</strong> emerging evidence; sources include fermented dairy, eggs.</li>
        </ul>
      </section>

      <RecommendedNextStep path="/guides/bone-density-osteoporosis" placement="mid" />
      <section id="exercise" className="mb-12">
        <h2 className="text-2xl font-bold mb-4">5. Load-bearing exercise for bone and joint health</h2>
        <p className="leading-relaxed mb-4">Weight-bearing activity and strength exercises can help maintain bone and muscle strength. Choose activities that suit your joints, balance and fracture risk. If you have had a spine fracture or several fractures, or you often feel unsteady, ask a physiotherapist or your healthcare team how to start safely.</p>
      </section>

      <section id="screening" className="mb-12">
        <h2 className="text-2xl font-bold mb-4">6. Screening, testing and when medication is needed</h2>
        <p className="leading-relaxed mb-4">A DXA scan measures bone density. A fracture-risk assessment is a separate step. NICE advises considering a risk assessment for women aged 65 or over and men aged 75 or over. A previous fracture from a minor fall, certain steroid medicines and other risk factors can mean an assessment is needed earlier. A clinician may offer a scan after certain fractures or consider one if it would help decide your treatment.</p>
        <p className="leading-relaxed mb-4">A scan result or a risk score does not decide treatment on its own. When discussing bone-protection medicine, your clinician will consider your overall fracture risk, any previous fractures, your medicines and your scan result if you have one. NICE lists a T-score of -2.5 or lower as one reason to consider treatment in people aged 50 or over and in women who have been through menopause. A previous hip or spine fracture after a minor injury, or prolonged use of very high-dose steroid medicines, can also be a reason to discuss treatment. Some people can make a treatment decision with their clinician without having a scan.</p>
      </section>

      <section id="reversibility" className="mb-12">
        <h2 className="text-2xl font-bold mb-4">7. Can bone density loss be reversed?</h2>
        <p className="leading-relaxed">Bone loss can be slowed, partially rebuilt and fracture risk substantially reduced through the right combination of nutrition, weight-bearing exercise and, where clinically indicated, medication. Full reversal to youthful bone density isn't generally realistic, which is why earlier action — ideally before or around menopause — gives the best long-term outcome.</p>
      </section>

      <section id="later-life" className="mb-12 bg-muted/30 p-6 rounded-lg">
        <h2 className="text-2xl font-bold mb-4">8. Bone health, falls and frailty: the bigger picture</h2>
        <p className="leading-relaxed mb-4">Osteoporosis rarely causes a fall by itself — its real danger is turning a minor stumble into a serious fracture. That's why bone density is best managed alongside muscle strength and falls prevention, not in isolation.</p>
        <ul className="list-disc pl-6 space-y-2">
          <li><Link to="/guides/fall-prevention-older-adults" className="text-primary underline">Falls prevention for older adults</Link> — reducing fall risk at home</li>
          <li><Link to="/guides/sarcopenia-muscle-loss" className="text-primary underline">Sarcopenia &amp; muscle loss</Link> — building the strength that protects bones</li>
          <li><Link to="/guides/frailty-management-hub" className="text-primary underline">Frailty management hub</Link> — the wider picture of ageing well</li>
          <li><Link to="/guides/musculoskeletal-health" className="text-primary underline">Musculoskeletal health</Link> — the full MSK picture</li>
          <li><Link to="/guides/preventative-msk-health" className="text-primary underline">Preventative MSK health</Link> — staying ahead of problems</li>
        </ul>
      </section>

      <section id="steroids" className="mb-12">
        <h2 className="text-2xl font-bold mb-4">9. Steroids and bone protection</h2>
        <p className="leading-relaxed mb-4">Taking steroid tablets regularly or having repeated courses can increase your risk of breaking a bone. Ask the person who prescribes your steroids if you need a fracture-risk assessment and whether a scan or bone-protection treatment would help. Do not stop or change your steroid tablets without advice from your prescriber.</p>
        <p className="leading-relaxed">Read our blog guide to <Link to="/blog/bone-protection-steroids-arthritis-frailty-uk" className="text-primary underline">bone protection when taking steroids</Link> for the practical detail.</p>
      </section>

      <section id="related" className="mb-12 bg-muted p-6 rounded-lg border-l-4 border-primary">
        <h2 className="text-2xl font-bold mb-4">Related guides</h2>
        <ul className="space-y-2">
          <li><Link to="/guides/sarcopenia-muscle-loss" className="text-primary underline">Sarcopenia &amp; muscle loss</Link></li>
          <li><Link to="/guides/fall-prevention-older-adults" className="text-primary underline">Fall prevention</Link></li>
          <li><Link to="/guides/frailty-management-hub" className="text-primary underline">Frailty management</Link></li>
          <li><Link to="/guides/disability-support" className="text-primary underline">Disability support</Link></li>
          <li><Link to="/supplements" className="text-primary underline">Supplements hub</Link></li>
          <li><Link to="/guides/diet" className="text-primary underline">Diet hub</Link></li>
        </ul>
      </section>

      <section id="faq" className="mb-12">
        <h2 className="text-2xl font-bold mb-6">Frequently asked questions</h2>
        {FAQS.map((f) => (
          <div key={f.q} className="mb-6">
            <h3 className="text-lg font-semibold mb-2">{f.q}</h3>
            <p className="leading-relaxed text-foreground/85">{f.a}</p>
          </div>
        ))}
      </section>
      <section aria-labelledby="bone-density-sources" className="mb-12">
        <h2 id="bone-density-sources" className="text-xl font-semibold mb-4">Sources and references</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li><a className="text-primary underline" href="https://www.nhs.uk/conditions/arthritis/">NHS: Arthritis overview</a></li>
          <li><a className="text-primary underline" href="https://www.nice.org.uk/guidance/ng226">NICE NG226: Osteoarthritis in over 16s</a></li>
          <li><a className="text-primary underline" href="https://www.nice.org.uk/guidance/ng259/chapter/fragility-fracture-risk-assessment">NICE NG259 · fracture-risk assessment and DXA (1.1, 1.4)</a></li>
          <li><a className="text-primary underline" href="https://www.nice.org.uk/guidance/ng259/chapter/deciding-whether-pharmacological-treatment-is-appropriate">NICE NG259 · deciding whether treatment is appropriate (1.7)</a></li>
          <li><a className="text-primary underline" href="https://www.nice.org.uk/guidance/ng243/chapter/recommendations">NICE NG243 · safe glucocorticoid tapering (1.9)</a></li>
          <li><a className="text-primary underline" href="https://www.nhs.uk/conditions/vitamins-and-minerals/calcium/">NHS · Calcium</a></li>
          <li><a className="text-primary underline" href="https://www.nhs.uk/conditions/vitamins-and-minerals/vitamin-d/">NHS · Vitamin D</a></li>
          <li><a className="text-primary underline" href="https://www.nhs.uk/medicines/colecalciferol/how-and-when-to-take-colecalciferol/">NHS · Vitamin D deficiency treatment</a></li>
          <li><a className="text-primary underline" href="https://www.nogg.org.uk/full-guideline/section-5-non-pharmacological-management-osteoporosis">NOGG · Non-drug management, including calcium and vitamin D</a></li>
          <li><a className="text-primary underline" href="https://www.nice.org.uk/guidance/ng226/chapter/Recommendations">NICE NG226 · tailored therapeutic exercise (1.3)</a></li>
          <li><a className="text-primary underline" href="https://bjsm.bmj.com/content/56/15/837">UK consensus · exercise and osteoporosis (BJSM)</a></li>
        </ul>
      </section>
    </article>
  );
}
