/**
 * Hub-and-spoke internal links for indexing batch 4 (12 Dec 2026 GSC triage):
 * published archive guides and frailty articles that sat in the
 * crawled/discovered-not-indexed buckets with weak internal linking.
 * Titles are copied verbatim from each post's JSON; a test
 * (hub-article-links.test.ts) verifies every slug is published, is not a
 * redirect source, and still carries this exact title. No posts are
 * deleted, merged or noindexed here — pruning remains Louis's decision.
 */
export interface HubArticleLink {
  slug: string;
  title: string;
  category?: string;
}

/** Published /blog/lwa-archive-* guides (redirect sources excluded). */
export const ARCHIVE_GUIDE_LINKS: HubArticleLink[] = [
  { slug: "lwa-archive-acupuncture-for-arthritis", title: "Acupuncture for Arthritis", category: "Treatments & medicines" },
  { slug: "lwa-archive-ankylosing-spondylitis-symptoms-and-management", title: "Ankylosing Spondylitis: Symptoms and Management", category: "Conditions" },
  { slug: "lwa-archive-arthritis-myths-vs-facts", title: "Arthritis Myths vs Facts", category: "Conditions" },
  { slug: "lwa-archive-best-exercise-for-rheumatoid-arthritis", title: "Best Exercise for Rheumatoid Arthritis", category: "Exercise & movement" },
  { slug: "lwa-archive-can-arthritis-be-prevented", title: "Can Arthritis Be Prevented?", category: "Conditions" },
  { slug: "lwa-archive-clicking-joints", title: "Clicking Joints", category: "Conditions" },
  { slug: "lwa-archive-daily-living-tips-for-arthritis", title: "Daily Living Tips for Arthritis", category: "Diet & lifestyle" },
  { slug: "lwa-archive-disability-living-allowance-and-arthritis", title: "Disability Living Allowance and Arthritis", category: "Benefits, PIP & work" },
  { slug: "lwa-archive-fibromyalgia-symptoms-causes-diagnosis-and-treatment", title: "Fibromyalgia: Symptoms, Causes, Diagnosis and Treatment", category: "Treatments & medicines" },
  { slug: "lwa-archive-fractures-and-arthritis-understanding-bone-injury-risks", title: "Fractures and Arthritis: Understanding Bone Injury Risks", category: "Conditions" },
  { slug: "lwa-archive-frailty-and-arthritis-maintaining-strength-mobility-and-independence", title: "Frailty and Arthritis: Maintaining Strength, Mobility and Independence", category: "Exercise & movement" },
  { slug: "lwa-archive-gout-causes-symptoms-and-treatment", title: "Gout and Living With Arthritis: Symptoms, Treatment and Self-Management", category: "Treatments & medicines" },
  { slug: "lwa-archive-hand-osteoarthritis", title: "Arthritis in the Hands: Symptoms, Exercises and Daily Tips", category: "Conditions" },
  { slug: "lwa-archive-inflammation-and-arthritis", title: "Inflammation and Arthritis", category: "Conditions" },
  { slug: "lwa-archive-is-arthritis-hereditary", title: "Is Arthritis Hereditary?", category: "Conditions" },
  { slug: "lwa-archive-joint-pain-and-arthritis", title: "Joint Pain and Arthritis", category: "Pain & flares" },
  { slug: "lwa-archive-knee-osteoarthritis", title: "Arthritis in the Knees: Symptoms, Treatment and Self-Care", category: "Conditions" },
  { slug: "lwa-archive-long-term-outlook-for-rheumatoid-arthritis", title: "Long-Term Outlook for Rheumatoid Arthritis", category: "Conditions" },
  { slug: "lwa-archive-lupus-and-arthritis-understanding-joint-symptoms", title: "Lupus and Arthritis: Understanding Joint Symptoms", category: "Conditions" },
  { slug: "lwa-archive-massage-for-arthritis", title: "Massage for Arthritis", category: "Treatments & medicines" },
  { slug: "lwa-archive-neck-arthritis", title: "Neck Arthritis", category: "Conditions" },
  { slug: "lwa-archive-new-treatments-for-arthritis", title: "New Treatments for Arthritis", category: "Treatments & medicines" },
  { slug: "lwa-archive-osteoporosis-vs-arthritis-what-s-the-difference", title: "Osteoporosis vs Arthritis: What's the Difference?", category: "Conditions" },
  { slug: "lwa-archive-pilates-for-arthritis", title: "Pilates for Arthritis", category: "Exercise & movement" },
  { slug: "lwa-archive-polymyalgia-rheumatica-symptoms-and-treatment", title: "Polymyalgia Rheumatica: Symptoms and Treatment", category: "Treatments & medicines" },
  { slug: "lwa-archive-psoriatic-arthritis-early-signs-and-treatment", title: "Psoriatic Arthritis: Early Signs and Treatment", category: "Treatments & medicines" },
  { slug: "lwa-archive-reactive-arthritis-causes-symptoms-and-recovery", title: "Reactive Arthritis: Causes, Symptoms and Recovery", category: "Conditions" },
  { slug: "lwa-archive-reduced-mobility", title: "Reduced Mobility", category: "Exercise & movement" },
  { slug: "lwa-archive-rheumatoid-arthritis-diagnosis", title: "Rheumatoid Arthritis Diagnosis", category: "Conditions" },
  { slug: "lwa-archive-rheumatoid-arthritis-treatment", title: "Rheumatoid Arthritis Treatment", category: "Treatments & medicines" },
  { slug: "lwa-archive-shoulder-osteoarthritis", title: "Shoulder Osteoarthritis", category: "Conditions" },
  { slug: "lwa-archive-steroid-side-effects-what-people-with-arthritis-should-know", title: "Steroid Side Effects: What People with Arthritis Should Know", category: "Treatments & medicines" },
  { slug: "lwa-archive-sudden-joint-swelling-causes-and-when-to-seek-help", title: "Sudden Joint Swelling: Causes and When to Seek Help", category: "Pain & flares" },
  { slug: "lwa-archive-types-of-arthritis", title: "Types of Arthritis", category: "Conditions" },
  { slug: "lwa-archive-what-causes-arthritis", title: "What Causes Arthritis?", category: "Conditions" },
  { slug: "lwa-archive-what-is-rheumatoid-arthritis", title: "What Is Rheumatoid Arthritis?", category: "Conditions" },
  { slug: "lwa-archive-when-should-you-see-a-gp-about-arthritis", title: "When Should You See a GP About Arthritis?", category: "Treatments & medicines" },
];

/** Published frailty articles from the 12 Dec not-indexed exports. */
export const FRAILTY_ARTICLE_LINKS: HubArticleLink[] = [
  { slug: "attendance-allowance-arthritis-frailty-uk", title: "Attendance Allowance for Arthritis: Care Needs After State Pension Age" },
  { slug: "balance-painful-feet-frailty-arthritis-uk", title: "Balance practice with painful arthritic feet (UK)" },
  { slug: "blood-test-transport-arthritis-frailty-uk", title: "Getting to monitoring blood tests when travel is hard: patient transport, home visits and travel costs (UK guide)" },
  { slug: "building-strength-resilience-exercise-frailty-prevention", title: "Building Strength and Resilience: Exercise for Frailty Prevention" },
  { slug: "bunions-arthritis-frailty-shoes-uk", title: "Bunions, arthritis and frailty: shoes that still fit (UK)" },
  { slug: "carers-assessment-arthritis-frailty-uk", title: "Carer's Assessments When You Care for Someone With Arthritis (UK)" },
  { slug: "commode-night-arthritis-frailty-uk", title: "Commodes at night for arthritis and frailty (UK)" },
  { slug: "community-matron-arthritis-frailty-uk", title: "Community Nurses and Matrons: Arthritis and Frailty (UK)" },
  { slug: "community-ot-waiting-arthritis-frailty-uk", title: "Waiting for a community occupational therapist with arthritis: what to do in the meantime (UK guide)" },
  { slug: "covid-winter-arthritis-frailty-uk", title: "Winter viruses and arthritis medicines: a UK guide to staying safe" },
  { slug: "diabetes-arthritis-frailty-feet-uk", title: "Diabetes, arthritis and frailty: feet at the centre (UK)" },
  { slug: "direct-payments-arthritis-frailty-uk", title: "Direct Payments for Care: Arthritis and Frailty in the UK" },
  { slug: "downstairs-living-arthritis-frailty-uk", title: "Temporary Downstairs Living With Arthritis and Frailty: A Practical Guide" },
  { slug: "end-of-life-joint-pain-frailty-uk", title: "Joint Pain, Frailty and Comfort-Focused Care (UK)" },
  { slug: "flu-jab-arthritis-frailty-uk", title: "Flu Jab and Arthritis: Who Can Get It Free in the UK" },
  { slug: "foot-ankle-osteoarthritis-frailty-indoor-walking-uk", title: "Foot and ankle osteoarthritis and frailty: safer indoor walking (UK)" },
  { slug: "footwear-indoor-slippers-frailty-arthritis-uk", title: "Indoor Footwear: Slippers, Frailty and Arthritis" },
  { slug: "fried-frailty-phenotype-painful-joints-uk", title: "The Fried frailty phenotype when joints are painful (UK)" },
  { slug: "gabapentinoids-unsteadiness-arthritis-frailty-uk", title: "Gabapentin, pregabalin and unsteadiness in later life (UK)" },
  { slug: "gout-winter-dehydration-frailty-uk", title: "Gout in winter: dehydration, uric acid and flares (UK guide)" },
  { slug: "gp-frailty-register-arthritis-uk", title: "GP Frailty Registers If You Also Live With Arthritis" },
  { slug: "hand-osteoarthritis-frailty-dressing-cooking-uk", title: "Hand osteoarthritis: easier dressing, cooking and grip day to day (UK guide)" },
  { slug: "high-rise-flat-arthritis-frailty-lifts-uk", title: "Living in a high-rise flat with arthritis and frailty (UK)" },
  { slug: "hip-osteoarthritis-frailty-chair-rise-uk", title: "Hip osteoarthritis and frailty: getting out of a chair more safely (UK)" },
  { slug: "ice-snow-arthritis-frailty-uk", title: "Ice and snow with arthritis: staying steady and what to do if you fall (UK guide)" },
  { slug: "intermediate-care-arthritis-frailty-uk", title: "Intermediate care for people with arthritis and frailty (UK)" },
  { slug: "knee-oa-frailty-stairs-banisters-uk", title: "Knee osteoarthritis and frailty: stairs and banisters (UK)" },
  { slug: "lwa-archive-frailty-and-arthritis-maintaining-strength-mobility-and-independence", title: "Frailty and Arthritis: Maintaining Strength, Mobility and Independence" },
  { slug: "neck-osteoarthritis-frailty-balance-looking-down-uk", title: "Neck osteoarthritis, frailty and balance when looking down (UK)" },
  { slug: "night-lights-arthritis-falls-frailty-uk", title: "Night lights and safer night-time trips to the toilet with arthritis (UK guide)" },
  { slug: "nine-nine-nine-vs-111-arthritis-frailty-uk", title: "999 or 111? Getting the right help with arthritis and frailty (UK)" },
  { slug: "osteoporosis-arthritis-frailty-bone-joint-uk", title: "Osteoporosis and arthritis together: bone scans, falls, exercise and medicines (UK guide)" },
  { slug: "pacing-housework-arthritis-frailty-uk", title: "Pacing housework with arthritis: cleaning, laundry and chores without the payback (UK guide)" },
  { slug: "pets-arthritis-frailty-walking-dogs-uk", title: "Pets, dog walking and arthritis with frailty (UK)" },
  { slug: "pressure-cushion-arthritis-frailty-uk", title: "Pressure cushions for arthritis and frailty (UK)" },
  { slug: "ra-fatigue-frailty-energy-envelope-uk", title: "RA fatigue in later life: pacing, sleep, mood and when tiredness needs checking (UK guide)" },
  { slug: "ra-steroids-frailty-infection-watch-uk", title: "Steroids and infection with rheumatoid arthritis: what to watch for (UK guide)" },
  { slug: "repeat-prescriptions-arthritis-frailty-uk", title: "Repeat prescriptions with arthritis and frailty (UK)" },
  { slug: "rise-recline-chair-arthritis-frailty-uk", title: "Rise and recline chairs for arthritis and frailty (UK)" },
  { slug: "sheltered-housing-arthritis-frailty-uk", title: "Sheltered housing, arthritis and frailty (UK)" },
  { slug: "short-breaks-accessible-arthritis-frailty-uk", title: "Accessible short breaks with arthritis and frailty (UK)" },
  { slug: "skin-pressure-care-arthritis-frailty-uk", title: "Skin and pressure care with arthritis and frailty (UK)" },
  { slug: "sleep-apnoea-arthritis-frailty-uk", title: "Sleep apnoea and arthritis: signs, referral and why tired days hurt more (UK guide)" },
  { slug: "sleep-arthritis-frailty-night-pain-uk", title: "Night pain and sleep with arthritis in later life: safer nights and when to get help (UK guide)" },
  { slug: "sleeping-tablets-falls-arthritis-frailty-uk", title: "Sleeping tablets, night falls and arthritis: safer options first (UK guide)" },
  { slug: "slow-walking-groups-arthritis-frailty-uk", title: "Slow walking groups for arthritis and frailty (UK)" },
  { slug: "tai-chi-balance-arthritis-frailty-uk", title: "Tai chi for balance when arthritis and frailty overlap (UK)" },
  { slug: "thumb-base-osteoarthritis-frailty-daily-grip-uk", title: "Thumb base osteoarthritis, frailty and daily grip (UK)" },
  { slug: "toilet-frame-arthritis-frailty-uk", title: "Toilet Frames and Raised Seats for Arthritis and Frailty (UK)" },
  { slug: "understanding-frailty-older-adults", title: "Understanding Frailty in Older Adults" },
  { slug: "uti-confusion-arthritis-frailty-uk", title: "UTIs and sudden confusion with arthritis: signs in older people and who to call (UK guide)" },
  { slug: "vitamin-d-winter-arthritis-frailty-uk", title: "Vitamin D in autumn and winter with arthritis (UK guide)" },
  { slug: "wet-rooms-arthritis-frailty-washing-uk", title: "Wet Rooms and Arthritis: Washing When You Are Frail (UK)" },
  { slug: "winter-arthritis-frailty-cold-houses-uk", title: "Cold home and arthritis: keeping warm and keeping moving (UK)" },
  { slug: "wrist-osteoarthritis-frailty-walking-aids-uk", title: "Wrist Osteoarthritis and Frailty: Choosing a Walking Aid That Does Not Hurt" },
];
