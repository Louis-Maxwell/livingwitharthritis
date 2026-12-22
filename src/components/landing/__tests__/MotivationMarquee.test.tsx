import { fireEvent, render, screen } from "@testing-library/react";
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import MotivationMarquee from "../MotivationMarquee";

const css = readFileSync("src/index.css", "utf8");

describe("encouragement banner", () => {
  it("shows the exact sentence with one accessible copy and an operable pause", () => {
    const { container } = render(<MotivationMarquee />);
    expect(screen.getByRole("region", { name: "A little encouragement" })).toBeInTheDocument();
    expect(container.querySelector(".motivation-marquee__text")?.textContent).toBe("Free arthritis guides, exercises and support from Living With Arthritis");
    const track = container.querySelector(".motivation-marquee__track");
    expect(track?.querySelectorAll("p:not([aria-hidden])")).toHaveLength(1);
    expect(track?.querySelectorAll('p[aria-hidden="true"]')).toHaveLength(1);
    fireEvent.click(screen.getByRole("button", { name: "Pause scrolling message" }));
    expect(track).toHaveAttribute("data-paused", "true");
    fireEvent.click(screen.getByRole("button", { name: "Resume scrolling message" }));
    expect(track).toHaveAttribute("data-paused", "false");
  });

  it("places the ribbon directly after the hero, before the trust strip", () => {
    const page = readFileSync("src/pages/Index.tsx", "utf8");
    expect(page).toMatch(/<OAHero \/>\s*<MotivationMarquee \/>/);
    expect(page.indexOf("<MotivationMarquee />")).toBeLessThan(page.indexOf("<HomeTrustStrip />"));
  });

  it("uses large text, a dark solid background, and respects reduced motion", () => {
    const start = css.indexOf("/* Encouragement banner:");
    const block = css.slice(start, css.indexOf("/* Accessibility and interaction-performance baseline.", start));
    expect(block).toContain("background: #8a2c04");
    expect(block).toContain("font-size: 1.375rem");
    expect(block).toContain("font-size: 2rem");
    expect(block).toContain("font-weight: 800");
    expect(block).toContain("@media (prefers-reduced-motion: reduce)");
    expect(block).toContain("animation: none");
    expect(block).toContain("translateX(-100%)");
    expect(block).toContain("min-height: 44px");
  });
});
