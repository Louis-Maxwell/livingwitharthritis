import { render, fireEvent, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import BlogCard from "../BlogCard";

const post = {
  slug: "no-such-guide-for-test",
  title: "A test guide",
  excerpt: "Short excerpt.",
  date: "2026-01-01",
  category: "Guides",
};

describe("BlogCard logo badge", () => {
  it.each(["default", "lead", "compact"] as const)(
    "renders a decorative fixed-size badge in the %s variant",
    (variant) => {
      render(
        <MemoryRouter>
          <BlogCard post={post} variant={variant} />
        </MemoryRouter>,
      );
      const badge = screen.getByTestId("blogcard-logo-badge");
      expect(badge.getAttribute("src")).toBe(
        "/brand/lwa-blog-rectangular-logo.svg",
      );
      expect(badge.getAttribute("alt")).toBe("Living With Arthritis");
      expect(badge.getAttribute("aria-hidden")).toBe("true");
      if (variant === "compact") {
        expect(badge.className).toContain("w-[56px]");
        expect(badge.className).toContain("h-[20px]");
      } else {
        expect(badge.className).toContain("w-[80px]");
        expect(badge.className).toContain("h-[29px]");
      }
      expect(badge.className).not.toContain("w-full");
    },
  );

  it("hides itself on error instead of showing a broken box", () => {
    render(
      <MemoryRouter>
        <BlogCard post={post} />
      </MemoryRouter>,
    );
    const badge = screen.getByTestId("blogcard-logo-badge") as HTMLImageElement;
    fireEvent.error(badge);
    expect(badge.style.display).toBe("none");
  });

  it("keeps the card link accessible name free of logo noise", () => {
    render(
      <MemoryRouter>
        <BlogCard post={post} />
      </MemoryRouter>,
    );
    // The card link and the "Listen to A test guide" audio link both match
    // /A test guide/; select the card link by its exact href.
    const links = screen.getAllByRole("link", { name: /A test guide/ });
    const link = links.find(
      (a) => a.getAttribute("href") === "/blog/no-such-guide-for-test",
    );
    expect(link).toBeDefined();
    expect(link?.getAttribute("aria-label")).toBeNull();
    expect(link?.textContent?.toLowerCase()).not.toContain("logo");
  });
});
