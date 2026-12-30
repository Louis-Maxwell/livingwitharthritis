import { describe, expect, it } from "vitest";
import {
  isIndexableCityHubPath,
  resolveSeoRedirect,
  stripLegacyQueryParams,
} from "@/lib/seoRedirects";

describe("resolveSeoRedirect", () => {
  it("301s GSC 24 Dec hard 404s to nearest equivalents", () => {
    expect(resolveSeoRedirect("/glossary/arthritis/")).toBe("/conditions/arthritis");
    expect(resolveSeoRedirect("/library/managing-arthritis/")).toBe("/library");
    expect(resolveSeoRedirect("/library/managing-arthritis/work/")).toBe("/guides/work-with-arthritis");
    // Translated glossary stubs consolidate to English terms.
    expect(resolveSeoRedirect("/fr/glossary/osteoarthritis")).toBe("/glossary/osteoarthritis");
    expect(resolveSeoRedirect("/es/glossary/gout")).toBe("/glossary/gout");
    expect(resolveSeoRedirect("/de/glossary/flare")).toBe("/glossary/flare");
  });

  it("301s the GSC hard 404 blog slug to the live mindfulness guide", () => {
    expect(resolveSeoRedirect("/blog/mindfulness-meditation-chronic-pain")).toBe(
      "/blog/mindfulness-chronic-pain-arthritis-guide",
    );
  });

  it("301s locale 404s to the English homepage, not /404", () => {
    expect(resolveSeoRedirect("/fr/404")).toBe("/");
    expect(resolveSeoRedirect("/es/404")).toBe("/");
    expect(resolveSeoRedirect("/de/404")).toBe("/");
    expect(resolveSeoRedirect("/pt/404")).toBe("/");
  });

  it("strips empty locale stubs onto the English equivalent", () => {
    expect(resolveSeoRedirect("/de/glossary/methotrexate")).toBe(
      "/glossary/methotrexate",
    );
    expect(resolveSeoRedirect("/es/glossary/pain-scale")).toBe(
      "/glossary/pain-scale",
    );
    expect(resolveSeoRedirect("/fr/guides/wet-vs-dry-heat-therapy")).toBe(
      "/guides/wet-vs-dry-heat-therapy",
    );
    expect(resolveSeoRedirect("/de/pets/pet-weight-and-joint-health")).toBe(
      "/pets/pet-weight-and-joint-health",
    );
    expect(resolveSeoRedirect("/fr/uk/coventry/waiting-list-help")).toBe(
      "/arthritis-support/coventry",
    );
    expect(resolveSeoRedirect("/es/corporate-partnerships")).toBe(
      "/corporate-partnerships",
    );
  });

  it("redirects retired translated stubs to their English equivalents", () => {
    expect(resolveSeoRedirect("/es")).toBe("/");
    expect(resolveSeoRedirect("/fr")).toBe("/");
    expect(resolveSeoRedirect("/de")).toBe("/");
    expect(resolveSeoRedirect("/pt")).toBe("/");
    expect(resolveSeoRedirect("/es/conditions/osteoarthritis")).toBe("/conditions/osteoarthritis");
    expect(resolveSeoRedirect("/fr/conditions/osteoarthritis")).toBe("/conditions/osteoarthritis");
    expect(resolveSeoRedirect("/de/conditions/osteoarthritis")).toBe("/conditions/osteoarthritis");
    expect(resolveSeoRedirect("/pt/conditions/osteoarthritis")).toBe("/conditions/osteoarthritis");
    expect(resolveSeoRedirect("/")).toBeNull();
    expect(resolveSeoRedirect("/donate")).toBeNull();
    expect(resolveSeoRedirect("/community")).toBeNull();
    expect(resolveSeoRedirect("/chat")).toBeNull();
    expect(resolveSeoRedirect("/accessibility")).toBeNull();
    expect(resolveSeoRedirect("/guides/diet")).toBeNull();
  });

  it("301s GSC city soft 404s to the closest live city hub", () => {
    expect(resolveSeoRedirect("/arthritis-support/stockport")).toBe(
      "/arthritis-support/manchester",
    );
    expect(resolveSeoRedirect("/arthritis-support/stirling")).toBe(
      "/arthritis-support/glasgow",
    );
    expect(resolveSeoRedirect("/arthritis-support/winchester")).toBe(
      "/arthritis-support/portsmouth",
    );
  });

  it("301s city×condition templates onto the city hub", () => {
    expect(
      resolveSeoRedirect("/arthritis-support/london/osteoarthritis"),
    ).toBe("/arthritis-support/london");
    expect(
      resolveSeoRedirect("/arthritis-support/stockport/gout"),
    ).toBe("/arthritis-support/manchester");
  });

  it("301s merged city×service pages to their city hub (29 Dec 2026)", () => {
    expect(resolveSeoRedirect("/uk/coventry/waiting-list-help")).toBe(
      "/arthritis-support/coventry",
    );
    expect(resolveSeoRedirect("/uk/london/physiotherapy")).toBe(
      "/arthritis-support/london",
    );
    // Unknown service or city slugs still resolve to nothing (real 404).
    expect(resolveSeoRedirect("/uk/london/not-a-real-service-xyz")).toBeNull();
    expect(resolveSeoRedirect("/uk/not-a-real-city-xyz/physiotherapy")).toBeNull();
  });

  it("301s merged exercise×condition pages to their joint keeper (30 Dec 2026)", () => {
    expect(resolveSeoRedirect("/exercises/knee/for/gout")).toBe(
      "/guides/knee-exercises-for-osteoarthritis",
    );
    expect(resolveSeoRedirect("/exercises/shoulder/for/lupus")).toBe(
      "/conditions/shoulder-arthritis",
    );
    expect(resolveSeoRedirect("/exercises/ankle/for/gout")).toBe(
      "/exercises/ankle-arthritis-exercises",
    );
    expect(resolveSeoRedirect("/exercises/back/for/fibromyalgia")).toBe("/exercises");
    // The four combinations Google indexes stay live.
    for (const kept of [
      "/exercises/knee/for/osteoarthritis",
      "/exercises/knee/for/rheumatoid-arthritis",
      "/exercises/knee/for/ankylosing-spondylitis",
      "/exercises/hip/for/polymyalgia-rheumatica",
    ]) {
      expect(resolveSeoRedirect(kept)).toBeNull();
    }
    expect(resolveSeoRedirect("/exercises/knee/for/not-a-condition")).toBeNull();
  });

  it("301s legacy short exercise slugs onto the -arthritis canonical", () => {
    expect(resolveSeoRedirect("/exercises/pilates-for-knee")).toBe(
      "/exercises/pilates-for-knee-arthritis",
    );
    expect(resolveSeoRedirect("/exercises/stretching-for-knee")).toBe(
      "/exercises/stretching-for-knee-arthritis",
    );
    expect(resolveSeoRedirect("/exercises/walking-for-back")).toBe(
      "/exercises/walking-for-back-arthritis",
    );
  });

  it("does not rewrite dedicated tai-chi URLs as matrix slugs", () => {
    expect(resolveSeoRedirect("/exercises/tai-chi-for-arthritis")).toBeNull();
    expect(resolveSeoRedirect("/exercises/tai-chi-for-balance")).toBeNull();
  });

  it("301s /exercise-hub to /exercises", () => {
    expect(resolveSeoRedirect("/exercise-hub")).toBe("/exercises");
  });

  it("301s library OA/RA notes onto the condition primaries", () => {
    expect(resolveSeoRedirect("/library/osteoarthritis")).toBe(
      "/conditions/osteoarthritis",
    );
    expect(resolveSeoRedirect("/library/rheumatoid-arthritis")).toBe(
      "/conditions/rheumatoid-arthritis",
    );
    expect(resolveSeoRedirect("/conditions/osteoarthritis")).toBeNull();
    expect(resolveSeoRedirect("/conditions/rheumatoid-arthritis")).toBeNull();
  });

  it("301s unrouted library cluster hubs onto real condition or guide pages", () => {
    expect(resolveSeoRedirect("/library/osteoarthritis-hub")).toBe(
      "/conditions/osteoarthritis",
    );
    expect(resolveSeoRedirect("/library/rheumatoid-arthritis-hub")).toBe(
      "/conditions/rheumatoid-arthritis",
    );
    expect(resolveSeoRedirect("/library/pain-management-hub")).toBe(
      "/guides/arthritis-pain-relief",
    );
    expect(resolveSeoRedirect("/library/exercise-hub")).toBe("/exercises");
    expect(resolveSeoRedirect("/library/nutrition-hub")).toBe("/guides/diet");
  });

  it("does not redirect real library or FAQ articles that still have copy", () => {
    expect(resolveSeoRedirect("/library/fibromyalgia")).toBeNull();
    expect(resolveSeoRedirect("/conditions/gout/symptoms")).toBeNull();
    expect(resolveSeoRedirect("/faq/arthritis-and-cold-weather")).toBeNull();
  });

  it("redirects both retired appeal URLs directly to donations", () => {
    expect(resolveSeoRedirect("/zakat")).toBe("/donate");
    expect(resolveSeoRedirect("/zakat-appeal")).toBe("/donate");
  });

  it("301s legacy alias paths onto their canonical English pages", () => {
    expect(resolveSeoRedirect("/about-us")).toBe("/about");
    expect(resolveSeoRedirect("/self-help-tool")).toBe("/self-help");
    expect(resolveSeoRedirect("/sitemap")).toBe("/site-index");
    expect(resolveSeoRedirect("/regions/england")).toBe("/arthritis-support");
    expect(resolveSeoRedirect("/regions/northern-ireland")).toBe(
      "/blog/free-arthritis-support-northern-ireland",
    );
    expect(resolveSeoRedirect("/finances")).toBe("/guides/benefits-pip");
    expect(resolveSeoRedirect("/lived-experiences")).toBe("/community");
    expect(resolveSeoRedirect("/impact-stories")).toBe("/community");
    expect(resolveSeoRedirect("/privacy-policy")).toBe("/privacy");
    expect(resolveSeoRedirect("/medical-disclaimer")).toBe("/disclaimer");
    expect(resolveSeoRedirect("/claims-policy")).toBe("/about/editorial-claims-policy");
  });

  it("serves exercise×condition pages directly, no 301 (indexable since 16 Dec 2026)", () => {
    expect(resolveSeoRedirect("/exercises/knee/for/osteoarthritis")).toBeNull();
    expect(resolveSeoRedirect("/exercises/neck/for/rheumatoid-arthritis")).toBeNull();
  });

  it("301s the thin Sheffield RA doorway onto the RA hub, not a city template", () => {
    expect(
      resolveSeoRedirect("/arthritis-support/sheffield/rheumatoid-arthritis"),
    ).toBe("/conditions/rheumatoid-arthritis");
    expect(
      resolveSeoRedirect("/arthritis-support/london/osteoarthritis"),
    ).toBe("/arthritis-support/london");
  });
});



  it("301s trailing-slash URLs onto the slashless path", () => {
    expect(resolveSeoRedirect("/about/")).toBe("/about");
    expect(resolveSeoRedirect("/blog/")).toBe("/blog");
  });

  it("301s hip exercises alternate and glucosamine library duplicate", () => {
    expect(resolveSeoRedirect("/conditions/hip-arthritis/exercises")).toBe(
      "/guides/hip-exercises-for-osteoarthritis",
    );
    expect(resolveSeoRedirect("/library/glucosamine")).toBe(
      "/supplements/glucosamine",
    );
  });

  it("301s consolidated condition subpages onto their parent pages", () => {
    expect(resolveSeoRedirect("/conditions/elbow-arthritis/exercises")).toBe(
      "/conditions/elbow-arthritis",
    );
    expect(resolveSeoRedirect("/conditions/elbow-arthritis/diet")).toBe(
      "/conditions/elbow-arthritis",
    );
    expect(resolveSeoRedirect("/conditions/polymyalgia-rheumatica/diet")).toBe(
      "/conditions/polymyalgia-rheumatica",
    );
  });

  it("301s GSC locale soft-404 glossary URLs onto English glossary pages", () => {
    expect(resolveSeoRedirect("/es/glossary/nice")).toBe("/glossary/nice");
    expect(resolveSeoRedirect("/fr/glossary/nice")).toBe("/glossary/nice");
    expect(resolveSeoRedirect("/de/glossary/facet-joint-injection")).toBe(
      "/glossary/facet-joint-injection",
    );
  });


  it("301s knee exercise variants directly onto the citable knee guide", () => {
    expect(resolveSeoRedirect("/exercises/knee")).toBe(
      "/guides/knee-exercises-for-osteoarthritis",
    );
    // Non-canonical published alias is excluded from both sitemap variants.
    expect(resolveSeoRedirect("/blog/knee-arthritis-exercises-uk")).toBe(
      "/guides/knee-exercises-for-osteoarthritis",
    );
    expect(resolveSeoRedirect("/blog/knee-osteoarthritis-exercises")).toBe(
      "/guides/knee-exercises-for-osteoarthritis",
    );
    expect(resolveSeoRedirect("/blog/knee-exercises-arthritis")).toBe(
      "/guides/knee-exercises-for-osteoarthritis",
    );
    expect(resolveSeoRedirect("/knee-arthritis-exercises-uk")).toBe(
      "/guides/knee-exercises-for-osteoarthritis",
    );
  });

describe("isIndexableCityHubPath", () => {
  it("allows real city hubs and rejects unknown or nested paths", () => {
    expect(isIndexableCityHubPath("/arthritis-support/manchester")).toBe(true);
    expect(isIndexableCityHubPath("/arthritis-support/stockport")).toBe(false);
    expect(
      isIndexableCityHubPath("/arthritis-support/manchester/osteoarthritis"),
    ).toBe(false);
  });

  it("301s bare hub stubs that previously soft-404ed", () => {
    expect(resolveSeoRedirect("/exercise-hub")).toBe("/exercises");
    expect(resolveSeoRedirect("/conditions")).toBe("/conditions/arthritis");
    expect(resolveSeoRedirect("/guides")).toBeNull();
    expect(resolveSeoRedirect("/about-us")).toBe("/about");
    expect(resolveSeoRedirect("/search")).toBeNull();
  });


  it("301s bare published blog slugs onto /blog/{slug}", () => {
    expect(resolveSeoRedirect("/vitamin-d-arthritis-uk")).toBe(
      "/blog/vitamin-d-arthritis-uk",
    );
  });

  it("301s bare legacy (renamed) blog slugs onto the current article in one hop", () => {
    // Legacy keys are unpublished, so without this they soft-404ed as the
    // homepage shell; the destination is the renamed slug, not /blog/{legacy}.
    expect(resolveSeoRedirect("/cycling-with-arthritis")).toBe(
      "/blog/arthritis-and-cycling-uk",
    );
    expect(resolveSeoRedirect("/psoriatic-vs-rheumatoid-arthritis")).toBe(
      "/blog/psoriatic-arthritis-vs-rheumatoid-arthritis-tests-treatments",
    );
  });

  it("301s legacy WordPress/WooCommerce paths (GSC soft-404/blocked groups)", () => {
    expect(resolveSeoRedirect("/cart")).toBe("/supplements");
    expect(resolveSeoRedirect("/checkout")).toBe("/donate");
    expect(resolveSeoRedirect("/my-account")).toBe("/community");
    expect(resolveSeoRedirect("/my-account/orders")).toBe("/community");
    expect(resolveSeoRedirect("/product-category/supplements")).toBe("/supplements");
    expect(resolveSeoRedirect("/author/admin")).toBe("/authors/maxwell");
    expect(resolveSeoRedirect("/wp-content/uploads/2023/01/x.jpg")).toBe("/");
  });

  it("301s calcific tendinitis onto the canonical periarthritis page", () => {
    expect(resolveSeoRedirect("/conditions/calcific-tendinitis")).toBe(
      "/conditions/calcific-periarthritis",
    );
    expect(resolveSeoRedirect("/conditions/calcific-periarthritis")).toBeNull();
  });

  it("strips legacy WP query params, keeps real ones", () => {
    expect(stripLegacyQueryParams("?output=1")).toBe("");
    expect(stripLegacyQueryParams("?s=arthritis&post_type=product")).toBe("");
    expect(stripLegacyQueryParams("?orderby=price&utm_source=x")).toBe("?utm_source=x");
    expect(stripLegacyQueryParams("?utm_source=x")).toBe("?utm_source=x");
    expect(stripLegacyQueryParams("")).toBe("");
  });
});
