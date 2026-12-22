import { describe, expect, it } from "vitest";
import { toImg } from "@/lib/articleImagePicks";

describe("humanizeAlt via toImg", () => {
  it("strips the numeric batch and lwa-pdfNN prefix from upload filenames", () => {
    expect(toImg("18-lwa-pdf29-toe-arthritis-symptoms-causes-and-daily-management.webp").alt)
      .toBe("Toe arthritis symptoms causes and daily management");
    expect(toImg("51-lwa-pdf29-jaw-arthritis-symptoms-eating-tips-and-treatment-options.webp").alt)
      .toBe("Jaw arthritis symptoms eating tips and treatment options");
  });

  it("keeps existing prefix patterns working", () => {
    expect(toImg("cover-12-knee-pain.webp").alt).toBe("Knee pain");
    // ALT_OVERRIDES entry: title-card alt must stay exactly as curated.
    expect(toImg("lwa-title-access-to-work-scheme-arthritis-guide.webp").alt)
      .toContain("Access to Work and Arthritis");
  });
});
