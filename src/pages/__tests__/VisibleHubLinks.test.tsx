import { afterEach, describe, expect, it } from "vitest";
import { cleanup, render, screen, within } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import ExerciseHub from "../ExerciseHub";
import CityArthritisPage from "../CityArthritisPage";
import {
  conditions,
  jointLabel,
  jointSlugs,
} from "@/data/exerciseConditionRecommendations";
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
  it("links every joint × condition exercise guide from /exercises, grouped by joint", () => {
    renderExerciseHub();
    const section = screen
      .getByRole("heading", { name: "Exercises by joint and condition" })
      .closest("section");
    if (!section) throw new Error("Missing exercises-by-joint section");

    const expected = jointSlugs.flatMap((joint) =>
      conditions.map((condition) => `/exercises/${joint}/for/${condition.slug}`),
    );
    expect(expected).toHaveLength(96);

    const links = within(section).getAllByRole("link");
    expect(links.map((link) => link.getAttribute("href")).sort()).toEqual(
      [...expected].sort(),
    );

    // Grouped behind one disclosure per joint, not a single 96-link list.
    const groups = section.querySelectorAll("details");
    expect(groups).toHaveLength(jointSlugs.length);
    groups.forEach((group, index) => {
      const joint = jointSlugs[index];
      expect(group.querySelector("summary")?.textContent).toContain(
        `${jointLabel[joint]} exercises by condition (${conditions.length} guides)`,
      );
      const groupLinks = within(group as HTMLElement).getAllByRole("link");
      expect(groupLinks).toHaveLength(conditions.length);
      for (const link of groupLinks) {
        expect(link.getAttribute("href")).toMatch(
          new RegExp(`^/exercises/${joint}/for/`),
        );
        expect(link.textContent?.trim()).toMatch(
          new RegExp(`^${jointLabel[joint]} exercises for .+`),
        );
      }
    });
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
