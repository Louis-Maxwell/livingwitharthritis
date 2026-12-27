import { beforeAll, describe, it, expect, vi } from "vitest";
import { act, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { HelmetProvider } from "react-helmet-async";

// Mock hooks
const mockArticle = {
  reviewStatus: "reviewed",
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
  last_reviewed: "2026-10-23",
  reviewer_credentials: "Band 8 Advanced Physiotherapy Practitioner, HCPC PH128483, CSP Member",
  is_published: true,
  display_order: 1,
};

// Below-the-fold sections are viewport-gated in the app; render them
// straight away here so the test can assert on them.
vi.mock("@/components/ViewportSection", async () => {
  const { Suspense } = await import("react");
  return {
    default: ({ children }: { children: React.ReactNode }) => <Suspense fallback={null}>{children}</Suspense>,
  };
});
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
import sjogrensFatigue from "@/content/blog/posts/fatigue-and-sjogrens-disease.json";

// Fixtures are markdown; load the on-demand parser up front so renders are synchronous.
beforeAll(async () => {
  await loadMarkdownParser();
});

async function renderBlogPost(slug: string) {
  const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  let result!: ReturnType<typeof render>;
  await act(async () => { result = render(
    <HelmetProvider>
      <QueryClientProvider client={qc}>
        <MemoryRouter initialEntries={[`/blog/${slug}`]}>
          <Routes>
            <Route path="/blog/:slug" element={<BlogPostPage />} />
          </Routes>
        </MemoryRouter>
      </QueryClientProvider>
    </HelmetProvider>,
  ); });
  return result;
}

// Lazy import to let mocks register first
let BlogPostPage: React.ComponentType;
beforeAll(async () => {
  const mod = await import("../BlogPost");
  BlogPostPage = mod.default;
});

describe("BlogPost Page", () => {
  it("shows loading skeleton when data is loading", async () => {
    (useBlogArticle as ReturnType<typeof vi.fn>).mockReturnValue({
      data: undefined,
      isLoading: true,
      isSuccess: false,
      isError: false,
    });

    await renderBlogPost("test-article");
    // Skeleton elements should render (no article title visible)
    expect(screen.queryByText("Managing Arthritis Pain")).not.toBeInTheDocument();
    expect(screen.getByTestId("header")).toBeInTheDocument();
  });

  it("shows the noindex 404 experience for a missing article", async () => {
    (useBlogArticle as ReturnType<typeof vi.fn>).mockReturnValue({
      data: null,
      isLoading: false,
      isSuccess: true,
      isError: false,
    });

    await renderBlogPost("nonexistent");
    expect(
      screen.getByRole("heading", { level: 1, name: /could not find that page/i }),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Article library" })).toBeInTheDocument();
  });

  it("renders article title, author, and reviewer", async () => {
    (useBlogArticle as ReturnType<typeof vi.fn>).mockReturnValue({
      data: mockArticle,
      isLoading: false,
      isSuccess: true,
      isError: false,
    });

    await renderBlogPost("test-article");
    expect(screen.getByRole("heading", { level: 1, name: "Managing Arthritis Pain" })).toBeInTheDocument();
    expect(screen.getByText("Dr. Sarah Johnson")).toBeInTheDocument();
    expect(screen.getByText("MSc Physiotherapy")).toBeInTheDocument();
    // "Reviewed by ..." legitimately renders twice: an on-screen badge, and a
    // .print-only citation block (CSS-hidden on screen, jsdom doesn't apply
    // @media print so both are queryable here) — assert at least one match.
    expect(screen.getAllByText(/Reviewed by Maxwell/).length).toBeGreaterThan(0);
  });

  it("keeps the approved Sjögren’s fatigue lead separate from the search description", async () => {
    (useBlogArticle as ReturnType<typeof vi.fn>).mockReturnValue({
      data: sjogrensFatigue,
      isLoading: false,
      isSuccess: true,
      isError: false,
    });

    await renderBlogPost(sjogrensFatigue.slug);
    const lead = screen.getByRole("heading", { level: 1, name: sjogrensFatigue.title }).nextElementSibling;
    expect(lead?.textContent).toBe(sjogrensFatigue.excerpt);
    expect(lead?.textContent).not.toBe(sjogrensFatigue.meta_description);
    await waitFor(() => expect(document.querySelector('meta[name="description"]'))
      .toHaveAttribute("content", sjogrensFatigue.meta_description));
  });

  it("renders publish date in en-GB format", async () => {
    (useBlogArticle as ReturnType<typeof vi.fn>).mockReturnValue({
      data: mockArticle,
      isLoading: false,
      isSuccess: true,
      isError: false,
    });

    await renderBlogPost("test-article");
    expect(screen.getAllByText("15 June 2025").length).toBeGreaterThan(0);
  });

  it("does not display visitor or view counts (no fake engagement metrics)", async () => {
    (useBlogArticle as ReturnType<typeof vi.fn>).mockReturnValue({
      data: mockArticle,
      isLoading: false,
      isSuccess: true,
      isError: false,
    });

    await renderBlogPost("test-article");
    // Listing/post UI refuses fabricated or orphan view metrics.
    expect(screen.queryByText("42")).not.toBeInTheDocument();
    expect(screen.queryByText(/views/i)).not.toBeInTheDocument();
    // Bookmark toggle is available (localStorage, keyed by slug).
    expect(screen.getAllByRole("button", { name: /bookmark/i }).length).toBeGreaterThan(0);
  });

  it("renders breadcrumb navigation", async () => {
    (useBlogArticle as ReturnType<typeof vi.fn>).mockReturnValue({
      data: mockArticle,
      isLoading: false,
      isSuccess: true,
      isError: false,
    });

    await renderBlogPost("test-article");
    expect(screen.getByText("Home")).toBeInTheDocument();
    expect(screen.getAllByText("Guides")[0]).toBeInTheDocument();
  });

  it("provides an article PDF download button on every blog article", async () => {
    (useBlogArticle as ReturnType<typeof vi.fn>).mockReturnValue({
      data: mockArticle,
      isLoading: false,
      isSuccess: true,
      isError: false,
    });

    await renderBlogPost("test-article");
    expect(screen.getByRole("button", { name: /download article pdf/i })).toBeInTheDocument();
  });

  it("renders related articles and comments sections", async () => {
    (useBlogArticle as ReturnType<typeof vi.fn>).mockReturnValue({
      data: mockArticle,
      isLoading: false,
      isSuccess: true,
      isError: false,
    });

    await renderBlogPost("test-article");
    expect(screen.getAllByTestId("share").length).toBeGreaterThan(0);
    await waitFor(() => {
      expect(screen.getByTestId("related")).toBeInTheDocument();
      expect(screen.getByTestId("comments")).toBeInTheDocument();
      expect(screen.getByTestId("helpfulness")).toBeInTheDocument();
    });
  });

  it("uses default author when article has no author", async () => {
    const noAuthor = { ...mockArticle, author: null, author_credentials: null };
    (useBlogArticle as ReturnType<typeof vi.fn>).mockReturnValue({
      data: noAuthor,
      isLoading: false,
      isSuccess: true,
      isError: false,
    });

    await renderBlogPost("test-article");
    expect(screen.getByText("Living With Arthritis Editorial Team")).toBeInTheDocument();
    expect(screen.getByText("Editorial content")).toBeInTheDocument();
  });

  it("keeps hooks above early returns when loading then 404ing", async () => {
    (useBlogArticle as ReturnType<typeof vi.fn>).mockReturnValue({
      data: undefined,
      isLoading: true,
      isSuccess: false,
      isError: false,
    });
    const first = await renderBlogPost("missing-article");
    expect(screen.queryByText("Managing Arthritis Pain")).not.toBeInTheDocument();

    (useBlogArticle as ReturnType<typeof vi.fn>).mockReturnValue({
      data: null,
      isLoading: false,
      isSuccess: true,
      isError: false,
    });
    first.unmount();
    await renderBlogPost("missing-article");
    expect(
      screen.getByRole("heading", { level: 1, name: /could not find that page/i }),
    ).toBeInTheDocument();
  });

  it("does not claim an unverified generic review or generic citations", async () => {
    (useBlogArticle as ReturnType<typeof vi.fn>).mockReturnValue({
      data: {
        ...mockArticle,
        reviewed_by: "Clinical Advisory Panel",
        reviewer_credentials: "Physiotherapy input",
        citations: null,
      },
      isLoading: false,
      isSuccess: true,
      isError: false,
    });

    await renderBlogPost("test-article");
    expect(screen.queryByText(/Reviewed by Clinical Advisory Panel/)).not.toBeInTheDocument();
    expect(
      screen.queryByRole("heading", { name: "Sources & References" }),
    ).not.toBeInTheDocument();

    const readSchemas = () =>
      Array.from(
        // react-helmet-async 3 on React 19 renders JSON-LD inline (not hoisted
        // to <head>); Google reads it from either, so search the whole document.
        document.querySelectorAll<HTMLScriptElement>(
          'script[type="application/ld+json"]',
        ),
      ).map((script) => JSON.parse(script.textContent || "{}"));
    const articleSchema = await waitFor(() => {
      const schema = readSchemas().find(
        (candidate) => candidate["@type"] === "Article",
      );
      expect(schema).toBeDefined();
      return schema;
    });
    expect(articleSchema["@id"]).toBe(
      "https://livingwitharthritis.org.uk/blog/test-article#article",
    );
    expect(articleSchema.reviewedBy).toBeUndefined();
    expect(articleSchema.citation).toBeUndefined();
    expect(
      readSchemas().some((schema) => schema["@type"] === "FAQPage"),
    ).toBe(false);
  });
});
