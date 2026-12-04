/**
 * Hosts allowed for upgraded-guide citations (NHS, NICE, BSR, Versus Arthritis (now Arthritis UK),
 * GOV.UK/DWP, NHS Inform, MHRA/BNF, Cochrane, PubMed/DOI). Official UK-nation
 * government sites are included where a guide is nation-specific (PIP in
 * Northern Ireland or Scotland).
 */
export const ALLOWED_CITATION_HOST_SUFFIXES = [
  "nhs.uk",
  "nice.org.uk",
  "rheumatology.org.uk",
  "versusarthritis.org",
  "arthritis-uk.org",
  "gov.uk",
  "nhsinform.scot",
  "mygov.scot",
  "gov.scot",
  "nidirect.gov.uk",
  "cochranelibrary.com",
  "cochrane.org",
  "pubmed.ncbi.nlm.nih.gov",
  "ncbi.nlm.nih.gov",
  "doi.org",
] as const;

export function citationHostname(url: string): string | null {
  try {
    const parsed = new URL(url);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") return null;
    return parsed.hostname.replace(/^www\./i, "").toLowerCase();
  } catch {
    return null;
  }
}

export function isAllowedCitationUrl(url: string): boolean {
  const host = citationHostname(url);
  if (!host) return false;
  return ALLOWED_CITATION_HOST_SUFFIXES.some(
    (suffix) => host === suffix || host.endsWith(`.${suffix}`),
  );
}
