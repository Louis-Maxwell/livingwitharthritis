import { afterEach, describe, expect, it } from "vitest";
import { cleanup, render, waitFor } from "@testing-library/react";
import { Helmet, HelmetProvider } from "react-helmet-async";
import { MemoryRouter } from "react-router-dom";
import SeoDefaults from "../SeoDefaults";
import SeoHead from "../SeoHead";

afterEach(() => { cleanup(); document.head.innerHTML = ""; });

function mount(page: React.ReactNode, entry = "/about") {
  return render(<MemoryRouter initialEntries={[entry]}><HelmetProvider>
    <SeoDefaults />{page}
  </HelmetProvider></MemoryRouter>);
}

describe("Hreflang", () => {
  it("emits the generic English cluster on a monolingual page", async () => {
    mount(<></>);
    await waitFor(() => {
      const links = [...document.head.querySelectorAll("link[hreflang]")];
      expect(links.map((l) => l.getAttribute("hreflang"))).toEqual(
        ["en", "en-GB", "x-default"],
      );
      expect(links.map((l) => l.getAttribute("href"))).toEqual([
        "https://livingwitharthritis.org.uk/about",
        "https://livingwitharthritis.org.uk/about",
        "https://livingwitharthritis.org.uk/about",
      ]);
    });
  });

  it("emits the full UK/US/CA/AU/IN cluster on a universal clinical page", async () => {
    mount(<></>, "/conditions/rheumatoid-arthritis");
    await waitFor(() => {
      const links = [...document.head.querySelectorAll("link[hreflang]")];
      expect(links.map((l) => l.getAttribute("hreflang"))).toEqual(
        ["en-GB", "en-US", "en-CA", "en-AU", "en-IN", "x-default"],
      );
      expect(new Set(links.map((l) => l.getAttribute("href")))).toEqual(
        new Set(["https://livingwitharthritis.org.uk/conditions/rheumatoid-arthritis"]),
      );
    });
  });

  it("emits language cluster plus regional English variants on a translated universal page", async () => {
    mount(<></>, "/conditions/osteoarthritis");
    await waitFor(() => {
      const links = [...document.head.querySelectorAll("link[hreflang]")];
      expect(links.map((l) => l.getAttribute("hreflang"))).toEqual(
        ["en-GB", "es", "fr", "de", "pt", "x-default", "en-US", "en-CA", "en-AU", "en-IN"],
      );
    });
  });

  it("emits the full language cluster on a translated route", async () => {
    mount(<></>, "/de/conditions/osteoarthritis");
    await waitFor(() => {
      const links = [...document.head.querySelectorAll("link[hreflang]")];
      expect(links.map((l) => l.getAttribute("hreflang"))).toEqual(
        ["en-GB", "es", "fr", "de", "pt", "x-default", "en-US", "en-CA", "en-AU", "en-IN"],
      );
      expect(links.map((l) => l.getAttribute("href"))).toEqual([
        "https://livingwitharthritis.org.uk/conditions/osteoarthritis",
        "https://livingwitharthritis.org.uk/es/conditions/osteoarthritis",
        "https://livingwitharthritis.org.uk/fr/conditions/osteoarthritis",
        "https://livingwitharthritis.org.uk/de/conditions/osteoarthritis",
        "https://livingwitharthritis.org.uk/pt/conditions/osteoarthritis",
        "https://livingwitharthritis.org.uk/conditions/osteoarthritis",
        "https://livingwitharthritis.org.uk/conditions/osteoarthritis",
        "https://livingwitharthritis.org.uk/conditions/osteoarthritis",
        "https://livingwitharthritis.org.uk/conditions/osteoarthritis",
        "https://livingwitharthritis.org.uk/conditions/osteoarthritis",
      ]);
    });
  });
});

describe("Social image metadata", () => {
  it("removes a stale secure image when a raw Helmet page changes the image", async () => {
    document.head.innerHTML = '<meta property="og:image" content="https://example.com/home.png"><meta property="og:image:secure_url" content="https://example.com/home.png">';
    mount(<Helmet><meta property="og:image" content="https://example.com/article.png" /></Helmet>);
    await waitFor(() => {
      expect(document.head.querySelector('meta[property="og:image"]')?.getAttribute("content")).toBe("https://example.com/article.png");
      expect(document.head.querySelector('meta[property="og:image:secure_url"]')).toBeNull();
    });
  });

  it("emits matching image URLs and one canonical for shared SEO pages", async () => {
    document.head.innerHTML = '<meta property="og:image:secure_url" content="https://example.com/home.png">';
    mount(<SeoHead title="About the charity" description="Meet the charity" path="/about" image="/og/about.png" />);
    await waitFor(() => {
      const image = document.head.querySelector('meta[property="og:image"]')?.getAttribute("content");
      const secure = document.head.querySelectorAll('meta[property="og:image:secure_url"]');
      expect(secure).toHaveLength(1);
      expect(secure[0].getAttribute("content")).toBe(image);
      expect(document.head.querySelectorAll('link[rel="canonical"]')).toHaveLength(1);
    });
  });
});
