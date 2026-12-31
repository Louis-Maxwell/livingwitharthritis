import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

// scripts/data/rendered-bodies.json is baked into the no-JS HTML by
// inject-canonicals.mjs, so a stale snapshot keeps serving text the page no
// longer renders. These guards exist because the PIP guide did exactly that:
// the served page carried "revised on 18 November 2026 ... has not had a fresh
// specialist welfare-rights or qualified clinical review" twice, next to a
// review block dated 31 December 2026.
const bodies = JSON.parse(readFileSync("scripts/data/rendered-bodies.json", "utf8"));
const SUPERSEDED = "not had a fresh specialist welfare-rights or qualified clinical review";

describe("baked rendered bodies", () => {
  it("never bakes a superseded pending-review note into a page", () => {
    const stale = Object.entries(bodies)
      .filter(([, html]) => typeof html === "string" && html.includes(SUPERSEDED))
      .map(([route]) => route);
    expect(stale).toEqual([]);
  });

  it("bakes the approved PIP revision rather than the 18 November body", () => {
    const pip = bodies["/blog/pip-for-arthritis-uk"];
    expect(typeof pip).toBe("string");
    expect(pip).toContain("Moving around: a weak answer");
    expect(pip).toContain("Checked on 31 December 2026");
    expect(pip).not.toContain("Checked on 18 November 2026");
    expect(pip).not.toContain(SUPERSEDED);
  });
});
