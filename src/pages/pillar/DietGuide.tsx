import DirectAnswerCapsule from "@/components/seo/DirectAnswerCapsule";
import { Helmet } from "react-helmet-async";
import { lazyWithRetry } from "@/lib/chunkRecovery";
import Header from "@/components/Header";
import PageBreadcrumb from "@/components/ui/PageBreadcrumb";
import { sanitizeHtml } from "@/utils/sanitizeHtml";
import { Suspense } from "react";
import { Link } from "react-router-dom";
import PageHero from "@/components/ui/PageHero";
import TableOfContents, { addHeadingIds } from "@/components/TableOfContents";
import PageSchema from "@/components/seo/PageSchema";
import GuideOnwardJourney from "@/components/guides/GuideOnwardJourney";
import ArticleHtmlWithNextStep from "@/components/ArticleHtmlWithNextStep";
import AeoEnhancement from "@/components/seo/AeoEnhancement";
import TopicClusterNav from "@/components/seo/TopicClusterNav";
import EducationalDisclaimerBox from "@/components/seo/EducationalDisclaimerBox";
import FaqAccordion from "@/components/faq/FaqAccordion";
import ArticleCitations from "@/components/blog/ArticleCitations";
import { CITATIONS_DIET } from "@/data/clinical/ukCitations";
import ClusterCanonicalNotice from "@/components/seo/ClusterCanonicalNotice";
import KeyFactsTable, { QuestionHeadings } from "@/components/seo/KeyFactsTable";
import HealthInformationDisclaimer from "@/components/seo/HealthInformationDisclaimer";

const Footer = lazyWithRetry(() => import("@/components/Footer"));

const DIET_GUIDE_FAQS = [
  { question: "What is an anti-inflammatory diet for arthritis in the UK?", answer: "An anti-inflammatory diet for arthritis is essentially a Mediterranean-style pattern: plenty of vegetables, fruit, wholegrains, extra virgin olive oil, oily fish, nuts, pulses and herbs, with less ultra-processed food, sugary drinks and excess red or processed meat. NHS and UK charity guidance support this pattern for general health; it may help some people with joint symptoms but does not replace prescribed treatment." },
  { question: "What is the best arthritis diet advice in the UK?", answer: "The NHS advises a healthy, balanced diet and a healthy weight. NICE NG226 says that if you have osteoarthritis and are living with overweight or obesity, any weight loss is likely to help, and losing 10% of body weight is likely to be better than 5%. No single food is a cure." },
  { question: "What is the best diet for arthritis in the UK?", answer: "The Mediterranean diet has the strongest evidence base for arthritis. It is rich in vegetables, fruits, wholegrains, olive oil, oily fish, nuts and pulses, and limits red meat, sugar and processed food. NHS guidance supports Mediterranean-style eating for general health; individual results vary." },
  { question: "What foods make arthritis worse?", answer: "Ultra-processed foods, sugary drinks, refined carbohydrates, processed meats, excessive red meat and high-omega-6 vegetable oils are linked to higher inflammation. For gout specifically, alcohol (especially beer) and high-purine foods like organ meats and shellfish can trigger flares." },
  { question: "Does turmeric really help arthritis?", answer: "Some clinical trials of standardised curcumin extracts suggest modest pain benefit for knee osteoarthritis for some people. Cooking turmeric is healthy, but study products differ from kitchen spice. Supplements can interact with medicines (including blood-thinners) — ask a pharmacist or your clinician before starting any high-dose curcumin product." },
  { question: "How much oily fish should I eat with arthritis?", answer: "The NHS Eatwell Guide includes fish. A practical pattern is at least two portions a week, with one being oily, such as salmon, mackerel, sardines or trout, unless you have been advised otherwise. If you do not eat fish, ask a pharmacist before taking a supplement." },
  { question: "Can losing weight reduce arthritis pain?", answer: "If you have osteoarthritis and are living with overweight or obesity, NICE NG226 says weight loss improves quality of life and physical function, and reduces pain. Any amount is likely to help, and losing 10% of body weight is likely to be better than 5%. Exercise remains a core treatment." },
  { question: "Are supplements like glucosamine and collagen worth taking?", answer: "NICE guideline NG226 says glucosamine should not be offered to manage osteoarthritis because there is no strong evidence that it helps. Evidence for collagen is limited and product quality varies. No supplement replaces exercise, weight management or prescribed treatment. Check with a GP or pharmacist before starting one, especially if you take other medicines." },
  { question: "Can diet cure arthritis?", answer: "No. No food, supplement or eating pattern cures arthritis. Diet is one part of self-management, alongside exercise, pacing, weight management and any treatment your GP or rheumatology team recommends." },
  { question: "Should I speak to someone before changing my diet?", answer: "Yes, if you have other health conditions, take regular medicines, or plan to cut out whole food groups. Speak to your GP, pharmacist or a registered dietitian. Call NHS 111 for urgent advice, or 999 in an emergency." },
];

const CONTENT = `
<h2 id="best-diet-for-arthritis">Best diet for arthritis</h2>
<p>No single diet cures arthritis. A balanced pattern, with weight support if you are overweight, is the practical starting point recommended alongside the NHS and NICE guidance below.</p>
<h2 id="diet-and-arthritis">Why Diet Matters for Arthritis</h2>
<p>The relationship between diet and arthritis is one of the most researched areas in rheumatology. While no single food can cure arthritis, mounting evidence demonstrates that what you eat can significantly influence <strong>inflammation levels, pain intensity, joint stiffness, disease activity</strong> and even the effectiveness of medications. Reviews of Mediterranean-style and anti-inflammatory dietary patterns (including work summarised for clinicians in journals such as <em>Nutrients</em>) suggest diet can support lower pain and inflammatory markers for some people — effects vary, and diet does not replace prescribed treatment.</p>
<p>For people with osteoarthritis who are living with overweight or obesity, <a href="https://www.nice.org.uk/guidance/ng226/chapter/Recommendations">NICE NG226</a> says weight loss improves quality of life and physical function, and reduces pain. Any amount of weight loss is likely to help, and losing 10% of body weight is likely to be better than 5%. Agree a realistic goal with your GP.</p>

<h2 id="mediterranean-diet">The Mediterranean Diet: The Gold Standard</h2>
<p>The Mediterranean diet is the most extensively studied dietary pattern for arthritis and chronic inflammation. It consistently outperforms other diets in clinical trials for reducing inflammatory markers, joint pain and cardiovascular risk — which is elevated in people with inflammatory arthritis.</p>
<p><strong>Want a plan to follow this week?</strong> See the focused <a href="/diet/mediterranean-diet-for-arthritis">Mediterranean diet for arthritis</a> guide — UK shopping list, recipes and what to eat freely, weekly and rarely.</p>
<p>For the evidence behind the pattern, read <a href="/blog/mediterranean-diet-for-arthritis-does-it-help-joint-pain">Mediterranean diet and arthritis: does it help pain?</a></p>
<h3>Core Principles</h3>
<ul>
<li><strong>Abundant vegetables and fruits</strong> — aim for 7+ portions daily, focusing on colourful varieties rich in antioxidants (berries, leafy greens, tomatoes, peppers, beetroot)</li>
<li><strong>Wholegrains</strong> — oats, brown rice, wholemeal bread, quinoa, bulgur wheat</li>
<li><strong>Healthy fats</strong> — extra virgin olive oil as the primary fat source (rich in oleocanthal, which has ibuprofen-like anti-inflammatory properties)</li>
<li><strong>Oily fish</strong> — at least 2 portions per week (salmon, mackerel, sardines, trout) for omega-3 fatty acids EPA and DHA</li>
<li><strong>Legumes and pulses</strong> — lentils, chickpeas, beans — excellent protein and fibre sources</li>
<li><strong>Nuts and seeds</strong> — walnuts (highest plant omega-3), almonds, flaxseeds, chia seeds</li>
<li><strong>Herbs and spices</strong> — turmeric, ginger, garlic, oregano, rosemary — many have documented anti-inflammatory properties</li>
<li><strong>Moderate dairy</strong> — yoghurt and cheese in moderation; fermented dairy supports gut health</li>
<li><strong>Limited red meat</strong> — no more than 1–2 portions per week; processed meats avoided</li>
<li><strong>Limited sugar and refined carbohydrates</strong> — these promote inflammation</li>
</ul>
<p><a href="https://www.nice.org.uk/guidance/ng100/chapter/Recommendations">NICE NG100</a> says there is no strong evidence that changing your diet will improve rheumatoid arthritis. It still describes a Mediterranean-style pattern people can be encouraged to follow: more bread, fruit, vegetables and fish, less meat, and plant oils instead of butter and cheese. Diet does not replace prescribed treatment.</p>

<h2 id="anti-inflammatory-foods">Key Anti-Inflammatory Foods</h2>
<h3 id="omega-3-fatty-acids">Omega-3 Fatty Acids</h3>
<p>Omega-3s are the most well-evidenced dietary component for arthritis. EPA and DHA — found primarily in oily fish — are converted into anti-inflammatory compounds called resolvins and protectins that actively help resolve inflammation. Oily fish is the food source the NHS includes in a balanced diet. This page does not recommend a supplement dose. Ask a pharmacist before taking fish oil, especially if you take blood thinners.</p>
<p><strong>Best food sources:</strong></p>
<ul>
<li>Salmon (wild-caught) — 2.2 g omega-3 per 100 g</li>
<li>Mackerel — 2.6 g per 100 g</li>
<li>Sardines — 1.5 g per 100 g</li>
<li>Trout — 1.0 g per 100 g</li>
<li>Walnuts — 2.5 g ALA (plant omega-3) per 30 g</li>
<li>Flaxseeds — 6.7 g ALA per 30 g (ground for absorption)</li>
<li>Chia seeds — 5.0 g ALA per 30 g</li>
</ul>
<p><strong>Recommendation:</strong> Aim for 2 portions of oily fish per week plus daily plant sources. If you don't eat fish, consider an algae-based omega-3 supplement (providing EPA/DHA directly).</p>

<h3 id="turmeric-and-curcumin">Turmeric and Curcumin</h3>
<p>Turmeric is a cooking spice. Concentrated curcumin supplements are a different product, and <a href="https://www.nice.org.uk/guidance/ng226/chapter/Recommendations">NICE NG226</a> does not recommend them as an osteoarthritis treatment. A <a href="https://www.cochrane.org/evidence/CD014683_what-are-benefits-and-risks-turmeric-curcuma-longa-supplements-people-osteoarthritis">Cochrane review published in November 2026</a> found low-certainty evidence that turmeric may make little or no difference to knee osteoarthritis pain. Ask a pharmacist before taking a supplement, and do not stop prescribed treatment.</p>
<p>Key considerations:</p>
<ul>
<li>Some concentrated products add piperine from black pepper to increase curcumin absorption. That can also change interactions with medicines. Ask a pharmacist before using one.</li>
<li>Study curcumin products differ from cooking turmeric — ask a clinician or pharmacist before using concentrated supplements</li>
<li>Do not treat a supplement as a substitute for a prescribed anti-inflammatory</li>
<li>Consult your doctor if taking blood thinners or diabetes medication, as curcumin may interact</li>
</ul>

<h3 id="ginger">Ginger</h3>
<p>Ginger is a cooking spice. Trial evidence for ginger supplements in osteoarthritis is limited, and products can interact with medicines. Use it in food if you like it, and ask a pharmacist before taking a concentrated supplement.</p>

<h3 id="berries-and-antioxidants">Berries and Antioxidant-Rich Foods</h3>
<p>Berries — particularly blueberries, strawberries, cherries and blackcurrants — are rich in anthocyanins, powerful antioxidants that reduce oxidative stress and inflammation. Tart cherry juice has been specifically studied for gout, where it has been shown to reduce uric acid levels and flare frequency. Other antioxidant-rich foods include dark leafy greens (kale, spinach), beetroot, sweet potatoes and dark chocolate (70%+ cocoa).</p>

<h2 id="foods-to-avoid">Foods That May Worsen Arthritis</h2>
<p>While individual responses vary, certain foods are consistently associated with increased inflammation and worsened arthritis symptoms:</p>
<ul>
<li><strong>Processed and ultra-processed foods</strong> — ready meals, crisps, biscuits, processed meats (bacon, sausages, ham) — high in advanced glycation end products (AGEs) that promote inflammation</li>
<li><strong>Added sugars</strong> — fizzy drinks, sweets, cakes — trigger inflammatory cytokine release</li>
<li><strong>Refined carbohydrates</strong> — white bread, white pasta, pastries — spike blood sugar and insulin, promoting inflammation</li>
<li><strong>Excessive alcohol</strong> — increases uric acid (worsens gout) and systemic inflammation</li>
<li><strong>Excessive omega-6 fatty acids</strong> — found in sunflower oil, corn oil and many processed foods — when consumed in excess relative to omega-3, these promote pro-inflammatory pathways</li>
<li><strong>Trans fats</strong> — hydrogenated oils found in some margarines and commercial baked goods</li>
<li><strong>Excessive red meat</strong> — particularly processed meats, which contain nitrites and saturated fats</li>
</ul>

<h2 id="supplements-evidence">Supplements: What the Evidence Says</h2>
<h3>Glucosamine and Chondroitin</h3>
<p>These are the most widely used OA supplements in the UK. Evidence is mixed: a 2018 Cochrane review found glucosamine provides <strong>small, uncertain benefits</strong> for pain compared to placebo. Chondroitin alone showed similarly modest effects. Combined glucosamine/chondroitin may offer slightly better outcomes, but the evidence is not strong enough for NICE to recommend routine use.</p>

<h3>Collagen (Hydrolysed)</h3>
<p>Evidence for collagen in osteoarthritis is mixed and still developing. Some trials and meta-analyses report small average improvements in pain and function, but products and doses vary and results are inconsistent. A dose of 10 g a day has been used in some studies; it is not an established recommended dose. Collagen is not a substitute for therapeutic exercise, weight management where appropriate, or prescribed treatment. Ask a pharmacist or clinician before taking it, especially if you have allergies or take other medicines.</p>

<h3>Vitamin D</h3>
<p>Low vitamin D status is common. In the National Diet and Nutrition Survey 2019 to 2023, 18% of adults aged 19 to 64 and 12% of adults aged 65 and over had a blood vitamin D level below 25 nmol/L, the level linked with increased risk of poor bone and muscle health. NHS advice is that everyone should consider a daily supplement containing 10 micrograms (400 IU) of vitamin D during autumn and winter; some people at higher risk should consider one throughout the year. Do not take a higher dose for arthritis unless a clinician advises it for you.</p>

<h3>Fish Oil (Omega-3 Supplements)</h3>
<p>Oily fish is the preferred food source of EPA and DHA. Omega-3 supplements are not routinely recommended for everyone, and there is no single supplement dose proven for all types of arthritis. If you do not eat oily fish and are considering a supplement, ask a pharmacist, GP or dietitian what is suitable for you, especially if you take blood-thinning medicines. Higher-dose omega-3 has mainly been studied in rheumatoid arthritis and should not replace prescribed treatment.</p>
<p>Some rheumatoid arthritis trials used at least 2.7 g a day for at least three months and found reduced use of anti-inflammatory painkillers, but effects on joint counts, stiffness and function were not conclusive in that analysis.</p>

<h2 id="sample-meal-plan">Sample 7-Day Anti-Inflammatory Meal Plan</h2>
<p>This plan follows a Mediterranean-style pattern. Portions should fit your appetite, weight goal and any advice from a dietitian. It is an example, not a prescription:</p>
<h3>Day 1</h3>
<ul>
<li><strong>Breakfast:</strong> Overnight oats with blueberries, walnuts, chia seeds and honey</li>
<li><strong>Lunch:</strong> Mediterranean salad with chickpeas, roasted peppers, feta, olives, extra virgin olive oil dressing</li>
<li><strong>Dinner:</strong> Baked salmon with sweet potato, broccoli and turmeric-ginger sauce</li>
<li><strong>Snack:</strong> Apple slices with almond butter</li>
</ul>
<h3>Day 2</h3>
<ul>
<li><strong>Breakfast:</strong> Spinach and mushroom omelette with wholemeal toast</li>
<li><strong>Lunch:</strong> Lentil and vegetable soup with crusty wholegrain bread</li>
<li><strong>Dinner:</strong> Grilled mackerel with quinoa tabbouleh and roasted courgettes</li>
<li><strong>Snack:</strong> Handful of mixed nuts and dried cranberries</li>
</ul>
<h3>Day 3</h3>
<ul>
<li><strong>Breakfast:</strong> Greek yoghurt with strawberries, ground flaxseed and granola</li>
<li><strong>Lunch:</strong> Avocado and smoked salmon on rye bread with cherry tomatoes</li>
<li><strong>Dinner:</strong> Chicken and vegetable stir-fry with ginger, garlic and brown rice</li>
<li><strong>Snack:</strong> Hummus with carrot and cucumber sticks</li>
</ul>
<h3>Day 4–7</h3>
<p>Continue rotating fish (2–3 times), lean poultry, legume-based meals and plenty of colourful vegetables. Include turmeric, ginger and garlic regularly. Use extra virgin olive oil for cooking and dressings. Stay hydrated with water, green tea and ginger tea.</p>

<h2 id="gut-health">Gut Health and Arthritis</h2>
<p>Emerging research links the <strong>gut microbiome</strong> to inflammatory arthritis. An imbalanced gut microbiome (dysbiosis) may trigger or worsen autoimmune responses in conditions like RA and PsA. To support gut health:</p>
<ul>
<li>Eat <strong>30+ different plant foods per week</strong> — diversity feeds diverse beneficial bacteria</li>
<li>Include <strong>fermented foods</strong> — kefir, sauerkraut, kimchi, live yoghurt, miso</li>
<li>Consume <strong>prebiotic fibre</strong> — garlic, onions, leeks, asparagus, bananas, oats</li>
<li>Limit <strong>artificial sweeteners and emulsifiers</strong> — these may disrupt gut bacteria</li>
</ul>

<h2 id="weight-management">Weight Management for Joint Health</h2>
<p>Maintaining a healthy weight is arguably the most impactful dietary intervention for OA. Evidence-based strategies include:</p>
<ul>
<li>Focus on <strong>nutrient-dense, high-satiety foods</strong> — vegetables, protein, wholegrains and healthy fats keep you fuller for longer</li>
<li>Avoid <strong>crash diets</strong> — they lead to muscle loss, which worsens joint instability</li>
<li>Aim for <strong>gradual weight loss</strong> — 0.5–1 kg per week is sustainable and preserves muscle mass</li>
<li>Combine dietary changes with <strong>regular low-impact exercise</strong> — walking, swimming, cycling</li>
<li>Consider <strong>portion control</strong> rather than food restriction — using smaller plates and mindful eating techniques</li>
</ul>
<p>The NICE guidelines for OA (NG226) specifically recommend weight loss as a first-line treatment alongside exercise, stating it should be offered before medication.</p>

<h2 id="practical-tips">Practical Tips for UK Shoppers</h2>
<ul>
<li><strong>Budget-friendly options</strong> — tinned fish (sardines, mackerel), frozen berries, dried lentils and tinned chickpeas are just as nutritious as fresh alternatives</li>
<li><strong>Read labels</strong> — look for traffic-light labels; aim for green on fat, sugar and salt</li>
<li><strong>Buy seasonal UK produce</strong> — cheaper and more nutritious; farmer's markets often have better value</li>
<li><strong>Batch cooking</strong> — prepare soups, stews and curries in bulk and freeze portions</li>
<li><strong>Joint-friendly cooking</strong> — use electric can openers, lightweight pans and adaptive kitchen utensils from organisations like the Arthritis Action or OT referral</li>
</ul>

<h2 id="anti-inflammatory-smoothie">Anti-Inflammatory Smoothie Recipe</h2>
<p><strong>Beet &amp; Berry Anti-Inflammatory Smoothie</strong> (serves 1):</p>
<ul>
<li>1 small cooked beetroot (peeled, chopped)</li>
<li>1 cup frozen mixed berries</li>
<li>1 banana</li>
<li>1-inch fresh ginger (grated)</li>
<li>1 tbsp ground flaxseed</li>
<li>1 cup unsweetened almond milk or oat milk</li>
<li>Optional: 1 tsp turmeric powder + pinch black pepper</li>
</ul>
<p>Blend until smooth. This provides omega-3 (flaxseed), betalains (beetroot), anthocyanins (berries), gingerols (ginger) and curcumin (turmeric) — a powerhouse of anti-inflammatory compounds in one glass.</p>

<h2 id="eat-more-eat-less">Eat more, eat less: a quick swap guide</h2>
<p>This is a practical summary of everyday swaps, not a strict list. No single food causes or cures arthritis.</p>
<p>Food is only one trigger. See <a href="/blog/what-makes-arthritis-pain-worse">what makes arthritis worse</a> for flares, overdoing it, inactivity, stress and poor sleep.</p>
<table>
<thead><tr><th>Food group</th><th>Eat more</th><th>Eat less</th></tr></thead>
<tbody>
<tr><td>Fats</td><td>Olive oil, oily fish, nuts</td><td>Fried food and foods with trans fats</td></tr>
<tr><td>Protein</td><td>Fish, lentils, beans, eggs</td><td>Processed meats such as bacon and sausages</td></tr>
<tr><td>Carbohydrates</td><td>Wholegrains and oats</td><td>White bread, pastries and sugary cereals</td></tr>
<tr><td>Drinks</td><td>Water and unsweetened tea</td><td>Sugary drinks and too much alcohol</td></tr>
</tbody>
</table>
<h2 id="nutrition-quick-tips">Nutrition quick tips</h2>
<ul>
<li><strong>Eat oily fish:</strong> the NHS recommends at least 2 portions of fish a week, one of them oily, such as salmon, mackerel or sardines. Tinned fish counts.</li>
<li><strong>Use olive oil:</strong> choose olive or other plant oils instead of butter where you can.</li>
<li><strong>Add fruit:</strong> frozen supermarket berries count towards your 5 A Day.</li>
<li><strong>Go green:</strong> add a portion of vegetables, such as frozen spinach, to one meal today.</li>
<li><strong>Cook with spices:</strong> turmeric or ginger can flavour food. Supplements are optional and are not a cure.</li>
<li><strong>Drink well:</strong> water or unsweetened tea instead of sugary drinks.</li>
</ul>
<h2 id="condition-specific-diets">Diet for specific types of arthritis</h2>
<p>Read the condition guides for advice that applies to your type of arthritis: <a href="/conditions/osteoarthritis">osteoarthritis</a>, <a href="/conditions/rheumatoid-arthritis">rheumatoid arthritis</a>, <a href="/conditions/gout">gout</a> and <a href="/conditions/lupus">lupus</a>. Condition-specific diet pages include <a href="/conditions/reactive-arthritis/diet">diet for reactive arthritis</a>, <a href="/conditions/ankylosing-spondylitis/diet">diet for ankylosing spondylitis</a>, <a href="/conditions/gout/diet">diet for gout</a> and <a href="/conditions/knee-arthritis/diet">diet for knee arthritis</a>. For meal ideas, see the <a href="/diet/mediterranean-diet-for-arthritis">7-day Mediterranean plan</a> and <a href="/diet/foods-to-avoid-with-arthritis">foods to limit</a>. For supplements, see the <a href="/supplements">supplements hub</a>.</p>
<p>Speak to your GP, pharmacist or a registered dietitian before changing your diet if you have other health conditions, take regular medicines, or plan to cut out whole food groups.</p>

<h2 id="sources-diet">Sources &amp; Disclaimer</h2>
<p>This guide is based on evidence from NICE guidelines (NG226), systematic reviews published in <em>Nutrients</em>, <em>Annals of the Rheumatic Diseases</em>, <em>British Journal of Clinical Pharmacology</em>, <em>Journal of Medicinal Food</em>, and guidance from the British Dietetic Association. Statistics cited are from the most recent publications available as of 2024. This information is for educational purposes only. Always consult a registered dietitian or your GP before making significant dietary changes, especially if you take medication.</p>
`;

export default function DietGuide() {
  const html = addHeadingIds(CONTENT);

  return (
    <>
      <Helmet>
        <title>Arthritis Diet: Mediterranean Foods, Limits and Meal Plan</title>
        <meta name="description" content="Arthritis diet guide: Mediterranean-style meals, omega-3 foods, what to limit, supplement evidence and a practical sample meal plan to follow." />
        <meta property="og:type" content="article" />
        <meta property="og:locale" content="en_GB" />
      <meta property="og:title" content="Arthritis Diet: Mediterranean Foods, Limits and Meal Plan" />
      <meta property="og:description" content="Arthritis diet guide: Mediterranean-style meals, omega-3 foods, what to limit, supplement evidence and a practical sample meal plan to follow." />
      <meta property="og:type" content="website" />
      <meta property="og:url" content="https://livingwitharthritis.org.uk/guides/diet" />
      <meta property="og:site_name" content="Living With Arthritis" />
      <meta property="og:locale" content="en_GB" />
      <meta property="og:image" content="https://livingwitharthritis.org.uk/images/hero-walking-group-1600.webp" />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content="Arthritis Diet: Mediterranean Foods, Limits and Meal Plan" />
      <meta name="twitter:description" content="Arthritis diet guide: Mediterranean-style meals, omega-3 foods, what to limit, supplement evidence and a practical sample meal plan to follow." />
      <meta name="twitter:image" content="https://livingwitharthritis.org.uk/images/hero-walking-group-1600.webp" />
    </Helmet>
      <PageSchema
        url="/guides/diet"
        name="Best arthritis diet advice UK | Anti-inflammatory Mediterranean"
        description="Evidence-based guide to the best diet for arthritis: Mediterranean eating, anti-inflammatory foods, omega-3s, turmeric and supplements."
        medical={{ condition: "Arthritis" }}
        speakableSelector=".speakable-intro"
        breadcrumbs={[
          { name: "Home", item: "/" },
          { name: "Guides", item: "/guides" },
          { name: "Diet Guide" },
        ]}
        faqs={DIET_GUIDE_FAQS}

        idPrefix="diet-guide"
      />
      <Header />
      <PageBreadcrumb segments={[{ label: "Guides", href: "/guides" }, { label: "Diet" }]} />
      <main id="main-content" className="min-h-dvh bg-background">
        <PageHero
          lead={<DirectAnswerCapsule route="/guides/diet" />}
          title="Arthritis diet: Mediterranean eating guide"
          subtitle="Evidence-based anti-inflammatory and Mediterranean eating for arthritis in the UK — what helps, what to limit, omega-3s, supplements and a practical meal plan."
          badge="Pillar Guide"
        />
        <div className="container mx-auto px-5 md:px-10 max-w-3xl py-16">
          <p className="answer-first speakable-intro text-lg text-muted-foreground leading-relaxed mb-6">
            No diet cures arthritis. The NHS advises a balanced diet and a healthy weight, because extra weight strains joints. For osteoarthritis, NICE says any weight loss is likely to help if you are overweight, and losing more is likely to help more.
          </p>
          <KeyFactsTable
            caption="Diet and arthritis: key facts"
            rows={[
              { fact: "Cure", detail: "No food pattern cures arthritis or replaces prescribed treatment." },
              { fact: "NHS advice", detail: "Eat a healthy, balanced diet and keep to a healthy weight, because extra weight strains joints." },
              { fact: "Osteoarthritis", detail: "If you are living with overweight or obesity, any weight loss is likely to help. Losing 10% of body weight is likely to be better than 5%." },
              { fact: "Rheumatoid arthritis", detail: "NICE says there is no strong evidence that changing your diet will improve the arthritis. A Mediterranean-style pattern can still be encouraged." },
              { fact: "Fish", detail: "The NHS Eatwell Guide includes fish. Aim for at least two portions a week, including one oily fish, unless you have been advised otherwise." },
              { fact: "Supplements", detail: "NICE says not to offer glucosamine for osteoarthritis. Check any supplement with a pharmacist." },
            ]}
            sources={[
              { href: "https://www.nice.org.uk/guidance/ng226/chapter/Recommendations", label: "NICE NG226" },
              { href: "https://www.nice.org.uk/guidance/ng100/chapter/Recommendations", label: "NICE NG100" },
              { href: "https://www.nhs.uk/conditions/arthritis/", label: "NHS: arthritis" },
            ]}
          />
          <ClusterCanonicalNotice path="/guides/diet" />
          <QuestionHeadings items={DIET_GUIDE_FAQS.slice(0, 4).map((item) => ({ q: item.question, a: item.answer }))} />
          <AeoEnhancement route="/guides/diet" hideReviewBadge />
          <TopicClusterNav path="/guides/diet" />

          <TableOfContents html={html} />
          <ArticleHtmlWithNextStep html={html} path="/guides/diet" className="prose prose-lg dark:prose-invert max-w-none prose-headings:font-display prose-headings:tracking-tight prose-a:text-primary" />
          <section id="diet-guide-faq" aria-labelledby="diet-faq-heading" className="mt-16 pt-8 border-t border-border/30">
            <h2 id="diet-faq-heading" className="font-display font-bold text-2xl mb-6">Frequently asked questions</h2>
            <FaqAccordion
              idPrefix="diet-guide-faq"
              items={DIET_GUIDE_FAQS}
              injectSchema={false}
            />
          </section>
          <div className="mt-16 pt-8 border-t border-border/30">
            <h3 className="font-display font-bold text-lg mb-4">Continue Reading</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              <Link to="/guides/exercise" className="p-5 rounded-xl border border-border/30 bg-card hover:shadow-md transition-all hover:-translate-y-0.5">
                <p className="text-xs text-primary font-bold mb-1">Next Guide →</p>
                <p className="font-bold text-foreground">Exercise Guide for Arthritis</p>
              </Link>
              <Link to="/diet/mediterranean-diet-for-arthritis" className="p-5 rounded-xl border border-border/30 bg-card hover:shadow-md transition-all hover:-translate-y-0.5">
                <p className="text-xs text-primary font-bold mb-1">Meal plan →</p>
                <p className="font-bold text-foreground">7-day Mediterranean meal plan</p>
              </Link>
            </div>
          </div>
        </div>
      </main>
      
      <div className="container mx-auto px-5 md:px-10 max-w-3xl pb-8">
        <ArticleCitations citations={CITATIONS_DIET} />
        <EducationalDisclaimerBox reviewStatus="pending" pendingText="Updated source-based summary: separate clinical review pending. Earlier review dates do not attest to this revision." />
        <HealthInformationDisclaimer />
      </div>
      <nav aria-label="Arthritis overview" className="container mx-auto max-w-3xl px-5 pb-8"><Link className="underline underline-offset-4" to="/conditions/arthritis">Arthritis guide: types, symptoms, causes and treatment</Link></nav>
      <GuideOnwardJourney currentPath="/guides/diet" />
      <Suspense fallback={null}><Footer /></Suspense>
    </>
  );
}
