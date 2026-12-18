import { render, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";
import BlogCard from "../BlogCard";
import { GUIDE_IMAGE_FALLBACK } from "@/lib/coverFallback";

describe("BlogCard cover fallback", () => {
  it("falls back to the guide image on a failed cover load without console errors", () => {
    const errors = vi.spyOn(console, "error").mockImplementation(() => {});
    const { container } = render(
      <MemoryRouter>
        <BlogCard post={{ slug: "no-such-guide-for-test", title: "A test guide", excerpt: "Short excerpt.", date: "2026-01-01", category: "Guides" }} />
      </MemoryRouter>,
    );
    const img = container.querySelector('img[alt="A test guide"]') as HTMLImageElement;
    expect(img).toBeTruthy();
    fireEvent.error(img);
    expect(img.getAttribute("src")).toBe(GUIDE_IMAGE_FALLBACK);
    expect(errors).not.toHaveBeenCalled();
    errors.mockRestore();
  });
});
