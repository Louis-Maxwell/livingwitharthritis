import ConditionPageTemplate, { type ConditionPageData } from "@/components/conditions/ConditionPageTemplate";

const data: ConditionPageData = {
  blogCategories: ["Exercise", "Treatment"],
  slug: "ankylosing-spondylitis",
  name: "Ankylosing Spondylitis & Axial Spondyloarthritis",
  tagline:
    "Axial spondyloarthritis (axSpA) is the umbrella term for inflammatory arthritis of the spine and pelvis. Ankylosing spondylitis (AS) is the form with visible changes on X-ray. Early diagnosis and daily exercise keep most people mobile for life.",
  metaTitle: "Ankylosing Spondylitis (axSpA): Signs & Treatment (UK)",
  metaDescription:
    "Back pain and morning stiffness under 45? Learn the signs of ankylosing spondylitis, when to see a GP, exercise and biologic treatment.",
  keywords:
    "axial spondyloarthritis, axSpA, non-radiographic axial spondyloarthritis, nr-axSpA, ankylosing spondylitis, AS, spinal arthritis, lower back pain young adult, HLA-B27, biologic therapy, ankylosing spondylitis exercises, inflammatory back pain, NASS, axial spa, spondyloarthropathy",
  alternateNames: [
    "AS",
    "Axial spondyloarthritis",
    "axSpA",
    "Non-radiographic axial spondyloarthritis",
    "nr-axSpA",
    "Bechterew's disease",
  ],
  aeoAnswer: {
    question: "What is axial spondyloarthritis?",
    answer: (
      <p>
        Axial spondyloarthritis (axSpA) is an inflammatory arthritis of the spine and sacroiliac
        joints. It has two forms: <strong>radiographic axSpA</strong> — also called{" "}
        <strong>ankylosing spondylitis (AS)</strong> — where damage is visible on X-ray; and{" "}
        <strong>non-radiographic axSpA (nr-axSpA)</strong>, where inflammation shows on MRI but
        not X-ray. Both cause inflammatory back pain, morning stiffness and fatigue, and both
        respond to the same exercise and biologic treatments.
      </p>
    ),
    reviewed: "2026-09-17",
  },
  whatIs: (
    <>
      <p>
        Axial spondyloarthritis (axSpA) is the umbrella term for inflammatory arthritis that
        mainly affects the <strong>spine and sacroiliac joints</strong> (where the spine meets
        the pelvis). It includes two overlapping conditions:
      </p>
      <ul>
        <li>
          <strong>Ankylosing spondylitis (AS)</strong>, also called radiographic axSpA — damage
          is visible on an X-ray of the sacroiliac joints.
        </li>
        <li>
          <strong>Non-radiographic axSpA (nr-axSpA)</strong> — the same disease earlier in its
          course, with inflammation visible only on MRI. Many people with nr-axSpA later progress
          to AS, but not everyone does.
        </li>
      </ul>
      <p>
        AxSpA usually starts between the ages of <strong>17 and 45</strong> and affects roughly
        1 in 200 adults in the UK. Men and women are affected equally, although women are still
        diagnosed later on average. With early diagnosis, modern biologic treatments and a
        consistent exercise programme, most people stay active and well.
      </p>
    </>
  ),
  symptoms: [
    "<strong>Slow-onset lower back and buttock pain</strong> lasting more than 3 months",
    "<strong>Morning stiffness</strong> lasting 30 minutes or more",
    "Pain that <strong>improves with movement</strong> and worsens with rest",
    "Night pain — often waking you in the second half of the night",
    "Stiffness in the neck, hips or chest wall",
    "Fatigue from chronic inflammation",
    "Eye inflammation (uveitis) — red, painful, light-sensitive eyes",
  ],
  causes: [
    "<strong>HLA-B27 gene</strong> — present in around 90% of UK patients with AS",
    "<strong>Family history</strong> of AS or related conditions",
    "<strong>Male sex</strong> — historically thought more common in men, though women are often under-diagnosed",
    "Age — most cases begin in late teens to mid-40s",
    "Possible link to gut bacteria and inflammatory bowel disease",
  ],
  diagnosis: (
    <>
      <p>
        There is no single test for axSpA. A GP starts with the pattern of your
        symptoms — especially back pain that began before age 45, lasts more
        than three months, and improves with movement rather than rest.
      </p>
      <h3>Blood tests and scans</h3>
      <p>
        Blood tests can check inflammation markers and the HLA-B27 gene.
        HLA-B27 is found in around 90% of UK people with AS, but a positive
        result on its own does not confirm the diagnosis. An X-ray may show
        sacroiliac joint damage in ankylosing spondylitis. An MRI can show
        inflammation earlier, before damage appears on an X-ray.
      </p>
      <p>
        If axSpA is suspected, your GP refers you to rheumatology. Bring notes
        on when the pain started, how long morning stiffness lasts, and any
        eye, skin or bowel symptoms — these details help the specialist join
        up the picture.
      </p>
    </>
  ),
  treatments: [
    "<strong>Daily exercise and physiotherapy</strong> — the single most important treatment",
    "<strong>NSAIDs</strong> (ibuprofen, naproxen) for inflammation and stiffness",
    "<strong>Biologic medicines</strong> (anti-TNF, IL-17 inhibitors) for active disease",
    "<strong>JAK inhibitors</strong> for cases unresponsive to biologics",
    "Posture awareness — sleep on a firm mattress with a thin pillow",
    "Stop smoking — smoking accelerates spinal damage in AS",
  ],
  diet: (
    <>
      <p>
        No single diet cures AS, but an <strong>anti-inflammatory Mediterranean pattern</strong>
        helps reduce systemic inflammation and supports a healthy weight, which protects the
        spine and joints.
      </p>
      <ul>
        <li>Oily fish 2–3 times a week (salmon, mackerel, sardines)</li>
        <li>Plenty of vegetables, fruit, legumes and whole grains</li>
        <li>Olive oil as the main added fat</li>
        <li>Limit red meat, ultra-processed food and added sugar</li>
        <li>Vitamin D and calcium for bone health — speak to your GP about levels</li>
      </ul>
    </>
  ),
  exercise: (
    <>
      <p>
        Exercise is the cornerstone of AS care. Aim for{" "}
        <strong>at least 30 minutes of movement most days</strong>, including:
      </p>
      <ul>
        <li><strong>Spinal extension</strong> — cat-cow, cobra and prone press-ups</li>
        <li><strong>Postural exercises</strong> — chin tucks, shoulder retractions</li>
        <li><strong>Deep breathing</strong> to maintain chest expansion</li>
        <li><strong>Swimming and hydrotherapy</strong> — buoyancy reduces joint load</li>
        <li><strong>Pilates and yoga</strong> tailored to AS</li>
        <li><strong>Strength work</strong> for back, glutes and core</li>
      </ul>
      <p>
        Avoid contact sports and high-impact movements that risk spinal injury once fusion has
        begun.
      </p>
    </>
  ),
  faqs: [
    {
      question: "What is the difference between ankylosing spondylitis and axial spondyloarthritis?",
      answer:
        "Axial spondyloarthritis (axSpA) is the umbrella term. Ankylosing spondylitis (AS) is the form of axSpA where damage to the sacroiliac joints is visible on an X-ray. Non-radiographic axSpA (nr-axSpA) is the same condition earlier in its course — visible only on MRI. Treatment is the same for both.",
    },
    {
      question: "What is the first sign of ankylosing spondylitis?",
      answer:
        "The earliest sign is usually persistent lower back or buttock pain that comes on slowly before age 45, is worse in the morning, lasts over 30 minutes and improves with movement.",
    },
    {
      question: "Is ankylosing spondylitis a disability?",
      answer:
        "AS is recognised under the UK Equality Act 2010 as it can have a long-term substantial effect on daily activities. Many people qualify for reasonable adjustments at work and may be eligible for PIP.",
    },
    {
      question: "Can ankylosing spondylitis be cured?",
      answer:
        "There is no cure, but biologics, NSAIDs and daily exercise can keep inflammation under control and prevent spinal damage for most people.",
    },
    {
      question: "What is the HLA-B27 test?",
      answer:
        "A blood test that checks for the HLA-B27 gene, found in around 90% of UK people with AS. A positive test alone doesn't diagnose AS — it's used alongside symptoms and MRI scans.",
    },
    {
      question: "Should I exercise if my back hurts?",
      answer:
        "Yes — gentle, regular movement is the single most important treatment for AS. Pain that eases with activity is typical. A physiotherapist can build a safe, progressive programme.",
    },
    {
      question: "How is ankylosing spondylitis diagnosed?",
      answer:
        "There is no single test. Your GP looks at the pattern of symptoms, then blood tests (including inflammation markers and HLA-B27) and scans. An MRI can show inflammation before an X-ray shows damage. If axSpA is suspected, you are referred to rheumatology.",
    },
  ],
  related: [
    {
      label: "How arthritis is diagnosed",
      to: "/guides/arthritis-diagnosis-guide",
      desc: "Tests, scans and referrals explained, step by step",
    },
    {
      label: "Your first rheumatology appointment",
      to: "/guides/first-rheumatology-appointment",
      desc: "What to expect and how to prepare",
    },
    {
      label: "Exercise Hub",
      to: "/exercises",
      desc: "Joint-by-joint movement plans, including spine and posture",
    },
    {
      label: "Rheumatoid arthritis",
      to: "/conditions/rheumatoid-arthritis",
      desc: "Another autoimmune arthritis — symptoms and treatment",
    },
    {
      label: "Psoriatic arthritis",
      to: "/conditions/psoriatic-arthritis",
      desc: "Closely related to AS, also in the spondyloarthritis family",
    },
    {
      label: "Help while waiting for rheumatology",
      to: "/arthritis-waiting-list-help",
      desc: "What to do during long referral waits",
    },
  ],
};

const AnkylosingSpondylitis = () => <ConditionPageTemplate data={data} />;
export default AnkylosingSpondylitis;
