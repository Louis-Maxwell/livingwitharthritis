# 26-Day Changelog & Engineering Report (1–26 December 2026)

`Living-With-Arthritis_26-Day-Changelog_Dec-2026.pdf` — 39 pages, A4,
567,053 bytes, SHA-256
`2b4f9c7f28cea4ee7e5ff30829bf8cce21c72ee2a77485be1065bb34a6685447`.

The report covers 1–26 December 2026: executive overview and metrics,
five strategic workstreams (clinical governance/YMYL, SEO/AEO/GEO,
mobile ergonomics/Core Web Vitals, patient resources, platform
architecture/CI-CD), a landmark PR index and a chronological commit
ledger.

## Why a `.b64` file?

The repository write connector available to the agent is UTF-8
text-only and corrupts binary files, and it cannot write
`.github/workflows/` (403), so the PDF is committed as base64 text
(`Living-With-Arthritis_26-Day-Changelog_Dec-2026.pdf.b64`), the same
pattern already used for people photos
(`scripts/materialize-people-photos.mjs`).

To materialize the exact PDF:

```bash
node scripts/materialize-changelog.mjs
```

The script verifies the SHA-256 above before writing
`docs/changelog/Living-With-Arthritis_26-Day-Changelog_Dec-2026.pdf`.
