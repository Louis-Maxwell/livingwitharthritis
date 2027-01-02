import { beforeAll, describe, it, expect, vi } from "vitest";
import { render, screen, waitFor, within, fireEvent } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { HelmetProvider } from "react-helmet-async";

// Mock hooks
const mockArticle = {
  slug: "test-article",
  title: "Managing Arthritis Pain",
  excerpt: "Tips for managing joint pain effectively.",
  content: "## Introduction\n\nArthritis affects millions of people in the UK.",
  date: "2025-06-15",
  category: "Health",
  image_url: null,
  meta_title: "Managing Arthritis Pain | LWA",
  meta_description: "Expert tips for managing arthritis pain.",
  keywords: "arthritis, pain management",
  author: "Dr. Sarah Johnson",
  author_credentials: "MSc Physiotherapy",
  reviewed_by: "Maxwell",
  reviewer_credentials: "Band 8 Advanced Physiotherapy Practitioner, HCPC PH128483",
  is_published: true,
  display_order: 1,
};

// Emulate below-the-fold blocks that have never entered the viewport.
vi.mock("@/components/ViewportSection", () => ({ default: () => null }));
vi.mock("@/hooks/useBlogArticle", () => ({ useBlogArticle: vi.fn() }));
vi.mock("@/hooks/useBlogArticles", () => ({
  useBlogArticle: vi.fn(),
  useRelatedArticles: vi.fn(() => ({ data: [] })),
  useNextArticle: vi.fn(() => ({ data: null })),
}));
vi.mock("@/components/Header", () => ({ default: () => <div data-testid="header" /> }));
vi.mock("@/components/Footer", () => ({ default: () => <div data-testid="footer" /> }));
vi.mock("@/components/BlogComments", () => ({ default: () => <div data-testid="comments" /> }));
vi.mock("@/components/BlogHelpfulness", () => ({ default: () => <div data-testid="helpfulness" /> }));
vi.mock("@/components/RelatedArticles", () => ({ default: () => <div data-testid="related" /> }));
vi.mock("@/components/SocialShareButtons", () => ({ default: () => <div data-testid="share" /> }));
vi.mock("@/components/ContinueReadingBar", () => ({ default: () => null }));
vi.mock("@/components/article/InlineRelatedStrip", () => ({ default: () => null }));
vi.mock("@/components/article/MidArticleNextSteps", () => ({ default: () => null }));
vi.mock("@/components/article/EndNextArticleCard", () => ({ default: () => null }));
vi.mock("@/components/HealthToolsCTA", () => ({ default: () => null }));
vi.mock("@/components/TableOfContents", () => ({
  default: () => null,
  addHeadingIds: (html: string) => html,
}));

import { useBlogArticle } from "@/hooks/useBlogArticle";
import { loadMarkdownParser } from "@/lib/markdownParser";

// Fixtures are markdown; load the on-demand parser up front so renders are synchronous.
beforeAll(async () => {
  await loadMarkdownParser();
});

function renderBlogPost(slug: string) {
  const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(
    <HelmetProvider>
      <QueryClientProvider client={qc}>
        <MemoryRouter initialEntries={[`/blog/${slug}`]}>
          <Routes>
            <Route path="/blog/:slug" element={<BlogPostPage />} />
          </Routes>
        </MemoryRouter>
      </QueryClientProvider>
    </HelmetProvider>
  );
}

// Lazy import to let mocks register first
let BlogPostPage: React.ComponentType;
beforeAll(async () => {
  const mod = await import("../BlogPost");
  BlogPostPage = mod.default;
});


import tens from "@/content/blog/posts/tens-machines-arthritis-uk.json";
import { htmlToPlainText } from "@/lib/sanitize";
import { PIP_ANSWER_HEADING } from "@/data/reviewedPublicCopy";
import pipEligibility from "@/content/blog/posts/pip-for-arthritis-uk.json";
import hipRecovery from "@/content/blog/posts/hip-replacement-recovery-week-by-week.json";

describe("Article evidence and FAQ visibility", () => {
  it("shows TENS safety and FAQs before deferred sections enter the viewport", async () => {
    vi.mocked(useBlogArticle).mockReturnValue({
      data: { ...mockArticle, ...tens },
      isLoading: false,
    } as unknown as ReturnType<typeof useBlogArticle>);
    renderBlogPost(tens.slug);
    await waitFor(() => {
      expect(screen.getByRole("heading", { name: "TENS safety and reasons to avoid it" })).toBeInTheDocument();
      expect(screen.getByText(/says not to use it if you have epilepsy or a pacemaker/)).toBeInTheDocument();
      expect(screen.getByRole("region", { name: "Frequently asked questions" })).toBeInTheDocument();
      expect(screen.getByText("Will a TENS machine cure arthritis?")).toBeInTheDocument();
      expect(screen.getByText("No. Temporary symptom relief does not establish that a treatment alters the disease.")).toBeVisible();
    });
  });

  it("shows one PIP FAQ heading and carries the recorded 31 December 2026 review for the revised guide", async () => {
    vi.mocked(useBlogArticle).mockReturnValue({
      data: pipEligibility,
      isLoading: false,
    } as unknown as ReturnType<typeof useBlogArticle>);
    renderBlogPost(pipEligibility.slug);
    await waitFor(() => {
      expect(screen.getAllByRole("heading", { name: "Frequently asked questions" })).toHaveLength(1);
      expect(screen.queryAllByText(/not had a fresh specialist welfare-rights or qualified clinical review/i)).toHaveLength(0);
      // The review is recorded and the author is the reviewer, so the shared
      // self-review disclosure is shown: it is accurate, not stale text.
      expect(screen.getAllByText(/disclosed self-review by the author, not an independent clinical review/i).length).toBeGreaterThan(0);
      expect(screen.getAllByRole("link", { name: /printable PIP evidence diary/i }).length).toBeGreaterThan(0);
    });
  });

  it("keeps every complete PIP FAQ answer visible and identical to its schema", async () => {
    vi.mocked(useBlogArticle).mockReturnValue({ data: pipEligibility, isLoading: false } as unknown as ReturnType<typeof useBlogArticle>);
    const source = document.createElement("div");
    source.innerHTML = pipEligibility.content;
    const expected = Array.from(source.querySelectorAll("h2,h3"))
      .filter((heading) => heading.textContent?.endsWith("?") && !heading.classList.contains("q-heading"))
      .map((heading) => {
        let answerHtml = "";
        for (let sibling = heading.nextElementSibling; sibling && !/^H[23]$/.test(sibling.tagName); sibling = sibling.nextElementSibling) answerHtml += sibling.outerHTML;
        return { question: heading.textContent, answer: htmlToPlainText(answerHtml) };
      });
    expect(expected).toHaveLength(3);
    expect(expected.map((faq) => faq.answer.length)).toEqual([796, 1220, 750]);
    renderBlogPost(pipEligibility.slug);
    const region = await screen.findByRole("region", { name: "Frequently asked questions" });
    for (const faq of expected) {
      const answer = within(region).getByText(faq.answer);
      const detail = answer.closest("details")!;
      if (!detail.open) fireEvent.click(detail.querySelector("summary")!);
      expect(answer).toBeVisible();
    }
    expect(screen.getAllByRole("heading", { name: PIP_ANSWER_HEADING })).toHaveLength(1);
    await waitFor(() => {
      const faqSchemas = Array.from(document.querySelectorAll('script[type="application/ld+json"]'))
        .map((script) => JSON.parse(script.textContent || "{}"))
        .filter((schema) => schema["@type"] === "FAQPage");
      expect(faqSchemas).toHaveLength(1);
      expect(faqSchemas[0].mainEntity.map((faq: { name: string; acceptedAnswer: { text: string } }) => ({ question: faq.name, answer: faq.acceptedAnswer.text }))).toEqual(expected);
    });
  });

  it("uses one driving answer and one walking-aid answer on the hip recovery guide", async () => {
    vi.mocked(useBlogArticle).mockReturnValue({
      data: hipRecovery,
      isLoading: false,
    } as unknown as ReturnType<typeof useBlogArticle>);
    renderBlogPost(hipRecovery.slug);
    await waitFor(() => {
      expect(screen.getAllByText("When can I drive after a hip replacement?")).toHaveLength(1);
      expect(screen.getAllByText("How long will I need crutches or a walking frame after hip replacement?")).toHaveLength(1);
      expect(screen.getByText(/use these stages to plan questions for your team, not as deadlines/i)).toBeVisible();
      expect(screen.getByText(/this timeline is for adults recovering from a planned first hip replacement/i)).toBeVisible();
    });
  });
});
