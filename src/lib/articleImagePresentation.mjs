// Shared between the post-build HTML emitter and the client-side article loader.
export const LOCAL_COVER_FALLBACK = "/openverse/hero-friends-800.webp";
export const BROKEN_SRC_RE = /(?:^$|favicon\.(?:ico|png|svg)$|logo-mark)/i;

/** Filename-derived text that says nothing about the picture (camera codes, numbers, placeholders). */
const JUNK_ALT_RE = /^(?:[\d\s]+|.*\b(?:img|dsc|dscf|p\d{5,}|ams|lsc|ilce|dxo|jpg|imported article)\b.*|.*\b\d{6,}\b.*|[a-z]+)$/i;

function humanizeAlt(filename, altOverrides) {
  const override = altOverrides[filename];
  if (override) return override;
  const base = filename.replace(/\.webp$/, "");
  const withoutPrefix = base
    .replace(/^[a-z]+-\d+-/, "")
    .replace(/^cover-\d+-/, "")
    .replace(/^lwa-/, "")
    // "18-lwa-pdf29-toe-arthritis-..." uploads: strip the numeric batch and
    // lwa-pdfNN- prefix so the alt reads the subject, not a camera code.
    .replace(/^\d+-lwa-(?:pdf\d+-)?/, "");
  const words = withoutPrefix.replace(/-/g, " ").trim();
  // Unknown picture content: mark decorative (alt="") rather than read out a camera code.
  const cleaned = words.replace(/\s+[0-9a-f]{8}$/i, "").trim();
  if (!cleaned || JUNK_ALT_RE.test(cleaned)) return "";
  return cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
}

export function buildArticleCover(file, altOverrides = {}, credits = {}) {
  if (file && file.trim() && !BROKEN_SRC_RE.test(file)) {
    return {
      src: `/openverse/${file}`,
      alt: humanizeAlt(file, altOverrides),
      credit: credits[file] ?? "Openly licensed image via Openverse",
    };
  }
  return { src: LOCAL_COVER_FALLBACK, alt: "People walking together", credit: "Living With Arthritis" };
}

export function buildReviewedGallery(cover, reviewedImages, credits) {
  return reviewedImages.filter((image) => image.src !== cover.src).map((image) => ({
    ...image,
    credit: credits[image.src.replace(/^\/openverse\//, "")] ?? image.credit,
  }));
}

export function buildArticleVisuals(file, slug, { altOverrides, credits, reviewed }) {
  const cover = buildArticleCover(file, altOverrides, credits);
  return { cover, gallery: buildReviewedGallery(cover, reviewed[slug] ?? [], credits) };
}
