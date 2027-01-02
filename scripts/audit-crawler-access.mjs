#!/usr/bin/env node
/**
 * Guard crawler access and sitemap discovery directives.
 *
 * This is intentionally a static check: crawler access is configured in
 * public/robots.txt and must remain reviewable before deployment.
 *
 * Every group that allows crawling must also disallow the private paths.
 * (20 Dec 2026 audit: ia_archiver had Allow: / with no private disallows,
 * the only such group, and Meta-ExternalFetcher, DuckAssistBot and
 * MistralAI-User were missing entirely.)
 */
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const file = resolve(root, "public/robots.txt");
const requiredAgents = [
  "Googlebot",
  "Googlebot-Image",
  "Googlebot-News",
  "Googlebot-Video",
  "AdsBot-Google",
  "Mediapartners-Google",
  "Bingbot",
  "BingPreview",
  "msnbot",
  "adidxbot",
  "GPTBot",
  "ChatGPT-User",
  "OAI-SearchBot",
  "PerplexityBot",
  "Perplexity-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "Google-Extended",
  "Applebot-Extended",
  "CCBot",
  "meta-externalagent",
  "Meta-ExternalFetcher",
  "DuckAssistBot",
  "MistralAI-User",
];
const privatePaths = [
  "/admin",
  "/auth",
  "/dashboard",
  "/callback",
  "/donation-result",
  "/unsubscribe",
  "/newsletter/confirm",
  "/debug",
];
const errors = [];

function parseGroups(robots) {
  const groups = [];
  let current = null;
  for (const rawLine of robots.split("\n")) {
    const line = rawLine.split("#")[0].trim();
    if (!line) continue;
    const match = line.match(/^([^:]+):\s*(.*)$/);
    if (!match) continue;
    const key = match[1].trim().toLowerCase();
    const value = match[2].trim();
    if (key === "user-agent") {
      if (current && current.rules.length) {
        groups.push(current);
        current = { agents: [value], rules: [] };
      } else if (current) {
        current.agents.push(value);
      } else {
        current = { agents: [value], rules: [] };
      }
    } else if (current && (key === "allow" || key === "disallow")) {
      current.rules.push({ key, value });
    }
  }
  if (current) groups.push(current);
  return groups;
}

if (!existsSync(file)) {
  errors.push("public/robots.txt is missing");
} else {
  const robots = readFileSync(file, "utf8");
  const groups = parseGroups(robots);
  const byAgent = new Map();
  for (const group of groups) {
    for (const agent of group.agents) byAgent.set(agent.toLowerCase(), group);
  }
  for (const agent of requiredAgents) {
    const group = byAgent.get(agent.toLowerCase());
    if (!group) errors.push("missing User-agent: " + agent);
    else if (!group.rules.some((rule) => rule.key === "allow" && rule.value === "/")) {
      errors.push(agent + " does not explicitly Allow: /");
    }
  }
  for (const group of groups) {
    const allowsAll = group.rules.some((rule) => rule.key === "allow" && rule.value === "/");
    const blocksAll = group.rules.some((rule) => rule.key === "disallow" && rule.value === "/");
    if (!allowsAll || blocksAll) continue;
    const disallows = group.rules.filter((rule) => rule.key === "disallow").map((rule) => rule.value);
    for (const path of privatePaths) {
      const covered = disallows.some(
        (rule) => rule === path || rule === path + "$" || rule.startsWith(path + "/"),
      );
      if (!covered) {
        errors.push(group.agents.join(", ") + " allows / but does not disallow " + path);
      }
    }
  }
  // Query-string disallows block indexed parameterised variants from being
  // recrawled to see their noindex/canonical (213 URLs flagged in GSC,
  // Dec 2026). Public pages and assets must stay crawlable.
  for (const group of groups) {
    for (const rule of group.rules) {
      if (rule.key === "disallow" && rule.value.includes("?")) {
        errors.push(
          group.agents.join(", ") + " blocks query-string URLs: Disallow: " + rule.value,
        );
      }
    }
  }
  // Homepage and key public pages must be crawlable by Googlebot and *.
  const keyPages = ["/", "/blog", "/blog/pip-for-arthritis-uk", "/guides/benefits-pip", "/conditions/arthritis"];
  for (const agent of ["googlebot", "*"]) {
    const group = byAgent.get(agent);
    if (!group) { errors.push("missing User-agent: " + agent); continue; }
    if (!group.rules.some((r) => r.key === "allow" && (r.value === "/" || r.value === "/$"))) {
      errors.push(agent + " does not explicitly allow the homepage");
    }
    for (const page of keyPages) {
      for (const rule of group.rules) {
        if (rule.key !== "disallow" || !rule.value) continue;
        const pattern = rule.value.replace(/[.+^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*");
        if (new RegExp("^" + pattern).test(page)) {
          errors.push(agent + " blocks key page " + page + " via Disallow: " + rule.value);
        }
      }
    }
  }
  for (const sitemap of [
    "Sitemap: https://livingwitharthritis.org.uk/sitemap-index.xml",
    "Sitemap: https://livingwitharthritis.org.uk/sitemap.xml",
    "Sitemap: https://livingwitharthritis.org.uk/sitemap-articles.xml",
    "Sitemap: https://livingwitharthritis.org.uk/sitemap-images.xml",
  ]) {
    if (!robots.includes(sitemap)) errors.push("missing " + sitemap);
  }
  // Key public sections are explicitly allowed for the main search
  // crawlers and the wildcard group (city hubs live under
  // /arthritis-support/); other named groups already Allow: /.
  const publicSections = [
    "/blog/",
    "/guides/",
    "/conditions/",
    "/arthritis-support/",
    "/library/",
    "/exercises/",
  ];
  for (const agent of ["googlebot", "bingbot", "*"]) {
    const group = byAgent.get(agent);
    if (!group) continue; // missing-agent errors already recorded above
    for (const section of publicSections) {
      if (!group.rules.some((r) => r.key === "allow" && r.value === section)) {
        errors.push(agent + " does not explicitly Allow: " + section);
      }
    }
  }
}

// robots.txt must revalidate quickly: a 24h cache kept Google reporting
// BLOCKED_ROBOTS_TXT after rules were relaxed (25 Dec 2026).
const headersFile = resolve(root, "public/_headers");
if (!existsSync(headersFile)) {
  errors.push("public/_headers is missing");
} else {
  const headers = readFileSync(headersFile, "utf8");
  const robotsBlock = headers.match(/^\/robots\.txt\n((?:[ \t]+.*\n?)+)/m)?.[1] ?? "";
  if (!/Cache-Control: public, max-age=300, must-revalidate/.test(robotsBlock)) {
    errors.push("public/_headers /robots.txt must use max-age=300, must-revalidate");
  }
  if (/max-age=(?:[4-9]\d{2}|\d{4,})/.test(robotsBlock)) {
    errors.push("public/_headers /robots.txt cache lifetime is too long");
  }
}

if (errors.length) {
  console.error("crawler-access: " + errors.length + " failure(s)");
  for (const error of errors) console.error("- " + error);
  process.exit(1);
}
console.log("crawler-access: required crawler Allow directives, private-path disallows and sitemap declarations are present");
