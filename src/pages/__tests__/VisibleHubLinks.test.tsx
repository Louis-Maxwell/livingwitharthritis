import { afterEach, describe, expect, it } from "vitest";
import { cleanup, render, screen, within } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import ExerciseHub from "../ExerciseHub";
import CityArthritisPage from "../CityArthritisPage";
import { serviceLabel, services } from "@/data/city-services";

afterEach(cleanup);

function renderExerciseHub() {
  render(
    <HelmetProvider>
      <MemoryRouter initialEntries={["/exercises"]}>
        <ExerciseHub />
      </MemoryRouter>
    </HelmetProvider>,
  );
}

function renderCityHub(slug: string) {
  render(
    <HelmetProvider>
      <MemoryRouter initialEntries={[`/arthritis-support/${slug}`]}>
        <Routes>
          <Route path="/arthritis-support/:city" element={<CityArthritisPage />} />
        </Routes>
      </MemoryRouter>
    </HelmetProvider>,
  );
}

describe("visible hub link parity", () => {
  it("points /exercises at each joint's keeper instead of 96 near-duplicate URLs", () => {
    renderExerciseHub();
    const section = screen
      .getByRole("heading", { name: "Exercises by joint and condition" })
      .closest("section");
    if (!section) throw new Error("Missing exercises-by-joint section");

    // 30 Dec 2026: the 92 unindexed /exercises/<joint>/for/<condition> pages
    // were merged into their joint keeper, so the hub links five keepers plus
    // the four combinations Google indexes, and no merged combination.
    const links = within(section).getAllByRole("link");
    const hrefs = links.map((link) => link.getAttribute("href") ?? "");
    for (const keeper of [
      "/guides/knee-exercises-for-osteoarthritis",
      "/conditions/hip-arthritis",
      "/conditions/shoulder-arthritis",
      "/conditions/hand-arthritis",
      "/exercises/ankle-arthritis-exercises",
    ]) {
      expect(hrefs).toContain(keeper);
    }
    const combos = hrefs.filter((href) => /^\/exercises\/[^/]+\/for\//.test(href));
    expect(combos.sort()).toEqual([
      "/exercises/hip/for/polymyalgia-rheumatica",
      "/exercises/knee/for/ankylosing-spondylitis",
      "/exercises/knee/for/osteoarthritis",
      "/exercises/knee/for/rheumatoid-arthritis",
    ]);
  }, 20000);

  it("renders the four merged service sections on a service city's hub", () => {
    renderCityHub("london");
    const section = screen
      .getByRole("heading", { name: "Arthritis services and support in London" })
      .closest("section");
    if (!section) throw new Error("Missing city services section");

    // 29 Dec 2026: the /uk/<city>/<service> pages were merged into the hub,
    // so each service renders its own heading here and links the national
    // guide instead of a city×service URL.
    for (const service of services) {
      expect(
        within(section).getByRole("heading", {
          name: `${serviceLabel[service]} in London`,
        }),
      ).toBeTruthy();
    }
    const links = within(section).getAllByRole("link");
    expect(links.some((link) => link.getAttribute("href")?.startsWith("/uk/"))).toBe(false);
    expect(links.map((link) => link.getAttribute("href"))).toContain("/exercises");
    expect(links.map((link) => link.getAttribute("href"))).toContain("/guides/diet");
  }, 20000);

  it("shows no city service section for a city without service pages", () => {
    renderCityHub("york");
    expect(
      screen.queryByRole("heading", { name: /Arthritis services and support in/ }),
    ).toBeNull();
    const ukLinks = screen
      .getAllByRole("link")
      .filter((link) => link.getAttribute("href")?.startsWith("/uk/york/"));
    expect(ukLinks).toHaveLength(0);
  }, 20000);
});
