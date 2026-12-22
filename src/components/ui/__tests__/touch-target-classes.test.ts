import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const read = (p: string) => readFileSync(p, "utf8");

describe("touch targets (44x44 minimum)", () => {
  it("slider thumb extends its hit area to 44px with a pseudo-element", () => {
    const src = read("src/components/ui/slider.tsx");
    // h-5 (20px) + before:-inset-3 (12px each side) = 44px.
    expect(src).toMatch(/h-5 w-5[^"]*before:absolute before:-inset-3/);
  });

  it.each(["src/components/tools/RoutineBuilder.tsx", "src/components/tools/GpPrepSheet.tsx"])(
    "%s wraps every small radio/checkbox in a label at least 44px tall",
    (file) => {
      const src = read(file);
      const inputs = src.match(/<input[\s\S]*?\/>/g) ?? [];
      const small = inputs.filter((i) => /type="(radio|checkbox)"/.test(i));
      expect(small.length).toBeGreaterThan(0);
      for (const input of small) {
        const before = src.slice(0, src.indexOf(input));
        const label = before.slice(before.lastIndexOf("<label"));
        expect(label, input).toMatch(/min-h-(11|12|\[44px\])/);
        expect(label, input).not.toMatch(/<\/label>/);
      }
    },
  );
});
