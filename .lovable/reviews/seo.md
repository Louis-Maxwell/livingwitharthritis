# SEO review

2 stale findings were verified as already corrected; both await scanner verification.

The stored scan predates the existing corrections. Verification checked
current source, generated heads for 1,007 sitemap page routes, and the
actual public HTML of ten pages without executing JavaScript. A wider check
also corrected incomplete metadata on the two standalone HTML resources.
No medical or benefits content, layout, dependencies, or publishing changed.
The metadata_basics scanner has not run.

| Finding | Level | State |
| --- | --- | --- |
| Improve the PIP guidance page’s search snippet | low | fixed (awaiting rescan) |
| Shared subpages show the homepage preview | mid | fixed (awaiting rescan) |
| Public page content is descriptive | low | passing |
| Search metadata describes the charity | low | passing |
| Structured data is appropriate | low | passing |
| Google Search Console is set up | low | passing |
| Home page is reachable | low | passing |
| Search engines see your fully-rendered pages | low | passing |
| Crawler rules look good | low | passing |
| Sitemap looks good | low | passing |
| Page basics are set | low | passing |

## Verified corrections

- PIP title: **Does Arthritis Qualify for PIP? Eligibility & Evidence**.
- PIP description: **PIP eligibility for arthritis: awards depend on how
  daily living and mobility are affected, not the diagnosis. Points,
  evidence and how decisions are made.** Both source and live HTML match;
  existing eligibility caveats, sources and next steps remain unchanged.
- Generated heads for all 1,007 sitemap page routes contain non-empty
  OG/Twitter titles and descriptions, self-referencing og:url and absolute
  HTTPS og:image. None retains the supplied homepage title or description.
- Ten live pages have distinct titles and descriptions, a single set of
  those OG/Twitter tags, self-referencing og:url and absolute HTTPS images:
  homepage, About, PIP blog, osteoarthritis, medication/supplement
  interactions, plantar-fasciitis shoes, disability FAQ, FAQ hub,
  benefits/PIP guide and DMARDs/biologics guide.
- Existing targeted tests: **26 passed across four files**. The automatic
  preview check most recently reports **build OK**.
- Standalone resource corrections: the knee map now has its own og:url
  and Twitter title/description; the ankle programme now has a
  self-referencing canonical and Twitter title/description. Existing
  images and card types remain unchanged; no new share image was added.
- Rule: a shared public page must describe that page, not the homepage.
  Code read: main static route generation (including reused snapshots),
  final head sanitation, city generation, redirect generation, error-page
  generation, shared React head/defaults, blog head rendering, condition
  template rendering, and both standalone resource heads. Main and city
  pages follow the rule; redirect pages intentionally describe their
  destination, while error pages describe the error. The standalone gaps
  above were corrected. No database function owns social-page metadata.
- Changed files: the two public resource HTML documents, this existing
  review and the existing roadmap. Resource edits reach the live URL only
  on the next publish; no publishing is authorised or performed here.
- These checks establish the reported corrections, not increased CTR,
  Google indexing or a fresh scanner passing verdict. Other findings and
  previously blocked roadmap tasks remain unchanged.