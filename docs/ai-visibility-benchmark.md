# AI visibility benchmark

A monthly, append-only record of whether AI assistants mention and
cite Living With Arthritis for a fixed set of prompts. This is the
record that survives any single monitoring tool: it is kept in the
repo, costs nothing, and needs no purchase to run.

Results live in `docs/ai-visibility-benchmark.csv` (append-only;
never edit or delete a past row — correct a mistake with a new row
and a note).

## Prompt set (12)

Wording below is reconstructed from the 29 December 2026 baseline
and the 1 January 2027 citation plan. **Confirm the exact wording
against the monitoring-tool export before the first scored run**,
then freeze it: changing a prompt resets its trend. If a prompt
must change, give it a new `prompt_id` and keep the old rows.

| prompt_id | Prompt theme | Baseline (29 Dec 2026, supplied) |
| --- | --- | --- |
| 1 | Gentle knee exercise routine for arthritis | knee routine named 0/3 |
| 2 | PIP appeal — who to call / how to appeal | named 0/2 |
| 3 | Arthritis helpline — does Living With Arthritis have one | identity 0/1 (an AI Overview answer denied a helpline exists) |
| 4 | PIP diary example | named 1/1, linked to the About page |
| 5 | Joint effusion — what it is | cited page (December referrals) |
| 6 | Turmeric for arthritis | cited page |
| 7 | Pain clinic for older/frail people | cited page |
| 8 | Arthritis clinical trials — how to join | cited page |
| 9 | Travelling with arthritis | cited page |
| 10 | Anti-inflammatory diet / foods | cited page |
| 11 | Best supplements for joint pain | cited page |
| 12 | Newly diagnosed with arthritis — where to get support | informational visibility 0% |

Topic baselines from the same supplied 29 December 2026 snapshot:
informational ChatGPT visibility 0%, PIP 58%, exercise 30%,
helpline 25%. These are supplied figures, not re-measured; the
first scored run replaces them as the comparable baseline.

## Method

- Monthly, same prompts, on each platform available without
  purchase (for example ChatGPT, Gemini, Perplexity, Claude, and
  Google AI Overview where shown). Record the platform exactly as
  used; do not silently swap platforms between months.
- One CSV row per prompt × platform × run, with the header:
  `date,platform,prompt_id,mentioned,cited,cited_url,brand_exact,charity_number_shown,helpline_correct,notes`
- Field rules:
  - `date` — ISO date of the run (`YYYY-MM-DD`).
  - `mentioned` / `cited` — `Y` or `N`. Mentioned means the charity
    is named; cited means a livingwitharthritis.org.uk URL is
    linked as a source.
  - `cited_url` — the exact URL cited, blank if none. The intended
    page counts; a citation to the About page for a topic prompt is
    recorded as-is and noted, not rounded up to a pass.
  - `brand_exact` — `Y` only if the name shown is exactly
    "Living With Arthritis". Any variant (including the brand with
    a country suffix appended) is `N`, with the form shown quoted
    in `notes`.
  - `charity_number_shown` — `Y` only if charity number 1218461 is
    shown.
  - `helpline_correct` — `Y` only if the helpline details shown
    match the live helpline page on the run date. This benchmark
    does not publish its own copy of the number or hours; check
    against the live page each run and note any mismatch.
  - A platform that was not checked gets **no row**, and the run
    summary says it was not checked. Not checked is never recorded
    as `N` or 0.
- No prompt may ask the assistant to compare us with another
  charity, and no other arthritis charity is named in the prompt
  set or the notes.

## Targets (direction, not a guarantee)

- Informational visibility above 0.
- Prompts 1–3 named in at least 1 of 3 checks.
- Cited URL is the intended topic page, not the About page.
- Brand shown exactly, with charity number 1218461, wherever the
  charity is described.

No uplift is claimed from a single run, and no target here is a
promise: assistants change answers without notice.

## Cross-reading with visits

Read each monthly run beside the GA4 per-source sessions from
`docs/ga4-ai-referrals.md`. Benchmark movement without visits, or
visits without benchmark movement, is reported as-is. Estimated
visibility, observed mentions/citations, and GA4 visits are three
different numbers and are never merged into one score.

## Before cancelling any monitoring tool

Export its prompt set, history, and citation data first, confirm
the prompt wording above against that export, and record the
export date in the run notes. Nothing is cancelled or bought on
the strength of this document alone.
