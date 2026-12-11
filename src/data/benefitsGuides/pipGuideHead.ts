// Builds the crawler head fields for /guides/benefits-pip from the same
// content the page renders, so the static HTML and the React page match.
import {
  PIP_GUIDE_ANSWER,
  PIP_GUIDE_FAQS,
  PIP_GUIDE_HTML,
  PIP_HOWTO_STEPS,
} from "./pipGuideContent";
import { FIN_DIR_HTML, FIN_DIR_FAQS } from "./financialHelpDirectoryContent";
import { PAGE_AEO } from "../page-aeo";
import { CITATIONS_PIP_CLAIM } from "../clinical/ukCitations";

/** Visible FAQ list on the page (PIP FAQs, then the financial help directory), de-duplicated. */
export function pipGuideVisibleFaqs(): { question: string; answer: string }[] {
  const seen = new Set<string>();
  return [...PIP_GUIDE_FAQS, ...FIN_DIR_FAQS].filter((f) => {
    const key = f.question.trim().toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

export function buildPipGuideHead() {
  const aeo = PAGE_AEO["/guides/benefits-pip"];
  // The static page renders its own sources list, and keeps the donate line out of the crawler copy.
  const articleBody = PIP_GUIDE_HTML.replace(/\n*<p>If this guide helped you[\s\S]*?<\/p>/, "")
    .replace(/<h2 id="sources">[\s\S]*$/, "")
    .trimEnd();
  const htmlText = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const faqHtml = pipGuideVisibleFaqs().map(f => `<h3>${htmlText(f.question)}</h3><p>${htmlText(f.answer).replace("Citizens Advice: PIP", "<a href=\"https://www.citizensadvice.org.uk/benefits/sick-or-disabled-people-and-carers/pip/\">Citizens Advice: PIP</a>")}</p>`).join("");
  return {
    question: aeo.question,
    answer: PIP_GUIDE_ANSWER,
    keyTakeaways: aeo.takeaways ?? [],
    bodyHtml: `<p><strong>Share this guide:</strong> Use Copy link or Share on WhatsApp. The link opens this public guide, not your application or evidence. <a href="https://livingwitharthritis.org.uk/guides/benefits-pip">Copyable guide address</a>.</p><p><a href="/guides/pip-start">Start here: PIP and arthritis</a></p><figure><img src="/images/pip-guide-shoehorn.webp" width="1536" height="1024" alt="A man sitting by his front door and using a long-handled shoehorn to put on a shoe"></figure>${articleBody}<span id="what-pip-unlocks"></span><h2 id="financial-help-directory">Financial help directory: other support to check</h2>${FIN_DIR_HTML}<section id="benefits-pip-faq"><span id="free-help"></span><h2>Frequently asked questions</h2>${faqHtml}</section>`,
    updatedAt: "2026-11-15",
    howTo: {
      name: "How to claim PIP for arthritis",
      description: PIP_GUIDE_ANSWER,
      steps: PIP_HOWTO_STEPS.map((s) => ({ id: s.id, name: s.name, text: s.text })),
    },
    faqs: pipGuideVisibleFaqs().map((f) => ({ q: f.question, a: f.answer })),
    sources: CITATIONS_PIP_CLAIM.map((c) => ({ name: `${c.publisher}: ${c.label}`, url: c.url })),
  };
}
