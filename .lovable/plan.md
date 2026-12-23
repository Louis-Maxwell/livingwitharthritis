# Restore the six December blog replacements safely

## Confirmed state

The six current article bodies are shorter than the replacements stored in
commit `5daeb9e9080f8b47ee6fd756756001a12840e698`.
Git history records an explicit revert on 21 December, attributed to Louis
Maxwell, rather than proving that enabling analytics caused the loss.
The current hip and care-home articles also contain newer urgent-joint
symptom corrections. Simply restoring the old files would remove those
corrections and could misrepresent which version was clinically reviewed.

The smaller-screen infographic finding is already fixed and verified.
This plan concerns only the article restoration.

## Scope

Restore the long-form replacements at their existing addresses:

- `hip-oa-frailty-getting-into-car-uk`
- `care-home-life-arthritis-pain-frailty-uk`
- `falls-clinic-arthritis-what-to-expect-uk`
- `diabetes-arthritis-frailty-feet-uk`
- `giant-cell-arteritis-headache-warning-signs`
- `arthritis-exercise-programme`

## Implementation

1. Use the recorded December replacements as the restoration source, not
   newly generated medical text. Compare each field with current main and
   preserve newer approved safety, identity and link corrections.
2. Reconcile urgent-symptom advice with the existing approved correction
   sources and tests, including advice that does not require a fever before
   seeking help. Do not invent treatment advice or reviewer approval.
3. Restore the December titles, descriptions, summaries, citations and
   covers where they are not superseded by newer approved changes. Check
   cover provenance and any materialisation sources before replacing images.
4. Keep original publication and review records truthful. Where the restored
   version includes later editorial changes, describe those changes explicitly;
   do not present the combined text as freshly clinically reviewed. Present
   any clinical reconciliation that needs approval for your review before
   finalising it.
5. Regenerate the existing article catalogue, embedded article payloads,
   search index, feeds, discovery summaries and sitemaps using their existing
   generators. Preserve authoritative page-specific modification dates.
6. Add focused restoration and safety regressions. Verify all six articles on
   direct visits and through Blog navigation, checking the initial HTML and
   the rendered article agree on content, metadata and review status.
7. Run relevant tests and check the final website build. Resolve the article
   finding only after the restoration and its generated outputs are verified.

## Technical safeguards

Keep URLs, navigation, analytics, permissions and unrelated articles unchanged.
Avoid restoring whole generated files from the historical commit; regenerate
from the reconciled source so newer unrelated work survives.
Use the existing medical-safety correction helpers and review labelling rules.
Record delivery without claiming that a local commit proves GitHub main has
received it; verify remote delivery separately when available.

## Acceptance criteria

- All six long-form replacements are restored without losing newer approved
  safety corrections.
- No invented review dates, reviewer credentials or approval claims.
- Cards, direct loads, feeds and search metadata reflect the same version.
- Relevant tests and browser checks pass; both monitoring outcomes are accurate.

## Not included

Publishing, search-engine submissions, changing analytics, new medical
writing, hosting changes or weakening repository protections.
