// Auto-generated from health-topics upload. Do not edit by hand.
export type HealthTopicCategory =
  | 'Condition'
  | 'Medication'
  | 'Supplement'
  | 'Treatment'
  | 'Symptom'
  | 'Support';

export interface HealthTopicImage {
  src: string;
  alt: string;
  caption?: string;
  width: number;
  height: number;
}

export interface HealthTopicSection {
  heading: string;
  body: string;
  bullets?: string[];
  table?: { caption?: string; headers: string[]; rows: string[][] };
  image?: HealthTopicImage;
}

export interface HealthTopic {
  slug: string;
  title: string;
  subtitle: string;
  category: HealthTopicCategory;
  keywords: string[];
  sections: HealthTopicSection[];
  disclaimer: string;
}

export const healthTopics: HealthTopic[] = [
  {
    "slug": "fibromyalgia",
    "title": "Fibromyalgia",
    "subtitle": "Understanding widespread chronic pain",
    "category": "Condition",
    "keywords": [
      "fibromyalgia",
      "what is fibromyalgia?",
      "what causes fibromyalgia?",
      "symptoms",
      "how is it diagnosed?",
      "treatment options",
      "living with fibromyalgia"
    ],
    "sections": [
      {
        "heading": "What is Fibromyalgia?",
        "body": "Fibromyalgia is a long-term condition that causes pain all over the body. It is one of the most common chronic pain conditions, affecting millions of people worldwide. Unlike some other pain conditions, fibromyalgia does not cause inflammation or damage to tissues and joints — instead, it affects the way the brain and nervous system process pain signals, making the body more sensitive to pain than normal.\n\nThe condition is more common in women than men, and it often develops in middle age, although it can affect anyone at any age, including children. Many people with fibromyalgia also have other conditions such as irritable bowel syndrome (IBS), chronic fatigue syndrome, depression, and anxiety.",
        "bullets": []
      },
      {
        "heading": "What Causes Fibromyalgia?",
        "body": "The exact cause of fibromyalgia is not fully understood, but researchers believe it is related to changes in the way the central nervous system processes pain messages. Some people develop fibromyalgia after a physical trauma such as a car accident, surgery, or an infection. Others experience the gradual onset of symptoms with no clear trigger.\n\nThere may also be a genetic component — fibromyalgia tends to run in families, suggesting that certain genes may make a person more vulnerable to developing it. Psychological stress and emotional trauma can also trigger or worsen symptoms in some people.",
        "bullets": []
      },
      {
        "heading": "Symptoms",
        "body": "The main symptom of fibromyalgia is widespread pain throughout the body. However, the condition causes a wide range of other symptoms too:",
        "bullets": [
          "Persistent, dull aching pain that lasts for at least three months",
          "Extreme tiredness and fatigue, even after sleep",
          "Sleep problems — difficulty falling asleep or staying asleep",
          "Cognitive difficulties often called \"fibro fog\" — problems with memory, concentration, and thinking clearly",
          "Headaches and migraines",
          "Irritable bowel syndrome (IBS)",
          "Painful periods in women",
          "Sensitivity to temperature, light, and sound",
          "Restless leg syndrome",
          "Numbness or tingling in hands and feet"
        ]
      },
      {
        "heading": "How is it Diagnosed?",
        "body": "There is no specific test for fibromyalgia. Doctors diagnose it based on a patient's symptoms and by ruling out other conditions. Typically, a diagnosis is made when widespread pain has been present for more than three months and no other underlying condition explains it. Blood tests and imaging scans may be done to rule out other causes of pain, such as rheumatoid arthritis or lupus.",
        "bullets": []
      },
      {
        "heading": "Treatment Options",
        "body": "While there is no cure for fibromyalgia, a combination of treatments can help manage symptoms and improve quality of life. Treatment is usually tailored to each person's specific symptoms and may include:",
        "bullets": [
          "Medications — including painkillers, antidepressants (such as amitriptyline), and anticonvulsants",
          "Exercise — gentle activities such as swimming, walking, and yoga have been shown to reduce pain and improve energy levels",
          "Cognitive behavioural therapy (CBT) — talking therapy to help change the way you think about pain",
          "Lifestyle changes — improving sleep habits, managing stress, and pacing activities",
          "Complementary therapies — such as acupuncture, massage, and mindfulness"
        ]
      },
      {
        "heading": "Living with Fibromyalgia",
        "body": "Living with fibromyalgia can be challenging, but many people find ways to manage their symptoms effectively. It is important to pace yourself, avoid overexertion, and build a support network of family, friends, and healthcare professionals. Joining a fibromyalgia support group can also be helpful, as it provides an opportunity to connect with others who understand what you are going through.\n\nLearning to listen to your body and rest when needed is important, but so is staying as active as possible. Regular, gentle exercise is one of the most effective ways to reduce pain and fatigue over time.",
        "bullets": []
      }
    ],
    "disclaimer": "Medical Disclaimer: This content is for informational purposes only and does not replace professional medical advice. Always consult your doctor or healthcare provider for diagnosis and treatment."
  },
  {
    "slug": "amitriptyline",
    "title": "Amitriptyline",
    "subtitle": "A medication used for pain and depression",
    "category": "Medication",
    "keywords": [
      "amitriptyline",
      "what is amitriptyline?",
      "how does it work?",
      "common uses",
      "how to take it",
      "side effects",
      "who should not take amitriptyline?",
      "important precautions"
    ],
    "sections": [
      {
        "heading": "What is Amitriptyline?",
        "body": "Amitriptyline is a type of medicine known as a tricyclic antidepressant. While it was originally developed to treat depression, it is now widely used at lower doses to help manage chronic pain conditions such as fibromyalgia, nerve pain (neuropathy), and migraines. It is also used to help with sleep problems associated with pain conditions.",
        "bullets": []
      },
      {
        "heading": "How Does it Work?",
        "body": "Amitriptyline works by affecting the levels of certain chemicals in the brain — particularly serotonin and noradrenaline. These chemicals play a role in regulating mood, pain signals, and sleep. By increasing the availability of these chemicals, amitriptyline can reduce pain sensitivity, improve sleep quality, and lift mood.\n\nWhen used for pain, amitriptyline is usually prescribed at much lower doses than when it is used for depression. Even at these lower doses, it can be very effective at reducing chronic pain and improving sleep.",
        "bullets": []
      },
      {
        "heading": "Common Uses",
        "body": "",
        "bullets": [
          "Fibromyalgia",
          "Nerve pain (neuropathic pain)",
          "Chronic headaches and migraines",
          "Depression and anxiety",
          "Irritable bowel syndrome (IBS)",
          "Sleep disorders related to chronic pain",
          "Interstitial cystitis (bladder pain)"
        ]
      },
      {
        "heading": "How to Take It",
        "body": "Amitriptyline is taken as a tablet, usually once a day, typically in the evening. This is because it can cause drowsiness, which can actually be beneficial for those struggling with sleep. Your doctor will usually start you on a low dose and gradually increase it to find the dose that works best for you.\n\nIt is important to take amitriptyline exactly as prescribed by your doctor. Do not stop taking it suddenly without speaking to your doctor first, as this can cause withdrawal symptoms.",
        "bullets": []
      },
      {
        "heading": "Side Effects",
        "body": "Like all medicines, amitriptyline can cause side effects, although not everyone experiences them. Common side effects include:\n\nMost side effects are mild and tend to improve as your body gets used to the medication. If side effects are troublesome, speak to your doctor — they may be able to adjust your dose or suggest alternatives.",
        "bullets": [
          "Drowsiness and dizziness (especially when first starting the medication)",
          "Dry mouth",
          "Constipation",
          "Blurred vision",
          "Weight gain",
          "Difficulty urinating",
          "Low blood pressure when standing up (postural hypotension)"
        ]
      },
      {
        "heading": "Who Should Not Take Amitriptyline?",
        "body": "Amitriptyline is not suitable for everyone. It should be used with caution in people with heart conditions, epilepsy, glaucoma, or urinary problems. It is also not recommended for people who have recently had a heart attack. Always tell your doctor about all other medications you are taking, as amitriptyline can interact with many other drugs.",
        "bullets": []
      },
      {
        "heading": "Important Precautions",
        "body": "If you are taking amitriptyline, avoid drinking alcohol as it can increase the sedative effects of the medication. Be careful when driving or operating machinery until you know how the medication affects you. If you are pregnant or breastfeeding, speak to your doctor before taking amitriptyline.",
        "bullets": []
      }
    ],
    "disclaimer": "Medical Disclaimer: This content is for informational purposes only. Always follow your doctor's instructions regarding medication."
  },
  {
    "slug": "naproxen",
    "title": "Naproxen",
    "subtitle": "A common anti-inflammatory painkiller",
    "category": "Medication",
    "keywords": [
      "naproxen",
      "what is naproxen?",
      "how does it work?",
      "common uses",
      "how to take it",
      "side effects",
      "who should avoid naproxen?",
      "naproxen vs ibuprofen"
    ],
    "sections": [
      {
        "heading": "What is Naproxen?",
        "body": "Naproxen is a non-steroidal anti-inflammatory drug (NSAID). It is used to relieve pain, reduce inflammation (swelling), and lower fever. Naproxen is commonly used for conditions such as arthritis, gout, menstrual pain, muscle aches, headaches, and back pain. It is available on prescription and also over-the-counter (in lower doses) at pharmacies.",
        "bullets": []
      },
      {
        "heading": "How Does it Work?",
        "body": "Naproxen works by blocking the production of prostaglandins — chemicals in the body that trigger pain, inflammation, and fever. By reducing prostaglandin production, naproxen reduces pain and swelling at the site of injury or inflammation.",
        "bullets": []
      },
      {
        "heading": "Common Uses",
        "body": "",
        "bullets": [
          "Osteoarthritis and rheumatoid arthritis",
          "Gout attacks",
          "Muscle and joint pain",
          "Back pain",
          "Menstrual (period) pain",
          "Headaches and migraines",
          "Ankylosing spondylitis",
          "Tendonitis and bursitis"
        ]
      },
      {
        "heading": "How to Take It",
        "body": "Naproxen is taken as a tablet or liquid. It should always be taken with or after food to reduce the risk of stomach problems. The standard adult dose is 250mg to 500mg twice daily. Always follow your doctor's or pharmacist's instructions on dosage.\n\nDo not take naproxen for longer than directed without medical advice, as long-term use can increase the risk of serious side effects.",
        "bullets": []
      },
      {
        "heading": "Side Effects",
        "body": "",
        "bullets": [
          "Stomach upset, indigestion, or heartburn",
          "Nausea",
          "Headache",
          "Dizziness",
          "Drowsiness",
          "Skin rash",
          "In rare cases, stomach ulcers or bleeding"
        ]
      },
      {
        "heading": "Who Should Avoid Naproxen?",
        "body": "Naproxen is not suitable for everyone. People with stomach ulcers, kidney or liver problems, heart disease, or high blood pressure should use naproxen with caution or avoid it altogether. It is also not recommended during pregnancy, especially in the third trimester. Children under 16 should not take naproxen unless prescribed by a doctor.",
        "bullets": []
      },
      {
        "heading": "Naproxen vs Ibuprofen",
        "body": "Both naproxen and ibuprofen are NSAIDs and work in a similar way. However, naproxen lasts longer in the body, so it is taken less frequently. Ibuprofen is generally considered milder and is more commonly available over the counter. Your doctor will advise which is more appropriate for your condition.",
        "bullets": []
      }
    ],
    "disclaimer": "Medical Disclaimer: Always take medication as directed by your doctor or pharmacist. Do not exceed the recommended dose."
  },
  {
    "slug": "plantar-fasciitis",
    "title": "Plantar Fasciitis",
    "subtitle": "Heel and foot pain explained",
    "category": "Condition",
    "keywords": [
      "plantar fasciitis",
      "what is plantar fasciitis?",
      "causes and risk factors",
      "symptoms",
      "treatment",
      "recovery"
    ],
    "sections": [
      {
        "heading": "What is Plantar Fasciitis?",
        "body": "Plantar fasciitis is one of the most common causes of heel pain. It involves inflammation of a thick band of tissue — the plantar fascia — that runs across the bottom of your foot, connecting your heel bone to your toes. The condition causes sharp, stabbing pain that is usually worst with the first few steps in the morning or after sitting for a long time.",
        "bullets": []
      },
      {
        "heading": "Causes and Risk Factors",
        "body": "Plantar fasciitis is caused by excessive strain or repetitive stress on the plantar fascia, leading to small tears and inflammation. Risk factors include:",
        "bullets": [
          "Being overweight — extra weight puts more stress on the plantar fascia",
          "Occupation — jobs that involve standing for long periods on hard floors",
          "Certain types of exercise — running, dancing, and other high-impact activities",
          "Foot mechanics — having flat feet, a high arch, or an abnormal walking pattern",
          "Age — the condition is most common between 40 and 60",
          "Wearing shoes with poor arch support or thin soles"
        ]
      },
      {
        "heading": "Symptoms",
        "body": "The hallmark symptom is a stabbing pain near the heel, usually on the bottom of the foot. This pain is typically worst after long periods of rest (such as first thing in the morning) and may improve with activity, but often returns after prolonged standing or exercise. Some people also experience:",
        "bullets": [
          "Stiffness in the heel and arch",
          "Swelling around the heel",
          "Pain that is worse after (not during) exercise"
        ]
      },
      {
        "heading": "Treatment",
        "body": "Most cases of plantar fasciitis improve with conservative treatments over several months:",
        "bullets": [
          "Rest — reduce or modify activities that cause pain",
          "Ice — apply ice to the affected area for 15–20 minutes several times daily",
          "Stretching exercises — calf stretches and plantar fascia stretches",
          "Supportive footwear — shoes with good arch support and cushioning",
          "Orthotics — shoe inserts to distribute pressure more evenly",
          "Pain relief — NSAIDs such as ibuprofen or naproxen",
          "Physiotherapy",
          "Night splints",
          "Corticosteroid injections — for persistent cases"
        ]
      },
      {
        "heading": "Recovery",
        "body": "With proper treatment, most people recover fully from plantar fasciitis, although it can take several months. Surgery is rarely needed and is only considered when other treatments have failed. Maintaining a healthy weight, wearing supportive shoes, and doing regular stretching exercises can help prevent recurrence.",
        "bullets": []
      }
    ],
    "disclaimer": "Medical Disclaimer: This content is for informational purposes only. See a healthcare professional for diagnosis and personalised treatment."
  },
  {
    "slug": "lupus",
    "title": "Lupus",
    "subtitle": "An autoimmune condition affecting multiple body systems",
    "category": "Condition",
    "keywords": [
      "lupus",
      "what is lupus?",
      "what causes lupus?",
      "common symptoms",
      "diagnosis",
      "treatment",
      "living with lupus"
    ],
    "sections": [
      {
        "heading": "What is Lupus?",
        "body": "Lupus (systemic lupus erythematosus, or SLE) is a chronic autoimmune disease in which the body's immune system, which normally protects against infection, mistakenly attacks healthy tissue. This can cause inflammation and damage in many different parts of the body, including the skin, joints, kidneys, heart, lungs, and brain.\n\nLupus is a complex and unpredictable condition, with periods of flares (when symptoms worsen) and remissions (when symptoms improve or disappear). It affects women far more than men — about 9 out of 10 cases are in women — and tends to develop during the childbearing years (ages 15–45).",
        "bullets": []
      },
      {
        "heading": "What Causes Lupus?",
        "body": "The exact cause of lupus is unknown, but it is thought to result from a combination of genetic, hormonal, and environmental factors. People with certain gene variants may be more likely to develop lupus, particularly when triggered by something in their environment such as sunlight, infections, or medications.",
        "bullets": []
      },
      {
        "heading": "Common Symptoms",
        "body": "",
        "bullets": [
          "A butterfly-shaped rash across the cheeks and nose (malar rash)",
          "Extreme fatigue",
          "Joint pain, stiffness, and swelling",
          "Sensitivity to sunlight (photosensitivity)",
          "Skin rashes",
          "Fever",
          "Hair loss",
          "Mouth ulcers",
          "Chest pain when breathing deeply",
          "Kidney problems",
          "Depression and anxiety"
        ]
      },
      {
        "heading": "Diagnosis",
        "body": "Diagnosing lupus can be challenging because its symptoms mimic many other conditions. Doctors use a combination of physical examination, blood tests, urine tests, and sometimes biopsies to reach a diagnosis. There is no single test that can definitively diagnose lupus.",
        "bullets": []
      },
      {
        "heading": "Treatment",
        "body": "Lupus cannot be cured, but treatment can help control symptoms and prevent flares. Treatment may include:",
        "bullets": [
          "Hydroxychloroquine — an antimalarial drug that reduces inflammation",
          "NSAIDs — for joint pain and fever",
          "Corticosteroids — to control severe inflammation",
          "Immunosuppressants — for severe or organ-threatening disease",
          "Lifestyle measures — avoiding sun exposure, getting adequate rest, and managing stress"
        ]
      },
      {
        "heading": "Living with Lupus",
        "body": "Living with lupus requires ongoing management and regular medical monitoring. People with lupus should have regular check-ups to monitor organ function, especially kidney health. Sun protection is essential — wearing high-SPF sunscreen and protective clothing can help prevent flares. Many people with lupus lead full and active lives with the right support and treatment.",
        "bullets": []
      }
    ],
    "disclaimer": "Medical Disclaimer: This is general information only. Speak to a specialist rheumatologist for personalised care."
  },
  {
    "slug": "carpal-tunnel",
    "title": "Carpal Tunnel Syndrome",
    "subtitle": "Numbness, tingling, and weakness in the hand",
    "category": "Condition",
    "keywords": [
      "carpal tunnel syndrome",
      "what is carpal tunnel syndrome?",
      "causes and risk factors",
      "symptoms",
      "treatment"
    ],
    "sections": [
      {
        "heading": "What is Carpal Tunnel Syndrome?",
        "body": "Carpal tunnel syndrome (CTS) is a condition that causes numbness, tingling, and sometimes pain in the hand and fingers. It is caused by compression of the median nerve as it passes through the carpal tunnel — a narrow passageway in the wrist. CTS is one of the most common nerve disorders, affecting millions of people.",
        "bullets": []
      },
      {
        "heading": "Causes and Risk Factors",
        "body": "",
        "bullets": [
          "Repetitive hand and wrist movements (e.g. typing, using a mouse)",
          "Pregnancy (due to fluid retention)",
          "Obesity",
          "Diabetes",
          "Underactive thyroid (hypothyroidism)",
          "Rheumatoid arthritis",
          "Wrist injuries or fractures",
          "Family history of CTS"
        ]
      },
      {
        "heading": "Symptoms",
        "body": "",
        "bullets": [
          "Numbness, tingling, or \"pins and needles\" in the thumb, index, middle, and ring fingers",
          "Pain in the hand and wrist, sometimes extending up the arm",
          "Weakness in the hand — difficulty gripping objects",
          "Symptoms often worse at night or after prolonged hand use",
          "Dropping things"
        ]
      },
      {
        "heading": "Treatment",
        "body": "Treatment depends on the severity of symptoms. Mild to moderate cases often improve with conservative measures:\n\nFor severe or persistent cases, carpal tunnel release surgery is highly effective. This involves cutting the ligament pressing on the median nerve to relieve pressure.",
        "bullets": [
          "Wrist splints — worn especially at night to keep the wrist in a neutral position",
          "Corticosteroid injections — to reduce inflammation",
          "Physiotherapy exercises",
          "Avoiding activities that worsen symptoms",
          "Treating underlying conditions (e.g. managing diabetes)"
        ]
      }
    ],
    "disclaimer": "Medical Disclaimer: See your GP if you experience persistent numbness or weakness in your hands."
  },
  {
    "slug": "collagen",
    "title": "Collagen",
    "subtitle": "The body's most abundant structural protein",
    "category": "Supplement",
    "keywords": [
      "collagen",
      "what is collagen?",
      "types of collagen",
      "why collagen matters for health",
      "collagen supplements",
      "foods that support collagen production"
    ],
    "sections": [
      {
        "heading": "What is Collagen?",
        "body": "Collagen is the most abundant protein in the human body, making up about 30% of all protein. It is the main structural component of connective tissues — including skin, tendons, ligaments, cartilage, and bones. Think of collagen as the \"glue\" that holds the body together, providing structure, strength, and elasticity to tissues.",
        "bullets": []
      },
      {
        "heading": "Types of Collagen",
        "body": "There are at least 28 different types of collagen, but the most common are:",
        "bullets": [
          "Type I — found in skin, tendons, bones, and ligaments (the most abundant)",
          "Type II — found in cartilage, important for joint health",
          "Type III — found in skin and blood vessels",
          "Type IV — found in the basement membrane of organs"
        ]
      },
      {
        "heading": "Why Collagen Matters for Health",
        "body": "Collagen plays a vital role in keeping skin plump and youthful, joints flexible and pain-free, bones strong, and gut lining intact. As we age, the body produces less collagen — production begins to decline in our mid-20s, and by our 40s and 50s, the reduction becomes more noticeable. This contributes to wrinkles, joint stiffness, and weaker bones.",
        "bullets": []
      },
      {
        "heading": "Collagen Supplements",
        "body": "Collagen supplements (typically in the form of hydrolysed collagen or collagen peptides) have become very popular. Research suggests that supplementing with collagen may:\n\nCollagen supplements are generally considered safe. They are available as powders, capsules, and liquids. Marine (fish-derived) and bovine (cow-derived) collagen are the most common sources.",
        "bullets": [
          "Improve skin hydration and elasticity",
          "Reduce joint pain — particularly in osteoarthritis",
          "Support bone density",
          "Help with muscle recovery after exercise"
        ]
      },
      {
        "heading": "Foods That Support Collagen Production",
        "body": "",
        "bullets": [
          "Bone broth (a natural source of collagen)",
          "Chicken and fish (especially the skin)",
          "Eggs",
          "Vitamin C-rich foods (citrus, berries, peppers) — essential for collagen synthesis",
          "Zinc-rich foods (pumpkin seeds, nuts, meat)"
        ]
      }
    ],
    "disclaimer": "Medical Disclaimer: Supplements are not a substitute for a balanced diet. Consult your doctor before starting any new supplement."
  },
  {
    "slug": "ibuprofen",
    "title": "Ibuprofen",
    "subtitle": "One of the most widely used pain relievers",
    "category": "Medication",
    "keywords": [
      "ibuprofen",
      "what is ibuprofen?",
      "how does it work?",
      "what is it used for?",
      "dosage and how to take it",
      "side effects",
      "who should avoid ibuprofen?"
    ],
    "sections": [
      {
        "heading": "What is Ibuprofen?",
        "body": "Ibuprofen is a non-steroidal anti-inflammatory drug (NSAID). It is one of the most commonly used over-the-counter medications in the world, used to relieve mild to moderate pain, reduce inflammation, and lower fever. It is available in tablets, capsules, gels, and liquid form.",
        "bullets": []
      },
      {
        "heading": "How Does it Work?",
        "body": "Like other NSAIDs, ibuprofen works by blocking enzymes (COX-1 and COX-2) that produce prostaglandins — chemicals responsible for pain, inflammation, and fever. By reducing prostaglandin levels, ibuprofen effectively eases pain and reduces swelling.",
        "bullets": []
      },
      {
        "heading": "What is it Used For?",
        "body": "",
        "bullets": [
          "Headaches and migraines",
          "Dental pain",
          "Back pain and muscle aches",
          "Period pain",
          "Cold and flu symptoms",
          "Joint pain from arthritis",
          "Sprains and strains",
          "Fever in adults and children (specific children's formulations)"
        ]
      },
      {
        "heading": "Dosage and How to Take it",
        "body": "Always take ibuprofen with or after food to protect the stomach. The usual adult dose is 200–400mg up to three times a day. Do not exceed 1,200mg in 24 hours unless directed by a doctor. Do not take for more than 10 days for pain, or 3 days for fever, without medical advice.",
        "bullets": []
      },
      {
        "heading": "Side Effects",
        "body": "",
        "bullets": [
          "Stomach pain, nausea, or indigestion",
          "Heartburn",
          "Headache",
          "Dizziness",
          "Raised blood pressure with prolonged use",
          "In rare cases: stomach ulcers, kidney problems, or allergic reactions"
        ]
      },
      {
        "heading": "Who Should Avoid Ibuprofen?",
        "body": "Ibuprofen is not suitable for everyone. Avoid it if you have stomach ulcers, kidney disease, heart failure, or if you are in the third trimester of pregnancy. Children under 3 months should not be given ibuprofen. People with asthma should check with their doctor, as ibuprofen can trigger asthma attacks in some individuals.",
        "bullets": []
      }
    ],
    "disclaimer": "Medical Disclaimer: Always follow the dosage instructions on the label or those given by your pharmacist or doctor."
  },
  {
    "slug": "osteoarthritis",
    "title": "Osteoarthritis",
    "subtitle": "The most common form of arthritis",
    "category": "Condition",
    "keywords": [
      "osteoarthritis",
      "what is osteoarthritis?",
      "causes and risk factors",
      "symptoms",
      "treatment"
    ],
    "sections": [
      {
        "heading": "What is Osteoarthritis?",
        "body": "Osteoarthritis (OA) is the most common form of arthritis and a leading cause of pain and disability worldwide. It is a degenerative joint disease in which the protective cartilage that cushions the ends of bones gradually wears down over time. As the cartilage deteriorates, bones can begin to rub against each other, causing pain, stiffness, and swelling.\n\nOA can affect any joint in the body, but it most commonly affects the knees, hips, hands, and spine. It becomes more common with age, but it is not simply an inevitable part of ageing — lifestyle factors, genetics, and previous injuries all play a role.",
        "bullets": []
      },
      {
        "heading": "Causes and Risk Factors",
        "body": "",
        "bullets": [
          "Age — risk increases significantly after 50",
          "Sex — women are more likely to develop OA, especially after menopause",
          "Obesity — excess weight puts additional stress on weight-bearing joints",
          "Previous joint injuries",
          "Repetitive movements from work or sport",
          "Family history of OA",
          "Joint deformities or abnormalities"
        ]
      },
      {
        "heading": "Symptoms",
        "body": "",
        "bullets": [
          "Joint pain, especially after activity or at the end of the day",
          "Stiffness — particularly in the morning or after sitting",
          "Swelling around the affected joint",
          "A grating or crackling sensation (crepitus) when moving the joint",
          "Reduced range of movement",
          "Bony growths (osteophytes) around the joint"
        ]
      },
      {
        "heading": "Treatment",
        "body": "There is no cure for OA, but treatments can effectively manage symptoms:",
        "bullets": [
          "Exercise — low-impact activities like swimming, cycling, and walking strengthen muscles around the joint",
          "Weight management — losing weight reduces pressure on joints",
          "Pain relief — paracetamol, NSAIDs (ibuprofen, naproxen)",
          "Physiotherapy",
          "Corticosteroid injections",
          "Assistive devices — walking sticks, knee braces",
          "Joint replacement surgery — for severe cases"
        ]
      }
    ],
    "disclaimer": "Medical Disclaimer: Speak to your GP if you think you may have osteoarthritis. Early diagnosis helps with better management."
  },
  {
    "slug": "rheumatoid-arthritis",
    "title": "Rheumatoid Arthritis",
    "subtitle": "An autoimmune condition causing joint inflammation",
    "category": "Condition",
    "keywords": [
      "rheumatoid arthritis",
      "what is rheumatoid arthritis?",
      "what causes it?",
      "symptoms",
      "diagnosis",
      "treatment"
    ],
    "sections": [
      {
        "heading": "What is Rheumatoid Arthritis?",
        "body": "Rheumatoid arthritis (RA) is a chronic autoimmune disease in which the immune system attacks the lining of joints (the synovium), causing inflammation, pain, swelling, and eventually joint damage. Osteoarthritis affects the whole joint, including cartilage and bone; rheumatoid arthritis is an autoimmune condition that attacks the lining of the joints. It can affect people of all ages, including children, but most commonly develops between the ages of 40 and 60. Women are two to three times more likely to develop RA than men.",
        "bullets": []
      },
      {
        "heading": "What Causes it?",
        "body": "The exact cause of RA is unknown, but it involves a combination of genetic susceptibility and environmental triggers. Smoking is the strongest known environmental risk factor. Other possible triggers include infections, hormonal changes, and physical or emotional stress.",
        "bullets": []
      },
      {
        "heading": "Symptoms",
        "body": "",
        "bullets": [
          "Joint pain, swelling, and tenderness — especially in the small joints of the hands and feet",
          "Morning stiffness lasting more than 30 minutes",
          "Symmetrical joint involvement (both sides of the body affected)",
          "Fatigue and general feeling of being unwell",
          "Low-grade fever",
          "Rheumatoid nodules (firm bumps under the skin)",
          "In severe cases, complications affecting the eyes, heart, and lungs"
        ]
      },
      {
        "heading": "Diagnosis",
        "body": "Diagnosis involves blood tests (including for rheumatoid factor and anti-CCP antibodies), imaging (X-rays, ultrasound, MRI), and a physical examination. Early diagnosis is crucial as prompt treatment can prevent joint damage.",
        "bullets": []
      },
      {
        "heading": "Treatment",
        "body": "RA is treated with disease-modifying antirheumatic drugs (DMARDs), which slow disease progression and prevent joint damage. Methotrexate is usually the first DMARD prescribed. Biologics (such as adalimumab) are used for moderate to severe RA that does not respond to conventional DMARDs. NSAIDs and corticosteroids are used to manage inflammation and pain.",
        "bullets": []
      }
    ],
    "disclaimer": "Medical Disclaimer: RA requires specialist management by a rheumatologist. Do not delay seeking medical advice if you have joint pain and swelling."
  },
  {
    "slug": "arthritis",
    "title": "Arthritis",
    "subtitle": "Joint pain and inflammation — an overview",
    "category": "Condition",
    "keywords": [
      "arthritis",
      "what is arthritis?",
      "types of arthritis",
      "common symptoms",
      "managing arthritis",
      "can arthritis be prevented?"
    ],
    "sections": [
      {
        "heading": "What is Arthritis?",
        "body": "Arthritis is not a single disease — it is an umbrella term for more than 100 different conditions that cause pain, inflammation, and stiffness in the joints. The word \"arthritis\" comes from the Greek words for joint (arthron) and inflammation (itis). It is one of the most common chronic conditions in the UK, affecting over 10 million people.",
        "bullets": []
      },
      {
        "heading": "Types of Arthritis",
        "body": "The two most common types are osteoarthritis and rheumatoid arthritis, but there are many others, including:",
        "bullets": [
          "Psoriatic arthritis — linked to the skin condition psoriasis",
          "Gout — caused by uric acid crystal build-up in joints",
          "Ankylosing spondylitis — affects the spine",
          "Reactive arthritis — triggered by an infection elsewhere in the body",
          "Lupus arthritis",
          "Juvenile idiopathic arthritis — affects children"
        ]
      },
      {
        "heading": "Common Symptoms",
        "body": "",
        "bullets": [
          "Joint pain and tenderness",
          "Stiffness — especially in the morning",
          "Swelling and warmth around joints",
          "Reduced range of movement",
          "Redness over the joint",
          "Fatigue"
        ]
      },
      {
        "heading": "Managing Arthritis",
        "body": "Treatment depends on the type of arthritis. General strategies include regular low-impact exercise, maintaining a healthy weight, taking prescribed medications, physiotherapy, and in severe cases, surgery. Many people with arthritis also benefit from occupational therapy to help adapt daily activities and reduce strain on joints.",
        "bullets": []
      },
      {
        "heading": "Can Arthritis Be Prevented?",
        "body": "Not all types of arthritis can be prevented, but you can reduce your risk by maintaining a healthy weight, staying active, protecting joints from injury, not smoking, and eating a balanced diet rich in anti-inflammatory foods.",
        "bullets": []
      }
    ],
    "disclaimer": "Medical Disclaimer: Speak to your GP about the best treatment plan for your type of arthritis."
  },
  {
    "slug": "lupus-symptoms",
    "title": "Lupus Symptoms",
    "subtitle": "Recognising the signs of lupus",
    "category": "Symptom",
    "keywords": [
      "lupus symptoms",
      "overview",
      "the butterfly rash",
      "fatigue",
      "joint and muscle symptoms",
      "skin and hair",
      "kidney involvement (lupus nephritis)",
      "other symptoms"
    ],
    "sections": [
      {
        "heading": "Overview",
        "body": "Lupus (SLE) is well known for causing a wide and varied range of symptoms that can come and go unpredictably. Because symptoms can mimic so many other conditions, lupus is often called the \"great imitator.\" No two people with lupus experience exactly the same symptoms, and they can range from mild to life-threatening.",
        "bullets": []
      },
      {
        "heading": "The Butterfly Rash",
        "body": "One of the most recognisable signs of lupus is a butterfly-shaped rash (malar rash) that spreads across both cheeks and the bridge of the nose. This rash may be flat or slightly raised and is typically red or purple. It can be triggered or worsened by sun exposure and tends to come and go with disease activity.",
        "bullets": []
      },
      {
        "heading": "Fatigue",
        "body": "Extreme fatigue is one of the most common and debilitating symptoms of lupus. Unlike normal tiredness, lupus fatigue can be overwhelming and not relieved by sleep or rest. It can significantly impact daily activities, work, and quality of life.",
        "bullets": []
      },
      {
        "heading": "Joint and Muscle Symptoms",
        "body": "",
        "bullets": [
          "Pain, stiffness, and swelling in multiple joints",
          "Muscle aches and weakness",
          "Morning stiffness"
        ]
      },
      {
        "heading": "Skin and Hair",
        "body": "",
        "bullets": [
          "Photosensitivity — skin rashes triggered by sunlight",
          "Discoid rash — a thick, scaly rash on the face, scalp, or neck",
          "Hair loss (alopecia)",
          "Raynaud's phenomenon — fingers and toes turn white or blue in the cold"
        ]
      },
      {
        "heading": "Kidney Involvement (Lupus Nephritis)",
        "body": "Lupus can damage the kidneys, causing a condition called lupus nephritis. Signs include foamy or bloody urine, high blood pressure, and swelling in the legs. Regular urine and blood tests are essential to monitor kidney function.",
        "bullets": []
      },
      {
        "heading": "Other Symptoms",
        "body": "",
        "bullets": [
          "Mouth or nose ulcers",
          "Chest pain when breathing deeply (pleuritis or pericarditis)",
          "Dry eyes",
          "Seizures or neurological problems",
          "Depression and cognitive difficulties"
        ]
      }
    ],
    "disclaimer": "Medical Disclaimer: If you suspect lupus, seek medical evaluation promptly. Early treatment helps prevent organ damage."
  },
  {
    "slug": "osteoporosis",
    "title": "Osteoporosis",
    "subtitle": "Fragile bones and how to protect them",
    "category": "Condition",
    "keywords": [
      "osteoporosis",
      "what is osteoporosis?",
      "who is at risk?",
      "symptoms",
      "diagnosis",
      "treatment and prevention"
    ],
    "sections": [
      {
        "heading": "What is Osteoporosis?",
        "body": "Osteoporosis is a condition in which bones become weak and brittle — so brittle that a fall or even mild stresses such as bending over or coughing can cause a fracture. The word osteoporosis means \"porous bone.\" In someone with osteoporosis, the holes and spaces inside the bone are much larger than in healthy bone.\n\nOsteoporosis affects over 3 million people in the UK. It is more common in women — especially after the menopause — but men can also develop it. Fractures from osteoporosis most commonly occur in the hip, wrist, and spine.",
        "bullets": []
      },
      {
        "heading": "Who is at Risk?",
        "body": "",
        "bullets": [
          "Women after the menopause (oestrogen helps maintain bone density)",
          "Older adults",
          "People with a family history of osteoporosis or hip fractures",
          "Those who smoke or drink heavily",
          "People with low body weight",
          "Those with conditions such as rheumatoid arthritis, coeliac disease, or Crohn's disease",
          "Long-term use of corticosteroid medications",
          "People with low vitamin D or calcium levels"
        ]
      },
      {
        "heading": "Symptoms",
        "body": "Osteoporosis is often called a \"silent disease\" because there are no symptoms until a fracture occurs. Signs that may suggest you have osteoporosis include a loss of height over time, a stooped posture, and back pain caused by fractured vertebrae.",
        "bullets": []
      },
      {
        "heading": "Diagnosis",
        "body": "A DEXA (dual-energy X-ray absorptiometry) scan is used to measure bone density and diagnose osteoporosis. A score below -2.5 indicates osteoporosis.",
        "bullets": []
      },
      {
        "heading": "Treatment and Prevention",
        "body": "",
        "bullets": [
          "Calcium and vitamin D supplements",
          "Bisphosphonate medications (e.g. alendronic acid) — the most commonly prescribed drugs for osteoporosis",
          "Weight-bearing and resistance exercise — strengthens bones",
          "Quit smoking and reduce alcohol intake",
          "Fall prevention — home safety modifications, balance exercises",
          "Hormone replacement therapy (HRT) — for some postmenopausal women"
        ]
      }
    ],
    "disclaimer": "Medical Disclaimer: Speak to your GP if you are at risk of osteoporosis. Early prevention is key."
  },
  {
    "slug": "bursitis",
    "title": "Bursitis",
    "subtitle": "Inflammation of the fluid-filled sacs around joints",
    "category": "Condition",
    "keywords": [
      "bursitis",
      "what is bursitis?",
      "causes",
      "symptoms",
      "treatment"
    ],
    "sections": [
      {
        "heading": "What is Bursitis?",
        "body": "Bursitis is inflammation of the bursae — small, fluid-filled sacs that cushion bones, tendons, and muscles near the joints. Bursae reduce friction and allow smooth movement between tissues. When a bursa becomes inflamed, it causes pain and swelling near the affected joint. Bursitis most commonly occurs in the shoulder, elbow, hip, and knee.",
        "bullets": []
      },
      {
        "heading": "Causes",
        "body": "",
        "bullets": [
          "Repetitive movements or prolonged pressure on a joint",
          "Sudden injury or trauma",
          "Rheumatoid arthritis or gout",
          "Infection (septic bursitis)",
          "Certain occupations (e.g. carpet laying, gardening)"
        ]
      },
      {
        "heading": "Symptoms",
        "body": "",
        "bullets": [
          "Aching or stiffness in the affected joint",
          "Swelling and redness",
          "Pain that worsens with movement or pressure",
          "Limited range of motion"
        ]
      },
      {
        "heading": "Treatment",
        "body": "Most cases of bursitis improve within a few weeks with proper rest and treatment. Avoiding the activities that caused it helps prevent recurrence.",
        "bullets": [
          "Rest the affected joint",
          "Apply ice for 20 minutes several times a day",
          "Anti-inflammatory medications (NSAIDs)",
          "Physiotherapy exercises",
          "Corticosteroid injections",
          "Draining the bursa (aspiration) if severely swollen",
          "Antibiotics for infected bursitis"
        ]
      }
    ],
    "disclaimer": "Medical Disclaimer: See a doctor if you have severe pain, fever, or redness around a joint, as these may indicate infected bursitis."
  },
  {
    "slug": "raynauds",
    "title": "Raynaud's Disease",
    "subtitle": "When fingers and toes change colour in the cold",
    "category": "Condition",
    "keywords": [
      "raynaud's disease",
      "what is raynaud's disease?",
      "types",
      "triggers",
      "management"
    ],
    "sections": [
      {
        "heading": "What is Raynaud's Disease?",
        "body": "Raynaud's disease (also called Raynaud's phenomenon or syndrome) is a condition that affects blood supply to certain parts of the body — usually the fingers and toes — causing them to feel numb and cold in response to cold temperatures or stress. During an episode, affected areas typically turn white (due to reduced blood flow), then blue (from lack of oxygen), then red (as blood returns). Episodes usually last a few minutes but can last longer.",
        "bullets": []
      },
      {
        "heading": "Types",
        "body": "There are two types of Raynaud's:",
        "bullets": [
          "Primary Raynaud's — not linked to any other disease; the most common type, often mild",
          "Secondary Raynaud's — caused by an underlying condition, such as lupus, scleroderma, or rheumatoid arthritis; tends to be more severe"
        ]
      },
      {
        "heading": "Triggers",
        "body": "",
        "bullets": [
          "Cold temperatures",
          "Emotional stress",
          "Holding cold objects",
          "Air conditioning"
        ]
      },
      {
        "heading": "Management",
        "body": "",
        "bullets": [
          "Keep warm — wear gloves, warm socks, and layers",
          "Avoid sudden temperature changes",
          "Exercise regularly to improve circulation",
          "Stop smoking",
          "Manage stress",
          "Medications — calcium channel blockers (e.g. nifedipine) to widen blood vessels"
        ]
      }
    ],
    "disclaimer": "Medical Disclaimer: If Raynaud's is severe or suspected to be secondary, see your GP for investigation of underlying causes."
  },
  {
    "slug": "ankylosing-spondylitis",
    "title": "Ankylosing Spondylitis",
    "subtitle": "Inflammatory arthritis of the spine",
    "category": "Condition",
    "keywords": [
      "ankylosing spondylitis",
      "what is ankylosing spondylitis?",
      "symptoms",
      "treatment"
    ],
    "sections": [
      {
        "heading": "What is Ankylosing Spondylitis?",
        "body": "Ankylosing spondylitis (AS) is a type of inflammatory arthritis that primarily affects the spine and the sacroiliac joints (where the spine meets the pelvis). Over time, inflammation can cause the vertebrae in the spine to fuse together, leading to a rigid, inflexible spine — a process called ankylosis. AS is part of a broader group of conditions called spondyloarthropathies.\n\nAS most commonly develops in teenagers and young adults in their 20s and 30s. It is more common in men than women, though women tend to experience milder symptoms. There is a strong genetic association — most people with AS carry the HLA-B27 gene.",
        "bullets": []
      },
      {
        "heading": "Symptoms",
        "body": "",
        "bullets": [
          "Chronic lower back pain and stiffness — especially in the morning",
          "Symptoms improve with exercise and worsen with rest",
          "Neck pain and stiffness",
          "Fatigue",
          "Inflammation in other joints (hips, shoulders, knees)",
          "Enthesitis — pain and tenderness where tendons and ligaments attach to bone",
          "Eye inflammation (uveitis) — causing red, painful eyes",
          "Difficulty breathing deeply (in advanced cases, if the rib cage is affected)"
        ]
      },
      {
        "heading": "Treatment",
        "body": "",
        "bullets": [
          "NSAIDs — the first-line treatment for pain and stiffness",
          "Physiotherapy and regular exercise — essential for maintaining flexibility",
          "Biologics — TNF inhibitors or IL-17 inhibitors for moderate to severe AS",
          "Posture training and hydrotherapy"
        ]
      }
    ],
    "disclaimer": "Medical Disclaimer: AS requires specialist management. See a rheumatologist for diagnosis and treatment planning."
  },
  {
    "slug": "gout-symptoms",
    "title": "Gout Symptoms",
    "subtitle": "Sudden, severe joint pain caused by uric acid",
    "category": "Symptom",
    "keywords": [
      "gout symptoms",
      "what is gout?",
      "key symptoms of a gout attack",
      "what triggers gout?",
      "managing gout symptoms"
    ],
    "sections": [
      {
        "heading": "What is Gout?",
        "body": "Gout is a type of inflammatory arthritis caused by high levels of uric acid in the blood. When uric acid builds up, it can form sharp crystals in a joint, causing sudden and severe pain. Gout attacks often strike without warning and are notoriously painful — many sufferers describe them as one of the most intense pains they have ever felt.",
        "bullets": []
      },
      {
        "heading": "Key Symptoms of a Gout Attack",
        "body": "",
        "bullets": [
          "Intense joint pain — most commonly in the big toe, but also ankle, knee, wrist, and elbow",
          "The joint is hot, red, and very tender — even the weight of a bed sheet can be unbearable",
          "Swelling and inflammation around the joint",
          "Attacks typically begin suddenly, often at night",
          "Symptoms peak within 12–24 hours",
          "Lingering discomfort after the acute pain subsides"
        ]
      },
      {
        "heading": "What Triggers Gout?",
        "body": "",
        "bullets": [
          "Eating purine-rich foods (red meat, organ meats, shellfish)",
          "Drinking alcohol — especially beer and spirits",
          "Sugary drinks containing fructose",
          "Dehydration",
          "Certain medications (diuretics, low-dose aspirin)",
          "Illness, surgery, or physical trauma"
        ]
      },
      {
        "heading": "Managing Gout Symptoms",
        "body": "",
        "bullets": [
          "Rest the affected joint and elevate it",
          "Apply ice to reduce swelling",
          "NSAIDs (naproxen, ibuprofen) for pain relief",
          "Colchicine — highly effective for acute gout attacks",
          "Corticosteroids if NSAIDs are not suitable",
          "Allopurinol — for long-term prevention by lowering uric acid levels",
          "Stay well hydrated",
          "Dietary changes to reduce uric acid"
        ]
      }
    ],
    "disclaimer": "Medical Disclaimer: Untreated gout can lead to permanent joint damage. See your GP for diagnosis and long-term management."
  },
  {
    "slug": "methotrexate",
    "title": "Methotrexate",
    "subtitle": "Blood tests, monitoring and safety",
    "category": "Medication",
    "keywords": [
      "methotrexate",
      "methotrexate blood tests",
      "methotrexate monitoring",
      "side effects"
    ],
    "sections": [
      {
        "heading": "What methotrexate is, and why monitoring matters",
        "body": "Methotrexate is a disease-modifying antirheumatic drug (DMARD) used for conditions such as rheumatoid arthritis and psoriatic arthritis. It calms the immune response that drives inflammation. It does not give immediate pain relief. For arthritis it is usually taken once a week. Taking it every day would be dangerous. Folic acid is usually prescribed on a different day to reduce side effects. Regular blood tests are needed because methotrexate can affect blood cells, the liver and the kidneys. Your own rheumatology team sets the dates. The schedule depends on the condition and the local shared-care protocol.",
        "bullets": []
      },
      {
        "heading": "UK blood-test monitoring",
        "body": "The table below summarises NHS Specialist Pharmacy Service monitoring for rheumatology patients, checked on 25 December 2026. SPS notes that it is updating this entry to align with the November 2025 British Society for Rheumatology csDMARD guideline. Clinically reviewed by Louis Maxwell on 28 December 2026. Local protocols can differ, so follow the monitoring plan from your own team. Dermatology and gastroenterology use different schedules. Do not change your own blood-test dates from this page.",
        "table": {
          "caption": "Rheumatology methotrexate monitoring described by NHS SPS",
          "headers": ["Stage", "What SPS says for rheumatology patients", "Tests named"],
          "rows": [
            ["After starting, or after a dose change", "Every 2 weeks for at least 6 weeks; then every month for 3 to 12 months", "Albumin, full blood count, liver function tests, serum creatinine or eGFR"],
            ["Once stable", "At least every 12 weeks", "Full blood count, liver function tests, serum creatinine or eGFR"],
            ["Higher risk, or combined with leflunomide", "More frequent monitoring may be appropriate", "Same tests"]
          ]
        },
        "bullets": []
      },
      {
        "heading": "How methotrexate is taken",
        "body": "The NHS says methotrexate is usually taken once a week, on the same day each week, as tablets, liquid or injection. Take it exactly as prescribed. If you miss a dose, follow NHS advice: if it is less than 2 days late, take it as soon as you remember; if it is 2 days or more late, speak to your doctor. Do not take two doses together. If you take more than your prescribed dose, call NHS 111.",
        "bullets": []
      },
      {
        "heading": "Symptoms to report",
        "body": "Speak to a pharmacist or doctor if side effects bother you or do not go away. The NHS lists serious problems that need prompt advice, including signs of infection, liver problems such as yellowing of the eyes or skin, unusual bleeding or bruising, a sudden sore throat or high temperature, and severe skin reactions. Call 999 if you think you have a severe skin reaction, a serious blood problem or anaphylaxis.",
        "bullets": [
          "Feeling sick, tiredness, mouth problems or other side effects that do not settle",
          "Signs of infection, including a high temperature or sudden sore throat",
          "Yellowing of the eyes or skin, or feeling sick with loss of appetite",
          "Unusual bruising or bleeding",
          "Breathlessness or a new cough, which needs urgent clinical advice"
        ]
      },
      {
        "heading": "Important precautions",
        "body": "The NHS advises contraception while taking methotrexate, and for a period after stopping, if pregnancy is possible. Do not drink alcohol while taking methotrexate, because it can increase the risk of liver damage. Tell the person giving a vaccine that you take methotrexate. Discuss other medicines, including some antibiotics and NSAIDs, with your doctor or pharmacist.",
        "bullets": []
      },
      {
        "heading": "Related methotrexate guides",
        "body": "See /blog/dmards-explained-how-methotrexate-slows-rheumatoid-arthritis, /blog/turmeric-and-methotrexate-interaction, /blog/arthritis-blood-tests-explained-uk and /blog/managing-methotrexate-side-effects-practical-tips. Monitoring source checked on 25 December 2026: https://sps.nhs.uk/monitorings/methotrexate-monitoring/. Patient information: https://www.nhs.uk/medicines/methotrexate/.",
        "bullets": []
      }
    ],
    "disclaimer": "Medical Disclaimer: Only take methotrexate under specialist supervision with regular monitoring."
  },
  {
    "slug": "turmeric",
    "title": "Turmeric",
    "subtitle": "The golden spice with anti-inflammatory properties",
    "category": "Supplement",
    "keywords": [
      "turmeric",
      "what is turmeric?",
      "curcumin: the active ingredient",
      "potential health benefits",
      "how to use turmeric",
      "is it safe?"
    ],
    "sections": [
      {
        "heading": "What is Turmeric?",
        "body": "Turmeric is a bright yellow spice derived from the root of the Curcuma longa plant, native to South Asia. It has been used for thousands of years in cooking, traditional Ayurvedic medicine, and as a natural dye. In recent decades, turmeric — and specifically its active compound curcumin — has attracted significant scientific interest for its potential health benefits.",
        "bullets": []
      },
      {
        "heading": "Curcumin: The Active Ingredient",
        "body": "Curcumin is the main bioactive compound in turmeric and is responsible for most of its health-promoting properties. Curcumin is a powerful anti-inflammatory and antioxidant. However, curcumin makes up only about 3% of turmeric by weight, and it is poorly absorbed by the body on its own. Taking curcumin with black pepper (which contains piperine) can increase absorption by up to 2,000%.",
        "bullets": []
      },
      {
        "heading": "Potential Health Benefits",
        "body": "",
        "bullets": [
          "Anti-inflammatory — may help reduce inflammation in conditions like arthritis, IBD, and other chronic diseases",
          "Antioxidant — neutralises free radicals that damage cells",
          "Joint health — some studies suggest curcumin may reduce joint pain and stiffness in osteoarthritis",
          "Digestive health — traditional use as a digestive aid",
          "Brain health — may support cognitive function and help protect against age-related decline",
          "Heart health — may improve heart disease risk factors"
        ]
      },
      {
        "heading": "How to Use Turmeric",
        "body": "",
        "bullets": [
          "Add to curries, soups, and stews",
          "Make \"golden milk\" — turmeric mixed with warm milk and black pepper",
          "Take as a supplement (curcumin extract with piperine)"
        ]
      },
      {
        "heading": "Is it Safe?",
        "body": "Turmeric is generally considered safe when consumed as a food. High doses of curcumin supplements may cause stomach upset and can interact with blood-thinning medications. Speak to your doctor before taking turmeric supplements if you are on any medication.",
        "bullets": []
      }
    ],
    "disclaimer": "Medical Disclaimer: Turmeric supplements are not a replacement for prescribed medication. Always consult your doctor."
  },
  {
    "slug": "acupuncture",
    "title": "Acupuncture",
    "subtitle": "Ancient needle therapy for pain and wellbeing",
    "category": "Treatment",
    "keywords": [
      "acupuncture",
      "what is acupuncture?",
      "what can it help?",
      "what to expect from a session",
      "is it safe?"
    ],
    "sections": [
      {
        "heading": "What is Acupuncture?",
        "body": "Acupuncture is a traditional Chinese medicine (TCM) practice that involves inserting very fine needles into specific points on the body to stimulate the flow of energy (known as \"qi\" or \"chi\"). According to traditional Chinese medicine, illness occurs when the flow of qi is blocked or disrupted. Modern Western medicine explains acupuncture's effects in terms of stimulating nerves, muscles, and connective tissue, which may boost the body's natural painkillers and promote healing.",
        "bullets": []
      },
      {
        "heading": "What Can it Help?",
        "body": "The evidence for acupuncture varies depending on the condition. the UK healthcare system and NICE (National Institute for Health and Care Excellence) recommends acupuncture for certain types of chronic pain, including:\n\nOther conditions for which acupuncture is commonly used, though evidence is less established, include fibromyalgia, menstrual pain, nausea, anxiety, and insomnia.",
        "bullets": [
          "Chronic primary pain",
          "Tension-type headaches",
          "Migraines",
          "Low back pain",
          "Neck pain",
          "Osteoarthritis"
        ]
      },
      {
        "heading": "What to Expect from a Session",
        "body": "A typical acupuncture session lasts between 30 and 60 minutes. The practitioner will assess your health and insert needles at appropriate points. The needles are left in place for up to 30 minutes. Most people feel very little discomfort — a mild tingling or dull ache is common. A course of treatment usually involves several sessions.",
        "bullets": []
      },
      {
        "heading": "Is it Safe?",
        "body": "Acupuncture is generally very safe when performed by a trained and qualified practitioner. Side effects are rare but can include slight bruising, bleeding, or dizziness. Make sure your acupuncturist is registered with a recognised professional body such as the British Acupuncture Council.",
        "bullets": []
      }
    ],
    "disclaimer": "Medical Disclaimer: Always inform your doctor before starting acupuncture, especially if you are pregnant, have a pacemaker, or take blood thinners."
  },
  {
    "slug": "allopurinol",
    "title": "Allopurinol",
    "subtitle": "Long-term treatment to prevent gout attacks",
    "category": "Medication",
    "keywords": [
      "allopurinol",
      "what is allopurinol?",
      "who is it for?",
      "how to take it",
      "side effects",
      "monitoring"
    ],
    "sections": [
      {
        "heading": "What is Allopurinol?",
        "body": "Allopurinol is a medication used to lower uric acid levels in the blood. It is the most commonly prescribed long-term treatment for gout. High levels of uric acid cause the formation of crystals in the joints, which leads to painful gout attacks. By reducing uric acid production, allopurinol helps prevent these attacks and, over time, dissolves existing crystals.",
        "bullets": []
      },
      {
        "heading": "Who is it For?",
        "body": "Allopurinol is recommended for people who:",
        "bullets": [
          "Have frequent gout attacks (two or more per year)",
          "Have tophaceous gout (visible uric acid crystal deposits)",
          "Have gout-related kidney problems",
          "Have kidney stones caused by uric acid"
        ]
      },
      {
        "heading": "How to Take it",
        "body": "Allopurinol is taken as a daily tablet, usually starting at 100mg and gradually increasing. It must be taken long-term — it is not a cure and should not be stopped without medical advice. Importantly, allopurinol should not be started during an acute gout attack, as it can initially worsen symptoms. It should be started once the attack has fully resolved.",
        "bullets": []
      },
      {
        "heading": "Side Effects",
        "body": "",
        "bullets": [
          "Rash — if you develop a rash, stop taking it and see your doctor immediately, as a rare but serious allergic reaction (Stevens-Johnson syndrome) is possible",
          "Nausea and stomach upset",
          "Increased frequency of gout attacks when first starting (this should settle)",
          "Drowsiness"
        ]
      },
      {
        "heading": "Monitoring",
        "body": "Regular blood tests are needed to check uric acid levels and kidney function. The target uric acid level is usually below 300–360 micromol/L. Drinking plenty of water (at least 2 litres a day) is recommended to help flush uric acid from the body.",
        "bullets": []
      }
    ],
    "disclaimer": "Medical Disclaimer: Do not start or stop allopurinol without speaking to your GP. Stop immediately and seek help if you develop a rash."
  },
  {
    "slug": "knee-pain",
    "title": "Knee Pain",
    "subtitle": "Common causes, treatments, and prevention",
    "category": "Symptom",
    "keywords": [
      "knee pain",
      "overview",
      "common causes",
      "symptoms",
      "treatment options"
    ],
    "sections": [
      {
        "heading": "Overview",
        "body": "Knee pain is one of the most common complaints, affecting people of all ages. It can result from injuries, overuse, or underlying conditions such as arthritis. The knee is the largest and most complex joint in the body, making it vulnerable to a wide range of problems.",
        "bullets": []
      },
      {
        "heading": "Common Causes",
        "body": "",
        "bullets": [
          "Osteoarthritis — a condition of the whole knee joint, not only thinning of the cartilage",
          "Ligament injuries — such as ACL or MCL tears",
          "Meniscus tears — damage to the cartilage pads in the knee",
          "Bursitis — inflammation of the fluid-filled sacs",
          "Patellar tendonitis — inflammation of the tendon below the kneecap",
          "IT band syndrome — from overuse in runners",
          "Patellofemoral syndrome — pain around the kneecap",
          "Gout — uric acid crystals in the knee joint"
        ]
      },
      {
        "heading": "Symptoms",
        "body": "",
        "bullets": [
          "Pain — ranging from a dull ache to sharp, stabbing pain",
          "Swelling and stiffness",
          "Weakness or instability",
          "Popping or crunching sounds",
          "Difficulty fully straightening or bending the knee"
        ]
      },
      {
        "heading": "Treatment Options",
        "body": "",
        "bullets": [
          "RICE method — Rest, Ice, Compression, Elevation",
          "Pain medications — paracetamol, NSAIDs",
          "Physiotherapy — strengthening and stretching exercises",
          "Knee supports and braces",
          "Weight management",
          "Corticosteroid or hyaluronic acid injections",
          "Surgery for severe damage (knee replacement, arthroscopy)"
        ]
      }
    ],
    "disclaimer": "Medical Disclaimer: Seek urgent care if your knee is severely swollen, deformed, or you cannot bear weight."
  },
  {
    "slug": "psoriatic-arthritis",
    "title": "Psoriatic Arthritis",
    "subtitle": "Arthritis linked to the skin condition psoriasis",
    "category": "Condition",
    "keywords": [
      "psoriatic arthritis",
      "what is psoriatic arthritis?",
      "symptoms",
      "treatment"
    ],
    "sections": [
      {
        "heading": "What is Psoriatic Arthritis?",
        "body": "Psoriatic arthritis (PsA) is a type of inflammatory arthritis that affects some people who have psoriasis — a chronic skin condition causing red, scaly patches. PsA causes joint pain, stiffness, and swelling, and can affect any joint in the body. It can also affect the spine (psoriatic spondylitis), fingernails and toenails (nail psoriasis), and cause a sausage-like swelling of entire fingers or toes (dactylitis).\n\nAbout 20–30% of people with psoriasis develop psoriatic arthritis. It affects men and women equally and most commonly develops between the ages of 30 and 50.",
        "bullets": []
      },
      {
        "heading": "Symptoms",
        "body": "",
        "bullets": [
          "Joint pain and swelling",
          "Morning stiffness",
          "Dactylitis — swollen, sausage-shaped fingers or toes",
          "Nail changes — pitting, thickening, or separation from the nail bed",
          "Enthesitis — pain at tendon and ligament attachment sites",
          "Back pain and stiffness (in spinal involvement)",
          "Fatigue"
        ]
      },
      {
        "heading": "Treatment",
        "body": "",
        "bullets": [
          "NSAIDs — for mild symptoms",
          "DMARDs — methotrexate, sulfasalazine, leflunomide",
          "Biologics — TNF inhibitors (adalimumab, etanercept), IL-12/23, IL-17 inhibitors",
          "JAK inhibitors — newer targeted treatments",
          "Physiotherapy and exercise",
          "Skin treatments for psoriasis"
        ]
      }
    ],
    "disclaimer": "Medical Disclaimer: PsA requires specialist care. Early treatment can prevent joint damage."
  },
  {
    "slug": "sjogrens",
    "title": "Sjögren's Syndrome",
    "subtitle": "Dryness, fatigue, and immune dysfunction",
    "category": "Condition",
    "keywords": [
      "sjögren's syndrome",
      "what is sjögren's syndrome?",
      "symptoms",
      "treatment"
    ],
    "sections": [
      {
        "heading": "What is Sjögren's Syndrome?",
        "body": "Sjögren's syndrome is a chronic autoimmune condition in which the immune system attacks moisture-producing glands throughout the body — particularly the tear glands (lacrimal glands) and salivary glands. This leads to the hallmark symptoms of dry eyes and dry mouth. It can occur on its own (primary Sjögren's) or alongside other autoimmune conditions such as lupus or rheumatoid arthritis (secondary Sjögren's).\n\nSjögren's syndrome is more common in women (nine times more than men) and typically develops after the age of 40.",
        "bullets": []
      },
      {
        "heading": "Symptoms",
        "body": "",
        "bullets": [
          "Dry eyes — gritty, burning, or itchy sensation",
          "Dry mouth — difficulty swallowing or speaking",
          "Fatigue — often severe",
          "Joint pain and stiffness",
          "Swollen salivary glands",
          "Skin dryness",
          "Vaginal dryness",
          "Dental problems — dry mouth increases cavity risk",
          "Nerve problems (peripheral neuropathy)"
        ]
      },
      {
        "heading": "Treatment",
        "body": "There is no cure for Sjögren's, but symptoms can be managed:",
        "bullets": [
          "Eye drops and gels — artificial tears for dry eyes",
          "Saliva substitutes and stimulants for dry mouth",
          "Hydroxychloroquine — reduces fatigue and joint pain",
          "NSAIDs for joint pain",
          "Immunosuppressants for severe cases",
          "Good dental hygiene and regular dental check-ups"
        ]
      }
    ],
    "disclaimer": "Medical Disclaimer: See a rheumatologist if you suspect Sjögren's syndrome. Dry eyes and dry mouth should not be ignored."
  },
  {
    "slug": "tens-machine",
    "title": "TENS Machine",
    "subtitle": "Electrical pain relief at home",
    "category": "Treatment",
    "keywords": [
      "tens machine",
      "what is a tens machine?",
      "how does it work?",
      "what is it used for?",
      "how to use a tens machine",
      "is it safe?"
    ],
    "sections": [
      {
        "heading": "What is a TENS Machine?",
        "body": "TENS stands for Transcutaneous Electrical Nerve Stimulation. A TENS machine is a small, battery-operated device that delivers low-voltage electrical impulses through electrodes (sticky pads) placed on the skin near the area of pain. It is a non-invasive, drug-free method of pain relief that can be used at home.",
        "bullets": []
      },
      {
        "heading": "How Does it Work?",
        "body": "There are two main theories about how TENS works:",
        "bullets": [
          "Gate control theory — the electrical impulses interfere with pain signals travelling to the brain, effectively \"closing the gate\" on pain perception",
          "Endorphin release — the electrical stimulation triggers the release of the body's natural painkillers (endorphins and enkephalins)"
        ]
      },
      {
        "heading": "What is it Used For?",
        "body": "",
        "bullets": [
          "Arthritis pain",
          "Back pain",
          "Knee pain",
          "Sports injuries",
          "Period pain",
          "Labour pain during childbirth",
          "Fibromyalgia",
          "Endometriosis"
        ]
      },
      {
        "heading": "How to Use a TENS Machine",
        "body": "Place the electrodes on clean, dry skin near the area of pain (not on broken skin, over the spine, or near the heart). Start at a low intensity and gradually increase until you feel a strong but comfortable tingling sensation. Sessions typically last 20–40 minutes. The device can be used multiple times a day.",
        "bullets": []
      },
      {
        "heading": "Is it Safe?",
        "body": "TENS is generally safe for most people. However, it should not be used by people with pacemakers, epilepsy, or during pregnancy (except under medical supervision for labour pain). Always follow the manufacturer's instructions.",
        "bullets": []
      }
    ],
    "disclaimer": "Medical Disclaimer: Consult your doctor before using a TENS machine, especially if you have any underlying medical conditions."
  },
  {
    "slug": "vasculitis",
    "title": "Vasculitis",
    "subtitle": "Inflammation of blood vessels",
    "category": "Condition",
    "keywords": [
      "vasculitis",
      "what is vasculitis?",
      "types of vasculitis",
      "symptoms",
      "treatment"
    ],
    "sections": [
      {
        "heading": "What is Vasculitis?",
        "body": "Vasculitis is a group of disorders characterised by inflammation of the blood vessels (arteries, veins, and capillaries). When blood vessel walls become inflamed, they can become weakened, stretch and bulge (aneurysm), or narrow and close off, restricting blood flow to organs and tissues. This can damage affected organs and may be life-threatening if not treated.",
        "bullets": []
      },
      {
        "heading": "Types of Vasculitis",
        "body": "",
        "bullets": [
          "Giant cell arteritis (GCA) — affects large arteries, especially the temporal artery; most common in older adults",
          "ANCA-associated vasculitis (AAV) — includes granulomatosis with polyangiitis (GPA) and microscopic polyangiitis (MPA)",
          "IgA vasculitis (Henoch-Schönlein purpura) — common in children",
          "Polyarteritis nodosa",
          "Behçet's disease",
          "Kawasaki disease — in children"
        ]
      },
      {
        "heading": "Symptoms",
        "body": "Symptoms vary depending on the type of vasculitis and the organs affected, but general signs include:",
        "bullets": [
          "Fever and fatigue",
          "Weight loss",
          "Purpura — reddish-purple spots on the skin",
          "Joint and muscle pain",
          "Numbness or weakness",
          "Organ-specific symptoms (e.g. blood in urine for kidney involvement, shortness of breath for lung involvement)"
        ]
      },
      {
        "heading": "Treatment",
        "body": "Treatment depends on the type and severity. Most types are treated with corticosteroids to reduce inflammation. Immunosuppressant medications (such as cyclophosphamide, methotrexate, or rituximab) are used for severe or refractory disease. Early diagnosis and treatment are essential to prevent permanent organ damage.",
        "bullets": []
      }
    ],
    "disclaimer": "Medical Disclaimer: Vasculitis is a serious condition requiring specialist management. Seek urgent care if you have symptoms suggestive of vasculitis."
  },
  {
    "slug": "ginger",
    "title": "Ginger",
    "subtitle": "A natural remedy with anti-inflammatory properties",
    "category": "Supplement",
    "keywords": [
      "ginger",
      "what is ginger?",
      "health benefits of ginger",
      "how to use ginger",
      "is it safe?"
    ],
    "sections": [
      {
        "heading": "What is Ginger?",
        "body": "Ginger (Zingiber officinale) is a flowering plant whose root has been used for thousands of years as both a culinary spice and a medicinal herb. It is native to Southeast Asia and is widely used in traditional medicine systems including Ayurveda and Chinese medicine. Its main bioactive compound, gingerol, is responsible for most of its health benefits.",
        "bullets": []
      },
      {
        "heading": "Health Benefits of Ginger",
        "body": "",
        "bullets": [
          "Anti-inflammatory — gingerol and shogaol have potent anti-inflammatory properties, which may benefit arthritis and other inflammatory conditions",
          "Anti-nausea — very effective for nausea and vomiting, including morning sickness, motion sickness, and chemotherapy-induced nausea",
          "Digestive aid — helps with indigestion, bloating, and stomach discomfort",
          "Pain relief — some research suggests ginger may reduce muscle soreness and joint pain",
          "Blood sugar control — may improve insulin sensitivity",
          "Immune support — has antimicrobial and antioxidant properties"
        ]
      },
      {
        "heading": "How to Use Ginger",
        "body": "",
        "bullets": [
          "Fresh ginger in cooking and smoothies",
          "Ginger tea — steep fresh slices in hot water",
          "Ginger supplements (capsules or extracts)",
          "Dried ground ginger in recipes",
          "Ginger ale (with real ginger content)"
        ]
      },
      {
        "heading": "Is it Safe?",
        "body": "Ginger is generally safe when consumed in food amounts. High doses of ginger supplements may cause heartburn, diarrhoea, or stomach discomfort. People taking blood-thinning medications should consult their doctor before using ginger supplements, as it may increase bleeding risk.",
        "bullets": []
      }
    ],
    "disclaimer": "Medical Disclaimer: Ginger is a food supplement, not a medicine. Do not stop prescribed treatments in favour of ginger."
  },
  {
    "slug": "glucosamine",
    "title": "Glucosamine",
    "subtitle": "A popular supplement for joint health",
    "category": "Supplement",
    "keywords": [
      "glucosamine",
      "what is glucosamine?",
      "how does it work?",
      "evidence for glucosamine",
      "forms of glucosamine",
      "side effects"
    ],
    "sections": [
      {
        "heading": "What is Glucosamine?",
        "body": "Glucosamine is a naturally occurring compound found in cartilage — the tough tissue that cushions joints. It is one of the most popular dietary supplements in the world, often taken to support joint health and relieve symptoms of osteoarthritis. Glucosamine supplements are typically derived from shellfish shells or produced synthetically.",
        "bullets": []
      },
      {
        "heading": "How Does it Work?",
        "body": "Glucosamine is thought to help the body maintain and repair cartilage. As we age, natural glucosamine levels decline, which may contribute to cartilage breakdown in osteoarthritis. Supplementing with glucosamine is believed to help slow this process and may reduce joint pain and stiffness.",
        "bullets": []
      },
      {
        "heading": "Evidence for Glucosamine",
        "body": "Research on glucosamine is mixed. Some large studies, including the GAIT trial, found that glucosamine sulphate may reduce pain in moderate to severe knee osteoarthritis, while other studies showed little benefit. Many people report significant improvement in their symptoms, and the supplement is generally considered safe.",
        "bullets": []
      },
      {
        "heading": "Forms of Glucosamine",
        "body": "Glucosamine is often combined with chondroitin sulphate (another cartilage component) for enhanced joint support.",
        "bullets": [
          "Glucosamine sulphate — the most studied form, generally considered most effective",
          "Glucosamine hydrochloride — less evidence of effectiveness",
          "N-acetyl glucosamine"
        ]
      },
      {
        "heading": "Side Effects",
        "body": "Glucosamine is generally well tolerated. Side effects are rare but can include mild stomach upset, nausea, and headache. People with shellfish allergies should use synthetic glucosamine. Those taking warfarin (a blood thinner) should use glucosamine with caution, as it may affect blood clotting.",
        "bullets": []
      }
    ],
    "disclaimer": "Medical Disclaimer: Glucosamine supplements should complement, not replace, treatment from your doctor."
  },
  {
    "slug": "hypermobility",
    "title": "Hypermobility",
    "subtitle": "When joints move beyond their normal range",
    "category": "Condition",
    "keywords": [
      "hypermobility",
      "what is hypermobility?",
      "why does hypermobility cause problems?",
      "symptoms of symptomatic hypermobility",
      "management"
    ],
    "sections": [
      {
        "heading": "What is Hypermobility?",
        "body": "Hypermobility means that joints can move beyond the normal range of motion. Many people have hypermobile joints (\"being double-jointed\") without any problems, and some sports people and dancers even benefit from it. However, for others, hypermobility is associated with pain, joint instability, and a range of other symptoms — a condition known as hypermobile Ehlers-Danlos syndrome (hEDS) or hypermobility spectrum disorder (HSD).",
        "bullets": []
      },
      {
        "heading": "Why Does Hypermobility Cause Problems?",
        "body": "In people with symptomatic hypermobility, the connective tissue (which gives joints their stability) is more stretchy and lax than normal. This can lead to joints that are unstable, prone to sprains and dislocations, and surrounded by muscles that work harder to compensate — causing pain and fatigue.",
        "bullets": []
      },
      {
        "heading": "Symptoms of Symptomatic Hypermobility",
        "body": "",
        "bullets": [
          "Widespread joint and muscle pain",
          "Joint instability and frequent sprains or dislocations",
          "Fatigue",
          "Soft, stretchy skin",
          "Digestive problems (IBS, acid reflux)",
          "Postural tachycardia syndrome (POTS) — dizziness on standing",
          "Anxiety and autonomic nervous system symptoms"
        ]
      },
      {
        "heading": "Management",
        "body": "",
        "bullets": [
          "Physiotherapy — the most important treatment, focusing on strengthening muscles around unstable joints",
          "Pain management — pacing, rest, and appropriate pain relief",
          "Occupational therapy",
          "Braces and supports for unstable joints",
          "Proprioception training — to improve joint position sense"
        ]
      }
    ],
    "disclaimer": "Medical Disclaimer: If you think you may have a hypermobility syndrome, seek assessment from a specialist."
  },
  {
    "slug": "achilles-tendonitis",
    "title": "Achilles Tendonitis",
    "subtitle": "Inflammation of the tendon connecting calf to heel",
    "category": "Condition",
    "keywords": [
      "achilles tendonitis",
      "what is achilles tendonitis?",
      "causes and risk factors",
      "symptoms",
      "treatment"
    ],
    "sections": [
      {
        "heading": "What is Achilles Tendonitis?",
        "body": "Achilles tendonitis (or tendinopathy) is inflammation or degeneration of the Achilles tendon — the large tendon at the back of the ankle that connects the calf muscles to the heel bone. It is one of the most common overuse injuries, particularly in runners and people who participate in sports involving jumping or sudden changes in direction.",
        "bullets": []
      },
      {
        "heading": "Causes and Risk Factors",
        "body": "",
        "bullets": [
          "Overuse — a sudden increase in training intensity or volume",
          "Tight or weak calf muscles",
          "Flat feet or high arches",
          "Running on hard or uneven surfaces",
          "Inappropriate or worn-out footwear",
          "Age — tendons become less flexible with age",
          "Certain medications (fluoroquinolone antibiotics) can weaken tendons"
        ]
      },
      {
        "heading": "Symptoms",
        "body": "",
        "bullets": [
          "Pain and stiffness along the Achilles tendon, especially in the morning",
          "Pain that worsens with activity",
          "Tenderness when touching the tendon",
          "Swelling or thickening of the tendon",
          "A crunching sensation when moving the ankle"
        ]
      },
      {
        "heading": "Treatment",
        "body": "",
        "bullets": [
          "Rest from aggravating activity",
          "Ice application",
          "Eccentric heel drop exercises — the most evidence-based treatment",
          "NSAIDs for pain and inflammation",
          "Heel lifts in shoes to reduce tendon stress",
          "Physiotherapy",
          "Shockwave therapy for stubborn cases"
        ]
      }
    ],
    "disclaimer": "Medical Disclaimer: If you suspect an Achilles tendon rupture (a sudden pop and inability to push off), seek emergency care immediately."
  },
  {
    "slug": "shoulder-pain",
    "title": "Shoulder Pain",
    "subtitle": "Causes, diagnosis, and relief",
    "category": "Symptom",
    "keywords": [
      "shoulder pain",
      "overview",
      "common causes",
      "treatment",
      "frozen shoulder"
    ],
    "sections": [
      {
        "heading": "Overview",
        "body": "Shoulder pain is extremely common and can arise from a wide range of causes. The shoulder is the most mobile joint in the body, which makes it vulnerable to injury and instability. Pain can originate from the joint itself, the surrounding muscles, tendons, and bursa, or may even be referred from the neck or chest.",
        "bullets": []
      },
      {
        "heading": "Common Causes",
        "body": "",
        "bullets": [
          "Rotator cuff injuries — tears or tendonitis of the shoulder tendons",
          "Frozen shoulder (adhesive capsulitis) — stiffness and pain that develops gradually",
          "Impingement syndrome — tendons caught between shoulder bones",
          "Bursitis — inflammation of the shoulder bursa",
          "Acromioclavicular (AC) joint arthritis or injury",
          "Shoulder dislocation or instability",
          "Biceps tendonitis",
          "Osteoarthritis or rheumatoid arthritis",
          "Referred pain from the neck (cervical radiculopathy)"
        ]
      },
      {
        "heading": "Treatment",
        "body": "",
        "bullets": [
          "Rest and activity modification",
          "Ice or heat therapy",
          "NSAIDs",
          "Physiotherapy — exercises to restore strength and range of motion",
          "Corticosteroid injections",
          "Surgery — for severe rotator cuff tears, instability, or advanced arthritis"
        ]
      },
      {
        "heading": "Frozen Shoulder",
        "body": "Frozen shoulder typically develops in three stages: the freezing stage (increasing pain and stiffness), the frozen stage (reduced movement but less pain), and the thawing stage (gradual return of movement). It usually resolves on its own but can take 1–3 years. Physiotherapy and corticosteroid injections can speed recovery.",
        "bullets": []
      }
    ],
    "disclaimer": "Medical Disclaimer: Severe or sudden shoulder pain may indicate a heart attack — seek emergency care if accompanied by chest pain, shortness of breath, or arm pain."
  },
  {
    "slug": "hydroxychloroquine",
    "title": "Hydroxychloroquine",
    "subtitle": "An antimalarial drug used for autoimmune conditions",
    "category": "Medication",
    "keywords": [
      "hydroxychloroquine",
      "what is hydroxychloroquine?",
      "how does it work?",
      "benefits",
      "side effects",
      "eye monitoring"
    ],
    "sections": [
      {
        "heading": "What is Hydroxychloroquine?",
        "body": "Hydroxychloroquine (HCQ) is a medication originally developed to prevent and treat malaria. It is now widely used as a disease-modifying drug for autoimmune and rheumatic conditions, including lupus (SLE), rheumatoid arthritis, Sjögren's syndrome, and antiphospholipid syndrome (APS). Brand names include Plaquenil.",
        "bullets": []
      },
      {
        "heading": "How Does it Work?",
        "body": "In autoimmune conditions, hydroxychloroquine works by interfering with the function of immune cells involved in the inflammatory process. It alters the way cells process proteins and reduces the production of pro-inflammatory substances. The full benefit of hydroxychloroquine typically takes several months to become apparent.",
        "bullets": []
      },
      {
        "heading": "Benefits",
        "body": "",
        "bullets": [
          "Reduces lupus flares and disease activity",
          "Reduces joint pain and fatigue",
          "Protects against organ damage in lupus (especially kidneys and blood vessels)",
          "Reduces blood clotting risk in antiphospholipid syndrome",
          "Has a relatively favourable safety profile compared to other immunosuppressants"
        ]
      },
      {
        "heading": "Side Effects",
        "body": "",
        "bullets": [
          "Nausea and stomach upset — usually mild and improved by taking with food",
          "Headache",
          "Skin rash",
          "Retinal toxicity — with very long-term use, there is a small risk of damage to the retina of the eye; regular eye check-ups are recommended"
        ]
      },
      {
        "heading": "Eye Monitoring",
        "body": "Regular eye examinations are important for people taking hydroxychloroquine long-term. UK guidance from the Royal College of Ophthalmologists recommends a baseline eye check early in treatment and then yearly screening after five years of use (sooner if you have extra risk factors) to detect early signs of retinal toxicity.",
        "bullets": []
      }
    ],
    "disclaimer": "Medical Disclaimer: Take hydroxychloroquine exactly as prescribed. Attend regular eye appointments as recommended by your doctor."
  },
  {
    "slug": "musculoskeletal",
    "title": "Musculoskeletal Health",
    "subtitle": "Looking after your bones, muscles, and joints",
    "category": "Condition",
    "keywords": [
      "musculoskeletal health",
      "what is the musculoskeletal system?",
      "common musculoskeletal conditions",
      "protecting musculoskeletal health",
      "when to see a doctor"
    ],
    "sections": [
      {
        "heading": "What is the Musculoskeletal System?",
        "body": "The musculoskeletal system includes all the bones, muscles, tendons, ligaments, and joints in the body. Together, these structures support the body, enable movement, and protect organs. Musculoskeletal conditions are the leading cause of disability worldwide and include conditions such as arthritis, back pain, osteoporosis, fibromyalgia, and sports injuries.",
        "bullets": []
      },
      {
        "heading": "Common Musculoskeletal Conditions",
        "body": "",
        "bullets": [
          "Arthritis (osteoarthritis, rheumatoid arthritis, psoriatic arthritis)",
          "Back pain and neck pain",
          "Osteoporosis",
          "Fibromyalgia",
          "Tendonitis and bursitis",
          "Sports injuries (sprains, strains, fractures)",
          "Hypermobility disorders",
          "Carpal tunnel syndrome"
        ]
      },
      {
        "heading": "Protecting Musculoskeletal Health",
        "body": "",
        "bullets": [
          "Stay active — regular weight-bearing and strength exercise maintains bone density and muscle strength",
          "Maintain a healthy weight — reduces stress on joints",
          "Eat well — a diet rich in calcium, vitamin D, and protein supports bone and muscle health",
          "Protect your joints — use correct technique during exercise and at work",
          "Posture — good posture reduces strain on the spine and joints",
          "Don't smoke — smoking weakens bones and reduces blood supply to tissues",
          "Warm up and cool down — before and after exercise"
        ]
      },
      {
        "heading": "When to See a Doctor",
        "body": "See your GP if you have persistent joint or muscle pain that interferes with daily activities, pain that is worsening, swelling, redness, or warmth around a joint, or if you have had a fall or injury. Early assessment and treatment can prevent long-term damage.",
        "bullets": []
      }
    ],
    "disclaimer": "Medical Disclaimer: This is general guidance. See a healthcare professional for assessment of musculoskeletal symptoms."
  },
  {
    "slug": "neck-pain",
    "title": "Neck Pain",
    "subtitle": "Understanding and managing cervical pain",
    "category": "Symptom",
    "keywords": [
      "neck pain",
      "overview",
      "common causes",
      "treatment",
      "prevention"
    ],
    "sections": [
      {
        "heading": "Overview",
        "body": "Neck pain is one of the most common musculoskeletal problems and affects most people at some point in their lives. The neck (cervical spine) is made up of seven vertebrae (C1–C7) and is responsible for supporting the head and allowing a wide range of movement. This combination of mobility and the weight of the head makes the neck particularly susceptible to pain and injury.",
        "bullets": []
      },
      {
        "heading": "Common Causes",
        "body": "",
        "bullets": [
          "Muscle strain — from poor posture, sleeping awkwardly, or prolonged sitting",
          "Whiplash — from car accidents or sudden jerking movements",
          "Cervical spondylosis — age-related wear and tear of the cervical discs and vertebrae",
          "Herniated disc — a damaged disc pressing on a nerve",
          "Cervical radiculopathy — nerve compression causing pain, numbness, or weakness radiating down the arm",
          "Rheumatoid arthritis affecting the neck",
          "Meningitis (rare but serious — stiff neck with fever requires urgent care)"
        ]
      },
      {
        "heading": "Treatment",
        "body": "",
        "bullets": [
          "Pain relief — paracetamol or NSAIDs",
          "Gentle movement — staying active and avoiding prolonged rest",
          "Heat or ice therapy",
          "Physiotherapy — exercises and manual therapy",
          "Posture correction and ergonomic adjustments",
          "TENS machine",
          "Corticosteroid injections for nerve pain",
          "Surgery — rarely needed"
        ]
      },
      {
        "heading": "Prevention",
        "body": "",
        "bullets": [
          "Maintain good posture — especially when working at a computer",
          "Take regular breaks from screens",
          "Use a supportive pillow",
          "Strengthen neck and upper back muscles",
          "Avoid holding the phone between your shoulder and ear"
        ]
      }
    ],
    "disclaimer": "Medical Disclaimer: Neck pain with fever, stiff neck, severe headache, or neurological symptoms (weakness, numbness) requires urgent medical assessment."
  },
  {
    "slug": "polymyalgia",
    "title": "Polymyalgia Rheumatica",
    "subtitle": "Stiffness and pain in older adults",
    "category": "Condition",
    "keywords": [
      "polymyalgia rheumatica",
      "what is polymyalgia rheumatica?",
      "symptoms",
      "diagnosis",
      "link to giant cell arteritis",
      "treatment"
    ],
    "sections": [
      {
        "heading": "What is Polymyalgia Rheumatica?",
        "body": "Polymyalgia rheumatica (PMR) is an inflammatory condition that causes pain and stiffness in the shoulders, neck, upper arms, hips, and thighs. It almost exclusively affects people over 50 and is more common in women. PMR is one of the most common inflammatory conditions in older adults and, if treated promptly, usually responds very well to corticosteroid treatment.",
        "bullets": []
      },
      {
        "heading": "Symptoms",
        "body": "",
        "bullets": [
          "Aching and stiffness in the shoulders, neck, upper arms, hips, and thighs",
          "Morning stiffness lasting more than 45 minutes",
          "Difficulty raising arms above shoulder height",
          "Difficulty getting up from a chair",
          "Fatigue",
          "Low-grade fever",
          "Unintentional weight loss"
        ]
      },
      {
        "heading": "Diagnosis",
        "body": "Diagnosis is based on symptoms, age, and blood tests showing raised inflammatory markers (CRP and ESR). Other conditions (such as rheumatoid arthritis, myositis, and cancer) must be excluded first.",
        "bullets": []
      },
      {
        "heading": "Link to Giant Cell Arteritis",
        "body": "About 15–20% of people with PMR also develop giant cell arteritis (GCA) — a serious inflammation of the arteries, particularly those supplying the eyes and brain. GCA can cause sudden vision loss and stroke. Symptoms of GCA include severe headache, jaw pain when chewing, scalp tenderness, and vision problems — these require urgent medical attention.",
        "bullets": []
      },
      {
        "heading": "Treatment",
        "body": "PMR responds dramatically to low-dose prednisolone (a corticosteroid). Most people feel significantly better within days of starting treatment. Treatment usually continues for 1–2 years and is gradually tapered. Bone protection (calcium, vitamin D, and bisphosphonates) is important during long-term steroid use.",
        "bullets": []
      }
    ],
    "disclaimer": "Medical Disclaimer: If you develop visual symptoms alongside PMR symptoms, seek emergency care immediately."
  },
  {
    "slug": "selenium",
    "title": "Selenium",
    "subtitle": "An essential trace mineral for immune and thyroid health",
    "category": "Supplement",
    "keywords": [
      "selenium",
      "what is selenium?",
      "health benefits",
      "dietary sources",
      "deficiency and toxicity"
    ],
    "sections": [
      {
        "heading": "What is Selenium?",
        "body": "Selenium is an essential trace mineral that the body needs in small amounts to function properly. It is found naturally in soil and enters the food chain through plants and animals. Selenium plays a critical role in antioxidant defence, thyroid hormone metabolism, immune function, and DNA synthesis.",
        "bullets": []
      },
      {
        "heading": "Health Benefits",
        "body": "",
        "bullets": [
          "Antioxidant protection — selenium is a component of glutathione peroxidase, one of the body's most powerful antioxidant enzymes",
          "Thyroid health — essential for thyroid hormone production and metabolism; deficiency can contribute to thyroid problems",
          "Immune function — supports the immune response and may help protect against certain infections",
          "Anti-inflammatory — some research suggests selenium may help reduce inflammation in conditions like rheumatoid arthritis",
          "Cancer prevention — population studies suggest adequate selenium levels may lower cancer risk",
          "Reproductive health — important for male fertility"
        ]
      },
      {
        "heading": "Dietary Sources",
        "body": "",
        "bullets": [
          "Brazil nuts — the richest source (just 1–2 per day provides the daily requirement)",
          "Fish and shellfish (tuna, sardines, oysters)",
          "Meat and poultry",
          "Eggs",
          "Dairy products",
          "Wholegrains (selenium content depends on soil levels)"
        ]
      },
      {
        "heading": "Deficiency and Toxicity",
        "body": "Selenium deficiency is rare in the UK but can occur in people with malabsorption conditions. Symptoms include fatigue, hair loss, and weakened immunity. Too much selenium (selenium toxicity or selenosis) from high-dose supplements can cause nausea, hair loss, nail brittleness, and neurological problems. Do not exceed the recommended daily intake from supplements (400 micrograms/day for adults).",
        "bullets": []
      }
    ],
    "disclaimer": "Medical Disclaimer: More selenium is not always better. Stick to recommended doses and consult your doctor before supplementing."
  },
  {
    "slug": "adalimumab",
    "title": "Adalimumab",
    "subtitle": "A biologic treatment for inflammatory conditions",
    "category": "Medication",
    "keywords": [
      "adalimumab",
      "what is adalimumab?",
      "what is it used for?",
      "how is it given?",
      "side effects",
      "monitoring"
    ],
    "sections": [
      {
        "heading": "What is Adalimumab?",
        "body": "Adalimumab (brand name Humira, and several biosimilars) is a biologic medication — a type of treatment made from biological sources. It belongs to a class of drugs called TNF (tumour necrosis factor) inhibitors, or anti-TNF agents. TNF is a protein produced by the immune system that promotes inflammation. In conditions like rheumatoid arthritis, lupus, and Crohn's disease, TNF is overproduced, driving harmful inflammation. Adalimumab works by blocking TNF, reducing inflammation and preventing joint and tissue damage.",
        "bullets": []
      },
      {
        "heading": "What is it Used For?",
        "body": "",
        "bullets": [
          "Rheumatoid arthritis",
          "Psoriatic arthritis",
          "Ankylosing spondylitis",
          "Psoriasis",
          "Crohn's disease",
          "Ulcerative colitis",
          "Uveitis (eye inflammation)",
          "Hidradenitis suppurativa"
        ]
      },
      {
        "heading": "How is it Given?",
        "body": "Adalimumab is given as a subcutaneous injection (under the skin), usually every two weeks. It comes as a pre-filled syringe or auto-injector pen for self-injection at home. Patients are trained by healthcare professionals on how to administer the injection safely.",
        "bullets": []
      },
      {
        "heading": "Side Effects",
        "body": "",
        "bullets": [
          "Injection site reactions — redness, pain, or swelling",
          "Increased risk of infections — particularly respiratory infections",
          "Reactivation of latent tuberculosis (TB) — TB screening is required before starting",
          "Rare: serious infections, certain cancers (especially lymphoma), heart failure"
        ]
      },
      {
        "heading": "Monitoring",
        "body": "Regular blood tests and monitoring for signs of infection are essential. Live vaccinations should be avoided while on adalimumab. It should not be used in people with active infection, severe heart failure, or a history of certain cancers.",
        "bullets": []
      }
    ],
    "disclaimer": "Medical Disclaimer: Adalimumab is a powerful medication requiring specialist oversight and regular monitoring."
  },
  {
    "slug": "lower-back-back",
    "title": "Lower Back Pain",
    "subtitle": "The most common cause of disability worldwide",
    "category": "Symptom",
    "keywords": [
      "lower back pain",
      "overview",
      "types of lower back pain",
      "common causes",
      "treatment",
      "red flags"
    ],
    "sections": [
      {
        "heading": "Overview",
        "body": "Lower back pain affects up to 80% of people at some point in their lives and is the leading cause of disability worldwide. In most cases, it is not caused by a serious condition and improves with time and self-management. However, for some people it becomes chronic and significantly impacts quality of life.",
        "bullets": []
      },
      {
        "heading": "Types of Lower Back Pain",
        "body": "",
        "bullets": [
          "Acute back pain — lasts less than 6 weeks, usually improves on its own",
          "Subacute back pain — lasts 6–12 weeks",
          "Chronic back pain — lasts more than 12 weeks",
          "Specific back pain — caused by an identifiable condition (herniated disc, spinal stenosis, fracture)",
          "Non-specific back pain — no clear structural cause (the most common type)"
        ]
      },
      {
        "heading": "Common Causes",
        "body": "",
        "bullets": [
          "Muscle or ligament strain",
          "Poor posture and sedentary behaviour",
          "Herniated (slipped) disc",
          "Spinal stenosis",
          "Osteoarthritis of the spine",
          "Ankylosing spondylitis",
          "Kidney problems (referred pain)"
        ]
      },
      {
        "heading": "Treatment",
        "body": "",
        "bullets": [
          "Stay active — rest is not recommended; gentle movement helps",
          "Pain relief — paracetamol, NSAIDs, muscle relaxants",
          "Hot or cold packs",
          "Physiotherapy and exercise",
          "Psychological support — CBT for chronic pain",
          "Epidural steroid injections for nerve pain",
          "Surgery — rarely needed (only for specific structural causes)"
        ]
      },
      {
        "heading": "Red Flags",
        "body": "See a doctor urgently if back pain is accompanied by bladder or bowel problems, weakness or numbness in the legs, unexplained weight loss, fever, or follows a significant injury.",
        "bullets": []
      }
    ],
    "disclaimer": "Medical Disclaimer: Always seek medical advice if back pain is severe, persistent, or associated with red flag symptoms."
  },
  {
    "slug": "msm",
    "title": "MSM (Methylsulfonylmethane)",
    "subtitle": "A sulphur-based supplement for joint health",
    "category": "Supplement",
    "keywords": [
      "msm (methylsulfonylmethane)",
      "what is msm?",
      "how does it work?",
      "potential benefits",
      "dosage and safety"
    ],
    "sections": [
      {
        "heading": "What is MSM?",
        "body": "Methylsulfonylmethane (MSM) is a naturally occurring sulphur compound found in plants, animals, and humans. It is a popular dietary supplement, often used to help manage joint pain, reduce inflammation, and support overall health. MSM is found naturally in small amounts in certain foods including garlic, onions, cruciferous vegetables, and milk, but the amounts in food are generally too small to have a therapeutic effect — hence the popularity of supplements.",
        "bullets": []
      },
      {
        "heading": "How Does it Work?",
        "body": "MSM provides biologically active sulphur, which is an important component of proteins, collagen, and antioxidants in the body. Sulphur is essential for the formation and repair of connective tissues. MSM is also thought to have anti-inflammatory and antioxidant effects, helping to reduce pain and inflammation in joints.",
        "bullets": []
      },
      {
        "heading": "Potential Benefits",
        "body": "",
        "bullets": [
          "Reduces joint pain — research suggests MSM may significantly reduce pain in osteoarthritis",
          "Decreases inflammation — may lower levels of inflammatory markers",
          "Improves exercise recovery — may reduce muscle soreness after exercise",
          "Supports skin health — may improve skin texture and reduce wrinkles",
          "Immune support — antioxidant properties may help strengthen the immune system",
          "Allergy relief — some evidence it may reduce allergic responses"
        ]
      },
      {
        "heading": "Dosage and Safety",
        "body": "MSM is generally considered safe and well-tolerated. The typical dose used in research is 1–3 grams per day. Side effects are rare but can include mild digestive upset. There is currently no established tolerable upper limit, but high doses should be used with caution. MSM is generally safe alongside other medications, but it is always advisable to check with a pharmacist.",
        "bullets": []
      }
    ],
    "disclaimer": "Medical Disclaimer: Supplements are not a substitute for medical treatment. Consult your doctor before starting any supplement."
  },
  {
    "slug": "colchicine",
    "title": "Colchicine",
    "subtitle": "Fast-acting treatment for acute gout",
    "category": "Medication",
    "keywords": [
      "colchicine",
      "what is colchicine?",
      "how does it work?",
      "how to take it",
      "side effects",
      "interactions"
    ],
    "sections": [
      {
        "heading": "What is Colchicine?",
        "body": "Colchicine is a medication derived from the autumn crocus plant (Colchicum autumnale). It has been used for centuries to treat gout. Today, it is one of the most effective and recommended treatments for acute gout attacks and is also used to prevent recurrent gout. It is sometimes also used for other conditions including familial Mediterranean fever and pericarditis (inflammation around the heart).",
        "bullets": []
      },
      {
        "heading": "How Does it Work?",
        "body": "Colchicine works by reducing the inflammation caused by uric acid crystals in the joint. It interferes with the migration of white blood cells (neutrophils) to the inflamed joint, thereby reducing the inflammatory response and the pain and swelling of a gout attack.",
        "bullets": []
      },
      {
        "heading": "How to Take it",
        "body": "For an acute gout attack, colchicine is most effective when taken within the first 12–24 hours of an attack starting. The usual dose is 500 micrograms 2–3 times daily. For prevention of recurrent attacks, a low dose is taken daily (usually 500 micrograms once or twice daily).",
        "bullets": []
      },
      {
        "heading": "Side Effects",
        "body": "",
        "bullets": [
          "Diarrhoea — the most common side effect, often dose-related",
          "Nausea and stomach cramps",
          "Vomiting",
          "In overdose, colchicine can be very dangerous — store safely away from children"
        ]
      },
      {
        "heading": "Interactions",
        "body": "Colchicine can interact with several medications, including statins, clarithromycin, and ciclosporin, potentially increasing the risk of serious side effects. Always inform your doctor and pharmacist of all medications you take.",
        "bullets": []
      }
    ],
    "disclaimer": "Medical Disclaimer: Take colchicine exactly as prescribed. Do not exceed the recommended dose. Seek urgent help if you have signs of toxicity."
  },
  {
    "slug": "hip-pain",
    "title": "Hip pain: causes, treatment and when to get help",
    "subtitle": "Causes, treatment and when to get help",
    "category": "Symptom",
    "keywords": [
      "hip pain",
      "causes of hip pain",
      "hip pain treatment",
      "when to see a GP about hip pain",
      "hip pain at night"
    ],
    "sections": [
      {
        "heading": "Overview",
        "body": "Hip pain is common, especially as you get older. Most of it comes from the joint itself, from the muscles, tendons and bursae around it, or from the lower back, and most of it improves with simple treatment. A small number of causes are serious: a hip fracture after a fall, an infected joint, or a hip that will not take weight. Those need urgent assessment rather than a wait-and-see approach. Do not try to work out the cause yourself from the pattern of pain alone; the list below sets out the pairs of symptoms that point most clearly to one cause.",
        "bullets": [],
        "image": {
          "src": "/openverse/arthritis-pain-gentle-walking.webp",
          "alt": "An older woman walking on a park path beside a lake, wearing a jacket and walking shoes",
          "caption": "Keeping moving, within what your hip allows, is part of most treatment plans. Image: Living With Arthritis.",
          "width": 1200,
          "height": 800
        }
      },
      {
        "heading": "Common causes of hip pain",
        "body": "The symptom pattern matters more than the site of the pain. These are the usual pairings, as set out in NHS guidance for adults:",
        "bullets": [
          "Severe pain and unable to walk after a fall or injury: hip fracture",
          "Pain, swelling or bruising after intense or repetitive exercise: sprain or strain, or tendonitis",
          "Over 45, pain worse when walking and stiffness after moving: osteoarthritis",
          "Pain and stiffness worse after not moving, for example when you wake up: rheumatoid arthritis",
          "Hot, swollen hip with a high temperature, or feeling hot, cold or shivery: joint infection (septic arthritis)",
          "Pain that spreads to the upper leg or thigh and feels worse when moving or lying on your side: bursitis",
          "Pain in the buttock or outer hip that travels down the leg: often referred from the lower back rather than the hip joint itself"
        ],
        "image": {
          "src": "/openverse/commons-hip-osteoarthritis-555121.webp",
          "alt": "X-ray of a hip joint showing osteoarthritis, with narrowing of the joint space",
          "caption": "An X-ray of a hip with osteoarthritis. Osteoarthritis is the most common cause in people over 45. Image: Mikael H\u00e4ggstr\u00f6m, CC0, via Wikimedia Commons.",
          "width": 1200,
          "height": 716
        }
      },
      {
        "heading": "When to see a GP about hip pain",
        "body": "Contact your GP surgery if any of these apply:",
        "bullets": [
          "Hip pain is stopping you doing normal activities or affecting your sleep",
          "The pain is getting worse, or keeps coming back",
          "The pain has not improved after treating it at home for 2 weeks",
          "You have hip stiffness for more than 30 minutes after waking up"
        ],
        "image": {
          "src": "/openverse/cover-gp-frailty-register-arthritis-uk.webp",
          "alt": "A doctor examining an older man in a consulting room",
          "caption": "A GP can assess your hip, arrange physiotherapy and refer you on if needed.",
          "width": 1200,
          "height": 675
        }
      },
      {
        "heading": "When to get urgent help",
        "body": "Ask for an urgent GP appointment, or call 111, if you have severe hip pain that started suddenly without a fall or injury, your hip is swollen and feels hot, the skin around your hip has changed colour, or you have hip pain with a high temperature or feel generally unwell. Call 999 or go to A&E if you have severe hip pain after a fall or injury, you cannot walk or put weight on your leg, or you have tingling or loss of feeling in your hip or leg after an injury. Do not drive yourself to A&E.",
        "bullets": []
      },
      {
        "heading": "How to ease hip pain at home",
        "body": "Keep moving if you can, but avoid putting too much strain on the hip. Put an ice pack, or a bag of frozen peas wrapped in a towel, on the painful area for up to 20 minutes every 2 to 3 hours. Painkillers such as paracetamol, or ibuprofen gel, can help; check with a pharmacist before using ibuprofen tablets if you have stomach, kidney or heart problems. Wear comfortable, shock-absorbing shoes with a soft sole, and try gentle hip stretches. Do not carry anything heavy, and avoid low chairs, which put extra pressure on the hips.",
        "bullets": []
      },
      {
        "heading": "Treatment for hip pain",
        "body": "Treatment depends on the cause. Options include stronger painkillers, a short course of simple exercises, physiotherapy for stretches and strengthening, and occupational therapy, which can help with walking sticks and other aids. A steroid injection can ease pain in some causes. If the pain continues, your GP can refer you to a specialist, who may arrange a scan and discuss surgery. For osteoarthritis, NICE guidance is that the core treatments are therapeutic exercise and weight management where appropriate, together with information and support, rather than painkillers alone. Some people with a damaged hip joint eventually need a hip replacement when other treatments no longer help.",
        "bullets": [],
        "image": {
          "src": "/openverse/commons-hip-exercises-for-arthritis-f2b3f9.webp",
          "alt": "X-ray of the pelvis showing a hip replacement on one side and osteoarthritis in the other hip",
          "caption": "A hip replacement on one side, with osteoarthritis in the other hip. Surgery is considered when other treatment stops helping. Image: public domain, via Wikimedia Commons.",
          "width": 1195,
          "height": 961
        }
      }
    ],
    "disclaimer": "Medical Disclaimer: Sudden severe hip pain after a fall, or a hip that will not take weight, may be a fracture and needs emergency assessment. This page summarises NHS and NICE guidance and is not a diagnosis."
  },
  {
    "slug": "pins-needles",
    "title": "Pins and Needles in Hands",
    "subtitle": "Understanding paraesthesia in the hands",
    "category": "Symptom",
    "keywords": [
      "pins and needles in hands",
      "what are pins and needles?",
      "common causes",
      "which fingers are affected?",
      "when to see a doctor"
    ],
    "sections": [
      {
        "heading": "What Are Pins and Needles?",
        "body": "Pins and needles — medically known as paraesthesia — is a sensation of tingling, prickling, or numbness in the hands (or other body parts). Most people are familiar with the temporary \"pins and needles\" feeling after sitting in an awkward position that briefly cuts off blood supply or presses on a nerve. However, persistent or recurring pins and needles in the hands can indicate an underlying condition that needs assessment.",
        "bullets": []
      },
      {
        "heading": "Common Causes",
        "body": "",
        "bullets": [
          "Carpal tunnel syndrome — the most common cause of pins and needles in the hands",
          "Cervical radiculopathy — a pinched nerve in the neck",
          "Cubital tunnel syndrome — ulnar nerve compression at the elbow",
          "Peripheral neuropathy — nerve damage, often from diabetes",
          "Raynaud's phenomenon",
          "Vitamin B12 deficiency",
          "Thoracic outlet syndrome",
          "Multiple sclerosis (rarely)"
        ]
      },
      {
        "heading": "Which Fingers Are Affected?",
        "body": "The pattern of pins and needles can help identify the cause:",
        "bullets": [
          "Thumb, index, middle, and half of ring finger — carpal tunnel syndrome (median nerve)",
          "Ring and little finger — cubital tunnel syndrome (ulnar nerve)",
          "Whole hand — cervical radiculopathy or peripheral neuropathy"
        ]
      },
      {
        "heading": "When to See a Doctor",
        "body": "See your GP if pins and needles in the hands are persistent, progressive, associated with weakness or loss of grip, or accompanied by other symptoms such as neck pain, visual changes, or balance problems.",
        "bullets": []
      }
    ],
    "disclaimer": "Medical Disclaimer: Sudden onset of pins and needles with weakness on one side of the body may indicate a stroke — call 999 immediately."
  },
  {
    "slug": "scleroderma",
    "title": "Scleroderma",
    "subtitle": "A rare autoimmune condition affecting the skin and organs",
    "category": "Condition",
    "keywords": [
      "scleroderma",
      "what is scleroderma?",
      "types",
      "symptoms",
      "treatment"
    ],
    "sections": [
      {
        "heading": "What is Scleroderma?",
        "body": "Scleroderma (also known as systemic sclerosis) is a rare, chronic autoimmune condition in which the immune system triggers an overproduction of collagen, causing skin and connective tissues to harden and tighten. The name comes from the Greek words for hard (sclero) and skin (derma). Scleroderma can range from a mild condition affecting only the skin to a severe systemic disease involving the lungs, kidneys, heart, and digestive system.",
        "bullets": []
      },
      {
        "heading": "Types",
        "body": "",
        "bullets": [
          "Limited cutaneous scleroderma (lcSSc) — skin thickening limited to the hands, face, and lower arms; associated with CREST syndrome (Calcinosis, Raynaud's, Oesophageal dysmotility, Sclerodactyly, Telangiectasia)",
          "Diffuse cutaneous scleroderma (dcSSc) — more widespread skin involvement and higher risk of organ involvement",
          "Localised scleroderma (morphoea) — affects only the skin, not internal organs"
        ]
      },
      {
        "heading": "Symptoms",
        "body": "",
        "bullets": [
          "Skin thickening, hardening, and tightening",
          "Raynaud's phenomenon — almost universal in scleroderma",
          "Puffy or swollen hands and fingers",
          "Difficulty swallowing (oesophageal involvement)",
          "Heartburn and reflux",
          "Joint pain and stiffness",
          "Lung fibrosis or pulmonary hypertension",
          "Telangiectasia — small red spots from dilated blood vessels"
        ]
      },
      {
        "heading": "Treatment",
        "body": "There is no cure for scleroderma. Treatment focuses on managing specific symptoms and preventing organ damage. This may include medications for Raynaud's, immunosuppressants for skin and lung disease, proton pump inhibitors for reflux, and specialist management for pulmonary hypertension or kidney crisis.",
        "bullets": []
      }
    ],
    "disclaimer": "Medical Disclaimer: Scleroderma requires specialist care from a rheumatologist with experience in connective tissue diseases."
  },
  {
    "slug": "aps",
    "title": "Antiphospholipid Syndrome (APS)",
    "subtitle": "An autoimmune clotting disorder",
    "category": "Condition",
    "keywords": [
      "antiphospholipid syndrome (aps)",
      "what is aps?",
      "symptoms and complications",
      "diagnosis",
      "treatment"
    ],
    "sections": [
      {
        "heading": "What is APS?",
        "body": "Antiphospholipid syndrome (APS), also known as Hughes syndrome, is an autoimmune condition in which the immune system produces antibodies (antiphospholipid antibodies) that attack normal proteins in the blood, making it prone to clotting. This can lead to blood clots in arteries and veins and is a significant cause of strokes, deep vein thrombosis (DVT), pulmonary embolism, and pregnancy complications. APS affects women more than men and is often associated with lupus.",
        "bullets": []
      },
      {
        "heading": "Symptoms and Complications",
        "body": "",
        "bullets": [
          "Blood clots — in the legs (DVT), lungs (pulmonary embolism), brain (stroke or TIA)",
          "Recurrent miscarriages — APS is a leading treatable cause of recurrent pregnancy loss",
          "Livedo reticularis — a mottled, net-like discolouration of the skin",
          "Low platelet count (thrombocytopenia)",
          "Headaches and migraines",
          "Memory problems and cognitive difficulties",
          "Heart valve problems"
        ]
      },
      {
        "heading": "Diagnosis",
        "body": "APS is diagnosed when someone has had a clot or pregnancy complication AND tests positive for antiphospholipid antibodies (lupus anticoagulant, anticardiolipin antibodies, or anti-beta2 glycoprotein-I antibodies) on at least two separate occasions, 12 weeks apart.",
        "bullets": []
      },
      {
        "heading": "Treatment",
        "body": "",
        "bullets": [
          "Anticoagulation (blood thinning) — warfarin or newer anticoagulants (DOACs) to prevent clots",
          "Low-dose aspirin — particularly for pregnancy-related APS",
          "Hydroxychloroquine — to reduce antibody levels",
          "Heparin injections during pregnancy to prevent miscarriage"
        ]
      }
    ],
    "disclaimer": "Medical Disclaimer: APS requires specialist management. Blood-thinning medications need regular monitoring."
  },
  {
    "slug": "arthritis-symptoms",
    "title": "Arthritis Symptoms",
    "subtitle": "Recognising the signs of arthritis",
    "category": "Symptom",
    "keywords": [
      "arthritis symptoms",
      "overview",
      "joint pain",
      "stiffness",
      "swelling",
      "reduced range of movement",
      "fatigue",
      "other symptoms"
    ],
    "sections": [
      {
        "heading": "Overview",
        "body": "Arthritis can present in many different ways depending on the type. Recognising symptoms early is important as it enables earlier diagnosis and treatment, which can prevent joint damage and improve long-term outcomes. While symptoms vary by type, there are many common features across all forms of arthritis.",
        "bullets": []
      },
      {
        "heading": "Joint Pain",
        "body": "Pain is the most universal symptom of arthritis. It may be a dull, aching, or sharp pain that is present constantly or comes and goes. The pattern of pain can help identify the type — for example, osteoarthritis pain typically worsens with activity and eases with rest, while inflammatory arthritis pain (such as rheumatoid arthritis) is often worse after rest and improves with movement.",
        "bullets": []
      },
      {
        "heading": "Stiffness",
        "body": "Joint stiffness — particularly morning stiffness — is a hallmark feature of inflammatory arthritis. In rheumatoid arthritis, morning stiffness lasts more than 30 minutes to an hour. In osteoarthritis, stiffness is usually shorter-lived (less than 30 minutes).",
        "bullets": []
      },
      {
        "heading": "Swelling",
        "body": "Inflammation in and around a joint causes swelling. The joint may feel warm to the touch and appear visibly enlarged. In some types of arthritis (such as psoriatic arthritis), entire digits may be swollen (dactylitis).",
        "bullets": []
      },
      {
        "heading": "Reduced Range of Movement",
        "body": "Inflamed or damaged joints become stiff and difficult to move through their full range. This can make everyday tasks like opening jars, climbing stairs, or buttoning clothing difficult.",
        "bullets": []
      },
      {
        "heading": "Fatigue",
        "body": "Inflammatory arthritis is often accompanied by significant fatigue — a deep, persistent tiredness that is not relieved by sleep. This is related to the systemic inflammatory process and can be as debilitating as the joint symptoms.",
        "bullets": []
      },
      {
        "heading": "Other Symptoms",
        "body": "",
        "bullets": [
          "Redness and warmth over the joint",
          "Creaking or grinding sounds (crepitus)",
          "Deformity of joints in long-standing disease",
          "Skin rashes (in psoriatic arthritis or lupus)",
          "Eye problems (in ankylosing spondylitis or psoriatic arthritis)"
        ]
      }
    ],
    "disclaimer": "Medical Disclaimer: See your GP promptly if you have persistent joint pain and swelling. Early diagnosis makes a significant difference."
  },
  {
    "slug": "naproxen-500mg",
    "title": "Naproxen 500mg",
    "subtitle": "Prescription-strength anti-inflammatory dosage",
    "category": "Medication",
    "keywords": [
      "naproxen 500mg",
      "what is naproxen 500mg?",
      "when is it prescribed?",
      "dosage",
      "stomach protection",
      "important considerations"
    ],
    "sections": [
      {
        "heading": "What is Naproxen 500mg?",
        "body": "Naproxen 500mg is a prescription-strength dose of the NSAID naproxen. While lower doses (220–250mg) are available over the counter for mild pain and fever, the 500mg dose is typically prescribed by a doctor for more significant inflammatory conditions such as arthritis, ankylosing spondylitis, gout, and moderate to severe musculoskeletal pain.",
        "bullets": []
      },
      {
        "heading": "When is it Prescribed?",
        "body": "",
        "bullets": [
          "Rheumatoid arthritis and osteoarthritis",
          "Gout attacks",
          "Ankylosing spondylitis",
          "Bursitis and tendonitis",
          "Post-surgical pain and inflammation",
          "Severe menstrual pain",
          "Acute musculoskeletal injuries"
        ]
      },
      {
        "heading": "Dosage",
        "body": "The usual starting dose is 500mg twice daily (morning and evening), giving a total of 1,000mg per day. Some conditions may be treated with 500mg three times daily. The maximum daily dose on prescription is 1,500mg. Always take it with food or milk to reduce the risk of stomach upset.",
        "bullets": []
      },
      {
        "heading": "Stomach Protection",
        "body": "Because naproxen 500mg is a higher dose taken regularly, your doctor will often prescribe a proton pump inhibitor (PPI) such as omeprazole alongside it to protect the stomach lining and reduce the risk of stomach ulcers.",
        "bullets": []
      },
      {
        "heading": "Important Considerations",
        "body": "",
        "bullets": [
          "Do not combine with other NSAIDs (ibuprofen, aspirin for pain)",
          "Monitor blood pressure — NSAIDs can raise it",
          "Use with caution in older adults and those with kidney or heart problems",
          "Not suitable for people with active stomach ulcers"
        ]
      }
    ],
    "disclaimer": "Medical Disclaimer: Naproxen 500mg is a prescription medicine. Only take as directed by your doctor."
  },
  {
    "slug": "shoulder-exercises",
    "title": "Shoulder Exercises",
    "subtitle": "Strengthening and rehabilitating the shoulder",
    "category": "Treatment",
    "keywords": [
      "shoulder exercises",
      "why exercise the shoulder?",
      "key muscle groups to target",
      "effective shoulder exercises",
      "safety tips"
    ],
    "sections": [
      {
        "heading": "Why Exercise the Shoulder?",
        "body": "Exercise is one of the most important treatments for shoulder problems including rotator cuff injuries, frozen shoulder, impingement syndrome, bursitis, and shoulder arthritis. Strengthening the muscles around the shoulder joint improves stability, reduces pain, and helps restore normal movement. Physiotherapy-guided exercises are the cornerstone of shoulder rehabilitation.",
        "bullets": []
      },
      {
        "heading": "Key Muscle Groups to Target",
        "body": "",
        "bullets": [
          "Rotator cuff muscles — supraspinatus, infraspinatus, teres minor, subscapularis",
          "Deltoid — the main shoulder muscle",
          "Trapezius and rhomboids — upper back muscles that support shoulder blade movement",
          "Serratus anterior — stabilises the shoulder blade"
        ]
      },
      {
        "heading": "Effective Shoulder Exercises",
        "body": "",
        "bullets": [
          "Pendulum exercises — let the arm hang and make small circular movements; helps in frozen shoulder",
          "External rotation — with an elastic band, rotate the arm outwards; strengthens the rotator cuff",
          "Shoulder press — using light weights, press overhead; builds deltoid strength",
          "Rows — pull a resistance band or cable towards you; strengthens upper back and rear shoulder",
          "Wall slides — slide arms up a wall while maintaining contact; improves shoulder blade mechanics",
          "Doorway stretch — stretches the chest and anterior shoulder to improve posture"
        ]
      },
      {
        "heading": "Safety Tips",
        "body": "",
        "bullets": [
          "Always warm up before exercising",
          "Start gently and progress gradually",
          "Stop any exercise that causes significant pain",
          "Seek guidance from a physiotherapist for personalised advice"
        ]
      }
    ],
    "disclaimer": "Medical Disclaimer: Always get a proper diagnosis before starting a shoulder exercise programme. A physiotherapist can tailor exercises to your specific condition."
  },
  {
    "slug": "what-is-gout",
    "title": "What is Gout?",
    "subtitle": "Understanding the disease of \"kings\"",
    "category": "Condition",
    "keywords": [
      "what is gout?",
      "overview",
      "why does uric acid build up?",
      "stages of gout",
      "treatment goals"
    ],
    "sections": [
      {
        "heading": "Overview",
        "body": "Gout is a form of inflammatory arthritis that develops when there is too much uric acid in the blood (hyperuricaemia). Uric acid is produced when the body breaks down purines — substances found naturally in the body and in many foods. When uric acid levels are too high, it can crystallise and deposit in joints as needle-like monosodium urate crystals, triggering intense inflammation and pain. Gout is more common in men and becomes increasingly common with age. It affects around 2.5% of the UK population.",
        "bullets": []
      },
      {
        "heading": "Why Does Uric Acid Build Up?",
        "body": "Uric acid levels rise either because the body produces too much of it, or the kidneys do not excrete enough. Several factors contribute:",
        "bullets": [
          "Diet — high intake of red meat, organ meats, shellfish, alcohol, and sugary drinks",
          "Obesity",
          "Kidney disease — reduced kidney function means less uric acid is excreted",
          "Genetic factors",
          "Certain medications — diuretics (water tablets), low-dose aspirin, ciclosporin",
          "Dehydration"
        ]
      },
      {
        "heading": "Stages of Gout",
        "body": "",
        "bullets": [
          "Asymptomatic hyperuricaemia — high uric acid but no symptoms yet",
          "Acute gout — sudden, severe joint attacks",
          "Intercritical gout — periods between attacks with no symptoms",
          "Chronic tophaceous gout — persistent gout with visible deposits (tophi) if untreated"
        ]
      },
      {
        "heading": "Treatment Goals",
        "body": "The two main goals of gout treatment are: (1) treating acute attacks promptly with NSAIDs, colchicine, or corticosteroids, and (2) preventing future attacks and lowering uric acid levels in the long term with medications like allopurinol or febuxostat, combined with lifestyle changes.",
        "bullets": []
      }
    ],
    "disclaimer": "Medical Disclaimer: Untreated chronic gout can cause serious joint damage. Seek medical advice for proper management."
  },
  {
    "slug": "kawasaki",
    "title": "Kawasaki Disease",
    "subtitle": "A childhood vasculitis affecting coronary arteries",
    "category": "Condition",
    "keywords": [
      "kawasaki disease",
      "what is kawasaki disease?",
      "symptoms (five main features)",
      "treatment",
      "long-term follow-up"
    ],
    "sections": [
      {
        "heading": "What is Kawasaki Disease?",
        "body": "Kawasaki disease is a rare but serious condition primarily affecting children under 5 years of age. It is a form of vasculitis — inflammation of blood vessels — that mainly affects medium-sized arteries, including the coronary arteries (the arteries supplying the heart). Without prompt treatment, Kawasaki disease can cause coronary artery aneurysms, which may lead to heart attack. It is the most common cause of acquired heart disease in children in developed countries.",
        "bullets": []
      },
      {
        "heading": "Symptoms (Five Main Features)",
        "body": "A diagnosis of Kawasaki disease requires fever lasting 5 or more days plus four of the following five features:",
        "bullets": [
          "Rash — a widespread red rash on the body",
          "Red, cracked lips and a strawberry tongue",
          "Swollen lymph nodes in the neck (cervical lymphadenopathy)",
          "Red, swollen hands and feet, sometimes with peeling of the skin",
          "Red, inflamed eyes (conjunctivitis) without discharge"
        ]
      },
      {
        "heading": "Treatment",
        "body": "Treatment with intravenous immunoglobulin (IVIG) and high-dose aspirin is very effective when given early (within 10 days of fever onset). IVIG dramatically reduces the risk of coronary artery complications. Aspirin is later reduced to a low dose to prevent blood clots. Most children make a full recovery with timely treatment.",
        "bullets": []
      },
      {
        "heading": "Long-term Follow-up",
        "body": "Children who develop coronary artery aneurysms require long-term cardiac follow-up. Those with no cardiac complications generally have an excellent prognosis. Early recognition and treatment are the most critical factors in preventing serious heart complications.",
        "bullets": []
      }
    ],
    "disclaimer": "Medical Disclaimer: If your child has a high fever for 5 or more days with the above features, seek urgent medical attention."
  },
  {
    "slug": "british-supplements",
    "title": "British Supplements",
    "subtitle": "Understanding dietary supplements available in the UK",
    "category": "Supplement",
    "keywords": [
      "british supplements",
      "overview",
      "most commonly used supplements in the uk",
      "quality and regulation",
      "are supplements safe?"
    ],
    "sections": [
      {
        "heading": "Overview",
        "body": "Dietary supplements are widely used in the UK to support health and wellbeing. They include vitamins, minerals, herbal products, amino acids, and other substances. In the UK, supplements are regulated as food products rather than medicines, meaning they do not need to prove their effectiveness before being sold — though they must be safe and labelled accurately.",
        "bullets": []
      },
      {
        "heading": "Most Commonly Used Supplements in the UK",
        "body": "",
        "bullets": [
          "Vitamin D — particularly important in the UK where sunlight is limited, especially in autumn and winter; NICE recommends 10 micrograms daily for everyone",
          "Omega-3 fish oils — for heart health and anti-inflammatory effects",
          "Vitamin C — antioxidant and immune support",
          "Magnesium — muscle function, sleep, and nerve health",
          "Glucosamine and chondroitin — for joint health",
          "Turmeric/curcumin — anti-inflammatory",
          "Collagen peptides — for skin and joint health",
          "B vitamins — energy metabolism and nervous system function",
          "Calcium — bone health",
          "Probiotics — gut health and immunity"
        ]
      },
      {
        "heading": "Quality and Regulation",
        "body": "In the UK, look for supplements approved by the Medicines and Healthcare products Regulatory Agency (MHRA) or bearing quality marks such as the Informed Sport logo (for tested purity) or the Soil Association mark (for organic). Third-party testing provides greater assurance of quality and label accuracy.",
        "bullets": []
      },
      {
        "heading": "Are Supplements Safe?",
        "body": "Most supplements are safe when taken as directed. However, some can interact with prescribed medications, and very high doses of certain vitamins and minerals can be harmful. Always tell your doctor and pharmacist about any supplements you are taking. Supplements should complement — not replace — a balanced diet and prescribed treatments.",
        "bullets": []
      }
    ],
    "disclaimer": "Medical Disclaimer: Speak to your pharmacist or GP before starting new supplements, especially if you take prescription medicines."
  },
  {
    "slug": "plantar-fasciitis-treatment",
    "title": "Plantar Fasciitis Treatment",
    "subtitle": "Evidence-based approaches to heel pain relief",
    "category": "Treatment",
    "keywords": [
      "plantar fasciitis treatment",
      "overview of treatment",
      "stretching exercises",
      "footwear and orthotics",
      "pain relief and anti-inflammatory measures",
      "medical treatments"
    ],
    "sections": [
      {
        "heading": "Overview of Treatment",
        "body": "Most cases of plantar fasciitis resolve with conservative treatment, although it can take several months. The key is consistency and patience. A combination of different approaches tends to be most effective.",
        "bullets": []
      },
      {
        "heading": "Stretching Exercises",
        "body": "Stretching is one of the most effective treatments. The most important stretches include:",
        "bullets": [
          "Plantar fascia stretch — pull the toes back towards the shin and hold for 30 seconds before taking your first steps in the morning",
          "Calf stretch — stand facing a wall and stretch each calf with knee straight and then bent (to target both calf muscles)",
          "Towel stretch — loop a towel around the foot and gently pull the toes towards you while lying down"
        ]
      },
      {
        "heading": "Footwear and Orthotics",
        "body": "",
        "bullets": [
          "Wear supportive shoes with good cushioning and arch support at all times — avoid walking barefoot, especially on hard floors",
          "Custom or over-the-counter orthotics (shoe insoles) can help distribute pressure evenly",
          "Night splints hold the foot in a flexed position during sleep, keeping the plantar fascia gently stretched"
        ]
      },
      {
        "heading": "Pain Relief and Anti-inflammatory Measures",
        "body": "",
        "bullets": [
          "NSAIDs (ibuprofen, naproxen) — reduce pain and inflammation",
          "Ice massage — roll a frozen water bottle under the foot for 10–15 minutes",
          "Rest — reduce high-impact activities"
        ]
      },
      {
        "heading": "Medical Treatments",
        "body": "",
        "bullets": [
          "Corticosteroid injections — effective for short-term relief; multiple injections can weaken the fascia",
          "Extracorporeal shockwave therapy (ESWT) — for chronic cases unresponsive to other treatments",
          "Platelet-rich plasma (PRP) injections — emerging evidence of benefit",
          "Surgery (plantar fasciotomy) — a last resort, rarely needed"
        ]
      }
    ],
    "disclaimer": "Medical Disclaimer: Persistent plantar fasciitis should be evaluated by a podiatrist or orthopaedic specialist."
  },
  {
    "slug": "aspirin",
    "title": "Aspirin",
    "subtitle": "A versatile medicine with many uses",
    "category": "Medication",
    "keywords": [
      "aspirin",
      "what is aspirin?",
      "uses of aspirin",
      "who should not take aspirin?",
      "side effects"
    ],
    "sections": [
      {
        "heading": "What is Aspirin?",
        "body": "Aspirin (acetylsalicylic acid) is one of the oldest and most widely used medications in the world. It belongs to the NSAID class and has three main effects: it relieves mild to moderate pain, reduces fever, and reduces inflammation. At low doses (75mg), it also has blood-thinning (antiplatelet) properties, which is why it is widely used to prevent heart attacks and strokes in people at risk.",
        "bullets": []
      },
      {
        "heading": "Uses of Aspirin",
        "body": "",
        "bullets": [
          "Pain relief — headaches, toothache, period pain, muscle pain (300–900mg doses)",
          "Fever reduction",
          "Prevention of heart attacks and strokes — low-dose aspirin (75mg) prevents platelets from clumping together and forming clots",
          "Treatment of acute heart attack — 300mg chewed immediately as first aid",
          "Antiphospholipid syndrome",
          "Kawasaki disease",
          "Pre-eclampsia prevention in pregnancy (under medical supervision)"
        ]
      },
      {
        "heading": "Who Should Not Take Aspirin?",
        "body": "",
        "bullets": [
          "Children under 16 (risk of Reye's syndrome)",
          "People with stomach ulcers or bleeding disorders",
          "Those with aspirin allergy or asthma triggered by NSAIDs",
          "Pregnant women (except low-dose under medical supervision)"
        ]
      },
      {
        "heading": "Side Effects",
        "body": "",
        "bullets": [
          "Stomach irritation and indigestion",
          "Increased bleeding risk",
          "Stomach ulcers with long-term use",
          "Tinnitus at high doses"
        ]
      }
    ],
    "disclaimer": "Medical Disclaimer: Do not give aspirin to children. Consult your doctor before taking aspirin regularly for heart disease prevention."
  },
  {
    "slug": "selenium",
    "title": "Podiatrist",
    "subtitle": "Specialist care for feet and lower limbs",
    "category": "Supplement",
    "keywords": [
      "podiatrist",
      "what is a podiatrist?",
      "when should you see a podiatrist?",
      "what does a podiatrist do?",
      "UK healthcare and private podiatry"
    ],
    "sections": [
      {
        "heading": "What is a Podiatrist?",
        "body": "A podiatrist (also known as a chiropodist in the UK) is a healthcare professional who specialises in the diagnosis, treatment, and prevention of conditions affecting the feet, ankles, and lower limbs. Podiatrists can assess, diagnose, and treat a wide range of foot and lower limb problems, from common issues like corns and verrucas to more complex conditions such as diabetic foot disease and sports injuries.",
        "bullets": []
      },
      {
        "heading": "When Should You See a Podiatrist?",
        "body": "",
        "bullets": [
          "Persistent heel or arch pain (plantar fasciitis)",
          "Ingrown toenails",
          "Corns and calluses",
          "Fungal nail infections",
          "Verrucas (plantar warts)",
          "Bunions and hammertoes",
          "Diabetic foot care — important for regular monitoring and wound care",
          "Flat feet or high arches causing pain",
          "Achilles tendon problems",
          "Gait and walking problems",
          "Children's foot problems"
        ]
      },
      {
        "heading": "What Does a Podiatrist Do?",
        "body": "",
        "bullets": [
          "Biomechanical assessment — analysing the way you walk (gait analysis)",
          "Prescribe custom orthotics (shoe insoles)",
          "Wound care and management",
          "Minor surgical procedures (e.g. for ingrown toenails)",
          "Footwear advice",
          "Nail and skin treatments"
        ]
      },
      {
        "heading": "UK healthcare and Private Podiatry",
        "body": "Podiatry is available on the UK healthcare system for people with long-term conditions such as diabetes, rheumatoid arthritis, or circulatory problems. For other conditions, you may need to self-refer or see a private podiatrist. In the UK, podiatrists are regulated by the Health and Care Professions Council (HCPC).",
        "bullets": []
      }
    ],
    "disclaimer": "Medical Disclaimer: People with diabetes should have regular podiatry check-ups as foot complications can develop quickly."
  },
  {
    "slug": "turmeric-benefits",
    "title": "Turmeric Benefits",
    "subtitle": "What the science says about turmeric for health",
    "category": "Supplement",
    "keywords": [
      "turmeric benefits",
      "anti-inflammatory effects",
      "joint pain and arthritis",
      "digestive health",
      "brain and mental health",
      "heart health"
    ],
    "sections": [
      {
        "heading": "Anti-inflammatory Effects",
        "body": "Curcumin — the active compound in turmeric — is one of the most potent natural anti-inflammatory substances known. Research has shown it can inhibit several molecular pathways involved in chronic inflammation, including NF-ÎºB, one of the key drivers of inflammation in arthritis, inflammatory bowel disease, and other conditions. Some studies suggest curcumin may rival the anti-inflammatory power of some NSAIDs, without the same side effect profile.",
        "bullets": []
      },
      {
        "heading": "Joint Pain and Arthritis",
        "body": "Multiple clinical trials have shown that curcumin supplementation can significantly reduce pain and improve function in people with knee osteoarthritis. A 2021 review found curcumin was as effective as ibuprofen for knee arthritis pain with fewer gastrointestinal side effects. It may also benefit people with rheumatoid arthritis by reducing inflammatory markers.",
        "bullets": []
      },
      {
        "heading": "Digestive Health",
        "body": "Turmeric has been used traditionally for digestive complaints for centuries. Modern research supports its use in irritable bowel syndrome (IBS) and inflammatory bowel disease (IBD). It may help reduce bloating, gas, and discomfort in IBS, and animal studies suggest curcumin may help reduce gut inflammation in Crohn's disease and ulcerative colitis.",
        "bullets": []
      },
      {
        "heading": "Brain and Mental Health",
        "body": "Curcumin crosses the blood-brain barrier and has shown potential neuroprotective effects in research. Studies suggest it may boost levels of BDNF (brain-derived neurotrophic factor), a growth hormone important for brain function, and may have antidepressant effects comparable to certain medications in some studies.",
        "bullets": []
      },
      {
        "heading": "Heart Health",
        "body": "Curcumin may improve several heart disease risk factors, including reducing LDL cholesterol oxidation, improving endothelial (blood vessel lining) function, and reducing inflammation — all important factors in cardiovascular disease prevention.",
        "bullets": []
      }
    ],
    "disclaimer": "Medical Disclaimer: While promising, turmeric supplements are not a substitute for prescribed medication. Discuss with your doctor."
  },
  {
    "slug": "back-exercises",
    "title": "Back Exercises",
    "subtitle": "Strengthening and stretching for a healthy back",
    "category": "Treatment",
    "keywords": [
      "back exercises",
      "why exercise helps back pain",
      "core strengthening exercises",
      "stretching exercises",
      "aerobic exercise"
    ],
    "sections": [
      {
        "heading": "Why Exercise Helps Back Pain",
        "body": "Exercise is one of the most effective treatments for back pain. Staying active — rather than resting in bed — speeds recovery from acute back pain and reduces the risk of it becoming chronic. For chronic back pain, regular exercise is the cornerstone of management, helping to strengthen the muscles that support the spine, improve flexibility, and reduce pain through the release of natural endorphins.",
        "bullets": []
      },
      {
        "heading": "Core Strengthening Exercises",
        "body": "",
        "bullets": [
          "Pelvic tilts — lie on your back with knees bent, gently flatten the lower back against the floor and hold for 5–10 seconds",
          "Dead bugs — lie on your back, raise arms and legs, then lower opposite arm and leg alternately while keeping the back flat",
          "Bird dog — on hands and knees, extend opposite arm and leg while keeping the back straight",
          "Bridge — lie on your back with knees bent, lift the hips off the floor and hold for 5–10 seconds",
          "Plank — hold a straight position on forearms and toes, building up time gradually"
        ]
      },
      {
        "heading": "Stretching Exercises",
        "body": "",
        "bullets": [
          "Knee to chest stretch — lie on your back, pull one knee gently to the chest and hold",
          "Cat-cow stretch — on hands and knees, alternate arching and rounding the back",
          "Child's pose — sit back on heels, stretch arms forward along the floor",
          "Piriformis stretch — lie on your back, cross one ankle over the opposite knee and gently pull"
        ]
      },
      {
        "heading": "Aerobic Exercise",
        "body": "Walking, swimming, and cycling are excellent low-impact aerobic exercises that maintain spinal health and overall fitness without putting excessive stress on the back. Aim for at least 150 minutes of moderate activity per week.",
        "bullets": []
      }
    ],
    "disclaimer": "Medical Disclaimer: Consult a physiotherapist before starting a back exercise programme, especially if you have nerve pain (sciatica) or recent injury."
  },
  {
    "slug": "mtx-methotrexal",
    "title": "MTX (Methotrexate) — Patient Guide",
    "subtitle": "Living with methotrexate treatment",
    "category": "Medication",
    "keywords": [
      "mtx (methotrexate) — patient guide",
      "overview",
      "the weekly dose — why it matters",
      "folic acid — take it every week",
      "blood monitoring",
      "alcohol",
      "contraception"
    ],
    "sections": [
      {
        "heading": "Overview",
        "body": "Methotrexate (often referred to as MTX) is one of the most widely used disease-modifying treatments for inflammatory arthritis and other autoimmune conditions. For many people, it becomes a long-term part of their health management. Understanding what to expect and how to manage treatment safely is important for getting the best results.",
        "bullets": []
      },
      {
        "heading": "The Weekly Dose — Why It Matters",
        "body": "One of the most important things to remember about methotrexate for arthritis is that it is taken ONCE A WEEK, not every day. Taking it every day instead of weekly has caused serious accidental harm. Write the day on a calendar, set a phone alarm, or use a weekly pill organiser to help remember. Do not take it more often than prescribed.",
        "bullets": []
      },
      {
        "heading": "Folic Acid — Take it Every Week",
        "body": "Folic acid is always prescribed alongside methotrexate to reduce side effects (especially nausea and mouth sores). It is taken on a different day to methotrexate — typically 5mg once a week. Do not skip folic acid doses.",
        "bullets": []
      },
      {
        "heading": "Blood Monitoring",
        "body": "Regular blood tests are essential throughout methotrexate treatment. Tests monitor the liver (liver enzymes), kidneys, and blood cells. Initially, tests are done every 2–4 weeks and can be spaced to 3-monthly once stable. Never miss monitoring appointments — they detect any problems early.",
        "bullets": []
      },
      {
        "heading": "Alcohol",
        "body": "Alcohol must be avoided or strictly limited (ideally no more than 1–2 units per week, and no binge drinking) because methotrexate and alcohol are both processed by the liver and can cause liver damage together.",
        "bullets": []
      },
      {
        "heading": "Contraception",
        "body": "Both men and women must use reliable contraception while on methotrexate. Women must avoid pregnancy for at least 3 months after stopping. Men should avoid fathering a child for at least 3 months after stopping.",
        "bullets": []
      }
    ],
    "disclaimer": "Medical Disclaimer: MTX requires regular specialist monitoring. Never change your dose without speaking to your rheumatologist."
  },
  {
    "slug": "naproxen-adverse",
    "title": "Naproxen Adverse Effects",
    "subtitle": "Understanding the risks of naproxen",
    "category": "Medication",
    "keywords": [
      "naproxen adverse effects",
      "overview",
      "gastrointestinal (stomach and gut) effects",
      "cardiovascular effects",
      "kidney effects",
      "other side effects",
      "minimising risks"
    ],
    "sections": [
      {
        "heading": "Overview",
        "body": "While naproxen is an effective anti-inflammatory and painkiller, like all NSAIDs it carries a risk of side effects. Most people tolerate naproxen well, especially when taken at the lowest effective dose for the shortest possible time. However, it is important to be aware of potential adverse effects, particularly with long-term use.",
        "bullets": []
      },
      {
        "heading": "Gastrointestinal (Stomach and Gut) Effects",
        "body": "This is the most common category of naproxen side effects:\n\nAlways take naproxen with food or milk. A proton pump inhibitor (e.g. omeprazole) is usually co-prescribed for long-term use.",
        "bullets": [
          "Indigestion, heartburn, and stomach pain",
          "Nausea",
          "Stomach ulcers — naproxen reduces the stomach lining's protective mucus",
          "Gastrointestinal bleeding — a serious risk with long-term use; warning signs include dark, tarry stools or vomiting blood"
        ]
      },
      {
        "heading": "Cardiovascular Effects",
        "body": "",
        "bullets": [
          "Raised blood pressure",
          "Increased risk of heart attack and stroke with long-term high-dose use — particularly in people who already have cardiovascular disease",
          "Fluid retention and ankle swelling"
        ]
      },
      {
        "heading": "Kidney Effects",
        "body": "",
        "bullets": [
          "Reduced kidney function — particularly with dehydration, in older adults, or in those with existing kidney disease",
          "Sodium and fluid retention worsening kidney function"
        ]
      },
      {
        "heading": "Other Side Effects",
        "body": "",
        "bullets": [
          "Headache and dizziness",
          "Skin rashes and photosensitivity",
          "Tinnitus (ringing in the ears)",
          "Allergic reactions — more common in people with aspirin-sensitive asthma"
        ]
      },
      {
        "heading": "Minimising Risks",
        "body": "",
        "bullets": [
          "Use the lowest effective dose for the shortest time",
          "Always take with food",
          "Stay well hydrated",
          "Have regular blood pressure and kidney function checks if using long-term",
          "Report any new or worsening symptoms to your doctor"
        ]
      }
    ],
    "disclaimer": "Medical Disclaimer: Stop naproxen and seek urgent medical advice if you notice signs of stomach bleeding, chest pain, or allergic reaction."
  },
  {
    "slug": "osteoporosis-osteoporosis",
    "title": "Osteoporosis — In Depth",
    "subtitle": "Everything you need to know about bone density loss",
    "category": "Condition",
    "keywords": [
      "osteoporosis — in depth",
      "understanding bone structure and loss",
      "the menopause connection",
      "diagnosing osteoporosis: the t-score",
      "treatment in detail",
      "fall prevention"
    ],
    "sections": [
      {
        "heading": "Understanding Bone Structure and Loss",
        "body": "Your skeleton is remodelled throughout life: osteoclast cells clear away worn bone, and osteoblast cells lay down fresh bone to replace it. In youth, bone is formed faster than it is broken down, reaching peak bone mass in the late 20s. After 35, bone density naturally starts to decline. In osteoporosis, bone is broken down faster than it is replaced, leaving bones weak and fragile.",
        "bullets": []
      },
      {
        "heading": "The Menopause Connection",
        "body": "The most significant risk factor for osteoporosis in women is the menopause. Oestrogen plays a crucial role in maintaining bone density by inhibiting osteoclast activity. After the menopause, oestrogen levels fall sharply, accelerating bone loss. Women can lose up to 20% of their bone density in the 5–7 years following menopause.",
        "bullets": []
      },
      {
        "heading": "Diagnosing Osteoporosis: The T-score",
        "body": "A DEXA scan measures bone mineral density (BMD) and compares it to that of a healthy young adult. The result is expressed as a T-score:",
        "bullets": [
          "T-score above -1: Normal bone density",
          "T-score between -1 and -2.5: Osteopenia (low bone density, precursor to osteoporosis)",
          "T-score below -2.5: Osteoporosis"
        ]
      },
      {
        "heading": "Treatment in Detail",
        "body": "",
        "bullets": [
          "Bisphosphonates (alendronic acid, risedronate) — inhibit osteoclast activity; most commonly prescribed; taken as a weekly tablet",
          "Denosumab (Prolia) — a biologic injection given every 6 months; an alternative for those who cannot tolerate bisphosphonates",
          "Hormone replacement therapy (HRT) — effective for postmenopausal women; also treats menopausal symptoms",
          "Teriparatide — an anabolic treatment that stimulates bone formation; used in severe osteoporosis",
          "Calcium (1,000–1,200mg/day) and Vitamin D (800–1,000 IU/day) supplements — essential alongside all treatments"
        ]
      },
      {
        "heading": "Fall Prevention",
        "body": "Since fractures occur when fragile bones are subjected to trauma (usually falls), fall prevention is as important as bone-strengthening. Balance exercises (such as tai chi), reviewing medications that cause dizziness, improving home safety (removing trip hazards, adding grab rails), and wearing appropriate footwear all significantly reduce fracture risk.",
        "bullets": []
      }
    ],
    "disclaimer": "Medical Disclaimer: Speak to your GP about a DEXA scan if you have risk factors for osteoporosis. Early treatment prevents fractures."
  },
  {
    "slug": "manchester-marathon",
    "title": "Exercise and Arthritis: Running and Physical Activity",
    "subtitle": "Can you run with arthritis?",
    "category": "Support",
    "keywords": [
      "exercise and arthritis: running and physical activity",
      "exercise as medicine",
      "can you run with arthritis?",
      "goal-setting with arthritis",
      "types of recommended exercise"
    ],
    "sections": [
      {
        "heading": "Exercise as Medicine",
        "body": "For most people with arthritis, regular physical activity is one of the most beneficial things they can do. Exercise strengthens the muscles around joints, reduces pain, improves joint function and flexibility, lifts mood, controls weight, and helps prevent disease progression. Contrary to the outdated advice that people with arthritis should rest, exercise is now firmly recommended by NICE.",
        "bullets": []
      },
      {
        "heading": "Can You Run with Arthritis?",
        "body": "Many people with arthritis, including osteoarthritis of the knee, continue to run. Research has shown that regular runners do not have higher rates of knee arthritis than non-runners — and some studies suggest running may actually protect joints by maintaining cartilage health. If you have arthritis and want to run, the key is to:",
        "bullets": [
          "Start slowly and build up gradually",
          "Wear supportive running shoes",
          "Run on softer surfaces (grass or trail rather than concrete)",
          "Incorporate rest days and low-impact cross-training (cycling, swimming)",
          "Strengthen supporting muscles through resistance training",
          "Listen to your body and reduce intensity during flares"
        ]
      },
      {
        "heading": "Goal-Setting with Arthritis",
        "body": "Setting achievable goals — such as completing a charity 5K, parkrun, or even a half marathon — can be a powerful motivator for people with arthritis. Many people with inflammatory arthritis have completed marathons and triathlons. The key is working with your healthcare team and finding the activity level that works for your condition.",
        "bullets": []
      },
      {
        "heading": "Types of Recommended Exercise",
        "body": "",
        "bullets": [
          "Aerobic (cardiovascular): walking, swimming, cycling, aqua aerobics",
          "Strengthening: resistance bands, weights, bodyweight exercises",
          "Flexibility: yoga, Pilates, stretching",
          "Balance: tai chi, balance boards"
        ]
      }
    ],
    "disclaimer": "Medical Disclaimer: Speak to your physiotherapist or rheumatologist before taking up running if you have active joint disease or moderate to severe joint damage."
  },
  {
    "slug": "hypermobility-and",
    "title": "Hypermobility Spectrum Disorders",
    "subtitle": "Flexible joints and systemic symptoms",
    "category": "Condition",
    "keywords": [
      "hypermobility spectrum disorders",
      "the hypermobility spectrum",
      "ehlers-danlos syndrome (heds)",
      "associated conditions",
      "management"
    ],
    "sections": [
      {
        "heading": "The Hypermobility Spectrum",
        "body": "Hypermobility spectrum disorders (HSD) and hypermobile Ehlers-Danlos syndrome (hEDS) are a continuum of conditions characterised by joint hypermobility (excessive range of movement), pain, and systemic symptoms. They are more common than previously recognised and are thought to affect 1 in 500 people, though many remain undiagnosed. The conditions predominantly affect women and often run in families.",
        "bullets": []
      },
      {
        "heading": "Ehlers-Danlos Syndrome (hEDS)",
        "body": "hEDS is the most common type of Ehlers-Danlos syndrome, a group of inherited connective tissue disorders. In hEDS, the connective tissue that gives joints their structure is more elastic than normal, leading to widespread hypermobility, joint instability, and a range of systemic features. Diagnosis requires meeting specific clinical criteria including evidence of generalised hypermobility, symptoms of joint instability and pain, and systemic features.",
        "bullets": []
      },
      {
        "heading": "Associated Conditions",
        "body": "HSD and hEDS are frequently associated with:",
        "bullets": [
          "Postural tachycardia syndrome (POTS) — dizziness and rapid heart rate on standing",
          "Mast cell activation syndrome (MCAS) — allergic-type reactions",
          "Irritable bowel syndrome (IBS) and gut dysmotility",
          "Anxiety and depression",
          "Fatigue — often severe",
          "Chronic pain"
        ]
      },
      {
        "heading": "Management",
        "body": "There is no cure but symptoms can be managed effectively. Key approaches include physiotherapy (the most important treatment), pain management, cardiovascular support for POTS, pacing strategies for fatigue, occupational therapy, and psychological support. Referral to a specialist centre with experience in hypermobility disorders is beneficial for complex cases.",
        "bullets": []
      }
    ],
    "disclaimer": "Medical Disclaimer: HSD and hEDS require specialist multidisciplinary management. Self-diagnosis should be confirmed by a medical professional."
  },
  {
    "slug": "discomfort-knee",
    "title": "Discomfort in the Knee Joint",
    "subtitle": "Why your knee might be aching",
    "category": "Symptom",
    "keywords": [
      "discomfort in the knee joint",
      "overview",
      "types of knee discomfort",
      "self-help measures",
      "when to see a doctor"
    ],
    "sections": [
      {
        "heading": "Overview",
        "body": "Discomfort or pain in the knee joint is one of the most frequent reasons people visit their GP or physiotherapist. The knee is a complex joint, made up of bone, cartilage, ligaments, tendons, and fluid-filled sacs (bursae) — any of which can become a source of pain. Understanding the character and location of knee discomfort can help identify its likely cause.",
        "bullets": []
      },
      {
        "heading": "Types of Knee Discomfort",
        "body": "",
        "bullets": [
          "Sharp pain — may suggest a meniscus tear, ligament injury, or loose body in the joint",
          "Dull, aching pain — often associated with osteoarthritis or bursitis",
          "Pain that is worse going down stairs — often patellofemoral pain (behind the kneecap)",
          "Pain on the inner side (medial) — may suggest medial meniscus or MCL injury",
          "Pain on the outer side (lateral) — often IT band syndrome or lateral meniscus",
          "Pain at the front below the kneecap — patellar tendonitis",
          "Pain all around the knee with swelling — possible arthritis or effusion"
        ]
      },
      {
        "heading": "Self-Help Measures",
        "body": "",
        "bullets": [
          "RICE — Rest, Ice, Compression (a knee support), Elevation",
          "Low-impact activity — swimming, cycling, walking (not running) during an acute episode",
          "Weight management — even a 5% weight loss reduces knee pain significantly",
          "Strengthening exercises — particularly quadriceps and gluteal muscles"
        ]
      },
      {
        "heading": "When to See a Doctor",
        "body": "Seek medical assessment if your knee is significantly swollen, you cannot bear weight, you hear or feel a pop at the time of injury, pain is severe or worsening, or symptoms persist for more than 2–4 weeks despite self-care.",
        "bullets": []
      }
    ],
    "disclaimer": "Medical Disclaimer: Persistent knee discomfort should be evaluated by a healthcare professional for accurate diagnosis."
  },
  {
    "slug": "sore-bottom-back",
    "title": "Sore Bottom of the Back",
    "subtitle": "Pain in the lower lumbar and sacral region",
    "category": "Symptom",
    "keywords": [
      "sore bottom of the back",
      "overview",
      "common causes",
      "treatment",
      "posture tips"
    ],
    "sections": [
      {
        "heading": "Overview",
        "body": "Pain at the very bottom of the back — in the lower lumbar and sacral region — is extremely common and can have a wide range of causes. The area includes the lowest vertebrae (L4, L5), the sacrum (the triangular bone at the base of the spine), and the sacroiliac joints (where the spine meets the pelvis). Pain here can radiate to the buttocks, hips, and down the legs.",
        "bullets": []
      },
      {
        "heading": "Common Causes",
        "body": "",
        "bullets": [
          "Sacroiliac joint dysfunction — a common and often overlooked cause of low back and buttock pain",
          "Lumbar disc herniation — a slipped disc pressing on the sciatic nerve (sciatica)",
          "Lumbar spondylosis — age-related wear and tear of the lower spine",
          "Piriformis syndrome — the piriformis muscle irritating the sciatic nerve in the buttock",
          "Coccydynia — pain in the tailbone (coccyx), often after injury or prolonged sitting",
          "Ankylosing spondylitis — inflammatory arthritis affecting the sacroiliac joints",
          "Gluteal muscle tightness or strain"
        ]
      },
      {
        "heading": "Treatment",
        "body": "",
        "bullets": [
          "Physiotherapy — targeted exercises for the lumbar spine and sacroiliac joint",
          "Massage therapy",
          "Anti-inflammatory medications",
          "Heat and ice therapy",
          "Posture and ergonomic advice",
          "Sacroiliac joint injections if conservative measures fail"
        ]
      },
      {
        "heading": "Posture Tips",
        "body": "Sitting for prolonged periods is a major aggravating factor. Take regular breaks from sitting, use a lumbar support cushion, and try to maintain a neutral spine position. Strengthening the core and gluteal muscles reduces strain on the lower back.",
        "bullets": []
      }
    ],
    "disclaimer": "Medical Disclaimer: Pain in the lower back with bladder or bowel changes, or weakness in the legs, requires urgent medical evaluation."
  },
  {
    "slug": "access-to-work",
    "title": "Access to Work",
    "subtitle": "Government support for people with health conditions in employment",
    "category": "Support",
    "keywords": [
      "access to work",
      "what is access to work?",
      "who can apply?",
      "what can access to work fund?",
      "how to apply",
      "employer responsibilities"
    ],
    "sections": [
      {
        "heading": "What is Access to Work?",
        "body": "Access to Work is a UK Government scheme that provides practical and financial support to people with a physical or mental health condition or disability, to help them get or stay in work. It can pay for things that are not covered by employers under their duty to make reasonable adjustments. The scheme is available to employees, self-employed people, and those starting a new job.",
        "bullets": []
      },
      {
        "heading": "Who Can Apply?",
        "body": "You can apply if you:",
        "bullets": [
          "Have a disability, long-term health condition (including rheumatoid arthritis, fibromyalgia, or other musculoskeletal conditions), or mental health condition",
          "Are aged 16 or over",
          "Are in paid employment or about to start work",
          "Live and work in England, Scotland, or Wales"
        ]
      },
      {
        "heading": "What Can Access to Work Fund?",
        "body": "",
        "bullets": [
          "Special equipment or adaptations to existing equipment",
          "Changes to the working environment",
          "Travel to and from work if you cannot use public transport",
          "A support worker or job coach",
          "Mental health support through an Employment Assistance Programme",
          "Video relay services and communication support"
        ]
      },
      {
        "heading": "How to Apply",
        "body": "You can apply online via the Government's Access to Work website, or by phone. A workplace assessment may be arranged to identify your needs. Grants awarded can vary significantly depending on individual circumstances.",
        "bullets": []
      },
      {
        "heading": "Employer Responsibilities",
        "body": "Under the Equality Act 2010, employers must make reasonable adjustments for employees with a disability or long-term condition. Access to Work is designed to complement — not replace — these adjustments. Adjustments might include flexible working hours, ergonomic equipment, or modified duties.",
        "bullets": []
      }
    ],
    "disclaimer": "Disclaimer: Government schemes may change. Visit the UK Government website or speak to an occupational health advisor for current information."
  },
  {
    "slug": "naproxen-side-effects",
    "title": "Naproxen Side Effects",
    "subtitle": "What to watch for when taking naproxen",
    "category": "Medication",
    "keywords": [
      "naproxen side effects",
      "overview",
      "common side effects (affect more than 1 in 100 people)",
      "serious side effects (seek medical advice promptly)",
      "how to reduce side effect risk"
    ],
    "sections": [
      {
        "heading": "Overview",
        "body": "Naproxen is well-tolerated by many people, but like all NSAIDs, it can cause side effects. The risk of side effects increases with higher doses and longer duration of use. This guide covers the most important side effects to be aware of.",
        "bullets": []
      },
      {
        "heading": "Common Side Effects (affect more than 1 in 100 people)",
        "body": "",
        "bullets": [
          "Indigestion and heartburn",
          "Stomach pain or discomfort",
          "Nausea",
          "Constipation or diarrhoea",
          "Headache",
          "Dizziness",
          "Drowsiness"
        ]
      },
      {
        "heading": "Serious Side Effects (seek medical advice promptly)",
        "body": "",
        "bullets": [
          "Stomach ulcer — symptoms include persistent stomach pain, indigestion that doesn't improve, and loss of appetite",
          "Gastrointestinal bleeding — dark, tarry, or bloody stools; vomiting blood (coffee-ground appearance) — seek emergency help immediately",
          "Allergic reaction — rash, swelling of the face, lips, or throat, difficulty breathing — seek emergency help",
          "Kidney problems — reduced urine output, swollen ankles, unusual tiredness",
          "Liver problems — yellowing of skin or eyes (jaundice)",
          "Heart attack or stroke symptoms — chest pain, sudden severe headache, facial drooping, arm weakness — call 999"
        ]
      },
      {
        "heading": "How to Reduce Side Effect Risk",
        "body": "",
        "bullets": [
          "Always take with food or milk",
          "Use the lowest effective dose for the shortest time",
          "Take a stomach-protecting medicine (PPI) if prescribed",
          "Avoid alcohol",
          "Stay hydrated",
          "Inform your doctor of all other medications"
        ]
      }
    ],
    "disclaimer": "Medical Disclaimer: Stop naproxen immediately and seek medical help if you experience serious side effects as described above."
  },
  {
    "slug": "knee-support",
    "title": "Knee Support",
    "subtitle": "Braces and supports for knee pain and instability",
    "category": "Treatment",
    "keywords": [
      "knee support",
      "types of knee supports",
      "benefits of knee supports",
      "using a knee support safely",
      "where to get a knee support"
    ],
    "sections": [
      {
        "heading": "Types of Knee Supports",
        "body": "Knee supports range from simple elasticated sleeves to custom-made rigid braces. The right type depends on your condition and the level of support needed:",
        "bullets": [
          "Compression sleeves — provide mild support and warmth; suitable for mild osteoarthritis, general knee aching, and swelling",
          "Hinged knee braces — provide stability and limit range of motion; used after ligament injuries or surgery",
          "Patellar tracking braces — help keep the kneecap in proper alignment; used for patellofemoral syndrome",
          "Unloader (offloading) braces — shift weight away from the affected compartment; used for unicompartmental osteoarthritis",
          "Custom orthopaedic braces — prescribed by a specialist and fitted individually for maximum support"
        ]
      },
      {
        "heading": "Benefits of Knee Supports",
        "body": "",
        "bullets": [
          "Reduce pain during activity",
          "Provide proprioceptive feedback (sense of joint position)",
          "Reduce swelling through compression",
          "Improve confidence and reduce fear of joint \"giving way\"",
          "Allow continued activity during rehabilitation"
        ]
      },
      {
        "heading": "Using a Knee Support Safely",
        "body": "",
        "bullets": [
          "Do not rely solely on a support — strengthening exercises remain essential",
          "Ensure a proper fit — a poorly fitted support can worsen symptoms",
          "Remove during sleep unless specifically advised otherwise",
          "Check skin regularly for irritation or pressure sores"
        ]
      },
      {
        "heading": "Where to Get a Knee Support",
        "body": "Knee supports are available from pharmacies, sports shops, and online. For complex knee conditions, ask for a physiotherapy referral for professional advice on the most appropriate support. Custom braces are available through UK healthcare orthotics departments or private providers.",
        "bullets": []
      }
    ],
    "disclaimer": "Medical Disclaimer: Knee supports complement, not replace, treatment. Get a diagnosis first to ensure you choose the right type."
  },
  {
    "slug": "collagen-vs-glucosamine",
    "title": "Collagen vs Glucosamine for Arthritis",
    "subtitle": "Comparing the evidence, mechanisms and safety of two of the most asked-about joint supplements",
    "category": "Supplement",
    "keywords": [
      "collagen vs glucosamine for arthritis",
      "collagen or glucosamine for joints",
      "best supplement for osteoarthritis",
      "glucosamine sulfate",
      "hydrolysed collagen",
      "joint supplement comparison"
    ],
    "sections": [
      {
        "heading": "Why People Compare These Two",
        "body": "Collagen and glucosamine are the two supplements people in the UK most often ask their GP and pharmacist about for joint pain. Both are sold widely on the high street, both claim to support cartilage, and both are commonly used by people living with osteoarthritis. They work in different ways, the evidence behind each is different, and choosing between them often comes down to what your symptoms are, what you've already tried, and what your clinician advises.",
        "bullets": []
      },
      {
        "heading": "How Each One Works",
        "body": "Glucosamine is a natural sugar produced by the body and a building block of cartilage. As a supplement it is usually sold as glucosamine sulphate or glucosamine hydrochloride. The theory is that supplementing it gives the body more raw material to maintain and repair cartilage.\n\nCollagen is the most abundant structural protein in the body and a major component of cartilage, tendons and ligaments. Most joint-focused supplements use hydrolysed collagen (collagen peptides) or undenatured type II collagen. Hydrolysed collagen is thought to provide amino acids that support cartilage turnover, while undenatured type II collagen is thought to modulate the immune response that drives joint inflammation.",
        "bullets": []
      },
      {
        "heading": "What the Evidence Says",
        "body": "Neither supplement reliably slows the progression of osteoarthritis. Both have a reasonable safety record. The clinical evidence is mixed for both, but here is the honest summary:",
        "bullets": [
          "Glucosamine has the longer track record. Some trials — particularly of glucosamine sulphate at 1,500 mg daily — show modest reductions in knee pain and stiffness. Other large trials show no benefit over placebo. NICE does not currently recommend it for routine UK healthcare prescribing.",
          "Combined glucosamine + chondroitin has shown small benefits in some moderate-to-severe knee osteoarthritis trials, though results are inconsistent.",
          "Hydrolysed collagen (typically 10 g daily) and undenatured type II collagen (40 mg daily) have shown symptom improvements in several smaller trials, including reductions in pain scores and improved function — but the overall evidence base is thinner and shorter-term than for glucosamine.",
          "Direct head-to-head comparisons of collagen vs glucosamine are limited. The few that exist suggest similar, modest effect sizes rather than one being clearly superior."
        ]
      },
      {
        "heading": "Safety and Who Should Be Careful",
        "body": "Both are generally well tolerated. Common side effects are mild and usually involve digestion — nausea, indigestion or loose stools. Important cautions:",
        "bullets": [
          "Glucosamine is often made from shellfish, so people with a shellfish allergy should choose a vegetarian/vegan source or avoid it.",
          "Glucosamine may interact with warfarin and other blood thinners — speak to your GP or pharmacist first.",
          "People with diabetes should monitor blood sugar when starting glucosamine, as some studies have flagged small effects on glucose control.",
          "Collagen supplements are usually derived from bovine, porcine, marine or chicken sources. Check the label if you avoid certain animal products or have allergies.",
          "Neither supplement is recommended in pregnancy or breastfeeding without medical advice."
        ]
      },
      {
        "heading": "Which Should You Try First?",
        "body": "There is no universally best choice. A reasonable, pragmatic approach used by many UK clinicians is:",
        "bullets": [
          "If your main problem is knee osteoarthritis with stiffness and you want the option with the longest evidence base, glucosamine sulphate 1,500 mg daily is a sensible 8–12 week trial.",
          "If you have already tried glucosamine without benefit, or you have a shellfish allergy or take blood thinners, hydrolysed collagen 10 g daily or undenatured type II collagen 40 mg daily is a reasonable alternative to trial for 8–12 weeks.",
          "Stop after the trial period if you notice no meaningful difference in pain, stiffness or daily function.",
          "Neither replaces the core arthritis basics: weight management if needed, regular low-impact exercise, strength training around the affected joint, and pain relief agreed with your GP."
        ]
      },
      {
        "heading": "Bottom Line",
        "body": "Collagen and glucosamine sit in the same evidence tier — modest, inconsistent benefits for some people, no proven disease-modifying effect, and a good safety profile for most adults. Neither is a substitute for exercise, weight management or clinician-led treatment. Trial one for 8–12 weeks, judge by how you feel, and stop if it isn't helping.",
        "bullets": []
      }
    ],
    "disclaimer": "Medical Disclaimer: Supplements are not a substitute for medical care. Talk to your GP or pharmacist before starting glucosamine or collagen, especially if you take prescription medicines, are pregnant or breastfeeding, or have an allergy to shellfish or animal products."
  }
];

export const healthTopicCategories: HealthTopicCategory[] = [
  'Condition',
  'Medication',
  'Supplement',
  'Treatment',
  'Symptom',
  'Support',
];

export function getHealthTopic(slug: string): HealthTopic | undefined {
  return healthTopics.find((t) => t.slug === slug);
}
