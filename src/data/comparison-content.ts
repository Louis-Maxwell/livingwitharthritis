// Long-form comparison content for high-value /guides/*-vs-* routes.
// Each entry is 800–1200 words of evidence-informed, UK-focused copy.
// The ComparisonPage falls back to a lightweight template when a slug
// is not defined here.

export interface ComparisonOption {
  name: string;
  howItWorks: string;
  bestFor: string;
  sideEffects: string;
  nhs: string;
  cost: string;
}

export interface ComparisonKeyPoint {
  label: string;
  a: string;
  b: string;
}

export interface ComparisonArticle {
  /** Full route path, e.g. "/guides/paracetamol-vs-ibuprofen-for-arthritis". */
  path: string;
  /** Human title override (else derived from slug). */
  title: string;
  /** Visible H1 when it should differ from the document title. */
  h1?: string;
  /** Meta description for <head>. */
  metaDescription: string;
  /** Opening paragraph. */
  intro: string;
  /** Option A summary. */
  optionA: ComparisonOption;
  /** Option B summary. */
  optionB: ComparisonOption;
  /** Main body sections (in order). */
  sections: { heading: string; paragraphs: string[] }[];
  /** Side-by-side comparison table rows. */
  table: ComparisonKeyPoint[];
  /** Short bullet takeaways. */
  takeaways: string[];
  editorialUpdatedAt?: string;
  question?: string;
  answer?: string;
  faqs?: { q: string; a: string }[];
  disclaimer?: string;
}

export const COMPARISON_CONTENT: Record<string, ComparisonArticle> = {
  "/guides/paracetamol-vs-ibuprofen-for-arthritis": {
    path: "/guides/paracetamol-vs-ibuprofen-for-arthritis",
    title: "Paracetamol vs Ibuprofen for Arthritis",
    metaDescription:
      "Which works better for arthritis pain — paracetamol or ibuprofen? A UK, NHS-aligned side-by-side comparison covering effectiveness, safety, cost and best-for scenarios.",
    intro:
      "Paracetamol and ibuprofen are the two most common over-the-counter painkillers used for arthritis in the UK. They look similar on the shelf but work in very different ways, and current NICE guidance treats them very differently. This guide explains what each one does, how well the evidence says it works for osteoarthritis and inflammatory arthritis, the safety trade-offs, and when it is worth stepping up to a stronger option.",
    optionA: {
      name: "Paracetamol",
      howItWorks:
        "Acts mainly in the brain to reduce pain signalling. It is not a strong anti-inflammatory, so it does not reduce joint swelling.",
      bestFor:
        "Mild osteoarthritis pain, breakthrough pain on top of other treatment, and people who cannot safely take NSAIDs.",
      sideEffects:
        "Very safe at recommended doses (up to 4 g/day for adults). Liver damage with overdose or in heavy drinkers.",
      nhs: "First-choice simple analgesic on UK healthcare repeat prescriptions, though NICE 2022 no longer recommends routine long-term use for osteoarthritis.",
      cost: "£0.30–£2 for 16 tablets over the counter; free on UK healthcare prescription if exempt (~£9.90 charge otherwise).",
    },
    optionB: {
      name: "Ibuprofen",
      howItWorks:
        "A non-steroidal anti-inflammatory drug (NSAID) that blocks COX enzymes, reducing both pain and inflammation.",
      bestFor:
        "Inflammatory flare-ups, morning stiffness, painful osteoarthritis flares — especially in the knee, hand or hip.",
      sideEffects:
        "Stomach irritation and ulcers, raised blood pressure, kidney strain, heart-attack and stroke risk with high doses or long-term use.",
      nhs: "Available on UK healthcare prescription, often paired with a stomach-protecting drug (PPI) if used regularly. Topical NSAID gels are preferred for hand and knee OA.",
      cost: "£0.50–£3 for 16 tablets; topical gel around £4–£8 a tube.",
    },
    sections: [
      {
        heading: "How each one actually works",
        paragraphs: [
          "Paracetamol's mechanism is still debated, but its main effect is in the central nervous system, dampening how pain signals are processed. Crucially, it barely touches inflammation — so it can take the edge off aching joints but doesn't shrink swollen ones.",
          "Ibuprofen works peripherally at the joint. By blocking cyclooxygenase (COX-1 and COX-2), it stops the production of prostaglandins, the chemicals that drive inflammatory pain, swelling and warmth. That's why it tends to work better on obvious flares with visible swelling.",
        ],
      },
      {
        heading: "What the UK evidence says",
        paragraphs: [
          "NICE's 2022 osteoarthritis guideline changed the landscape: it no longer recommends paracetamol as routine treatment for osteoarthritis, because trials show only a small effect, similar to placebo. Instead, it recommends topical NSAIDs (like ibuprofen gel) first, then oral NSAIDs when needed, at the lowest effective dose for the shortest time.",
          "For inflammatory arthritis (rheumatoid, psoriatic, ankylosing spondylitis) neither paracetamol nor ibuprofen changes the underlying disease. They only help with symptoms while disease-modifying drugs (DMARDs) or biologics do the real work.",
        ],
      },
      {
        heading: "Safety — where the differences really show",
        paragraphs: [
          "Paracetamol is remarkable in that, at the correct dose, most people can take it long-term with minimal issues. The main risk is overdose — deliberate or accidental — which can silently damage the liver.",
          "Ibuprofen and other NSAIDs carry more day-to-day risk. Even short courses can raise blood pressure, worsen heart failure, irritate the stomach or reduce kidney function — particularly in people over 65, on blood pressure or diuretic medication, or with kidney disease. Regular users are often prescribed a proton pump inhibitor (PPI) like omeprazole to protect the stomach lining.",
          "Ibuprofen gel applied to the joint gives similar pain relief to tablets for hand and knee osteoarthritis with far less systemic absorption, which is why UK guidance now leads with it.",
        ],
      },
      {
        heading: "Cost and access on the UK healthcare system",
        paragraphs: [
          "Both are cheap. A pack of 16 tablets of either is under £3 in most UK supermarkets and pharmacies. On UK healthcare prescription in England a single item costs £9.90 (2024/25), so buying either over the counter is usually cheaper unless you have an exemption or a Prescription Prepayment Certificate.",
          "Topical ibuprofen gel is available both over the counter and on prescription, and is often stocked cheaply in supermarket own-brand tubes.",
        ],
      },
      {
        heading: "Which should you choose?",
        paragraphs: [
          "For a flare with obvious swelling, warmth and stiffness, ibuprofen (topical first, oral if needed) is usually the more effective option — provided you can tolerate it. For general aching without much swelling, or if NSAIDs are risky for you, paracetamol is still a sensible option, even if the strength of evidence for osteoarthritis is modest.",
          "Many people end up using both: paracetamol as a background painkiller, with topical or short-course oral ibuprofen when a flare hits. Talk to your pharmacist or GP before combining them regularly, especially if you're over 65 or on other medications.",
        ],
      },
    ],
    table: [
      { label: "Reduces inflammation?", a: "No — mostly a painkiller", b: "Yes — anti-inflammatory" },
      { label: "Best for", a: "Mild aches, when NSAIDs are unsafe", b: "Flares with swelling and stiffness" },
      { label: "Main risk", a: "Liver damage in overdose", b: "Stomach, kidney, heart, blood pressure" },
      { label: "NICE OA guidance", a: "No longer routine", b: "Topical first, then oral, lowest dose" },
      { label: "OTC cost (16 tablets)", a: "£0.30–£2", b: "£0.50–£3" },
      { label: "UK healthcare prescription (England)", a: "£9.90 per item", b: "£9.90 per item" },
    ],
    takeaways: [
      "For osteoarthritis with visible swelling, topical ibuprofen is now the NICE first-line choice.",
      "Paracetamol is safer day-to-day but works less well than NSAIDs on inflamed joints.",
      "Never exceed 4 g paracetamol or the ibuprofen pack dose without medical advice.",
      "Ask your pharmacist about stomach protection if you take ibuprofen regularly.",
      "Neither drug slows arthritis — inflammatory arthritis needs DMARDs or biologics.",
    ],
  },

  "/guides/osteoarthritis-vs-rheumatoid-arthritis": {
    path: "/guides/osteoarthritis-vs-rheumatoid-arthritis",
    title: "Osteoarthritis vs Rheumatoid Arthritis",
    metaDescription:
      "Osteoarthritis vs rheumatoid arthritis explained — how they differ in cause, symptoms, tests, treatment and long-term outlook, written for UK patients.",
    intro:
      "Osteoarthritis (OA) and rheumatoid arthritis (RA) are the two most common forms of arthritis in the UK, but they are very different diseases. Confusing them delays the right treatment — particularly for rheumatoid arthritis, where early diagnosis genuinely changes outcomes. This guide compares them side-by-side, using UK healthcare and NICE frameworks, so you can recognise which pattern fits and what to ask your GP.",
    optionA: {
      name: "Osteoarthritis (OA)",
      howItWorks:
        "A wear-and-repair disorder of the joint — the cartilage thins, the bone underneath remodels and small bony spurs (osteophytes) form.",
      bestFor:
        "'Best for' doesn't apply — this describes people typically affected: over 45, often after injury, obesity or years of joint load.",
      sideEffects:
        "Deep aching pain that's worse with use, short (<30 min) morning stiffness, joint enlargement and crepitus.",
      nhs: "Managed largely in primary care with exercise, weight loss, topical/oral NSAIDs and, if severe, joint replacement.",
      cost: "Most treatment is NHS-funded; steroid injections, physio and joint replacements are all available on the UK healthcare system.",
    },
    optionB: {
      name: "Rheumatoid arthritis (RA)",
      howItWorks:
        "An autoimmune disease — the immune system attacks the joint lining (synovium), causing chronic inflammation and, if untreated, joint erosion.",
      bestFor:
        "Typically develops between 40–60 (though possible at any age), three times more common in women, often with a family history.",
      sideEffects:
        "Symmetrical joint swelling (both hands, both feet), morning stiffness lasting >1 hour, fatigue and sometimes flu-like symptoms.",
      nhs: "Rapid referral to rheumatology, DMARDs (methotrexate first), progressing to biologics if needed under NICE thresholds.",
      cost: "All standard treatment is NHS-funded, including biologics for people who meet NICE criteria.",
    },
    sections: [
      {
        heading: "Different causes, different pattern",
        paragraphs: [
          "Osteoarthritis is a disorder of the joint itself. Cartilage — the smooth cap on bone ends — gradually thins and cracks, and the underlying bone tries to compensate by thickening and growing osteophytes. It's driven by mechanical load, past injury, genetics and body weight, and typically affects weight-bearing joints (knees, hips, spine) and the small joints of the hand.",
          "Rheumatoid arthritis is a systemic autoimmune disease. The immune system attacks the synovium — the thin lining of every movable joint — creating persistent inflammation that erodes cartilage and bone if left uncontrolled. It usually starts symmetrically in small joints (knuckles, wrists, base of toes) and can affect the whole body: fatigue, weight loss, lung and eye involvement.",
        ],
      },
      {
        heading: "Symptoms clues that point one way or the other",
        paragraphs: [
          "Timing of stiffness is one of the most useful clues. OA stiffness is short — usually under 30 minutes on waking and after inactivity — and joints feel better with gentle movement then worse with heavy use. RA stiffness lasts more than an hour, sometimes most of the morning, and improves with movement.",
          "Distribution matters too. OA tends to be asymmetric: one bad knee, one thumb base. RA is classically symmetrical: both wrists, all the knuckles of both hands, or the balls of both feet.",
          "Swelling in OA is bony and hard (Heberden's and Bouchard's nodes on finger joints). In RA it is soft and boggy — the inflamed synovium — with visible warmth.",
        ],
      },
      {
        heading: "How UK doctors tell them apart",
        paragraphs: [
          "GPs diagnose osteoarthritis clinically in adults over 45 with typical activity-related joint pain and short morning stiffness — no imaging or blood tests are needed unless the picture is unusual.",
          "For rheumatoid arthritis, NICE recommends urgent referral to rheumatology if small joints of the hands or feet are swollen, if more than one joint is involved, or if there has been a delay of more than three months between symptom onset and being seen. Bloods (CRP, ESR, rheumatoid factor, anti-CCP) and ultrasound or MRI look for synovitis; anti-CCP in particular is highly specific for RA.",
        ],
      },
      {
        heading: "Treatment is genuinely different",
        paragraphs: [
          "OA treatment aims to protect the joint and control symptoms. That means muscle-strengthening and aerobic exercise, weight management if relevant, topical NSAID gel, oral NSAIDs (short courses), and — for advanced cases — joint replacement, which is one of the most successful operations the UK healthcare system performs.",
          "RA treatment aims to switch the disease off. DMARDs — usually methotrexate — are started as soon as possible, with a 'treat-to-target' approach: measure activity every few months and step treatment up (adding hydroxychloroquine, sulfasalazine, then biologics) until inflammation is under control. Early, aggressive treatment often prevents lasting joint damage.",
        ],
      },
      {
        heading: "Long-term outlook",
        paragraphs: [
          "OA is progressive but not systemic. Most people manage well with self-help and pharmacy medicines; a proportion eventually need joint replacement, particularly for the hip or knee.",
          "RA today, treated early, often reaches low disease activity or remission. Untreated, it can cause visible joint deformity, disability and shortens life expectancy through cardiovascular and lung complications. That's why speed of diagnosis matters so much.",
        ],
      },
    ],
    table: [
      { label: "Cause", a: "Wear and joint remodelling", b: "Autoimmune synovial inflammation" },
      { label: "Typical age", a: "Usually 45+", b: "Any age, often 40–60" },
      { label: "Pattern", a: "Asymmetric, weight-bearing joints", b: "Symmetric, small joints of hands/feet" },
      { label: "Morning stiffness", a: "<30 minutes", b: ">1 hour" },
      { label: "Blood tests useful?", a: "Rarely", b: "CRP, ESR, RF, anti-CCP" },
      { label: "Main treatment", a: "Exercise, weight loss, NSAIDs", b: "DMARDs / biologics" },
      { label: "Systemic symptoms", a: "No", b: "Yes — fatigue, sometimes lung, eye" },
    ],
    takeaways: [
      "OA is a joint disease; RA is a whole-body autoimmune disease.",
      "Long morning stiffness and symmetric small-joint swelling point to RA — see your GP quickly.",
      "OA is diagnosed clinically; RA usually needs bloods and rheumatology review.",
      "Early DMARDs dramatically change the long-term outlook for RA.",
      "Exercise helps both — but never replaces DMARDs in inflammatory arthritis.",
    ],
  },

  "/guides/dmards-vs-biologics": {
  "path": "/guides/dmards-vs-biologics",
  "title": "Conventional DMARDs, biologics and JAK inhibitors",
  "metaDescription": "Biologics are one group of disease-modifying anti-rheumatic drugs, or DMARDs. Conventional DMARDs, biological DMARDs and targeted synthetic DMARDs work in ",
  "intro": "Biologics are one group of disease-modifying anti-rheumatic drugs, or DMARDs. Conventional DMARDs, biological DMARDs and targeted synthetic DMARDs work in different ways. Treatment depends on the diagnosis, disease activity, previous treatment and safety checks. A rheumatology team decides which approach is appropriate with you.",
  "sections": [
    {
      "heading": "Conventional DMARDs",
      "paragraphs": [
        "For rheumatoid arthritis, medicines such as methotrexate, sulfasalazine, leflunomide and hydroxychloroquine can reduce the inflammatory disease process. They are different from painkillers. The choice and monitoring plan are individual; some people need more than one medicine."
      ]
    },
    {
      "heading": "Biological DMARDs",
      "paragraphs": [
        "Examples include adalimumab and etanercept. Biological treatment may be considered when conventional treatment has not controlled rheumatoid arthritis adequately, subject to the relevant NICE criteria. These medicines are given by injection or infusion, depending on the product. They may be used alongside another DMARD."
      ]
    },
    {
      "heading": "Where JAK inhibitors fit",
      "paragraphs": [
        "JAK inhibitors are targeted synthetic DMARDs, not biological DMARDs. They are another specialist treatment option for some people with rheumatoid arthritis when other treatment is unsuitable or has not worked well enough. Eligibility and risks need an individual discussion."
      ]
    },
    {
      "heading": "Why the diagnosis matters",
      "paragraphs": [
        "Treatment for rheumatoid arthritis cannot simply be copied to axial spondyloarthritis. NHS guidance says conventional DMARDs may help inflammation in joints outside the spine but do not treat spinal symptoms. Axial disease has its own exercise, physiotherapy and medicine pathway under NICE NG65."
      ]
    },
    {
      "heading": "Questions for your team",
      "paragraphs": [
        "Ask what the treatment is intended to change, how response will be measured, which tests and vaccinations are needed, and who to contact about possible infection or side effects. Do not change doses or pause treatment using a general comparison article. Follow your own team and product information."
      ]
    }
  ],
  "table": [],
  "takeaways": [],
  "editorialUpdatedAt": "2026-11-26",
  "optionA": {
    "name": "Conventional DMARDs",
    "howItWorks": "See the source-based explanation below.",
    "bestFor": "Individual specialist assessment.",
    "sideEffects": "Discuss individual risks and monitoring with your team.",
    "nhs": "Condition-specific specialist care.",
    "cost": "No cost estimate is asserted."
  },
  "optionB": {
    "name": "Biological DMARDs",
    "howItWorks": "See the source-based explanation below.",
    "bestFor": "Individual specialist assessment.",
    "sideEffects": "Discuss individual risks and monitoring with your team.",
    "nhs": "Condition-specific specialist care.",
    "cost": "No cost estimate is asserted."
  }
},

  "/guides/swimming-vs-walking-arthritis": {
    path: "/guides/swimming-vs-walking-arthritis",
    title: "Swimming vs Walking for Arthritis",
    metaDescription:
      "Swimming vs walking for arthritis — which helps more, which is safer for painful joints, and what UK guidance recommends.",
    intro:
      "Regular movement is one of the most powerful treatments for arthritis — the closest thing to a wonder drug. But when joints hurt, choosing the right kind of movement matters. This guide compares swimming and walking side-by-side for UK arthritis patients, drawing on UK healthcare guidance.",
    optionA: {
      name: "Swimming (and water-based exercise)",
      howItWorks:
        "Water supports up to 90% of body weight, taking load off painful joints while still building strength, aerobic fitness and range of motion.",
      bestFor:
        "Hip, knee and back osteoarthritis, flare recovery, people carrying extra weight, or those very deconditioned.",
      sideEffects:
        "Chlorine may irritate skin; access can be limited by cost and pool availability; getting in and out can be tricky with hip/knee pain.",
      nhs: "Some areas offer NHS-referred hydrotherapy or subsidised 'aquatic exercise on prescription' schemes.",
      cost: "£4–£7 a public swim; £30–£50 monthly gym membership; UK healthcare hydrotherapy free but usually short courses.",
    },
    optionB: {
      name: "Walking",
      howItWorks:
        "Low-impact aerobic exercise that strengthens leg muscles, improves cardiovascular health and maintains bone density.",
      bestFor:
        "Most mild-to-moderate arthritis, people who prefer outdoor exercise, and anyone building daily activity habits.",
      sideEffects:
        "Weight-bearing means more knee and hip load than swimming; can flare pain if pace, terrain or footwear are wrong.",
      nhs: "Actively recommended by UK healthcare 'Better Health' campaigns; UK healthcare Couch to 5K and walking groups are widely available.",
      cost: "Essentially free — you already have shoes.",
    },
    sections: [
      {
        heading: "The joint-load question",
        paragraphs: [
          "The single biggest difference between swimming and walking is joint load. Chest-deep water reduces effective body weight by around 75%, and neck-deep water by around 90%. That's why hydrotherapy pools are heated and used specifically for people whose joints can't tolerate normal exercise — after a knee replacement, during a rheumatoid flare, or when hip osteoarthritis makes even a short walk painful.",
          "Walking, by contrast, loads each knee with about 1.5 times body weight per step. That's usually fine for mild osteoarthritis and actually helps cartilage stay healthy through 'load and unload' cycles — but it can be too much during a flare or with badly deconditioned muscles.",
        ],
      },
      {
        heading: "What each does for your fitness",
        paragraphs: [
          "Both count towards the UK's recommended 150 minutes per week of moderate activity. Swimming works upper body, core and legs simultaneously, so it builds more overall muscular endurance than walking. Walking, however, is more specific to the daily task of walking, which matters if your goal is getting to the shops without pain.",
          "Cardiovascular benefits are comparable at equivalent intensity. Where the two really diverge is bone density: walking preserves bone through mechanical loading, while swimming — pleasant as it is — does not. Post-menopausal women and anyone at risk of osteoporosis should ideally include some weight-bearing exercise even if they primarily swim.",
        ],
      },
      {
        heading: "What UK guidelines say",
        paragraphs: [
          "NICE recommends any exercise that a person will actually do, tailored to their condition and preference. UK healthcare guidance emphasises the same message: something is better than nothing, and the 'best' exercise is the one you enjoy enough to keep going.",
          "For inflammatory arthritis flares and after joint surgery, hydrotherapy (physiotherapist-led exercise in a warm pool) is often prescribed short-term to rebuild strength without triggering pain. Once pain settles, most people are gradually moved onto walking, cycling or land-based physiotherapy.",
        ],
      },
      {
        heading: "Practical realities",
        paragraphs: [
          "Swimming has real barriers: getting to a pool, changing rooms, hair care, cost and — for some — anxiety about being in a swimming costume. Walking removes almost all of those. On the other hand, walking in a British winter with icy pavements is riskier for anyone unsteady on their feet.",
          "A good compromise for many patients: walking as everyday movement (aiming for a modest step target), plus one or two pool sessions per week for range of motion and non-weight-bearing strength.",
        ],
      },
      {
        heading: "Choosing based on your joint",
        paragraphs: [
          "Hip and knee osteoarthritis often favour swimming as the primary exercise, particularly during flares. Back arthritis and mild lower-limb OA usually do very well with walking. Hand and wrist arthritis? Neither is particularly targeted, but both help general fitness — pair with specific hand exercises from a physiotherapist.",
          "If your pain rises by more than two points on a 0–10 scale during exercise, or is still worse the next morning, reduce intensity rather than stop entirely. That's not a sign to give up; it's a sign to adjust.",
        ],
      },
    ],
    table: [
      { label: "Joint load", a: "Very low (up to 90% offloaded)", b: "Full body weight per step" },
      { label: "Cardiovascular fitness", a: "Excellent", b: "Excellent" },
      { label: "Bone density", a: "Minimal effect", b: "Preserves it" },
      { label: "Best during a flare", a: "Yes", b: "Usually no" },
      { label: "Access", a: "Requires pool", b: "Anywhere, anytime" },
      { label: "Typical cost", a: "£4–£7 per session", b: "Free" },
    ],
    takeaways: [
      "Swimming is gentler on joints; walking is better for bones.",
      "During a flare, water-based exercise usually wins.",
      "Walking counts towards your weekly 150 minutes and is free.",
      "Combining both — pool weekly, walk daily — suits many arthritis patients.",
      "Speak to a physio about NHS-referred hydrotherapy if pain limits walking.",
    ],
  },

  "/guides/heat-vs-cold-arthritis-pain": {
    path: "/guides/heat-vs-cold-arthritis-pain",
    title: "Heat vs Cold Therapy for Arthritis Pain",
    metaDescription:
      "Heat pack or ice pack for arthritis pain? A UK guide to when each helps most, how to use them safely, and evidence from UK healthcare pain services.",
    intro:
      "Heat and cold are the oldest self-management tools we have for joint pain, and — done properly — they remain some of the most useful. This guide explains when to reach for a hot water bottle versus a bag of frozen peas, based on UK healthcare pain-service advice and the arthritis charity guidance most physiotherapists follow.",
    optionA: {
      name: "Heat therapy",
      howItWorks:
        "Warms tissue, relaxes muscle spasm, increases blood flow and gates the transmission of pain signals.",
      bestFor:
        "Stiff, aching joints, morning stiffness in rheumatoid or ankylosing spondylitis, and muscle-driven low back pain.",
      sideEffects:
        "Burns if too hot or applied too long; should be avoided over active flares, broken skin or reduced sensation.",
      nhs: "Recommended by UK healthcare pain services and physiotherapists as a self-care measure.",
      cost: "£5–£20 for a wheat bag, hot water bottle or reusable heat pad.",
    },
    optionB: {
      name: "Cold therapy",
      howItWorks:
        "Reduces tissue temperature, narrows blood vessels, slows nerve conduction and damps down inflammation.",
      bestFor:
        "Swollen, warm, red joints in inflammatory flares, gout attacks and after activity that has aggravated a joint.",
      sideEffects:
        "Frostbite or nerve irritation if applied direct to skin or for too long; not for Raynaud's or poor circulation.",
      nhs: "Recommended for acute inflammatory flares by UK healthcare and rheumatology teams.",
      cost: "£0 (frozen peas!) to £15 for a reusable gel pack.",
    },
    sections: [
      {
        heading: "What heat and cold actually do",
        paragraphs: [
          "Heat opens up local blood vessels, brings warm blood to stiff tissue and helps muscles relax. It also reduces the sensitivity of pain receptors — a temporary but real effect. That's why a hot shower in the morning is often the single most helpful thing for rheumatoid or ankylosing spondylitis stiffness.",
          "Cold does the opposite: it narrows blood vessels, slows chemical activity in inflamed tissue and numbs the area. That makes it best for the swollen, throbbing, warm joint you get in a gout attack or a rheumatoid flare.",
        ],
      },
      {
        heading: "Simple rule of thumb",
        paragraphs: [
          "If the joint is stiff and achy, choose heat. If it is hot, swollen and angry, choose cold. If it's both — say, an osteoarthritic knee that's been overused — most people find alternating heat and cold sessions helps.",
          "This isn't a hard rule. Some people with rheumatoid arthritis prefer heat even during flares because the muscle-relaxing effect outweighs the mild pro-inflammatory effect. Trust your own body.",
        ],
      },
      {
        heading: "How to use each one safely",
        paragraphs: [
          "For heat: aim for pleasantly warm, not scalding. 15–20 minutes at a time, with a towel or clothing between skin and the heat source. Never sleep with an electric blanket or heat pad on. Avoid heat on skin with reduced sensation (from neuropathy or after some steroid injections).",
          "For cold: wrap an ice pack or bag of frozen peas in a thin tea towel — never straight onto the skin. 10–15 minutes maximum, with at least an hour off between applications. Skip cold on numb areas, on Raynaud's-affected fingers, or if you have poor circulation.",
        ],
      },
      {
        heading: "What the evidence says",
        paragraphs: [
          "Systematic reviews consistently show that superficial heat provides small but meaningful short-term pain relief in osteoarthritis, low back pain and rheumatoid arthritis. Cold has a weaker evidence base but is repeatedly shown to reduce pain and swelling after acute flares, and after exercise that has stirred up a joint.",
          "Neither modality changes the underlying disease. They are self-management tools that make daily life more bearable and can reduce reliance on painkillers — a genuinely useful thing given NSAID risks in older adults.",
        ],
      },
      {
        heading: "Combining with other self-care",
        paragraphs: [
          "Heat before exercise or stretching can help you move further; cold afterwards can settle any post-exercise swelling. Many physiotherapists teach this 'heat-move-cold' routine for stubborn joints.",
          "Contrast bathing — alternating warm and cold water — is popular anecdotally for hand and foot arthritis, though evidence is limited. If it feels good and skin tolerates it, it's harmless.",
        ],
      },
    ],
    table: [
      { label: "Best on stiff joints", a: "Yes", b: "No" },
      { label: "Best on hot, swollen joints", a: "No", b: "Yes" },
      { label: "Typical session", a: "15–20 min", b: "10–15 min" },
      { label: "Cost", a: "£5–£20", b: "£0–£15" },
      { label: "Avoid if", a: "Reduced sensation, over broken skin", b: "Raynaud's, poor circulation" },
    ],
    takeaways: [
      "Stiff and achy â†’ heat. Hot and swollen â†’ cold.",
      "Always use a barrier between skin and heat/ice; never sleep on either.",
      "Heat before movement, cold after can be a helpful routine.",
      "Both reduce pain temporarily; neither changes the disease.",
      "Stop and seek advice if pain increases or skin reacts.",
    ],
  },

  "/guides/mediterranean-diet-vs-anti-inflammatory-diet": {
    "path": "/guides/mediterranean-diet-vs-anti-inflammatory-diet",
    "title": "Mediterranean vs Anti-Inflammatory vs AIP Diet Compared",
    "h1": "Mediterranean vs anti-inflammatory diet: are they the same?",
    "metaDescription": "Mediterranean vs anti-inflammatory diet, plus AIP: how they differ, where they overlap and what NICE says about diet and arthritis. No diet is a cure.",
    "intro": "Mediterranean-style eating and diets labelled 'anti-inflammatory' often include similar foods, but the labels do not prove that a diet will reduce arthritis pain. This guide explains the overlap, what NICE says about rheumatoid arthritis and osteoarthritis, and how to make balanced food choices without unnecessary restrictions or supplement promises. For a practical eating plan, see our Mediterranean diet for arthritis guide.",
    "optionA": {
      "name": "Mediterranean diet",
      "howItWorks": "An eating pattern based on vegetables, fruit, wholegrains, beans, nuts, unsaturated oils and fish, with less red and processed meat.",
      "bestFor": "People looking for a balanced eating pattern. Having arthritis does not mean it will relieve their symptoms.",
      "sideEffects": "Adapt meals for allergies, dietary needs and your budget. Ask for individual advice if eating is difficult, you are losing weight unintentionally or you need a restricted diet.",
      "nhs": "NICE encourages Mediterranean principles for adults with rheumatoid arthritis while explaining that there is no strong evidence their arthritis will benefit. The NHS Eatwell Guide supports balanced eating; it is not an arthritis-treatment endorsement.",
      "cost": "It can use everyday foods such as oats, beans and frozen vegetables. There is no fixed weekly cost or need for specialist products."
    },
    "optionB": {
      "name": "Diet labelled 'anti-inflammatory'",
      "howItWorks": "A broad label that can describe quite different food plans. Some overlap with Mediterranean eating; others add food exclusions or supplements.",
      "bestFor": "Judge the actual food plan rather than its name. A label alone does not establish an arthritis benefit.",
      "sideEffects": "Cutting out food groups without a clinical reason can make balanced eating harder. Check proposed restrictions with a registered dietitian or your healthcare team.",
      "nhs": "Do not treat the label as a NICE or NHS recommendation. Follow condition-specific advice and check individual claims.",
      "cost": "Costs vary. Special foods, tests and supplements are not needed simply because a plan uses this label."
    },
    "sections": [
      {
        "heading": "How much overlap is there?",
        "paragraphs": [
          "Both approaches may emphasise vegetables, fruit, wholegrains, beans, nuts and unsaturated oils. There is no reliable percentage that describes every 'anti-inflammatory' diet because there is no single agreed version.",
          "Look at whether the plan is balanced, affordable and suitable for your health needs. The name of the diet does not tell you how well it treats arthritis."
        ]
      },
      {
        "heading": "What the arthritis guidance actually says",
        "paragraphs": [
          "For rheumatoid arthritis, NICE says there is no strong evidence that experimenting with diet will benefit the arthritis. Mediterranean principles can still be encouraged. Continue prescribed treatment and do not delay a rheumatology review while trying food changes.",
          "For osteoarthritis, NICE identifies tailored therapeutic exercise and weight management, when appropriate, as core treatments alongside information and support. It does not establish a Mediterranean diet as a proven arthritis-pain treatment.",
          "There is no supported promise here that you will feel better in 8-12 weeks. Changes in symptoms can have several causes, so do not use a short dietary trial as proof that a food treats your arthritis."
        ]
      },
      {
        "heading": "Food exclusions and supplements",
        "paragraphs": [
          "Do not routinely cut out gluten, dairy or nightshade vegetables to treat arthritis. If you have a diagnosed allergy, coeliac disease or another condition needing a special diet, follow your own clinical advice. Otherwise, discuss a proposed exclusion with a registered dietitian before removing a food group.",
          "Food and supplement capsules are not interchangeable. This comparison does not recommend an arthritis supplement or dose. NICE says not to offer glucosamine for osteoarthritis because there is no strong evidence of benefit. Ask a pharmacist or your healthcare team about supplement safety and interactions, and do not replace prescribed medicines with supplements."
        ]
      },
      {
        "heading": "What about the AIP (autoimmune protocol) diet?",
        "paragraphs": [
          "The autoimmune protocol (AIP) is a strict elimination diet. It removes groups of foods such as grains, dairy, eggs, legumes and nightshade vegetables for a period, then reintroduces them one at a time. That is a different approach from Mediterranean-style eating, which focuses on balance rather than removing whole food groups.",
          "NICE's rheumatoid arthritis guidance does not mention AIP specifically. It says there is no strong evidence that changing your diet will help your arthritis, but you can be encouraged to follow Mediterranean diet principles.",
          "Cutting out many foods at once can make it harder to eat a balanced diet. Do not stop prescribed medicines. If you are thinking about AIP or any elimination diet, talk to your GP, rheumatology team or a registered dietitian first, especially if you are underweight, frail, pregnant or losing weight without trying."
        ]
      },
      {
        "heading": "Building balanced meals in UK life",
        "paragraphs": [
          "You do not need exotic ingredients. Oats, wholegrain bread, beans, lentils, frozen vegetables, fruit and unsalted nuts can fit a balanced pattern. Choose foods you can afford, prepare and enjoy, allowing for allergies and dietary needs.",
          "The NHS advises at least two portions of fish a week, including one oily fish portion, for people who eat fish. This is general healthy-eating advice, not a proven arthritis-pain dose. Follow the NHS's separate limits for pregnancy and particular fish, or ask for advice if you do not eat fish.",
          "Choose unsaturated oils in small amounts. Olive, rapeseed and sunflower oils can all fit NHS advice; there is no need to describe ordinary vegetable oils as a cause of arthritis inflammation."
        ]
      },
      {
        "heading": "What to prioritise",
        "paragraphs": [
          "Start with one manageable balanced-eating change rather than a restrictive plan or a supplement purchase. If pain, fatigue, hand problems or your budget make food preparation difficult, ask your healthcare team about practical support or a dietitian referral.",
          "For people with osteoarthritis who are living with overweight or obesity, NICE says weight loss can reduce pain and improve function and quality of life. Any amount is likely to help, and losing 10% is likely to help more than 5%. Weight loss is not appropriate for everyone, particularly people who are underweight, frail or losing weight unintentionally. Agree an individual plan rather than following a generic target."
        ]
      }
    ],
    "table": [
      {
        "label": "Proven arthritis-pain benefit?",
        "a": "Not established by the NICE advice discussed here",
        "b": "The label does not establish a benefit"
      },
      {
        "label": "Defined pattern?",
        "a": "Recognisable principles with room for adaptation",
        "b": "No single agreed definition"
      },
      {
        "label": "Everyday food possible?",
        "a": "Yes",
        "b": "Depends on the plan"
      },
      {
        "label": "Food exclusions needed for arthritis?",
        "a": "Not routinely",
        "b": "Some plans add restrictions without a clear clinical reason"
      },
      {
        "label": "NICE position",
        "a": "Mediterranean principles can be encouraged in RA, with uncertainty about arthritis benefit explained",
        "b": "Check the actual plan and its claims; do not assume endorsement"
      }
    ],
    "takeaways": [
      "Mediterranean-style eating can be a balanced choice, but it is not a replacement for arthritis treatment.",
      "NICE says there is no strong evidence that diet experimentation will benefit rheumatoid arthritis.",
      "For osteoarthritis, tailored exercise and weight management when appropriate remain core treatments.",
      "Avoid unnecessary exclusions and do not buy supplements on the promise of an arthritis cure.",
      "Ask for advice tailored to your medicines, nutritional needs and circumstances."
    ],
    "editorialUpdatedAt": "2026-11-25",
    "question": "Mediterranean vs anti-inflammatory diet: are they the same?",
    "answer": "No. A Mediterranean-style diet is an eating pattern based on vegetables, fruit, wholegrains, beans, nuts and unsaturated oils, while \"anti-inflammatory diet\" is a broad label with no single agreed definition, and AIP (the autoimmune protocol) is a strict elimination diet. NICE says there is no strong evidence that changing diet will benefit rheumatoid arthritis, although Mediterranean principles can be encouraged, and food changes do not replace arthritis treatment.",
    "faqs": [
      {
        "q": "Which eating pattern should I choose?",
        "a": "Choose a balanced, affordable pattern you can sustain and adapt to your needs. Mediterranean principles are one option. NICE advises explaining the uncertainty about arthritis benefit rather than promising pain relief."
      },
      {
        "q": "Should I try an elimination diet or supplements?",
        "a": "Not routinely for arthritis. Discuss a proposed exclusion with a registered dietitian and check supplements with a pharmacist or your healthcare team. Follow specific advice for a diagnosed allergy, coeliac disease or another condition."
      },
      {
        "q": "How long before my arthritis improves?",
        "a": "There is no reliable time-to-benefit promise for either label. Continue your arthritis treatment and seek a review for persistent or worsening symptoms rather than waiting for a diet to work."
      }
    ],
    "disclaimer": "This is general information, not individual medical advice. Talk to your GP, rheumatology team, pharmacist or a registered dietitian if you want to change your diet, have nutritional concerns or are considering supplements. Do not stop or change prescribed treatment because of a diet plan."
  },

  "/guides/nhs-vs-private-rheumatology": {
    path: "/guides/nhs-vs-private-rheumatology",
    title: "UK healthcare vs Private Rheumatology in the UK",
    metaDescription:
      "UK healthcare vs private rheumatology — waiting times, costs, medication access and what genuinely changes if you go private in the UK.",
    intro:
      "Getting rheumatology care in the UK usually means the UK healthcare system, but private appointments can shorten waits and give you more choice over your consultant. This guide compares both routes honestly, so you can decide whether — and when — private is worth it.",
    optionA: {
      name: "UK healthcare rheumatology",
      howItWorks:
        "GP refers you; you're triaged; a rheumatologist assesses, orders tests, starts treatment on NICE-approved pathways. Fully funded.",
      bestFor:
        "The overwhelming majority of patients — care is high-quality and complete, if slower than private.",
      sideEffects:
        "Long waits (often 12–30+ weeks for first appointment), less continuity of consultant, limited appointment times.",
      nhs: "Universal, free at the point of use for UK residents.",
      cost: "£0 to the patient (prescription charges may apply in England).",
    },
    optionB: {
      name: "Private rheumatology",
      howItWorks:
        "Self-referral or GP letter to a private consultant, seen within days to weeks. Any prescribed medicines usually shift back to UK healthcare for long-term supply.",
      bestFor:
        "Getting a diagnosis faster, second opinions, more flexible appointment times, complex cases.",
      sideEffects:
        "Cost; not always straightforward to move biologics from private to NHS; less integration with your UK healthcare record.",
      nhs: "Runs alongside UK healthcare — most rheumatologists work in both.",
      cost: "£200–£350 first appointment, £150–£250 follow-ups, plus tests and imaging (often £150–£500).",
    },
    sections: [
      {
        heading: "What you actually get in each",
        paragraphs: [
          "In the UK healthcare system, care follows NICE pathways: bloods, imaging, DMARDs, biologics if criteria are met. Consultants change over time in some clinics; nurse-led follow-up is common. The clinical care is generally excellent, but access is rationed by waiting lists.",
          "Privately, you get a longer first appointment (typically 45–60 minutes), quick access to ultrasound or MRI, and the same consultant every time. The clinical decisions look very similar — most private rheumatologists work in the UK healthcare system too and follow the same guidelines.",
        ],
      },
      {
        heading: "Waiting times — the real reason people go private",
        paragraphs: [
          "In parts of the UK the wait for an UK healthcare first rheumatology appointment can be 20+ weeks, and longer for follow-up scans. When early inflammatory arthritis is suspected, that delay matters — every extra month before starting DMARDs adds a small but measurable risk of joint damage.",
          "A private first appointment is often available within 5–10 working days. If bloods and ultrasound confirm inflammation, a private consultant can start DMARDs immediately (usually on private prescription initially).",
        ],
      },
      {
        heading: "The medication transfer question",
        paragraphs: [
          "For most patients this is where private care gets complicated. Methotrexate and other conventional DMARDs can usually be transferred back to your UK healthcare GP as a 'shared care' arrangement, saving hundreds of pounds a year. Not all GP surgeries accept shared care immediately — it depends on local guidelines.",
          "Biologics are much harder to transfer. UK healthcare access requires NICE eligibility criteria met by UK healthcare records, which private records don't always satisfy directly. Many patients start biologics privately, then re-enter the UK healthcare system via a formal transfer that essentially repeats the eligibility assessment.",
        ],
      },
      {
        heading: "Cost — being realistic",
        paragraphs: [
          "A first private consultation is typically £200–£350; follow-ups £150–£250. Add £50–£150 for bloods, £150–£400 for MRI or ultrasound. So a full private diagnostic workup often costs £500–£1,000 before treatment starts.",
          "Some private health insurance policies cover this; some specifically exclude chronic conditions once diagnosed. Read the policy wording carefully — you cannot 'insure yourself' for arthritis after you're already diagnosed.",
        ],
      },
      {
        heading: "When private is worth it — and when it isn't",
        paragraphs: [
          "Private is often worth it if: you have new, potentially inflammatory joint symptoms and the UK healthcare system wait is over 3 months; you want a second opinion on a complex diagnosis; you need faster access to imaging; or you're symptomatic between UK healthcare appointments and want a bridging opinion.",
          "Private is usually not worth it if: you already have a diagnosis and an UK healthcare team; your treatment is stable; you only want private for 'comfort' rather than clinical urgency. The clinical decisions won't differ — you'd just be paying for the same guideline-based care faster.",
        ],
      },
      {
        heading: "A common hybrid approach",
        paragraphs: [
          "Many UK patients use a hybrid: one private appointment to get a rapid diagnosis and start treatment, then transfer conventional DMARDs to their GP under shared care, and re-enter the UK healthcare system system for long-term follow-up. This can dramatically shorten the diagnostic delay without long-term cost.",
        ],
      },
    ],
    table: [
      { label: "First appointment wait", a: "12–30+ weeks", b: "Within 1–2 weeks" },
      { label: "First appointment cost", a: "£0", b: "£200–£350" },
      { label: "Consultant continuity", a: "Variable", b: "Same consultant" },
      { label: "Imaging access", a: "Weeks–months", b: "Days" },
      { label: "Biologic access", a: "NICE-eligibility pathway", b: "Faster start; UK healthcare transfer complex" },
      { label: "Long-term follow-up", a: "Excellent (once in system)", b: "Often moved back to NHS" },
    ],
    takeaways: [
      "Private mostly buys speed, not different medicines.",
      "For suspected early inflammatory arthritis, speed matters clinically.",
      "Shared care lets you move DMARDs back to UK healthcare to control costs.",
      "Biologics are hardest to transfer privately â†’ NHS; plan accordingly.",
      "A one-off private consult can be a smart bridge into the UK healthcare system pathway.",
    ],
  },

  "/guides/febuxostat-vs-allopurinol": {
    path: "/guides/febuxostat-vs-allopurinol",
    title: "Febuxostat vs Allopurinol for Gout",
    metaDescription:
      "Febuxostat vs allopurinol for gout: UK-focused comparison of effectiveness, side effects, cardiovascular safety, UK healthcare eligibility and cost for long-term urate-lowering therapy.",
    intro:
      "Allopurinol and febuxostat are the two urate-lowering drugs used long term to prevent gout attacks in the UK. Both lower blood uric acid by blocking xanthine oxidase, but they differ in effectiveness at standard doses, cardiovascular safety, kidney handling and UK healthcare availability. This guide explains what NICE and the British Society for Rheumatology actually recommend, how each drug performs in practice, and when febuxostat is the sensible second choice.",
    optionA: {
      name: "Allopurinol",
      howItWorks:
        "Xanthine oxidase inhibitor. Lowers uric acid production. Standard first-line urate-lowering therapy in UK guidelines, titrated from 100 mg up to 900 mg/day to hit a target serum urate below 300–360 Âµmol/L.",
      bestFor:
        "Almost everyone starting long-term gout treatment. Effective, cheap, well studied over 60+ years, and safe for most people with mild to moderate kidney impairment when titrated slowly.",
      sideEffects:
        "Rash (common), rare but serious hypersensitivity syndrome (higher risk in people of Han Chinese, Thai or Korean ancestry with the HLA-B*5801 gene), mildly deranged liver enzymes. Acute gout flares in the first weeks of treatment.",
      nhs: "First-line urate-lowering therapy on the UK healthcare system per NICE NG219 (2022) and BSR guidance. Available on standard UK healthcare prescription.",
      cost: "Approximately £1–£3 per month at standard doses. Free with an UK healthcare prescription exemption.",
    },
    optionB: {
      name: "Febuxostat",
      howItWorks:
        "A newer, non-purine xanthine oxidase inhibitor. Licensed doses in the UK are 80 mg or 120 mg once daily. More potent per milligram than allopurinol, so a fixed dose often reaches target serum urate faster.",
      bestFor:
        "People who cannot tolerate allopurinol, those who fail to reach target urate on maximum allopurinol, and some patients with significant renal impairment where allopurinol dose titration is limited.",
      sideEffects:
        "Liver enzyme rise, nausea, headache, rash, and acute flares during initiation. A large cardiovascular safety trial (CARES, 2018) raised concerns about higher cardiovascular death rates versus allopurinol, though a later trial (FAST, 2020) in a UK/European population did not confirm this.",
      nhs: "Second-line on the UK healthcare system. NICE TA164 restricts it to patients intolerant of allopurinol or in whom allopurinol is contraindicated. Not first-choice.",
      cost: "Roughly £13–£20 per month for 80 mg tablets. Free with an UK healthcare prescription exemption.",
    },
    sections: [
      {
        heading: "What UK guidelines actually say",
        paragraphs: [
          "NICE NG219 (2022) and the British Society for Rheumatology are clear: allopurinol is first-line urate-lowering therapy for essentially all UK adults with gout who need long-term treatment. Febuxostat sits as a second-line option, reserved for people who cannot tolerate allopurinol or in whom it is contraindicated.",
          "This is not because febuxostat is a worse drug — it isn't. It reflects cost, decades of allopurinol safety data, and the unresolved cardiovascular question from the CARES trial. If allopurinol is well tolerated and reaches the target serum urate, there is no reason to switch.",
        ],
      },
      {
        heading: "Effectiveness — reaching the target urate",
        paragraphs: [
          "The whole point of urate-lowering therapy is to drop serum urate below 300–360 Âµmol/L (5–6 mg/dL) and keep it there. Below that threshold, existing urate crystals in joints slowly dissolve and new attacks become rare.",
          "At its full titrated dose (up to 900 mg/day, though most UK patients reach target on 300–500 mg), allopurinol gets 70–80% of people to target. The problem is that many are left under-treated on 100–300 mg because their GP doesn't titrate high enough.",
          "Febuxostat at 80 mg or 120 mg once daily reaches target urate in more people at a fixed dose than allopurinol 300 mg does — but the fair comparison is against properly titrated allopurinol, and there the difference narrows significantly.",
        ],
      },
      {
        heading: "The cardiovascular question",
        paragraphs: [
          "The CARES trial (published in the New England Journal of Medicine in 2018) enrolled US patients with gout and pre-existing cardiovascular disease. Febuxostat and allopurinol prevented similar numbers of cardiovascular events overall, but there was a higher rate of cardiovascular death and all-cause death in the febuxostat group. This prompted the MHRA to issue a warning and the EMA to update the label.",
          "The FAST trial (Lancet, 2020) was a UK, Danish and Swedish study of over 6,000 patients. It did not find a higher cardiovascular death rate on febuxostat versus allopurinol, which reassured many UK rheumatologists. Current UK practice treats febuxostat as safe in people without severe pre-existing cardiovascular disease, but avoids it in those with a history of major cardiovascular events where allopurinol is a reasonable alternative.",
        ],
      },
      {
        heading: "When allopurinol is not suitable",
        paragraphs: [
          "The main reasons a UK patient ends up on febuxostat are: a previous allopurinol rash or hypersensitivity, inability to reach target urate on the maximum tolerated allopurinol dose, or significant renal impairment where allopurinol titration is capped.",
          "People of Han Chinese, Thai or Korean ancestry are offered HLA-B*5801 testing before starting allopurinol because that gene raises the risk of severe cutaneous reactions (Stevens–Johnson syndrome). A positive test is a clear indication for febuxostat instead.",
        ],
      },
      {
        heading: "Kidney disease — a real difference",
        paragraphs: [
          "Allopurinol needs careful dose reduction in moderate to severe chronic kidney disease. UK guidance now allows titration up in CKD, but slowly and with close monitoring. In practice many patients with CKD are under-dosed.",
          "Febuxostat needs no dose adjustment in mild to moderate renal impairment and only cautious use in severe CKD. That makes it a practical option for patients where allopurinol titration keeps hitting a ceiling.",
        ],
      },
      {
        heading: "Starting either drug — the flare paradox",
        paragraphs: [
          "Both drugs frequently trigger gout attacks in the first weeks of treatment as urate crystals start to dissolve and shed from joints. This is expected, not a treatment failure. UK guidance recommends covering the first 3–6 months of urate-lowering therapy with a low-dose colchicine (usually 500 micrograms once or twice daily) or a low-dose NSAID if colchicine is not tolerated.",
          "The most common reason people stop urate-lowering therapy is stopping in the middle of an early flare. If your urate is coming down, do not stop the drug — that's when the flares are most likely, but also when the long-term benefit is beginning.",
        ],
      },
      {
        heading: "So which should you take?",
        paragraphs: [
          "For almost all UK adults with gout, allopurinol first — titrated properly to hit a serum urate target below 360 Âµmol/L. This is the NICE- and BSR-recommended route, it is far cheaper, and it has the longest safety record.",
          "Febuxostat is the right answer if you cannot tolerate allopurinol, if you have failed to reach target on the highest allopurinol dose you can take, or if kidney disease is limiting how high your allopurinol can go. In those situations it is often the drug that finally gets your urate under control.",
        ],
      },
    ],
    table: [
      { label: "UK guideline position", a: "First-line (NICE NG219, BSR)", b: "Second-line (NICE TA164)" },
      { label: "Typical dose", a: "100 â†’ 300–900 mg/day, titrated", b: "80 mg or 120 mg once daily" },
      { label: "Reaches urate target", a: "70–80% when properly titrated", b: "Higher at fixed dose vs allopurinol 300 mg" },
      { label: "Renal impairment", a: "Slow titration; capped in severe CKD", b: "No adjustment mild–moderate CKD" },
      { label: "Cardiovascular safety", a: "Preferred where CV disease present", b: "Signal in CARES, not confirmed in FAST" },
      { label: "Cost per month (NHS)", a: "£1–£3", b: "£13–£20" },
      { label: "Serious rash risk", a: "Rare; test HLA-B*5801 in at-risk ancestry", b: "Lower than allopurinol" },
    ],
    takeaways: [
      "Allopurinol is first-line urate-lowering therapy in the UK — titrate to a serum urate below 360 Âµmol/L.",
      "Febuxostat is second-line on the UK healthcare system, used when allopurinol is not tolerated, contraindicated, or not effective at maximum dose.",
      "Both drugs commonly trigger flares in the first weeks — cover with low-dose colchicine or NSAID for 3–6 months.",
      "People of Han Chinese, Thai or Korean ancestry should be HLA-B*5801 tested before starting allopurinol.",
      "Febuxostat is a useful alternative in significant kidney disease where allopurinol titration is limited.",
      "Do not stop urate-lowering therapy during an early flare — that's when it's starting to work.",
    ],
  },
  "/guides/yoga-vs-pilates-arthritis": {
    path: "/guides/yoga-vs-pilates-arthritis",
    title: "Yoga vs Pilates for Arthritis",
    metaDescription:
      "Yoga vs Pilates for arthritis: how each helps joint pain, stiffness, strength and balance, which is gentler on knees, hips and backs, and how to choose a safe UK class.",
    intro:
      "Both yoga and Pilates can help arthritis, and for most people the better choice is simply the one you will keep doing. As a rough guide, yoga suits you if stiffness, balance and stress are your main problems, while Pilates suits you if you want to build core and hip strength for back, hip or knee pain. Either works best as a gentle, adapted class taught by someone who understands arthritis, and both can be done on a chair. NICE recommends exercise as a core treatment for osteoarthritis, and yoga and Pilates are two good ways of doing it.",
    optionA: {
      name: "Yoga",
      howItWorks:
        "Combines held postures, slow movement between positions, breathing and relaxation. It mainly improves flexibility, balance and body awareness, with some strengthening from holding positions.",
      bestFor:
        "Stiffness, reduced range of movement, balance worries, stress and poor sleep linked to pain. Gentle, chair or 'yoga for arthritis' classes suit beginners.",
      sideEffects:
        "Deep twists, deep knee bends, inversions and pushing into end-of-range stretches can irritate sore joints. People with a hip replacement, osteoporosis or rheumatoid arthritis affecting the neck need specific adaptations.",
      nhs: "Not usually prescribed directly, but some NHS physiotherapy, falls and social prescribing services link to local gentle yoga or chair yoga classes.",
      cost: "Community and leisure-centre classes are often cheaper than private studios; free online chair yoga sessions are widely available.",
    },
    optionB: {
      name: "Pilates",
      howItWorks:
        "Slow, controlled exercises focused on deep abdominal and back muscles, hip control, posture and breathing. Mat Pilates uses body weight; studio Pilates adds spring-based equipment.",
      bestFor:
        "Low back pain, hip and knee osteoarthritis where muscle control is weak, posture concerns and rebuilding confidence in movement. Clinical Pilates is often run by physiotherapists.",
      sideEffects:
        "Some classic mat exercises involve lying flat, rolling or repeated forward bending, which may not suit osteoporosis, a recent hip replacement or a painful back. Getting up and down from the floor can be a barrier.",
      nhs: "Some NHS and community physiotherapy services run Pilates-based exercise classes, especially for back pain. Private clinical Pilates is common.",
      cost: "Mat classes cost similar to yoga; one-to-one or equipment-based studio sessions cost considerably more.",
    },
    sections: [
      {
        heading: "The short answer",
        paragraphs: [
          "There is no strong evidence that one is better than the other for arthritis. Both are low-impact, can be scaled to your ability, and combine strength, flexibility and control. Research reviews suggest both can modestly improve pain and function in osteoarthritis and back pain, and that the benefit depends far more on doing it regularly than on which method you pick.",
          "If you have never done either, try a beginners' class of each and ask yourself afterwards: did my joints feel better or worse the next day, did I enjoy it, and could I get to this class every week? Those three answers matter more than the label on the class.",
        ],
      },
      {
        heading: "How they differ in practice",
        paragraphs: [
          "Yoga tends to move you through a wider range of positions and spends more time on stretching, balance and relaxation. A typical gentle class includes standing balance work, seated or lying stretches and a calm ending. That makes it a good fit if you feel stiff and tense, or if worry about falling is creeping in.",
          "Pilates tends to stay in smaller, more controlled movements and focuses on switching on the deep muscles around the trunk and hips before you move. That makes it a good fit if your back or hips feel unstable or weak, or if you have been told your knee pain is linked to weak hip and thigh muscles.",
          "Many modern classes blend the two, and a good teacher of either will adapt the session to you.",
        ],
      },
      {
        heading: "By joint and condition",
        paragraphs: [
          "Knee osteoarthritis: both help, but avoid deep kneeling and deep squats. Use a cushion under the knees and keep bends within a comfortable range. Pilates-style hip and thigh strengthening is particularly useful.",
          "Hip osteoarthritis or hip replacement: after a hip replacement, follow your surgical team's movement precautions, which often mean avoiding deep bending, crossing the legs and twisting on the operated leg for a period. Tell the teacher before the class. Pilates side-lying hip work is often a good fit once you are cleared.",
          "Back pain and spinal arthritis: Pilates has the most research behind it for long-term low back pain, though yoga also helps. Avoid forcing deep forward bends or twists.",
          "Rheumatoid arthritis, psoriatic arthritis and ankylosing spondylitis: gentle movement helps stiffness. If rheumatoid arthritis affects your neck, avoid putting weight through the head and neck, such as in headstands, shoulder stands or 'plough'. For ankylosing spondylitis, yoga and Pilates that work on posture and spinal extension are often encouraged by rheumatology physiotherapists.",
          "Osteoporosis: avoid repeated or loaded forward bending and deep twisting of the spine, as in roll-ups and toe-touches. Ask for back-extension and balance work instead.",
        ],
      },
      {
        heading: "Making either one safe",
        paragraphs: [
          "Choose a beginners', gentle or arthritis-specific class, or chair-based yoga or Pilates if getting to the floor is hard. Tell the teacher about your arthritis, any joint replacements, osteoporosis and any recent flare. Move within a comfortable range: mild aching that settles within a day is normal, but sharp pain or pain that is worse the next day means you did too much, so do less next time rather than stop altogether.",
          "During a flare, rest the inflamed joint from loaded exercise but keep the rest of your body gently moving. Return to classes gradually as the flare settles.",
          "Check the teacher's training. Clinical Pilates and many yoga for health classes are run by physiotherapists or teachers with extra training in long-term conditions. You can also ask your GP or physiotherapist whether a local NHS, leisure-centre or charity class is available.",
        ],
      },
      {
        heading: "When to stop and get help",
        paragraphs: [
          "Stop and seek medical advice if a joint becomes hot, red and swollen, if you get new numbness or weakness, or if pain is severe and does not ease with rest. Call 999 for chest pain, sudden breathlessness or signs of a stroke. For a single hot, swollen joint with fever, get same-day help, as this can be a joint infection: call NHS 111 or go to A&E. For other worries, NHS 111 can advise.",
        ],
      },
    ],
    table: [
      { label: "Main focus", a: "Flexibility, balance, relaxation", b: "Core and hip strength, control, posture" },
      { label: "Best for", a: "Stiffness, balance, stress", b: "Back pain, weak hips and thighs" },
      { label: "Chair-based option", a: "Yes, widely available", b: "Yes, less common" },
      { label: "Watch out for", a: "Deep twists, inversions, kneeling", b: "Roll-ups and loaded forward bending" },
      { label: "Evidence for arthritis", a: "Modest benefit for pain and function", b: "Modest benefit, strongest for back pain" },
      { label: "Typical cost", a: "Low to moderate; free online sessions", b: "Moderate; one-to-one studio sessions cost more" },
    ],
    takeaways: [
      "Both yoga and Pilates are safe, low-impact options for most people with arthritis.",
      "Yoga leans towards flexibility and balance; Pilates leans towards core and hip strength.",
      "The best choice is the one you enjoy and will do every week.",
      "Tell the teacher about joint replacements, osteoporosis or neck involvement in rheumatoid arthritis.",
      "Mild aching that settles within a day is normal; pain worse the next day means ease off, not give up.",
    ],
  },
};

export function getComparisonArticle(path: string): ComparisonArticle | undefined {
  return COMPARISON_CONTENT[path];
}

/**
 * Hand-written, topic-specific meta descriptions for comparison routes
 * that don't have a full COMPARISON_CONTENT article yet. Keeps each
 * `/guides/*-vs-*` URL unique for search and answer engines instead of
 * falling back to the generic template string in ComparisonPage.
 */
export const COMPARISON_META_DESCRIPTIONS: Record<string, string> = {
  "/guides/topical-nsaid-vs-oral-nsaid-arthritis":
    "Topical vs oral NSAIDs for arthritis: which route works better for knee and hand osteoarthritis, and how stomach, kidney and heart risks differ between gels and tablets in UK practice.",
  "/guides/physiotherapy-vs-surgery-knee-arthritis":
    "Physiotherapy vs surgery for knee arthritis: when strengthening, weight loss and physio-led rehab can delay a knee replacement, and the point at which UK healthcare orthopaedic referral becomes the better option.",
  "/guides/yoga-vs-pilates-arthritis":
    "Yoga vs Pilates for arthritis: how each affects joint pain, flexibility and core strength, which is gentler on knees and hips, and how to choose the safer starting point for UK beginners.",
  "/guides/glucosamine-vs-turmeric-arthritis":
    "Glucosamine vs turmeric: NICE advice, uncertain benefits and supplement safety. Neither should replace recommended arthritis care.",
  "/guides/walking-stick-vs-crutch-arthritis":
    "Walking stick vs crutch for arthritis: which mobility aid best fits knee, hip or ankle joint pain, correct height and side, and how UK UK healthcare physiotherapists decide between the two.",
  "/guides/rollator-vs-walking-frame":
    "Rollator vs walking frame (Zimmer frame): a UK guide to which is safer for arthritis, when to move from a Zimmer to a wheeled rollator, and how to get one through the UK healthcare system or Occupational Therapy.",
  "/guides/steroid-injection-vs-hyaluronic-acid":
    "Steroid injection vs hyaluronic acid for knee arthritis: how quickly each works, how long relief lasts, UK healthcare availability, cost and which suits mild, moderate or severe osteoarthritis.",
  "/guides/gout-vs-pseudogout":
    "Gout vs pseudogout: how to tell these two crystal arthritis conditions apart by symptoms, joint pattern and blood tests, and why they need different long-term treatment in UK rheumatology.",
  "/guides/arthritis-vs-fibromyalgia":
    "Arthritis vs fibromyalgia: how joint pain differs from widespread body pain, why blood tests and imaging often look normal in fibromyalgia, and how UK GPs distinguish and manage each.",
  "/guides/tendonitis-vs-arthritis":
    "Tendonitis vs arthritis: how to tell soft-tissue tendon pain from true joint disease, which is more likely to settle on its own, and when a UK GP or physio referral is warranted.",
  "/guides/bursitis-vs-arthritis":
    "Bursitis vs arthritis: how inflamed bursae cause joint-adjacent pain that mimics arthritis, which is usually short-lived versus lifelong, and how UK clinicians tell them apart.",
  "/guides/sciatica-vs-hip-arthritis":
    "Sciatica vs hip arthritis: how nerve pain from the lower back is confused with hip joint pain, the tests that separate them, and why treatment differs sharply between the two.",
  "/guides/physio-self-referral-vs-gp-referral":
    "UK healthcare physio self-referral vs GP referral: which is faster in the UK for arthritis, what each route offers, and how to know when a GP appointment is still the right first step.",
  "/guides/pip-vs-attendance-allowance":
    "PIP or Attendance Allowance? Compare the age and care rules, and find out what changes when you reach State Pension age.",
  "/guides/blue-badge-vs-disability-parking":
    "Blue Badge vs general disability parking bays: how the UK Blue Badge scheme actually works for arthritis, how to apply, and what the difference is between council bays and Blue Badge entitlement.",
  "/guides/wet-vs-dry-heat-therapy":
    "Wet vs dry heat for arthritis joint pain: how hot baths, showers and hydrotherapy compare with heat pads and wheat bags, and which is better for stiffness, flares and deep joint aches.",
  "/guides/resistance-bands-vs-weights":
    "Resistance bands vs free weights for arthritis: which is safer for painful joints, how each builds the muscle that protects arthritic knees and hips, and how to choose the right starting point.",
  "/guides/standing-desk-vs-sitting-desk":
    "Standing desk vs sitting desk with arthritis: how prolonged sitting and prolonged standing each affect knee, hip and back pain, and how UK occupational therapists set up a workstation that alternates the two.",
  "/guides/magnesium-vs-vitamin-d":
    "Magnesium vs vitamin D for arthritis: what each does for muscle cramps, bone health and inflammation, UK UK healthcare guidance on deficiency, and whether you need one, the other or both.",
  "/guides/chair-yoga-vs-tai-chi":
    "Chair yoga vs tai chi for arthritis: how a seated yoga practice compares with tai chi for stiffness, balance and pain, and which is easier for beginners, older adults or people with severe joint disease.",
  "/guides/meditation-vs-cbt-arthritis-pain":
    "Meditation vs CBT for arthritis pain: how mindfulness meditation and cognitive behavioural therapy each change the experience of chronic joint pain, what the UK UK healthcare offers, and which suits you.",
  "/guides/cold-plunge-vs-warm-bath-arthritis":
    "Cold plunge vs warm bath for arthritis: when cold water immersion helps inflamed joints, when heat is safer for stiff arthritic joints, and the UK evidence for each approach to pain relief.",
  "/guides/dog-arthritis-supplements-vs-prescription":
    "Dog arthritis supplements vs prescription medication: how joint supplements (glucosamine, omega-3, green-lipped mussel) compare with vet-prescribed NSAIDs and monoclonal antibodies for canine arthritis.",
};

export function getComparisonMetaDescription(path: string): string | undefined {
  return COMPARISON_CONTENT[path]?.metaDescription ?? COMPARISON_META_DESCRIPTIONS[path];
}

/**
 * Evidence blocks for the /guides/*-vs-* pages that previously showed the
 * "detailed evidence is being written" placeholder. One entry per option,
 * two paragraphs each, written from NICE and NHS guidance.
 *
 * These blocks are the page content, not a clinical review. No review
 * attestation or review date is attached to them; `updated` is the date the
 * text changed and is the only date that should feed dateModified.
 */
export interface ComparisonEvidenceOption {
  option: string;
  paragraphs: string[];
}

export interface ComparisonEvidence {
  updated: string;
  options: ComparisonEvidenceOption[];
}

export const COMPARISON_EVIDENCE: Record<string, ComparisonEvidence> = {
  "/guides/steroid-injection-vs-hyaluronic-acid": {
    updated: "2026-12-29",
    options: [
      {
        option: "Steroid injection",
        paragraphs: [
          "NICE says to consider an intra-articular corticosteroid injection when other pharmacological treatments are ineffective or unsuitable, or to support therapeutic exercise (NG226). It also says to explain that the relief is short term, lasting 2 to 10 weeks.",
          "That makes it a bridge to exercise rather than a treatment in its own right, which is how the page should present it.",
        ],
      },
      {
        option: "Hyaluronic acid",
        paragraphs: [
          "NICE says not to offer intra-articular hyaluronan injections to manage osteoarthritis (NG226). That is a clear recommendation, not a gap, and the evidence section should say so in those terms.",
          "A reader who has been offered one privately is entitled to know what the guideline says, and to ask their clinician about it.",
        ],
      },
    ],
  },
  "/guides/cold-plunge-vs-warm-bath-arthritis": {
    updated: "2026-12-29",
    options: [
      {
        option: "Cold plunge",
        paragraphs: [
          "NICE has no recommendation on cold water immersion for osteoarthritis, and this page should not present it as a treatment. Cold water carries real risk: cold shock, an increase in blood pressure and heart rate, and breathing difficulty on entry, which is why outdoor swimming guidance treats it as something to build up to rather than start abruptly.",
          "Anyone with a heart condition, uncontrolled blood pressure, epilepsy or who is pregnant should ask a clinician before trying it. That is not a reason to avoid cold water entirely; it is a reason not to treat a plunge as arthritis care.",
        ],
      },
      {
        option: "Warm bath",
        paragraphs: [
          "There is also no NICE recommendation on heat for osteoarthritis. The NHS does suggest heat for stiffness and muscle spasm in its back pain advice, and warmth is widely used for comfort before exercise.",
          "The honest framing is comfort, not disease modification: heat may make it easier to move, and it does not change the joint. Take care with very hot water where skin sensation is reduced, as it can be in diabetes or after nerve damage.",
        ],
      },
    ],
  },
  "/guides/arthritis-vs-fibromyalgia": {
    updated: "2026-12-29",
    options: [
      {
        option: "Arthritis",
        paragraphs: [
          "Osteoarthritis is a condition of the whole joint, and NICE says it can be diagnosed without imaging in people aged 45 or over who have activity-related joint pain and morning stiffness lasting 30 minutes or less (NG226). Inflammatory arthritis is different: NICE says to refer urgently when there is persistent swelling of joints with no clear cause, even if blood tests are normal (NG100).",
          "That difference is the one that matters on this page. Osteoarthritis is managed with exercise and weight management where relevant. Inflammatory arthritis needs a specialist and treatment that starts within months, not years.",
        ],
      },
      {
        option: "Fibromyalgia",
        paragraphs: [
          "Fibromyalgia sits among the conditions NICE groups as chronic primary pain: pain that is not explained by another disease, and where the impact is out of proportion to any injury or observable change (NG193). There is no blood test or scan that confirms it. The diagnosis is made from the pattern of pain, fatigue, sleep and thinking difficulties, once other causes have been looked for.",
          "NICE offers a supervised group exercise programme for chronic primary pain, and says to consider acceptance and commitment therapy or cognitive behavioural therapy, delivered by someone trained in it. It does not offer biofeedback.",
        ],
      },
    ],
  },
  "/guides/bursitis-vs-arthritis": {
    updated: "2026-12-29",
    options: [
      {
        option: "Bursitis",
        paragraphs: [
          "Bursitis is inflammation of the fluid-filled sac that cushions a joint, not a disease of the joint surface. The NHS describes it as painful, tender and sometimes warm and swollen, most often at the shoulder, hip, elbow or knee, and says it usually settles within a few weeks with rest, ice and pain relief.",
          "There is no NICE guideline on bursitis, and it is not covered by NICE's osteoarthritis guideline. Where the diagnosis is unclear, the NHS says a GP may draw off fluid to check for infection or gout, which also distinguishes it from arthritis.",
        ],
      },
      {
        option: "Arthritis",
        paragraphs: [
          "Osteoarthritis is a long-term condition affecting the whole joint, and it does not usually settle in a few weeks. NICE says to diagnose it clinically in people aged 45 or over with activity-related pain and stiffness lasting 30 minutes or less (NG226).",
          "Inflammatory arthritis is different again: persistent swelling with prolonged morning stiffness needs an urgent referral, because NICE's three-month treatment window applies (NG100).",
        ],
      },
    ],
  },
  "/guides/tendonitis-vs-arthritis": {
    updated: "2026-12-29",
    options: [
      {
        option: "Tendonitis",
        paragraphs: [
          "Tendonitis is inflammation of a tendon after an injury, and it is not a disease of the joint. The NHS advises rest, ice and support for the first few days, then keeping the area moving as pain allows, and says a pharmacist can advise on pain relief, including an ibuprofen gel.",
          "It is diagnosed from the history and examination, usually without imaging. There is no NICE guideline on tendonitis, so the evidence section says that plainly rather than implying guideline backing it does not have.",
        ],
      },
      {
        option: "Arthritis",
        paragraphs: [
          "Arthritis is a condition of the joint itself, and it is not caused by a single injury. Osteoarthritis is diagnosed clinically in people 45 or over with activity-related pain and short morning stiffness (NG226), and managed with exercise and weight management where relevant.",
          "Inflammatory arthritis shows itself as persistent swelling, often of the small joints of the hands or feet, and needs urgent referral rather than a wait-and-see approach (NG100).",
        ],
      },
    ],
  },
  "/guides/gout-vs-pseudogout": {
    updated: "2026-12-29",
    options: [
      {
        option: "Gout",
        paragraphs: [
          "Gout is caused by urate crystals forming in and around a joint. NICE says to measure serum urate to confirm the clinical diagnosis, to consider aspirating joint fluid and looking for crystals when the diagnosis is uncertain, and to use imaging only when aspiration cannot be done (NG219).",
          "Long-term management is urate-lowering treatment with a treat-to-target strategy, aiming below 360 micromol/litre, started at a low dose and increased using monthly urate levels. NICE also says there is not enough evidence that any specific diet prevents flares, and advises a healthy balanced diet instead.",
        ],
      },
      {
        option: "Pseudogout",
        paragraphs: [
          "Pseudogout is caused by calcium pyrophosphate crystals rather than urate, and it can look identical: a sudden, hot, swollen joint. The distinction is made by examining joint fluid for the type of crystal.",
          "NICE has no guideline on pseudogout. NG219 covers gout only, so this page should say that rather than implying the same treatment applies. Management decisions sit with the clinician who has seen the joint.",
        ],
      },
    ],
  },
  "/guides/sciatica-vs-hip-arthritis": {
    updated: "2026-12-29",
    options: [
      {
        option: "Sciatica",
        paragraphs: [
          "Sciatica is nerve pain travelling down the leg, not pain coming from the hip joint. NICE says not to routinely offer imaging outside specialist settings, and not to offer gabapentinoids, other antiepileptics, oral corticosteroids or benzodiazepines, because there is no overall evidence of benefit and there is evidence of harm (NG59).",
          "Opioids are not offered for chronic sciatica. An epidural of local anaesthetic and steroid can be considered for acute severe sciatica, and spinal decompression can be considered when non-surgical treatment has not improved pain or function and the scan fits the symptoms.",
        ],
      },
      {
        option: "Hip arthritis",
        paragraphs: [
          "Hip osteoarthritis causes groin or hip pain that is worse with activity and stiffness that eases with movement. NICE says it can be diagnosed clinically without imaging in people 45 or over with the typical pattern (NG226).",
          "Exercise and weight management where relevant are the core treatments. Referral for a hip replacement is considered when symptoms substantially affect quality of life and non-surgical treatment has not worked, and NICE says age, sex, smoking, other conditions and body mass index are not reasons to exclude someone.",
        ],
      },
    ],
  },
  "/guides/topical-nsaid-vs-oral-nsaid-arthritis": {
    updated: "2026-12-29",
    options: [
      {
        option: "Topical NSAID",
        paragraphs: [
          "NICE says to offer a topical NSAID to people with knee osteoarthritis, and to consider one for osteoarthritis affecting other joints (NG226). It is the first pharmacological step in the guideline, used alongside exercise rather than instead of it.",
          "This page should not claim a strength advantage over oral treatment that NICE does not state. What the guideline does say is the order: topical first for the knee, and oral only if topical treatment is ineffective or unsuitable.",
        ],
      },
      {
        option: "Oral NSAID",
        paragraphs: [
          "An oral NSAID is considered when topical treatment is ineffective or unsuitable. NICE says to take account of gastrointestinal, kidney, liver and heart toxicity, and of the person's age, pregnancy, other medicines and other conditions, and to offer a gastroprotective treatment such as a proton pump inhibitor while an NSAID is being taken (NG226).",
          "Both routes share the same rule: use them alongside non-drug treatment, at the lowest effective dose for the shortest possible time, and review whether they are still needed.",
        ],
      },
    ],
  },
  "/guides/magnesium-vs-vitamin-d": {
    updated: "2026-12-29",
    options: [
      {
        option: "Magnesium",
        paragraphs: [
          "NICE has no recommendation on magnesium for osteoarthritis, and the osteoarthritis guideline does not treat supplements as a treatment for the condition. Where NICE has looked at a supplement it has been sceptical: it says not to offer glucosamine, because there is no strong evidence of benefit (NG226).",
          "The NHS position is that most people get the magnesium they need from a varied diet. A supplement is not a treatment for arthritis, and anyone taking one alongside prescribed medicines should check it with a pharmacist.",
        ],
      },
      {
        option: "Vitamin D",
        paragraphs: [
          "Vitamin D is different from the other supplements on this site, because there is a public health recommendation behind it. The NHS advises everyone to consider a daily vitamin D supplement through autumn and winter, and some groups to take one all year, to keep bones, teeth and muscles healthy.",
          "That is a general recommendation, not an arthritis treatment. NICE has no guideline recommending vitamin D for osteoarthritis pain. If a blood test shows a deficiency, the dose and follow-up are a clinical decision, not something to take from a web page.",
        ],
      },
    ],
  },
  "/guides/chair-yoga-vs-tai-chi": {
    updated: "2026-12-29",
    options: [
      {
        option: "Chair yoga",
        paragraphs: [
          "NICE offers therapeutic exercise to everyone with osteoarthritis, tailored to the person, including local muscle strengthening and general aerobic fitness, and says to consider supervised sessions (NG226). A chair-based routine is one way to do that, particularly if balance, kneeling or getting down to the floor is difficult.",
          "NICE does not name yoga, chair-based or otherwise, so the page should not claim a guideline recommends it. The recommendation is for exercise that strengthens and keeps you moving, and chair yoga fits that description.",
        ],
      },
      {
        option: "Tai chi",
        paragraphs: [
          "Tai chi is the same position: a form of exercise that can meet NICE's recommendation for tailored therapeutic exercise, without being named in the guideline. It involves slow, controlled movement, weight transfer and standing balance work, which suits the strengthening and balance aims of an osteoarthritis plan.",
          "Neither option is better than the other in the guideline, because the guideline does not compare styles. What NICE does say is that pain can increase when you start, and that sticking with it is what produces the benefit.",
        ],
      },
    ],
  },
  "/guides/resistance-bands-vs-weights": {
    updated: "2026-12-29",
    options: [
      {
        option: "Resistance bands",
        paragraphs: [
          "NICE recommends local muscle strengthening as part of therapeutic exercise for everyone with osteoarthritis (NG226). Bands are one way to load a muscle: the resistance rises as the band stretches, which makes them easy to use at home and gentle at the start.",
          "The guideline does not name bands, so the claim the page can make is that this is a legitimate way to do strengthening, not that it is the recommended method.",
        ],
      },
      {
        option: "Weights",
        paragraphs: [
          "Weights, whether dumbbells, ankle weights or machines, are the other common way to do the same strengthening work. NICE does not prefer one over the other; what it does say is that the programme should be tailored to the person and that supervised sessions are worth considering.",
          "The factor that matters in the evidence is progression and consistency, not the equipment. NICE also asks clinicians to explain that pain may increase when you start, and that regular, consistent exercise still helps the joint.",
        ],
      },
    ],
  },
  "/guides/wet-vs-dry-heat-therapy": {
    updated: "2026-12-29",
    options: [
      {
        option: "Wet heat",
        paragraphs: [
          "A warm bath, shower or warm water exercise is wet heat. NICE has no recommendation on it for osteoarthritis, and the evidence for heat as a symptom treatment is limited and short lived. The NHS does suggest heat for joint stiffness and muscle spasm, which is a reasonable basis for using it before exercise.",
          "Warm water exercise is a different claim from a warm bath: that is exercise, which NICE does recommend, done in water. The page should keep those two things apart.",
        ],
      },
      {
        option: "Dry heat",
        paragraphs: [
          "A heat pad, hot water bottle or wheat bag is dry heat, with the same limited evidence base and the same absence of a NICE recommendation. Its practical advantage is that it can be applied to one joint while you sit still, which suits hands, knees and shoulders.",
          "Safety matters more than the comparison: wrap the source in a towel, avoid falling asleep on it, and take extra care where skin sensation is reduced, because burns happen to people with neuropathy and to older skin.",
        ],
      },
    ],
  },
  "/guides/meditation-vs-cbt-arthritis-pain": {
    updated: "2026-12-29",
    options: [
      {
        option: "Meditation",
        paragraphs: [
          "NICE does not name meditation or mindfulness as a treatment for osteoarthritis or for chronic primary pain. That is not a finding against it; it means the guideline has not assessed it, so a page should not present it as recommended care.",
          "It can still be a reasonable way to manage stress and sleep alongside treatment, and it costs nothing to try. The page should say that in those terms rather than as a pain treatment.",
        ],
      },
      {
        option: "CBT",
        paragraphs: [
          "Cognitive behavioural therapy does appear in NICE guidance, but for chronic primary pain rather than for osteoarthritis. NG193 says to consider acceptance and commitment therapy or CBT for chronic primary pain, delivered by healthcare professionals with appropriate training, and it does not offer biofeedback.",
          "For osteoarthritis specifically, NICE's guideline recommends exercise, weight management where relevant and pain relief; it does not recommend psychological therapy for joint pain. Keeping those two statements apart is the whole job of this page.",
        ],
      },
    ],
  },
  "/guides/physiotherapy-vs-surgery-knee-arthritis": {
    updated: "2026-12-29",
    options: [
      {
        option: "Physiotherapy",
        paragraphs: [
          "Exercise is the treatment NICE offers to everyone with osteoarthritis, and it says to consider supervised therapeutic exercise sessions (NG226). Physiotherapy is how most people get that: an assessment, a programme tailored to the joint, and progression as strength improves.",
          "NICE is explicit that pain may increase when you start, and that regular, consistent exercise is what produces the improvement in pain, function and quality of life. That is worth saying, because stopping at the first flare is the commonest way an exercise plan fails.",
        ],
      },
      {
        option: "Surgery",
        paragraphs: [
          "For knee osteoarthritis, NICE says to consider referring for joint replacement when symptoms such as pain, stiffness, reduced function or deformity substantially affect quality of life, and non-surgical management has not worked or is unsuitable (NG226).",
          "The decision is a clinical assessment, not a score, and NICE says not to exclude people because of age, sex, smoking, other conditions or body mass index. Arthroscopy, where the joint is washed out or tidied, is not offered for osteoarthritis.",
        ],
      },
    ],
  },
  "/guides/blue-badge-vs-disability-parking": {
    updated: "2026-12-29",
    options: [
      {
        option: "Blue Badge",
        paragraphs: [
          "The Blue Badge is a national scheme run by local councils. In England there is an automatic route, which includes scoring 8 points or more on the moving around part of PIP, and a discretionary route for people who can walk only a short distance, with or without discomfort, or who would be a danger to themselves without a badge.",
          "A badge is issued by the council where you live and is recognised across the UK. Scotland, Wales and Northern Ireland publish their own versions of the rules, so the criteria are worth checking for the nation you live in rather than assuming England's apply.",
        ],
      },
      {
        option: "Disability parking",
        paragraphs: [
          "The bays and concessions themselves are set by whoever owns the land. Councils control on-street disabled bays and their own car parks, and each sets its own charging and time rules; supermarkets and private car parks set theirs separately.",
          "A Blue Badge is what entitles you to use them. There is no separate \"disability parking\" eligibility to apply for, and parking in a disabled bay without a badge is a penalty offence however much pain you are in.",
        ],
      },
    ],
  },
  "/guides/dog-arthritis-supplements-vs-prescription": {
    updated: "2026-12-29",
    options: [
      {
        option: "Supplements",
        paragraphs: [
          "No NICE guideline applies here, because NICE covers human health. Supplements for dogs are sold as feed or nutraceuticals rather than licensed medicines, so they are not held to the same evidence standard as a prescribed veterinary medicine.",
          "The safety point matters more than the comparison: human painkillers, including ibuprofen and paracetamol, can be seriously toxic to dogs. Never give a dog a medicine from your own cupboard, and tell your vet about anything you are already giving.",
        ],
      },
      {
        option: "Prescription",
        paragraphs: [
          "Prescribed treatment for canine osteoarthritis is a veterinary decision, made after an examination and sometimes imaging. Licensed veterinary medicines exist for pain and inflammation, and a vet can weigh them against the dog's age, kidney and liver function and other conditions.",
          "There is no guideline for us to cite, so this page should say that and send the reader to their vet, rather than implying a charity for people with arthritis can advise on a dog's prescription.",
        ],
      },
    ],
  },
  "/guides/physio-self-referral-vs-gp-referral": {
    updated: "2026-12-29",
    options: [
      {
        option: "Self-referral",
        paragraphs: [
          "The NHS says that in many areas you can get physiotherapy from an NHS community musculoskeletal service without a referral from a GP. Where that exists, it is usually the quickest route, and it does not cost anything.",
          "Availability varies by area, so the practical advice is to search for the MSK service covering your postcode, rather than assuming the route exists or does not.",
        ],
      },
      {
        option: "GP referral",
        paragraphs: [
          "A GP appointment is the route where self-referral is not available, and it is also the route for anything that needs assessing beyond the joint: new swelling, red flags, or a medicine review. Some surgeries have a first contact physiotherapist, who can assess a joint problem at the appointment and advise or refer on.",
          "NICE says to consider supervised therapeutic exercise for osteoarthritis (NG226), so a referral for physiotherapy is consistent with the guideline rather than a fallback. Private physiotherapy is also an option, and the NHS advises checking for MCSP and HCPC registration.",
        ],
      },
    ],
  },
  "/guides/pip-vs-attendance-allowance": {
    updated: "2026-12-29",
    options: [
      {
        option: "PIP",
        paragraphs: [
          "PIP is for people with a long-term condition who have difficulty with everyday tasks or getting around, and you can claim it whether or not you work. It has two parts, daily living and mobility, assessed separately, and entitlement depends on how difficult the activities are, not on the diagnosis.",
          "GOV.UK says you must expect difficulty on more than half the days over a 12-month period. New claims after State Pension age are limited, which is why the age at which someone claims matters.",
        ],
      },
      {
        option: "Attendance Allowance",
        paragraphs: [
          "Attendance Allowance is for people who have reached State Pension age and need help caring for themselves, or supervision, because of a physical or mental condition, and who have needed that help for at least six months. It has two weekly rates and no mobility part.",
          "It cannot be paid at the same time as PIP, and in Scotland Pension Age Disability Payment has replaced it. Both benefits are not means-tested, so savings and earnings do not decide entitlement.",
        ],
      },
    ],
  },
  "/guides/rollator-vs-walking-frame": {
    updated: "2026-12-29",
    options: [
      {
        option: "Rollator",
        paragraphs: [
          "NICE says walking aids, which it defines as including walking sticks, crutches, walking frames and rollators, can be considered for people with lower limb osteoarthritis (NG226). A rollator is the wheeled version, with brakes and usually a seat, so it suits someone covering more ground who needs to stop and rest.",
          "The guideline does not compare devices, so the page should not claim one is clinically superior. The choice turns on distance, balance, floor space at home and whether the person can use brakes reliably.",
        ],
      },
      {
        option: "Walking frame",
        paragraphs: [
          "A walking frame is lifted and placed with each step. That makes it slower over distance, but it gives the most support of the two, which is why it is often used indoors, early after surgery, or where balance is poor.",
          "Neither device is prescribed by the guideline for everyone. A physiotherapist or occupational therapist can assess which one is safer, set the height, and show how to use it, which matters more than the label on the box.",
        ],
      },
    ],
  },
  "/guides/walking-stick-vs-crutch-arthritis": {
    updated: "2026-12-29",
    options: [
      {
        option: "Walking stick",
        paragraphs: [
          "NICE names walking sticks among the walking aids that can be considered for lower limb osteoarthritis (NG226). A single stick is usually held in the hand opposite the painful hip or knee, and its main jobs are reducing load through the joint and improving confidence and balance.",
          "Height matters: a poorly fitted stick causes shoulder, wrist and back pain. A physiotherapist can set it and show the gait, which takes minutes and is worth asking for.",
        ],
      },
      {
        option: "Crutch",
        paragraphs: [
          "Crutches are also named in the same recommendation. They transfer more weight off a limb than a stick, and are commonly used after injury or surgery, or when one leg cannot take full load.",
          "They are harder work over distance and need more upper body strength and coordination. As with a stick, the fitting and the technique are what make the difference, so this is a physiotherapy question rather than a shopping one.",
        ],
      },
    ],
  },
  "/guides/standing-desk-vs-sitting-desk": {
    updated: "2026-12-29",
    options: [
      {
        option: "Standing desk",
        paragraphs: [
          "No NICE guideline compares standing and sitting desks, and the osteoarthritis guideline says nothing about workstations. Anyone claiming a guideline recommends one is overstating what exists.",
          "What the general advice supports is changing position regularly rather than holding either one. Standing all day brings its own problems, particularly for feet, calves and low backs, so the useful habit is alternating.",
        ],
      },
      {
        option: "Sitting desk",
        paragraphs: [
          "Sitting has the same absence of guideline evidence, and the same practical answer: the problem is not sitting as such, it is sitting still for hours without moving.",
          "For arthritis, the more useful adjustments are usually a chair that supports the back, a screen at eye level, and a reason to stand up every so often, which is cheaper than a new desk and easier to keep doing.",
        ],
      },
    ],
  },
};

export function getComparisonEvidence(path: string): ComparisonEvidence | undefined {
  return COMPARISON_EVIDENCE[path];
}
