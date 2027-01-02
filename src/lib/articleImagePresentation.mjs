// Shared between the post-build HTML emitter and the client-side article loader.
export const LOCAL_COVER_FALLBACK = "/openverse/hero-friends-800.webp";
export const BROKEN_SRC_RE = /(?:^$|favicon\.(?:ico|png|svg)$|logo-mark)/i;

/** Filename-derived text that says nothing about the picture (camera codes, numbers, placeholders). */
const JUNK_ALT_RE = /^(?:[\d\s]+|.*\b(?:img|dsc|dscf|p\d{5,}|ams|lsc|ilce|dxo|jpg|imported article)\b.*|.*\b\d{6,}\b.*|[a-z]+)$/i;

export function humanizeAlt(filename, altOverrides = {}) {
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

/** Alt text for a body image that arrived without one: derive it from the
 * filename (same humanising as covers) so crawlers that treat alt="" as
 * missing alt (Bing SEO report, Dec 2026: 121 pages) see a real label.
 * Camera-code filenames fall back to a neutral guide label rather than
 * reading out a code. */
export function altFromSrc(src) {
  const file = String(src || "").split(/[?#]/)[0].split("/").filter(Boolean).pop() || "";
  let decoded = file; try { decoded = decodeURIComponent(file); } catch { /* keep raw filename */ }
  const label = humanizeAlt(decoded.replace(/_/g, "-").replace(/\.[a-z0-9]+$/i, ".webp"), {});
  // Safe-charset only: this label is interpolated into HTML attributes.
  const safe = label.replace(/[^a-zA-Z0-9 ,.'\u2019-]/g, "").replace(/\s+/g, " ").trim();
  return safe || "Living With Arthritis guide illustration";
}

export function buildArticleCover(file, altOverrides = {}, credits = {}) {
  if (file && file.trim() && !BROKEN_SRC_RE.test(file)) {
    return {
      src: `/openverse/${file}`,
      alt: humanizeAlt(file, altOverrides) || altFromSrc(file),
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
