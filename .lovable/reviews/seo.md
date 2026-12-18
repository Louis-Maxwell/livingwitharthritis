1 finding is failing in the stored review. The fresh foundations scan passed all nine checks on 18 December 2026; the broader content, metadata and Search Console scanners remain stale.

| Finding | Level | State |
|---|---|---|
| Resolve Google’s robots.txt block | low | failing |
| Public pages describe their content clearly | low | passing |
| Page metadata clearly describes the site | low | passing |
| Shared links have clear previews | low | passing |
| Structured data is present and appropriate | low | passing |
| Google Search Console is set up | low | passing |
| Home page is reachable | low | passing |
| AI assistants can see your site as markdown | low | passing |
| Search engines see your fully-rendered pages | low | passing |
| Crawler rules look good | low | passing |
| Sitemap looks good | low | passing |
| Page basics are set | low | passing |
| Site icon is set up for search | low | passing |
| Home page search metadata is set | low | passing |
| Social preview basics are set | low | passing |

## Verification of the remaining finding

- Search Console still reports the homepage as “Indexed, though blocked by robots.txt”, with its last recorded crawl at 06:13:31 UTC on 18 December. This is Google's stored inspection result, not a live test.
- A live Googlebot request to the primary domain's robots.txt returned HTTP 200 at 22:36 UTC. Its contents exactly match the current project file and allow crawling of the homepage.
- The fresh crawler-rules check also passes. No confirmed rule change is justified by this evidence, and the remaining finding has not been marked fixed.
- Remaining action: in Search Console, inspect `https://livingwitharthritis.org.uk/`, select **Test live URL**, and if crawling is allowed select **Request indexing**. The connected inspection API cannot perform either action. If the live test still reports a block, its details are needed to investigate further.

No website content, crawler rules or hosting settings were changed or published during this verification.
