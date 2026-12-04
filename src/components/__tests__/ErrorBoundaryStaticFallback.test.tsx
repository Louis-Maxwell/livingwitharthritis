import { describe, expect, it, vi, beforeEach } from "vitest";
import { render, screen, within } from "@testing-library/react";
import ErrorBoundary from "@/components/ErrorBoundary";
import { captureStaticFallback } from "@/lib/staticFallback";

vi.mock("@/lib/errorReporting", () => ({ reportError: vi.fn() }));
vi.mock("@/lib/chunkRecovery", async (orig) => ({
  ...(await orig<typeof import("@/lib/chunkRecovery")>()),
  reloadOnce: vi.fn(() => false),
}));

function Boom({ message }: { message: string }): JSX.Element {
  throw new Error(message);
}

describe("ErrorBoundary static article fallback", () => {
  beforeEach(() => {
    document.body.innerHTML = "";
    vi.spyOn(console, "error").mockImplementation(() => {});
  });

  it("shows the shipped article text when a lazy chunk fails on the captured path", () => {
    const text = "A meniscus is cartilage in the knee. ".repeat(10);
    document.body.innerHTML = `<div id="seo-fallback"><main><article><h1>Meniscus</h1><p>${text}</p></article></main></div>`;
    captureStaticFallback();
    render(
      <ErrorBoundary>
        <Boom message="Failed to fetch dynamically imported module: /assets/X.js" />
      </ErrorBoundary>,
    );
    expect(screen.getByTestId("static-article-fallback")).toBeTruthy();
    expect(within(screen.getByTestId("static-article-fallback")).getByText("Meniscus")).toBeTruthy();
    expect(screen.queryByText("Something went wrong")).toBeNull();
  });

  it("shows the shipped article text on chunk errors even when a custom fallback prop is set", () => {
    const text = "A meniscus is cartilage in the knee. ".repeat(10);
    document.body.innerHTML = `<div id="seo-fallback"><main><article><h1>Meniscus</h1><p>${text}</p></article></main></div>`;
    captureStaticFallback();
    render(
      <ErrorBoundary fallback={<div>custom crash screen</div>}>
        <Boom message="Failed to fetch dynamically imported module: /assets/toaster.js" />
      </ErrorBoundary>,
    );
    expect(screen.getByTestId("static-article-fallback")).toBeTruthy();
    expect(screen.queryByText("custom crash screen")).toBeNull();
  });

  it("keeps the custom fallback for non-chunk errors", () => {
    document.body.innerHTML = `<div id="seo-fallback"><main>${"<p>text text text</p>".repeat(30)}</main></div>`;
    captureStaticFallback();
    render(
      <ErrorBoundary fallback={<div>custom crash screen</div>}>
        <Boom message="Cannot read properties of undefined" />
      </ErrorBoundary>,
    );
    expect(screen.getByText("custom crash screen")).toBeTruthy();
  });

  it("keeps the normal error card for non-chunk errors", () => {
    document.body.innerHTML = `<div id="seo-fallback"><main>${"<p>text text text</p>".repeat(30)}</main></div>`;
    captureStaticFallback();
    render(
      <ErrorBoundary>
        <Boom message="Cannot read properties of undefined" />
      </ErrorBoundary>,
    );
    expect(screen.getByText("Something went wrong")).toBeTruthy();
  });
});
