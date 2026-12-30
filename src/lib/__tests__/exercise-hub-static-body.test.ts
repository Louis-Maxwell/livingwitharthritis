import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { createRequire } from "node:module";

// scripts/lib/approved-hubs.mjs is plain JavaScript with no type declaration,
// so it is required with an explicit shape rather than imported statically.
type HubHead = { bodyHtml?: string; noindex?: boolean };
const { APPROVED_HUB_HEADS, preferRenderedBody } = createRequire(import.meta.url)(
  "../../../scripts/lib/approved-hubs.mjs",
) as {
  APPROVED_HUB_HEADS: Record<string, HubHead>;
  preferRenderedBody: (
    route: string,
    data: HubHead,
    renderedBodies: Record<string, unknown>,
    routes: Set<string>,
  ) => HubHead;
};

/**
 * 30 Dec 2026: the /exercises hub page renders two blocks that the approved
 * hub JSON does not carry (the joint/condition matrix summary and the merged
 * back-condition notes). Its static first response must match the page, so the
 * captured snapshot is preferred for that route; these assertions fail if the
 * snapshot loses either block or the preference is dropped.
 */
function bodyFor(route: string): string {
  const files = ["scripts/data/rendered-bodies.overrides.json", "scripts/data/rendered-bodies.json"];
  for (const file of files) {
    const data = JSON.parse(readFileSync(resolve(process.cwd(), file), "utf8")) as Record<string, unknown>;
    const value = data[route];
    if (typeof value === "string") return value;
    if (value && typeof value === "object" && typeof (value as { bodyHtml?: string }).bodyHtml === "string") {
      return (value as { bodyHtml: string }).bodyHtml;
    }
  }
  return "";
}

describe("/exercises hub static body", () => {
  it("carries the joint and condition matrix section", () => {
    expect(bodyFor("/exercises")).toContain("Exercises by joint and condition");
  });

  it("carries the merged back-condition notes and their before-you-start line", () => {
    const body = bodyFor("/exercises");
    expect(body).toContain("Back exercises when you have another condition");
    expect(body).toContain("Before you start");
  });

  it("replaces the approved-JSON body with the rendered one on the hub path", () => {
    const snapshot = '<h2>Exercises by joint and condition</h2><h2>Back exercises when you have another condition</h2><p>Before you start</p>';
    const routes = new Set(["/exercises"]);
    const out = preferRenderedBody("/exercises", APPROVED_HUB_HEADS["/exercises"], { "/exercises": snapshot }, routes);
    expect(out.bodyHtml).toBe(snapshot);
    // Routes outside the list keep the approved body.
    const untouched = preferRenderedBody("/other-hub", APPROVED_HUB_HEADS["/exercises"], { "/other-hub": snapshot }, routes);
    expect(untouched.bodyHtml).not.toBe(snapshot);
  });

  it("is the body the static pipeline prefers for that route", () => {
    const script = readFileSync(resolve(process.cwd(), "scripts/inject-canonicals.mjs"), "utf8");
    expect(script).toContain('PREFER_SNAPSHOT_BODY = new Set(["/exercises"])');
    expect(script).toContain("const preferSnapshot = PREFER_SNAPSHOT_BODY.has(route);");
    // Hub routes take a separate path through headDataForRaw; it must use the
    // same preference, otherwise the hub keeps the approved-JSON body.
    expect(script).toContain("withHubRenderedBody(route, APPROVED_HUB_HEADS[route])");
  });
});
