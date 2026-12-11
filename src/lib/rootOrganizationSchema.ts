import { ORGANIZATION_DESCRIPTION, HOMEPAGE_INTRODUCTION } from "../data/reviewedPublicCopy.ts";
import { getSchemaOrgSameAs } from "@/config/social-media";

/**
 * Sitewide Organization + WebSite + LocalBusiness JSON-LD payloads.
 * Consumed by <RootOrganizationSchema /> at runtime and by the static
 * copies in index.html (kept in lockstep via seo-identity tests).
 */
const BASE = "https://livingwitharthritis.org.uk";
const REGISTER_URL =
  "https://register-of-charities.charitycommission.gov.uk/charity-details/?regId=1218461&subId=0";

export const ORGANIZATION_PAYLOAD = {
  "@context": "https://schema.org",
  // NGO is a schema.org subtype of Organization. No LocalBusiness: the charity
  // has no public street address, opening hours or geo point.
  "@type": ["NGO", "Organization"],
  "@id": `${BASE}/#organization`,
  name: "Living With Arthritis",
  legalName: "Living With Arthritis",
  alternateName: ["Living With Arthritis charity", "Living With Arthritis (charity 1218461)"],
  url: BASE,
  logo: {
    "@type": "ImageObject",
    url: `${BASE}/brand/lwa-logo-square-720.png`,
    width: 720,
    height: 720,
  },
  // Primary share/photo for platforms that misuse Organization.logo as a preview.
  image: {
    "@type": "ImageObject",
    url: `${BASE}/og/landing-share.png`,
    width: 1200,
    height: 630,
  },
  disambiguatingDescription:
    ORGANIZATION_DESCRIPTION,
  founder: {
    "@type": "Person",
    name: "David Williams",
  },
  description:
    ORGANIZATION_DESCRIPTION,
  email: "info@livingwitharthritis.org.uk",
  telephone: "+44 7760 512084",
  nonprofitStatus: "Registered Charity 1218461; CIO CE043880",
  knowsLanguage: ["en-GB", "English"],
  areaServed: [
    { "@type": "Country", name: "United Kingdom" },
    { "@type": "AdministrativeArea", name: "England" },
    { "@type": "AdministrativeArea", name: "Scotland" },
    { "@type": "AdministrativeArea", name: "Wales" },
    { "@type": "AdministrativeArea", name: "Northern Ireland" },
  ],
  identifier: [
    {
      "@type": "PropertyValue",
      name: "Registered Charity",
      propertyID: "GB-CHC",
      value: "1218461",
      url: REGISTER_URL,
    },
    {
      "@type": "PropertyValue",
      name: "CIO",
      propertyID: "GB-CHC-CIO",
      value: "CE043880",
    },
  ],
  subjectOf: {
    "@type": "CreativeWork",
    name: "UK Charity Commission Register entry",
    url: REGISTER_URL,
  },
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: "+44 7760 512084",
      email: "info@livingwitharthritis.org.uk",
      contactType: "customer support",
      availableLanguage: ["English", "en-GB"],
      areaServed: "GB",
      // Helpline hours confirmed by Louis Maxwell on 29 November 2026 (UK time).
      hoursAvailable: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          opens: "09:00",
          closes: "17:00",
        },
      ],
    },
  ],
  knowsAbout: ["Arthritis information", "Musculoskeletal health", "UK disability benefits information"],
  // sameAs strengthens the entity graph for LLMs and search engines.
  // Only include URLs that resolve to a real, publicly-visible profile
  // owned by this charity. Generated from centralized social-media.ts config.
  sameAs: [
    ...getSchemaOrgSameAs(),
    REGISTER_URL,
    "https://findthatcharity.uk/orgid/GB-CHC-1218461",
    "https://ngoexplorer.org/charity/1218461",
  ],
};

export const WEBSITE_PAYLOAD = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${BASE}/#website`,
  name: "Living With Arthritis",
  url: `${BASE}/`,
  inLanguage: "en-GB",
  description:
    HOMEPAGE_INTRODUCTION,
  about: [
    "Living with arthritis in the United Kingdom",
    "Osteoarthritis",
    "Rheumatoid arthritis",
    "Joint pain",
    "Frailty and musculoskeletal health",
    "UK disability benefits for arthritis",
  ],
  mentions: [
    { "@type": "Thing", name: "NICE osteoarthritis exercise guidance" },
    { "@type": "Thing", name: "NHS rheumatology and physiotherapy pathways" },
    { "@type": "Thing", name: "PIP, Attendance Allowance and Access to Work" },
  ],
  publisher: { "@id": `${BASE}/#organization` },
  // No SearchAction: /search is a client-only SPA shell. Semrush "Sitelinks
  // search box" flags invalid SearchAction targets when JS is off (~1330
  // structured-data errors). Re-add only when a crawlable HTML search exists.
};

/**
 * LocalBusiness node for local search / AI-agent identification.
 * Address is deliberately town + postcode ONLY — no streetAddress.
 * The organisation's street address is the owner's home address and must
 * never be published (owner decision, Dec 2026). Keep this payload to the
 * properties listed here; do not add openingHours, geo, sameAs or founder.
 */
export const LOCAL_BUSINESS_PAYLOAD = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Living With Arthritis",
  url: `${BASE}/`,
  telephone: "+44 7760 512 084",
  email: "info@livingwitharthritis.org.uk",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Crewe",
    postalCode: "CW1 3FJ",
    addressCountry: "GB",
  },
};
