import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { CHARITY, hasCharityAddress } from "@/config/charity";
import {
  CONTACT_EMAILS,
  CONTACT_PHONE,
  CONTACT_PHONE_E164,
} from "@/config/contact";
import { FACEBOOK_PAGE_ID, getSchemaOrgSameAs } from "@/config/social-media";
import { buildCharitySchema } from "@/lib/jsonLd";
import {
  LOCAL_BUSINESS_PAYLOAD,
  ORGANIZATION_PAYLOAD,
  WEBSITE_PAYLOAD,
} from "@/lib/rootOrganizationSchema";

const indexHtml = readFileSync(resolve("index.html"), "utf8");
const robots = readFileSync(resolve("public/robots.txt"), "utf8");
const wellKnownAi = readFileSync(resolve("public/.well-known/ai.txt"), "utf8");
const llms = readFileSync(resolve("public/llms.txt"), "utf8");
const answerEngine = readFileSync(resolve("public/answer-engine.json"), "utf8");
const aboutUs = readFileSync(resolve("src/pages/AboutUs.tsx"), "utf8");
// The homepage <head> lives in landing/HomeHead.tsx since Index.tsx was split.
const homepage = readFileSync(resolve("src/pages/Index.tsx"), "utf8") + readFileSync(resolve("src/components/landing/HomeHead.tsx"), "utf8");
const trustStrip = readFileSync(
  resolve("src/components/landing/HomeTrustStrip.tsx"),
  "utf8",
);
const cityPage = readFileSync(resolve("src/pages/CityArthritisPage.tsx"), "utf8");
const schemaTs = readFileSync(resolve("src/lib/rootOrganizationSchema.ts"), "utf8");

const BRAND_STRING = "Living With Arthritis (charity 1218461)";
const HOME_TITLE = "Living With Arthritis: Pain Relief & Flare-Up Help";
const OFFICIAL_SAME_AS = [
  ...getSchemaOrgSameAs(),
  "https://register-of-charities.charitycommission.gov.uk/charity-details/?regId=1218461&subId=0",
  "https://findthatcharity.uk/orgid/GB-CHC-1218461",
  "https://ngoexplorer.org/charity/1218461",
];

function jsonLdFromIndex(id: string) {
  const re = new RegExp(
    `<script[^>]*id="${id}"[^>]*>([\\s\\S]*?)</script>`,
    "i",
  );
  const match = indexHtml.match(re);
  expect(match, `missing script#${id} in index.html`).toBeTruthy();
  return JSON.parse(match![1]);
}

describe("public SEO / AEO identity", () => {
  it("locks canonical charity contact facts", () => {
    expect(CHARITY.number).toBe("1218461");
    expect(CHARITY.siteUrl).toBe("https://livingwitharthritis.org.uk");
    expect(CHARITY.contactEmail).toBe("info@livingwitharthritis.org.uk");
    expect(CONTACT_EMAILS.info).toBe("info@livingwitharthritis.org.uk");
    expect(CONTACT_PHONE).toBe("07760 512 084");
    expect(CONTACT_PHONE_E164).toBe("+447760512084");
    expect(FACEBOOK_PAGE_ID).toBe("61583723925315");
    expect(ORGANIZATION_PAYLOAD.founder.name).toBe("David Williams");
    expect(ORGANIZATION_PAYLOAD.contactPoint[0].telephone.replace(/\D/g, "")).toBe(
      "447760512084",
    );
    expect(ORGANIZATION_PAYLOAD.email).toBe("info@livingwitharthritis.org.uk");
  });

  it("does not publish Oswestry coordinates or a street address", () => {
    expect(indexHtml).not.toMatch(/52\.8598/);
    expect(indexHtml).not.toMatch(/-3\.0538/);
    expect(indexHtml).not.toMatch(/Oswestry/i);
    expect(indexHtml).not.toMatch(/geo\.position/i);
    expect(indexHtml).not.toMatch(/ICBM/i);
    expect(indexHtml).not.toMatch(/Thomas Savin/i);
    expect(indexHtml).not.toMatch(/SY11 1GA/i);
    expect(indexHtml).not.toMatch(/George Dingley/i);
    expect(aboutUs).not.toMatch(/Oswestry|Thomas Savin|SY11 1GA/i);
    expect(homepage).not.toMatch(/Oswestry|Thomas Savin|SY11 1GA/i);
    expect(schemaTs).not.toMatch(/Oswestry|Thomas Savin|SY11 1GA/i);
    expect(schemaTs).not.toMatch(/George Dingley/i);
    expect(llms).not.toMatch(/Oswestry|Thomas Savin|SY11 1GA/i);
    expect(wellKnownAi).not.toMatch(/Oswestry|Thomas Savin|SY11 1GA/i);
    expect(answerEngine).not.toMatch(/Oswestry|Thomas Savin|SY11 1GA/i);
    expect(CHARITY.address.street).toBe("");
    expect(CHARITY.address.postalCode).toBe("");
    expect(hasCharityAddress()).toBe(false);
  });

  it("ships one NGO + Organization node with charity 1218461", () => {
    const org = jsonLdFromIndex("root-organization-jsonld");
    expect(org["@id"]).toBe("https://livingwitharthritis.org.uk/#organization");
    expect(org["@type"]).toEqual(["NGO", "Organization"]);
    expect(JSON.stringify(org)).not.toContain("LocalBusiness");
    expect(JSON.stringify(ORGANIZATION_PAYLOAD)).not.toContain("LocalBusiness");
    expect(org.telephone).toBe("+44 7760 512084");
    expect(JSON.stringify(org.identifier)).toContain("CE043880");
    expect(org).not.toHaveProperty("priceRange");
    expect(org).not.toHaveProperty("geo");
    expect(ORGANIZATION_PAYLOAD).not.toHaveProperty("openingHoursSpecification");
    expect(ORGANIZATION_PAYLOAD.areaServed[0].name).toBe("United Kingdom");
    expect(org["@type"]).not.toContain("MedicalOrganization");
    expect(JSON.stringify(org.identifier)).toContain("1218461");
    expect(org.name).toBe("Living With Arthritis");
    expect(org.legalName).toBe("Living With Arthritis");
    expect(org.alternateName).toEqual(
      expect.arrayContaining([
        "Living With Arthritis charity",
        "Living With Arthritis (charity 1218461)",
      ]),
    );
    expect(org.founder.name).toBe("David Williams");
    expect(ORGANIZATION_PAYLOAD.founder.name).toBe("David Williams");
    expect(org.founder).not.toHaveProperty("identifier");
    expect(org.sameAs).toEqual(OFFICIAL_SAME_AS);
    expect(org.sameAs).toEqual(ORGANIZATION_PAYLOAD.sameAs);
    expect(org).not.toHaveProperty("address");
    expect(ORGANIZATION_PAYLOAD["@id"]).toBe(org["@id"]);
    expect(ORGANIZATION_PAYLOAD["@type"]).toEqual(org["@type"]);
    expect(buildCharitySchema()["@id"]).toBe(org["@id"]);
  });

  it("keeps static index.html Organization JSON-LD in lockstep with the TS payload", () => {
    const org = jsonLdFromIndex("root-organization-jsonld");
    expect(org.name).toBe(ORGANIZATION_PAYLOAD.name);
    expect(org.legalName).toBe(ORGANIZATION_PAYLOAD.legalName);
    expect(org.sameAs).toEqual(ORGANIZATION_PAYLOAD.sameAs);
    expect(org.founder).toEqual(ORGANIZATION_PAYLOAD.founder);
    expect(org.identifier).toEqual(ORGANIZATION_PAYLOAD.identifier);
    expect(org.email).toBe(ORGANIZATION_PAYLOAD.email);
  });

  it("ships a WebSite node without SearchAction (SPA search is not crawlable)", () => {
    const site = jsonLdFromIndex("root-website-jsonld");
    expect(site["@id"]).toBe("https://livingwitharthritis.org.uk/#website");
    expect(site.name).toBe("Living With Arthritis");
    expect(site).not.toHaveProperty("potentialAction");
    expect(WEBSITE_PAYLOAD).not.toHaveProperty("potentialAction");
    expect(WEBSITE_PAYLOAD.name).toBe("Living With Arthritis");
    expect(WEBSITE_PAYLOAD.about).toEqual(
      expect.arrayContaining(["Osteoarthritis", "Frailty and musculoskeletal health"]),
    );
  });

  it("ships exactly one Organization/WebSite graph — no stale un-identified ld+json", () => {
    // A stale @graph (favicon logo, self-only sameAs, SearchAction to
    // SPA-only /search) used to duplicate/conflict with the lockstep copies
    // on every page and was removed; guard against it coming back.
    const scripts = [
      ...indexHtml.matchAll(
        /<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi,
      ),
    ];
    expect(scripts.length).toBeGreaterThan(0);
    for (const [tag, body] of scripts) {
      expect(tag).toMatch(/id="/);
      const parsed = JSON.parse(body);
      expect(parsed).not.toHaveProperty("@graph");
      expect(JSON.stringify(parsed)).not.toContain("SearchAction");
      expect(JSON.stringify(parsed)).not.toContain("favicon.svg");
    }
  });

  it("ships no duplicate Organization/WebSite graph outside the id'd static copies", () => {
    // Regression guard for the stale @graph block removed 10 Dec 2026: it
    // duplicated the Organization node with a favicon logo and a self-only
    // sameAs, and carried an invalid SearchAction to the SPA-only /search.
    // The only Organization/WebSite JSON-LD in index.html must be the id'd
    // static copies kept in lockstep with the TS payload (checked above).
    expect(indexHtml).not.toContain('<script type="application/ld+json">');
    expect(indexHtml).not.toContain('"potentialAction"');
    expect(indexHtml).not.toContain('"/search?q={search_term_string}"');
    expect(indexHtml).not.toContain(
      '"logo": "https://livingwitharthritis.org.uk/favicon.svg"',
    );
  });

  it("ships a LocalBusiness node with town + postcode only, no street address", () => {
    // Owner decision, Dec 2026: the organisation's street address is the
    // owner's home address and must never be published. The LocalBusiness
    // address is town + postcode only.
    const business = jsonLdFromIndex("root-localbusiness-jsonld");
    expect(business["@type"]).toBe("LocalBusiness");
    expect(business.name).toBe("Living With Arthritis");
    expect(business.url).toBe("https://livingwitharthritis.org.uk/");
    expect(business.telephone).toBe("+44 7760 512 084");
    expect(business.email).toBe("info@livingwitharthritis.org.uk");
    expect(business.address).toEqual({
      "@type": "PostalAddress",
      addressLocality: "Crewe",
      postalCode: "CW1 3FJ",
      addressCountry: "GB",
    });
    expect(business.address).not.toHaveProperty("streetAddress");
    expect(JSON.stringify(business)).not.toMatch(/George Dingley/i);
    expect(business).not.toHaveProperty("openingHours");
    expect(business).not.toHaveProperty("geo");
    expect(business).not.toHaveProperty("sameAs");
    expect(business).not.toHaveProperty("founder");
  });

  it("keeps static index.html LocalBusiness JSON-LD in lockstep with the TS payload", () => {
    const business = jsonLdFromIndex("root-localbusiness-jsonld");
    expect(business).toEqual(LOCAL_BUSINESS_PAYLOAD);
  });

  it("uses brand-first homepage titles and a crawlable brand string", () => {
    expect(indexHtml).toContain(`<title>${HOME_TITLE}</title>`);
    expect(indexHtml).toContain(`content="${HOME_TITLE}"`);
    expect(homepage).toContain(`<title>${HOME_TITLE}</title>`);
    expect(homepage).toContain(HOME_TITLE);
    expect(homepage).toMatch(/index,\s*follow/);
    expect(homepage).not.toMatch(/noindex/);
    expect(trustStrip).toMatch(/Living With Arthritis \(charity \{CHARITY\.number\}\)/);
    expect(indexHtml).toContain(BRAND_STRING);
    expect(indexHtml).toMatch(/Living With Arthritis — evidence-based health guides/i);
  });

  it("keeps About brand-first, indexable, and address-free", () => {
    expect(aboutUs).toContain(
      "About Living With Arthritis | Registered charity 1218461",
    );
    expect(aboutUs).toMatch(/Living With Arthritis \(charity \{CHARITY\.number\}\)/);
    expect(aboutUs).toContain("CHARITY.contactEmail");
    expect(CHARITY.contactEmail).toBe("info@livingwitharthritis.org.uk");
    expect(aboutUs).toMatch(/CONTACT_PHONE/);
    expect(aboutUs).toContain("{CONTACT_PHONE}");
    expect(CONTACT_PHONE).toBe("07760 512 084");
    expect(aboutUs).toMatch(/index,\s*follow/);
    expect(aboutUs).not.toMatch(/noindex/);
  });

  it("does not invent social sameAs URLs", () => {
    expect(cityPage).not.toMatch(/https?:\/\/(?:www\.)?twitter\.com\/livingwarthritis["']/i);
    expect(indexHtml).not.toMatch(/https?:\/\/(?:www\.)?facebook\.com\/livingwitharthritis["']/i);
    const sameAsHosts = ORGANIZATION_PAYLOAD.sameAs.map((url) => {
      const host = new URL(url).hostname;
      return host.startsWith("www.") ? host.slice(4) : host;
    });
    expect(sameAsHosts.every((host) => host !== "twitter.com")).toBe(true);
    expect(ORGANIZATION_PAYLOAD.sameAs).not.toContain("https://twitter.com/[your-handle]");
  });

  it("keeps Bytespider blocked and private paths disallowed for FacebookBot", () => {
    expect(robots).toMatch(/User-agent:\s*Bytespider[\s\S]*?Disallow:\s*\/\s*$/m);
    const facebook = robots.split(/User-agent:/i).find((b) => /FacebookBot/i.test(b));
    expect(facebook).toBeTruthy();
    expect(facebook).toMatch(/Disallow:\s*\/admin\//);
    expect(facebook).not.toMatch(/Allow:\s*\/\s*$[\s\S]*Disallow:\s*\/\s*$/m);
  });

  it("includes clinician identity on the machine-readable ai.txt", () => {
    expect(wellKnownAi).toMatch(/1218461/);
    expect(wellKnownAi).toMatch(/not part of any other arthritis organisation/i);
    expect(wellKnownAi).toMatch(/PH128483/);
    expect(wellKnownAi).toContain("Living With Arthritis (charity 1218461)");
    expect(llms).toContain("Living With Arthritis (charity 1218461)");
    expect(wellKnownAi).toContain("Answer-Engine-Facts");
    expect(llms).toContain("answer-engine.json");
    expect(answerEngine).toContain("Living With Arthritis");
    expect(answerEngine).toContain("1218461");
    expect(answerEngine).toMatch(/not part of any other arthritis organisation/i);
  });

  it("does not mark city hubs as a MedicalBusiness", () => {
    expect(cityPage).not.toMatch(/MedicalBusiness/);
    expect(cityPage).not.toMatch(/14 to 22 weeks/);
  });
});

describe("founder attribution", () => {
  it("names David Williams as founder and never calls Louis Maxwell founder", () => {
    expect((ORGANIZATION_PAYLOAD.founder as { name: string }).name).toBe("David Williams");
    const files = [
      "index.html",
      "public/llms.txt",
      "public/llms-full.txt",
      "public/.well-known/llms.txt",
      "public/ai.txt",
      "public/.well-known/ai.txt",
      "public/humans.txt",
      "public/answer-engine.json",
      "scripts/ai-head-data.json",
      "scripts/data/rendered-bodies.json",
    ];
    for (const f of files) {
      const text = readFileSync(resolve(f), "utf8");
      expect(text, f).not.toMatch(/founded by (Louis|Maxwell)/i);
      expect(text, f).not.toMatch(/founder[^.\n]{0,40}(Louis|Maxwell)/i);
      expect(text, f).not.toMatch(/(Louis|Maxwell)[^.\n]{0,40}\b(co-)?founder\b/i);
    }
  });
});
