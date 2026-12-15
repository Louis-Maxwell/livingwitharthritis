# Fix the six remaining test failures

## Confirmed findings

The full-suite report from the white-on-red work contains six failures across two files, with 2,020 tests passing:

- Five failures in `src/lib/__tests__/no-removed-backends.test.ts` reject the generated Cloud client, its installed package, or the presence of Cloud folders.
- One failure in `src/lib/__tests__/website-risk-boundaries.test.ts` rejects the presence of the Cloud folder.

The current project contains platform-managed Cloud files. A search of application and script code outside generated files and tests found no active imports of the Cloud client. The existing safeguards assume those generated files and folders cannot exist, rather than checking whether the application reintroduces retired services.

## Repair scope

1. Reproduce the two affected test files in Build mode and capture their exact failures before editing.
2. Make the safeguards distinguish platform-managed infrastructure from application-owned code:
   - Allow only the specific generated Cloud files and their required client dependency.
   - Continue rejecting application imports or calls that reintroduce the retired sign-in, database-backed product, remote chat or SMS features.
   - Preserve the existing restrictions on Express stubs, other removed providers, deleted GSC clients, and serverless hosting configuration.
   - Replace folder-absence assertions with checks of application behaviour and narrowly defined allowed infrastructure. Do not broadly exclude whole source folders or disable failing tests.
3. Add small positive and negative fixture tests for the revised scanning rules: approved generated infrastructure passes, while an application import, dynamic import or prohibited service call still fails. Ignore comments when deciding whether an import is executable.
4. Keep fonts self-hosted and help chat local. Do not edit or delete generated integration files, Cloud configuration or migration history; do not remove the package required by generated code.

## Verification and completion

- Run both affected test files first, including the new scanner regression cases.
- Run the full project test command with at most two Vitest workers, including its dependency-security step: `npm test -- --maxWorkers=2`.
- Fix any additional failures exposed by that run within this repair scope. Do not skip tests, loosen timeouts or reduce coverage merely to obtain a green result.
- Rerun the 24 white-on-red regression tests to preserve the approved readability changes.
- Read the latest platform build result after the final edits; resolve reported errors before completion.
- Update the existing roadmap and technical rules, commit the focused repair, and report the exact final test totals and any remaining blockers.

## Unchanged

No layout, medical content, SEO, navigation, sign-in, live Cloud data or tracking changes. PostHog remains on hold until Louis confirms. Nothing is published as part of this work.
