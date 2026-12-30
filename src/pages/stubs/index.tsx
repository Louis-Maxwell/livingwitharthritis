/**
 * Route stubs for navigation destinations that don't yet have full
 * editorial pages. Each export is a thin wrapper around `StubPage` so the
 * URL remains useful to visitors while editorial work is in progress.
 * StubPage enforces noindex by default; do not add a stub URL to any
 * sitemap unless it is promoted with the `indexable` prop (14 Dec 2026:
 * insurance-coverage, advocacy, research; events and volunteer are noindex until a real programme/roles exist).
 */
import StubPage, { type StubPageFAQ } from "@/components/StubPage";
import HubGuidePage from "@/components/HubGuidePage";
import { drugGuide } from "@/data/hubGuides/drugGuide";
import { surgeryOptions } from "@/data/hubGuides/surgeryOptions";
import { complementaryTherapies } from "@/data/hubGuides/complementaryTherapies";
import { workWithArthritis } from "@/data/hubGuides/workWithArthritis";
import { travelWithArthritis } from "@/data/hubGuides/travelWithArthritis";

const aboutCrumb = { label: "About Arthritis", href: "/conditions/arthritis" };
const treatmentsCrumb = { label: "Treatments", href: "/supplements" };
const guidesCrumb = { label: "Managing Arthritis", href: "/living-with-arthritis" };
const communityCrumb = { label: "Community & Support", href: "/community" };
const involvedCrumb = { label: "Get Involved", href: "/ways-to-help" };
const researchCrumb = { label: "Research", href: "/research" };
const home = { label: "Home", href: "/" };

const sharedRelated = [
  { label: "All conditions", href: "/conditions/arthritis" },
  { label: "Exercise hub", href: "/exercises" },
  { label: "Diet & nutrition", href: "/guides/diet" },
  { label: "Supplements", href: "/supplements" },
];

// â”€â”€â”€â”€â”€ Treatments â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€

export const DrugGuideStub = () => <HubGuidePage guide={drugGuide} />;

export const SurgeryStub = () => <HubGuidePage guide={surgeryOptions} />;

export const ComplementaryTherapiesStub = () => <HubGuidePage guide={complementaryTherapies} />;

// â”€â”€â”€â”€â”€ Managing Arthritis â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€

const INSURANCE_FAQS: StubPageFAQ[] = [
  { q: "Is arthritis care free in the UK?", a: "Most arthritis care in the UK — GP appointments, rheumatology, prescribed medications (with standard prescription charges in England), surgery, physiotherapy and occupational therapy — is provided free at the point of use through public healthcare." },
  { q: "What's the typical wait for rheumatology?", a: "Routine rheumatology referrals are usually seen within 12–18 weeks. Suspected inflammatory arthritis should be seen within 6 weeks. If your symptoms worsen significantly while waiting, contact your GP — referrals can often be escalated." },
  { q: "Should I get private health insurance for arthritis?", a: "Most private policies exclude pre-existing conditions, so cover for established arthritis is limited. Private insurance is most useful before symptoms start, or to fund new musculoskeletal problems unrelated to your arthritis." },
  { q: "Can I claim PIP for arthritis?", a: "Personal Independence Payment may be available if arthritis significantly affects daily living or mobility. The claim is based on functional impact, not diagnosis. Our PIP guide walks through the process step by step." },
  { q: "Will I pay for my arthritis medication?", a: "In England, standard prescription charges apply unless you have an exemption (age 60+, certain benefits, medical exemption certificate). Pre-payment certificates are cost-effective if you collect more than one item per month. Scotland, Wales and Northern Ireland have free prescriptions." },
  { q: "Are there charity grants for arthritis equipment?", a: "Yes — several UK charities provide small grants for mobility aids, home adaptations and respite breaks. Eligibility varies; your occupational therapist or GP can signpost appropriate funds." },
];

export const InsuranceStub = () => (
  <StubPage
    slug="guides/insurance-coverage"
    indexable
    title="Treatment Access & Costs: Arthritis Care Guide for the UK"
    description="What arthritis care costs in the UK, typical healthcare waiting times, when private insurance helps (and when it doesn't), PIP claims and charity grants for equipment."
    answer="Most arthritis care in the UK is provided free at the point of use, including specialist appointments, medication, surgery and physiotherapy. Private insurance has limited value for established arthritis as pre-existing conditions are usually excluded. PIP and equipment grants can help with daily living costs."
    breadcrumbs={[home, guidesCrumb, { label: "Treatment Access", href: "/guides/insurance-coverage" }]}
    faqs={INSURANCE_FAQS}
    relatedLinks={[
      { label: "PIP & benefits guide", href: "/guides/benefits-pip" },
      { label: "Waiting list help", href: "/arthritis-waiting-list-help" },
      { label: "Newly diagnosed", href: "/guides/newly-diagnosed" },
      { label: "Find a specialist", href: "/tools/find-specialist" },
    ]}
  />
);

// Work and travel are full editorial guides now (src/data/hubGuides).
export const WorkStub = () => <HubGuidePage guide={workWithArthritis} />;

export const TravelStub = () => <HubGuidePage guide={travelWithArthritis} />;

// â”€â”€â”€â”€â”€ Tools â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€

const FIND_SPECIALIST_FAQS: StubPageFAQ[] = [
  { q: "How do I find a rheumatologist in the UK?", a: "Ask your GP for a referral — this routes you into a local UK healthcare rheumatology service. For private appointments, the Royal College of Physicians and the British Society for Rheumatology both publish member directories you can search by region." },
  { q: "What about a physiotherapist?", a: "All UK physiotherapists must be registered with the HCPC. You can search the HCPC public register at hcpc-uk.org. For musculoskeletal specialists, the Chartered Society of Physiotherapy's 'Physio2U' directory lists qualified clinicians." },
  { q: "Do I need a referral for physio?", a: "Not for self-pay private physiotherapy — you can book directly. For UK healthcare physio in most areas you need a GP referral, though some regions offer self-referral. Check your local musculoskeletal service's website." },
  { q: "What's an occupational therapist?", a: "An OT helps you manage daily activities (work, dressing, cooking) when arthritis affects function. They can prescribe equipment, recommend home adaptations and support phased work returns. Ask your GP or social services for a referral." },
  { q: "Are private clinics worth it?", a: "Private appointments are faster (often days vs weeks) and longer (30–60 mins vs 10–15). They're useful for second opinions, fast injections, or detailed assessments — but ongoing arthritis care is usually best continued through your registered UK healthcare team." },
  { q: "How do I check a clinician's credentials?", a: "Doctors: the General Medical Council register (gmc-uk.org). Physiotherapists and occupational therapists: the HCPC register (hcpc-uk.org). Always verify before paying privately." },
];

export const FindSpecialistStub = () => (
  <StubPage
    indexable
    slug="tools/find-specialist"
    title="Find an Arthritis Specialist in the UK"
    description="How to find a rheumatologist, physiotherapist or occupational therapist in the UK — official registers, GP referrals, self-referral routes and what to expect from each."
    answer="UK arthritis specialists work through both UK healthcare and private routes. Rheumatology and complex care usually require a GP referral. Physiotherapists can be seen privately without referral. Always check professional registers (GMC, HCPC) before paying, and verify UK healthcare specialists through your local trust."
    intro={<>
        <p>Most people with arthritis start with their GP, and the referral that follows decides who they see and how quickly. This page explains who does what in the UK and how to check that someone treating you is registered.</p>
        <h2>Who treats arthritis</h2>
        <ul>
          <li><strong>GP.</strong> First port of call for pain, stiffness and swelling. Can start pain relief, arrange tests and refer on.</li>
          <li><strong>Rheumatologist.</strong> A hospital doctor for inflammatory arthritis and complex disease, reached by GP referral.</li>
          <li><strong>Physiotherapist.</strong> Builds strength and movement around a painful joint, and can advise on aids.</li>
          <li><strong>Occupational therapist.</strong> Practical help with daily tasks: splints, equipment, adaptations, pacing.</li>
          <li><strong>Orthopaedic surgeon.</strong> Joint replacement and other surgery, by referral.</li>
        </ul>
        <h2>How quickly a referral should happen</h2>
        <p>NICE quality standard QS33 says adults with suspected persistent synovitis affecting more than one joint, or the small joints of the hands and feet, should be referred to rheumatology within 3 working days of presenting in primary care, and assessed in a rheumatology service within 3 weeks of referral. Routine referrals are covered by the NHS 18-week standard. If your symptoms change while you wait, tell your GP, because a referral can be escalated.</p>
        <h2>Checking who is treating you</h2>
        <p>Doctors are on the GMC register, and physiotherapists and occupational therapists are on the HCPC register. Both can be searched online before you book or attend. For private care, ask what a course of sessions will cost before you start, and tell your GP about it so your records stay together.</p>
      </>}
    breadcrumbs={[home, guidesCrumb, { label: "Find a Specialist", href: "/tools/find-specialist" }]}
    faqs={FIND_SPECIALIST_FAQS}
    relatedLinks={[
      { label: "Symptom checker", href: "/symptom-checker" },
      { label: "Newly diagnosed", href: "/guides/newly-diagnosed" },
      { label: "Health tools", href: "/health-tools" },
      { label: "Waiting list help", href: "/arthritis-waiting-list-help" },
    ]}
  />
);

// â”€â”€â”€â”€â”€ Community & Support â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€

const EVENTS_FAQS: StubPageFAQ[] = [
  { q: "Are there any events I can book now?", a: "We do not currently publish a bookable events programme, so there are no event dates, venues or tickets to list here. This page will be updated if events are arranged." },
  { q: "What support is available now?", a: "Online arthritis information and support, plus telephone advice and educational advice Monday to Friday, 10am to 4pm. We also provide Attendance Allowance advice and assistance online." },
  { q: "How will I hear about future events?", a: "Contact us at info@livingwitharthritis.org.uk and tell us you are interested in events. We will only contact you about events if a programme is arranged." },
];

export const EventsStub = () => (
  <StubPage
    slug="events"
    title="Events"
    description="Living With Arthritis does not currently publish a bookable events programme. See the online and telephone arthritis support available now."
    answer="Living With Arthritis (UK registered charity 1218461) does not currently publish a bookable events programme, so no dates or venues are listed. Support available now is online information, telephone advice and educational advice Monday to Friday 10am to 4pm, and Attendance Allowance advice and assistance."
    intro={<>
        <p>There is no bookable events programme at the moment, so this page lists no dates or venues. Here is what is running instead, and how to ask about dates when they are set.</p>
        <h2>What is available now</h2>
        <ul>
          <li><strong>Telephone advice and educational advice, Monday to Friday, 10am to 4pm.</strong> Practical answers about arthritis and about claiming Attendance Allowance.</li>
          <li><strong>Attendance Allowance advice and assistance.</strong></li>
          <li><strong>Connect Groups.</strong> Free peer support from Living With Arthritis, meeting online or in person, up to 30 people, run by a physiotherapist. No medical advice is given in the groups.</li>
          <li><strong>Written guides.</strong> Conditions, medicines, exercise, benefits and daily living, all free to read on the site.</li>
        </ul>
        <h2>Asking about dates</h2>
        <p>Email <strong>info@livingwitharthritis.org.uk</strong> and ask to be told when events are arranged. If you would like to be considered for a Connect Group, say whether you want online or in-person support and give your area, which is what the group page asks for.</p>
      </>}
    breadcrumbs={[home, communityCrumb, { label: "Events", href: "/events" }]}
    faqs={EVENTS_FAQS}
    relatedLinks={[
      { label: "Connect groups", href: "/community/connect-groups" },
      { label: "Patient stories", href: "/stories" },
      { label: "Community hub", href: "/community" },
    ]}
  />
);

// â”€â”€â”€â”€â”€ Get Involved â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€

const VOLUNTEER_FAQS: StubPageFAQ[] = [
  { q: "Are volunteer roles open now?", a: "We are not currently advertising specific volunteer roles, training, expenses or time commitments. This page will be updated if roles open." },
  { q: "Can I express interest?", a: "Yes. Email info@livingwitharthritis.org.uk with your skills, availability and any lived experience of arthritis you wish to share. Expressing interest does not guarantee a role." },
  { q: "What support does the charity provide now?", a: "Online arthritis information and support, telephone advice and educational advice Monday to Friday 10am to 4pm, and Attendance Allowance advice and assistance online." },
];

export const VolunteerStub = () => (
  <StubPage
    slug="volunteer"
    title="Volunteer With Living With Arthritis"
    description="Express interest in volunteering with Living With Arthritis, UK registered charity 1218461. No specific roles are currently advertised."
    answer="Living With Arthritis (UK registered charity 1218461) is not currently advertising specific volunteer roles. You can express interest by emailing info@livingwitharthritis.org.uk with your skills and availability; this does not guarantee a role, training or expenses."
    intro={<>
        <p>We are not advertising specific volunteer roles at the moment. You can still put your name forward, and this page explains how.</p>
        <h2>Expressing interest</h2>
        <p>Email <strong>info@livingwitharthritis.org.uk</strong> with your skills and how much time you could give. Being in touch does not guarantee a role, training or expenses.</p>
        <h2>Other ways to help now</h2>
        <ul>
          <li><strong>Tell us where a guide did not answer your question.</strong> That is how the next guides get chosen.</li>
          <li><strong>Join a Connect Group</strong> and take part in the peer support that already runs.</li>
          <li><strong>Support the research fund</strong> through our <a href="https://www.gofundme.com/f/help-fund-critical-arthritis-research">GoFundMe page</a>.</li>
        </ul>
      </>}
    breadcrumbs={[home, involvedCrumb, { label: "Volunteer", href: "/volunteer" }]}
    faqs={VOLUNTEER_FAQS}
    relatedLinks={[
      { label: "Ways to help", href: "/ways-to-help" },
      { label: "Donate", href: "https://www.gofundme.com/f/help-fund-critical-arthritis-research" },
      { label: "Connect groups", href: "/community/connect-groups" },
      { label: "Contact us", href: "/contact" },
    ]}
  />
);

const ADVOCACY_FAQS: StubPageFAQ[] = [
  { q: "What does advocacy mean here?", a: "Advocacy means amplifying the voices of people living with arthritis in research, service design and public conversation — so that what gets funded, studied and provided reflects what patients actually need." },
  { q: "How can I get involved?", a: "Share your story, complete patient-experience surveys, join a research panel, contribute to consultations on UK musculoskeletal services, or speak at local awareness events. Most opportunities take an hour or less." },
  { q: "Is this political?", a: "No. We're strictly non-partisan and don't endorse parties, candidates or specific manifestos. Our advocacy is evidence-based and focused on improving care, access and understanding of arthritis." },
  { q: "Will my story be used publicly?", a: "Only with your explicit, written consent — and you can withdraw consent at any time. We never share names, photos or details without sign-off, and you can choose to contribute anonymously." },
  { q: "Can I influence research priorities?", a: "Yes — we run regular priority-setting exercises feeding into UK research funders, and patient representatives sit on several active research projects. Sign up through our contact form to express interest." },
  { q: "Do you support charity-wide campaigns?", a: "We focus on lived-experience advocacy rather than political campaigning. Where alignment exists with broader awareness work led by other neutral bodies, we may signpost — but we don't run political or fundraising campaigns ourselves." },
];

export const AdvocacyStub = () => (
  <StubPage
    slug="advocacy"
    indexable
    title="Patient Advocacy & Awareness for Arthritis"
    description="Shape UK arthritis research and services: share your story, join patient panels, respond to consultations and raise awareness — strictly non-partisan, consent-first."
    answer="Advocacy here means putting lived experience at the centre of arthritis research, NHS service design and public understanding. You can share a story, join a patient panel, answer a consultation or help a local awareness event — always non-partisan, and never without your consent."
    breadcrumbs={[home, involvedCrumb, { label: "Advocacy", href: "/advocacy" }]}
    faqs={ADVOCACY_FAQS}
    intro={
      <>
        <p>
          Living with arthritis often means navigating long waits, fragmented services and advice that does not match day-to-day life with pain, fatigue or flares.
          Patient advocacy closes that gap: it brings real experience into research priorities, clinic design and public conversation so decisions reflect what people actually need.
        </p>
        <p>
          You do not need to be a campaigner. Most people start with one small step — a short story, a survey, a research panel meeting, or feedback on a local rheumatology pathway.
          We are strictly non-partisan. We do not endorse parties or candidates. Stories are used only with explicit, withdrawable consent, and anonymous contributions are welcome.
        </p>
        <h2 className="text-xl font-semibold text-foreground mt-8 mb-3">Ways to take part</h2>
        <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
          <li><strong className="text-foreground">Share your story</strong> — help others feel less alone and show clinicians what good support looks like. Start on our <a href="/stories" className="text-primary underline">patient stories</a> page or contact us.</li>
          <li><strong className="text-foreground">Join a patient panel</strong> — advise researchers and service teams on plain-English materials, trial design and access barriers.</li>
          <li><strong className="text-foreground">Respond to consultations</strong> — when UK musculoskeletal or disability policy asks for public input, we summarise the ask and how to reply.</li>
          <li><strong className="text-foreground">Local awareness</strong> — talks, workplace education or community events that explain arthritis without stigma.</li>
        </ul>
        <p className="mt-4">
          Advocacy sits alongside practical support: <a href="/community/connect-groups" className="text-primary underline">connect groups</a>, the{" "}
          <a href="/helpline" className="text-primary underline">helpline</a>, and guides on{" "}
          <a href="/guides/exercise" className="text-primary underline">exercise</a> and{" "}
          <a href="/guides/diet" className="text-primary underline">diet</a>. If you want to get involved, email{" "}
          <a href="mailto:info@livingwitharthritis.org.uk" className="text-primary underline">info@livingwitharthritis.org.uk</a>.
        </p>
      </>
    }
    relatedLinks={[
      { label: "Patient stories", href: "/stories" },
      { label: "Connect groups", href: "/community/connect-groups" },
      { label: "Volunteer", href: "/volunteer" },
      { label: "Research", href: "/research" },
      { label: "Exercise hub", href: "/guides/exercise" },
      { label: "Diet hub", href: "/guides/diet" },
      { label: "Contact us", href: "/contact" },
    ]}
  />
);

// â”€â”€â”€â”€â”€ Research â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€

const RESEARCH_FAQS: StubPageFAQ[] = [
  { q: "What research does Living With Arthritis support?", a: "We focus on patient-priority research: real-world outcomes from existing treatments, self-management interventions, exercise and diet programmes, mental health and arthritis, and equity of access to UK musculoskeletal care." },
  { q: "Do you fund research directly?", a: "We provide small seed grants and patient-and-public-involvement (PPI) support for early-stage UK research, partnering with academic institutions and established UK funders for larger studies." },
  { q: "Can I take part in a study?", a: "Yes — see our clinical trials page for active UK studies recruiting people with arthritis. We highlight studies with ethical approval and clear, plain-English participant information." },
  { q: "How are research priorities decided?", a: "Through structured priority-setting partnerships with patients, clinicians and researchers — using established methods (e.g., the James Lind Alliance framework) to ensure patient voice drives the agenda." },
  { q: "Is the research independent?", a: "Yes. We have no commercial ties to pharmaceutical or device companies. Funding sources for any project we promote are disclosed transparently." },
  { q: "How can researchers apply for support?", a: "Apply through the grants page for seed funding, or contact us about patient-involvement partnerships, dissemination support, or co-design workshops." },
];

export const ResearchStub = () => (
  <StubPage
    slug="research"
    indexable
    title="Arthritis Research at Living With Arthritis"
    description="Patient-priority arthritis research — seed grants, patient-and-public-involvement, UK clinical trials and transparent reporting, independent of commercial interests."
    answer="Our research work supports patient-priority studies in UK arthritis care: seed grants, patient-and-public-involvement, clinical-trials listings and dissemination. We're independent of pharmaceutical and device companies, with priorities set through structured patient–clinician–researcher partnerships."
    breadcrumbs={[home, researchCrumb]}
    faqs={RESEARCH_FAQS}
    relatedLinks={[
      { label: "Clinical trials", href: "/research/clinical-trials" },
      { label: "Grant opportunities", href: "/research/grants" },
      { label: "Patient stories", href: "/stories" },
      { label: "AI transparency", href: "/about/ai-transparency" },
    ]}
  />
);

const TRIALS_FAQS: StubPageFAQ[] = [
  { q: "What is a clinical trial?", a: "A clinical trial is a research study testing whether a new treatment, device, or care approach is safe and effective in people. Trials follow strict ethical approval, run in phases, and involve careful monitoring." },
  { q: "Are clinical trials safe?", a: "Trials are heavily regulated by the UK Medicines and Healthcare products Regulatory Agency (MHRA) and ethics committees. Risks are explained in plain English before you consent, and you can withdraw at any time without affecting your care." },
  { q: "Will I be paid?", a: "Most NHS-hosted trials don't pay participants beyond reasonable expenses. Some commercial studies offer modest payments. The participant information sheet always states this clearly." },
  { q: "Will I receive the experimental treatment?", a: "Many trials are randomised — participants are assigned to the new treatment or standard care by chance. This is the most reliable way to know if a new approach works. Some trials offer the experimental treatment to all participants." },
  { q: "How do I find a trial near me?", a: "The UK's central registry is the Be Part of Research portal (run by the NIHR). You can search by condition, location and trial type. Your rheumatologist may also know of local studies recruiting." },
  { q: "What if something goes wrong?", a: "Trials have clear safety monitoring and an independent committee that can pause or stop studies if harm is detected. You'll have a named research nurse to contact, and standard UK healthcare care continues alongside any trial." },
];

export const ClinicalTrialsStub = () => (
  <StubPage
    indexable
    slug="research/clinical-trials"
    title="Arthritis Clinical Trials in the UK: How to Find & Join"
    description="Plain-English guide to UK arthritis clinical trials — how they work, how to find one near you, what to expect, your rights, and how trials are kept safe."
    answer="UK arthritis clinical trials test new treatments under strict ethical oversight by the MHRA and research ethics committees. The Be Part of Research portal (NIHR) lists active studies you can search by condition and location. You can withdraw at any time without affecting your care."
    intro={<>
        <p>A clinical trial tests whether a treatment works and how it compares with current care. Taking part is a choice you can change your mind about.</p>
        <h2>How trials are kept safe</h2>
        <p>Every UK trial needs approval from a research ethics committee and, for medicines, from the MHRA. You are given written information and the chance to ask questions before you agree, and you sign a consent form.</p>
        <h2>How to find one</h2>
        <ul>
          <li><strong>Be Part of Research</strong> (NIHR) lists studies you can search by condition and by where you live.</li>
          <li><strong>Your hospital team.</strong> Rheumatology departments can tell you what is running locally.</li>
        </ul>
        <h2>Your rights</h2>
        <ul>
          <li>You can withdraw at any time without affecting your care.</li>
          <li>You can ask what will happen to your data and who will see it.</li>
          <li>You can ask about the time and appointments involved before you agree.</li>
        </ul>
      </>}
    breadcrumbs={[home, researchCrumb, { label: "Clinical Trials", href: "/research/clinical-trials" }]}
    faqs={TRIALS_FAQS}
    relatedLinks={[
      { label: "Research overview", href: "/research" },
      { label: "Grant opportunities", href: "/research/grants" },
      { label: "Drug guide", href: "/treatments/drug-guide" },
      { label: "Advocacy", href: "/advocacy" },
    ]}
  />
);

const GRANTS_FAQS: StubPageFAQ[] = [
  { q: "What grants do you offer?", a: "Small seed grants (typically £1,000–£5,000) for early-stage UK arthritis research, with a strong patient-priority and patient-and-public-involvement focus. Funding rounds open periodically — register for alerts to be notified." },
  { q: "Who can apply?", a: "UK-based researchers (academic or clinical) and patient organisations partnering with research teams. Lived-experience co-applicants are encouraged on every application." },
  { q: "What's the application process?", a: "A short expression of interest followed (if shortlisted) by a longer proposal. Reviewers include patients, clinicians and academics. Decisions are typically announced within 12 weeks of the deadline." },
  { q: "What do you not fund?", a: "We don't fund commercial product development, lobbying activity, or projects without meaningful patient involvement. Animal research and high-risk first-in-human trials sit outside our scope." },
  { q: "Are there reporting requirements?", a: "Yes — funded projects submit a brief mid-point update and a plain-English final report. We share results publicly with appropriate accessibility (transcripts, summaries) so patients can benefit from what's learned." },
  { q: "Can I co-apply as a patient?", a: "Yes, and we encourage it. Patient co-applicants share equal status with academic co-applicants in our review process, with paid time recognised in the budget." },
];

export const GrantsStub = () => (
  <StubPage
    indexable
    slug="research/grants"
    title="Arthritis Research Grant Opportunities"
    description="UK seed grants (£1k–£5k) for early-stage arthritis research with strong patient involvement — open to academic, clinical and patient-organisation co-applicants."
    answer="We award small seed grants (typically £1,000–£5,000) for early-stage UK arthritis research that includes meaningful patient-and-public-involvement. Funding rounds open periodically; lived-experience co-applicants are encouraged on every application."
    intro={<>
        <p>We fund seed grants for early-stage UK arthritis research, with one condition attached: the people who live with arthritis help shape the work.</p>
        <h2>What the grants are for</h2>
        <p>Seed funding for work that is not yet ready for a national funder. Typical awards are £1,000 to £5,000.</p>
        <h2>Who can apply</h2>
        <ul>
          <li>Academic and clinical teams based in the UK.</li>
          <li>Patient organisations working with a research partner.</li>
          <li>Lived-experience co-applicants are encouraged on every application.</li>
        </ul>
        <h2>What patient and public involvement means here</h2>
        <p>People with arthritis helping to decide the question, shape what participants read, or oversee the study. An application should say who they are and what they did.</p>
        <h2>Rounds and contact</h2>
        <p>Rounds open periodically. Email <strong>info@livingwitharthritis.org.uk</strong> to ask whether a round is open before preparing an application.</p>
      </>}
    breadcrumbs={[home, researchCrumb, { label: "Grants", href: "/research/grants" }]}
    faqs={GRANTS_FAQS}
    relatedLinks={[
      { label: "Research overview", href: "/research" },
      { label: "Clinical trials", href: "/research/clinical-trials" },
      { label: "Volunteer", href: "/volunteer" },
      { label: "Contact us", href: "/contact" },
    ]}
  />
);

// Re-export shared related links for any future custom stub
// eslint-disable-next-line react-refresh/only-export-components
export { sharedRelated };
