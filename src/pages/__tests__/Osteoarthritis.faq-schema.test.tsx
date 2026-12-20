import { describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import { HelmetProvider } from "react-helmet-async";
import { MemoryRouter } from "react-router-dom";
import RouteFocus from "@/components/RouteFocus";
import { OSTEOARTHRITIS_FAQS } from "@/data/osteoarthritisFaqs";
import Osteoarthritis from "../conditions/Osteoarthritis";

vi.mock("@/components/Header", () => ({ default: () => null }));
vi.mock("@/components/Footer", () => ({ default: () => null }));

const route = "/conditions/osteoarthritis";
const faqEntities = OSTEOARTHRITIS_FAQS.map(({ q, a }) => ({
  "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a },
}));

describe("osteoarthritis FAQ schema", () => {
  it("keeps the single visible FAQ set after React replaces the static route script", async () => {
    const staticFaq = document.createElement("script");
    staticFaq.type = "application/ld+json";
    staticFaq.setAttribute("data-static-route-schema", "");
    staticFaq.textContent = JSON.stringify({ "@type": "FAQPage", mainEntity: faqEntities });
    document.head.appendChild(staticFaq);
    const { unmount } = render(<HelmetProvider><MemoryRouter initialEntries={[route]}>
      <RouteFocus /><Osteoarthritis />
    </MemoryRouter></HelmetProvider>);
    try {
      const approvedFaq = OSTEOARTHRITIS_FAQS.find(({ q }) => q === "When should I see a GP?")!;
      const section = screen.getByText(approvedFaq.q).closest("details")!;
      expect(section).toHaveTextContent(approvedFaq.a);
      expect(staticFaq.isConnected).toBe(false);
      await waitFor(() => {
        const schemas = Array.from(document.querySelectorAll('script[type="application/ld+json"]'))
          .map((s) => JSON.parse(s.textContent || "{}"))
          .filter((node) => node["@type"] === "FAQPage");
        expect(schemas).toHaveLength(1);
        expect(schemas[0].mainEntity).toEqual(faqEntities);
      });
    } finally {
      unmount();
      staticFaq.remove();
    }
  });
});
