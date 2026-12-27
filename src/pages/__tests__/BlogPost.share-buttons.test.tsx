import { beforeAll, describe, expect, it, vi } from "vitest";
import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { HelmetProvider } from "react-helmet-async";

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
  author: "Louis Maxwell",
  author_credentials: "Band 8 Advanced Physiotherapy Practitioner, HCPC PH128483",
  reviewed_by: "Maxwell",
  reviewer_credentials: "Band 8 Advanced Physiotherapy Practitioner, HCPC PH128483, CSP Member",
  is_published: true,
  display_order: 1,
};

vi.mock("@/hooks/useBlogArticle", () => ({ useBlogArticle: vi.fn() }));
vi.mock("@/hooks/useBlogArticles", () => ({
  useBlogArticle: vi.fn(),
  useRelatedArticles: vi.fn(() => ({ data: [] })),
  useNextArticle: vi.fn(() => ({ data: null })),
}));
vi.mock("@/hooks/useBlogViews", () => ({
  useBlogViews: vi.fn(() => 42),
}));
vi.mock("@/components/Header", () => ({ default: () => <div data-testid="header" /> }));
vi.mock("@/components/Footer", () => ({ default: () => <div data-testid="footer" /> }));
vi.mock("@/components/BlogComments", () => ({ default: () => <div data-testid="comments" /> }));
vi.mock("@/components/BlogHelpfulness", () => ({ default: () => <div data-testid="helpfulness" /> }));
vi.mock("@/components/RelatedArticles", () => ({ default: () => <div data-testid="related" /> }));
vi.mock("@/components/ContinueReadingBar", () => ({ default: () => null }));
vi.mock("@/components/article/InlineRelatedStrip", () => ({ default: () => null }));
vi.mock("@/components/article/MidArticleNextSteps", () => ({ default: () => null }));
vi.mock("@/components/article/EndNextArticleCard", () => ({ default: () => null }));
vi.mock("@/components/HealthToolsCTA", () => ({ default: () => null }));
vi.mock("@/components/article/ArticleVoiceover", () => ({ default: () => null }));
vi.mock("@/components/TableOfContents", () => ({
  default: () => null,
  addHeadingIds: (html: string) => html,
}));
vi.mock("sonner", () => ({
  toast: { success: vi.fn(), error: vi.fn() },
}));

import { useBlogArticle } from "@/hooks/useBlogArticle";
import { loadMarkdownParser } from "@/lib/markdownParser";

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

let BlogPostPage: React.ComponentType;
beforeAll(async () => {
  const mod = await import("../BlogPost");
  BlogPostPage = mod.default;
});

const HEADER_ID = "share-url-header-test-article";
const MOBILE_ID = "share-url-header-mobile-test-article";
const FOOTER_ID = "share-url-footer-test-article";
const SHARE_IDS = [HEADER_ID, MOBILE_ID, FOOTER_ID];
const EXPECTED_URL = "https://livingwitharthritis.org.uk/blog/test-article";

function shareBlocks() {
  return screen.getAllByRole("region", { name: /^(Share this article|Quick share)$/ });
}

describe("BlogPost SocialShareButtons regression", () => {
  beforeEach(() => {
    (useBlogArticle as ReturnType<typeof vi.fn>).mockReturnValue({
      data: mockArticle,
      isLoading: false,
      isSuccess: true,
      isError: false,
    });
  });

  it("places one decorative rectangular badge in the article masthead before its title", async () => {
    await renderBlogPost("test-article");
    const masthead = document.querySelector("main article > header");
    const badge = masthead?.querySelector("img[data-blog-brand-badge]");
    const title = masthead?.querySelector("h1");
    expect(document.querySelectorAll("[data-blog-brand-badge]")).toHaveLength(1);
    expect(badge).toHaveAttribute("src", "/brand/lwa-blog-rectangular-logo.svg");
    expect(badge).toHaveAttribute("alt", "Living With Arthritis");
    expect(badge?.compareDocumentPosition(title!)).toBe(Node.DOCUMENT_POSITION_FOLLOWING);
  });

  it("renders SocialShareButtons three times with unique input ids for header, mobile and footer", async () => {
    await renderBlogPost("test-article");

    const blocks = shareBlocks();
    expect(blocks).toHaveLength(3);

    for (const id of SHARE_IDS) {
      const input = document.getElementById(id);
      expect(input).toBeInstanceOf(HTMLInputElement);
      expect(input).toHaveValue(EXPECTED_URL);
    }

    const ids = [...document.querySelectorAll<HTMLInputElement>('input[id^="share-url-"]')].map(
      (el) => el.id,
    );
    expect(ids).toEqual(SHARE_IDS);
    expect(new Set(ids).size).toBe(3);
  });

  it("points each Copy link label htmlFor at the matching share URL input", async () => {
    await renderBlogPost("test-article");

    for (const id of SHARE_IDS) {
      const label = document.querySelector<HTMLLabelElement>(`label[for="${id}"]`);
      expect(label, `missing Copy link label for ${id}`).not.toBeNull();
      expect(label).toHaveTextContent("Copy link");
      const input = document.getElementById(id);
      expect(input).toBeInstanceOf(HTMLInputElement);
      expect(label!.htmlFor).toBe(id);
      expect(label!.htmlFor).toBe(input!.id);
    }
  });

  it("keeps share buttons and copy inputs keyboard-navigable with aria-labels in both locations", async () => {
    await renderBlogPost("test-article");
    const blocks = shareBlocks();
    expect(blocks).toHaveLength(3);

    const copyButtons = screen.getAllByRole("button", { name: "Copy link" });
    expect(copyButtons).toHaveLength(3);

    blocks.forEach((block) => {
      const input = within(block).getByRole("textbox", { name: "Article URL" });
      expect(SHARE_IDS).toContain(input.getAttribute("id"));
      expect(input).not.toHaveAttribute("tabindex", "-1");
      expect(input).not.toBeDisabled();
      input.focus();
      expect(input).toHaveFocus();

      const copy = within(block).getByRole("button", { name: "Copy link" });
      expect(copy).toHaveAttribute("aria-label", "Copy link");
      expect(copy).not.toHaveAttribute("tabindex", "-1");
      expect(copy).not.toBeDisabled();
      copy.focus();
      expect(copy).toHaveFocus();

      for (const network of ["X", "Bluesky", "Facebook", "WhatsApp", "Pinterest", "LinkedIn", "Email"]) {
        const share = within(block).getByRole("link", { name: `Share on ${network}` });
        expect(share).toHaveAttribute("aria-label", `Share on ${network}`);
        expect(share).not.toHaveAttribute("tabindex", "-1");
        share.focus();
        expect(share).toHaveFocus();
      }
    });
  });

  it("selects the matching input for manual copy when clipboard write fails on both instances", async () => {
    const writeText = vi.fn().mockRejectedValue(new Error("clipboard denied"));
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText },
    });

    await renderBlogPost("test-article");
    const copyButtons = screen.getAllByRole("button", { name: "Copy link" });
    expect(copyButtons).toHaveLength(3);

    for (const [index, id] of SHARE_IDS.entries()) {
      await act(async () => { fireEvent.click(copyButtons[index]); });
      await vi.waitFor(() => {
        expect(writeText).toHaveBeenCalledWith(EXPECTED_URL);
      });
      const input = document.getElementById(id) as HTMLInputElement;
      expect(input).toHaveFocus();
      expect(input.selectionStart).toBe(0);
      expect(input.selectionEnd).toBe(input.value.length);
    }
  });

  it("shows Copied success state with aria-live after a successful Copy link", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText },
    });

    await renderBlogPost("test-article");
    const copyButtons = screen.getAllByRole("button", { name: "Copy link" });
    expect(copyButtons).toHaveLength(3);

    await act(async () => { fireEvent.click(copyButtons[0]); });
    await vi.waitFor(() => {
      expect(writeText).toHaveBeenCalledWith(EXPECTED_URL);
    });

    await vi.waitFor(() => {
      expect(screen.getAllByRole("button", { name: "Copied" }).length).toBeGreaterThanOrEqual(1);
    });

    const live = document.querySelectorAll('[aria-live="polite"]');
    const liveTexts = [...live].map((el) => el.textContent?.trim()).filter(Boolean);
    expect(liveTexts.some((t) => t === "Copied")).toBe(true);
  });
});
