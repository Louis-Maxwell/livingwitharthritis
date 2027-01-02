/**
 * Copy for the helpline, Connect Groups and carers pages.
 *
 * One source drives the visible answer box, the visible FAQ accordion, the
 * runtime FAQPage JSON-LD and (via scripts/ai-head-data.json, checked by
 * src/lib/__tests__/support-pages.test.ts) the static crawler head, so the
 * schema can never say something the page does not.
 *
 * Fact rules: our phone number, free, confidential and "no medical advice"
 * are existing service statements on this site. Helpline hours (Monday to
 * Friday, 10am to 4pm; corrected 12 December 2026) and Connect Groups'
 * size (up to 30 people) and physiotherapist facilitation were confirmed
 * by Louis Maxwell on 29 November 2026. Other organisations' numbers and hours were read from
 * their own sites on 29 November 2026. Do not add group format, frequency,
 * places or names until they are confirmed.
 */
import { CONTACT_EMAILS, CONTACT_PHONE, HELPLINE_HOURS, HELPLINE_HOURS_SHORT, HELPLINE_FESTIVE_NOTICE } from "@/config/contact";

export interface SupportFaq {
  question: string;
  answer: string;
}

export interface SupportPageCopy {
  path: string;
  title: string;
  h1: string;
  description: string;
  answer: string;
  faqs: SupportFaq[];
  updatedAt: string;
}

const UPDATED = "2026-11-28";

export const HELPLINE_PAGE: SupportPageCopy = {
  path: "/helpline",
  title: `Arthritis Helpline: Call ${CONTACT_PHONE}, Mon–Fri 10am–4pm`,
  h1: "Arthritis helpline",
  description: `UK arthritis helpline from charity 1218461: call ${CONTACT_PHONE}, ${HELPLINE_HOURS_SHORT}, for free, confidential advice on your diagnosis and benefits.`,
  answer: `Call ${CONTACT_PHONE}, ${HELPLINE_HOURS}, to reach our helpline at Living With Arthritis, a registered charity in England and Wales (no. 1218461). We offer individual advice about your diagnosis and benefits, such as PIP, and help finding information on this website. The service is free and confidential. We don't advise on medicines.`,
  updatedAt: "2026-12-27",
  faqs: [
    {
      question: "How do I contact the helpline?",
      answer: `Call ${CONTACT_PHONE}, ${HELPLINE_HOURS}. ${HELPLINE_FESTIVE_NOTICE}`,
    },
    {
      question: "What are the helpline opening hours?",
      answer: `${HELPLINE_HOURS}. ${HELPLINE_FESTIVE_NOTICE}`,
    },
    {
      question: "Who can call the helpline?",
      answer: "Anyone in the UK living with arthritis or joint pain, whether you are newly diagnosed, waiting for a diagnosis or have lived with it for years. Family members, friends and carers can call too. You do not need a referral.",
    },
    {
      question: "What can the helpline help with?",
      answer: "Individual advice about your diagnosis and benefits, and help finding information on this website. We don't advise on medicines (your GP or pharmacist is the right contact) and we don't replace your clinical team.",
    },
    {
      question: "Can the helpline give medical advice?",
      answer: "No. We can't diagnose, prescribe or advise on medicines. Speak to your GP or pharmacist, or contact NHS 111 if you need urgent advice. Call 999 in an emergency.",
    },
    {
      question: "What is the arthritis helpline number?",
      answer: `The Living With Arthritis helpline number is ${CONTACT_PHONE}, open ${HELPLINE_HOURS}. Living With Arthritis is an independent registered charity (1218461). Calls are free from us and confidential; your provider's usual charge for calling a UK mobile applies.`,
    },
    {
      question: "Can I call about a PIP assessment, a new diagnosis or hand exercises?",
      answer: "Yes. We can talk through a PIP claim and assessment, support after a new arthritis diagnosis, and finding gentle exercise guides such as our hand exercises guide. We give information and signposting, not medical advice or legal representation.",
    },
    {
      question: "Is the helpline confidential?",
      answer: "Yes. Conversations are private and only shared if there's a safeguarding concern. We don't share your contact details with third parties.",
    },
    {
      question: "Does it cost anything?",
      answer: `Our support is free. ${CONTACT_PHONE} is a UK mobile number, so your phone provider's usual charge for calling a mobile applies.`,
    },
    {
      question: "Are you part of another arthritis charity?",
      answer: "No. Living With Arthritis is an independent registered charity (1218461) and is not part of any other arthritis organisation.",
    },
  ],
};

export const CONNECT_GROUPS_PAGE: SupportPageCopy = {
  path: "/community/connect-groups",
  title: "Arthritis Peer Support Groups: Connect Groups and UK Options",
  h1: "Arthritis peer support groups",
  description: "Connect Groups: free arthritis peer support from Living With Arthritis (charity 1218461), run by a physiotherapist, up to 30 people. Plus other UK options.",
  answer: "Connect Groups are free peer support groups from Living With Arthritis for people living with arthritis, meeting online or in person. Each group has up to 30 people and is run by a physiotherapist. To ask about a group, tell us whether you want online or in-person support and your area. No medical advice is given in groups.",
  updatedAt: "2026-11-29",
  faqs: [
    {
      question: "Who runs Connect Groups?",
      answer: "Each Connect Group is run by a physiotherapist. Groups are still peer support: members share experience with each other, and nobody gets an individual medical assessment or treatment plan in a group.",
    },
    {
      question: "How big are the groups?",
      answer: "Each group has up to 30 people.",
    },
    {
      question: "Are Connect Groups free?",
      answer: "Yes. Connect Groups are free to join. Donations are welcome but never required.",
    },
    {
      question: "How do I ask about a group?",
      answer: "Use the contact form to tell us whether you are looking for online or in-person peer support, and your area if relevant. This is an enquiry, not a booking or a confirmed place.",
    },
    {
      question: "Do I need to share my medical history to ask?",
      answer: "No. You do not need to share your medical history to ask about a group.",
    },
    {
      question: "Is medical advice given in groups?",
      answer: "No individual medical advice is given in groups, and medical advice is never given peer to peer. Groups point people to their GP, pharmacist, NHS 111 or our helpline where needed.",
    },
    {
      question: "What happened to the buddy programme?",
      answer: "One-to-one buddy matching has moved into Connect Groups, so old links to the buddy page now come here.",
    },
    {
      question: "Where else can I find arthritis peer support in the UK?",
      answer: "Ask your GP practice about social prescribing: a link worker can connect you with local groups and activities. Many rheumatology services also run patient support groups.",
    },
  ],
};

export const CARERS_PAGE: SupportPageCopy = {
  path: "/guides/caring-for-someone-with-arthritis",
  title: "Caring for Someone With Arthritis: Who to Contact in the UK",
  h1: "Caring for someone with arthritis: who to contact",
  description: "Caring for a parent or partner with arthritis in the UK? Who to call for benefits, medical questions, carer support and peer support, with GOV.UK and NHS links.",
  answer: "If you care for someone with arthritis, start with five contacts: Citizens Advice for money and benefits, the person's GP or pharmacist for medical and pain relief questions, your local council for a free carer's assessment, Carers UK's free helpline on 0808 808 7777 for carer support, and a peer support group. NHS 111 is there for urgent advice.",
  updatedAt: UPDATED,
  faqs: [
    {
      question: "Who can I contact for practical support when caring for someone with arthritis?",
      answer: "Citizens Advice can help with money and benefits. The person's GP or pharmacist can answer medical and pain relief questions, and NHS 111 gives urgent advice. Your local council's adult social services can do a carer's assessment, and Carers UK runs a free helpline on 0808 808 7777. Our helpline on 07760 512 084 (Monday to Friday, 10am to 4pm) offers advice about diagnosis and benefits.",
    },
    {
      question: "Can I claim Carer's Allowance?",
      answer: "GOV.UK says you could get £86.45 a week if you care for someone for at least 35 hours a week and they get a qualifying benefit, such as the daily living part of PIP or Attendance Allowance. You do not have to be related to them or live with them. In Scotland, carers apply for Carer Support Payment instead.",
    },
    {
      question: "How do I get a carer's assessment?",
      answer: "Contact adult social services at your local council and ask for a carer's assessment. The NHS says it is free and anyone over 18 can ask for one. It can recommend things like a break from caring, help with housework or putting you in touch with local support groups.",
    },
    {
      question: "Can the person I care for get PIP or Attendance Allowance?",
      answer: "PIP is usually for people under State Pension age when they first claim, if their condition makes daily living or getting around difficult. Attendance Allowance is for people at State Pension age or older whose condition means they need help looking after themselves; GOV.UK lists £76.70 or £114.60 a week. In Scotland, the equivalents are Adult Disability Payment and Pension Age Disability Payment.",
    },
    {
      question: "Where can I get advice about their pain relief?",
      answer: "Ask their pharmacist or GP. A pharmacist can check what is safe alongside their other medicines without an appointment. For a suddenly hot, red, swollen joint with a high temperature, or if they feel very unwell, contact NHS 111 urgently.",
    },
  ],
};

export const SUPPORT_PAGES = [HELPLINE_PAGE, CONNECT_GROUPS_PAGE, CARERS_PAGE];
