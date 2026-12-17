# Get every change onto the GitHub main branch

## What I checked just now

I compared this project's saved work with the latest copy of `main` I have
(last updated 17 Dec, 12:59 UTC).

Already on `main`:

- White text on red backgrounds and the slightly darker red
- The chat safety fix (long messages can no longer freeze the checks)
- The links that pointed at old addresses, and the check that guards them
- All nine reworded search listings (PIP for fibromyalgia, gout diet,
  glucosamine or collagen, pain at night, vitamin D, swimming, magnesium,
  Motability, and the earlier batch)

Not on `main` yet:

- Today's homepage refresh: smaller opening heading, larger photo, safety
  note strip, black "Browse all blogs" link, matching section headings,
  gentle fade-in, and the new check that keeps the top menu horizontal

Not on `main` and not in this project either:

- The Weglot translation key you gave me on an earlier day. Both `main` and
  this project hold the older key, so that change was replaced at some point.
  I will not restore it unless you ask (see "Your decision" below).

## Steps

1. Run the focused checks for the homepage refresh again on the exact final
   version (top menu check, homepage structure check, first-screen parity
   check), then the build.
2. Send the homepage refresh to GitHub as the only outstanding change.
3. Leave out the files Lovable Cloud generates for itself (its database
   connection files and their packages). `main` deliberately does not carry
   them, and they are what make six of `main`'s own checks fail. Including
   them would block the merge.
4. Confirm on GitHub's copy that `main` contains the homepage refresh, by
   comparing the files, not by trusting the send.
5. If GitHub holds the change on a side branch instead of `main` (this
   happens when `main` is protected), prepare a pull request into `main`
   with a short description, so Louis's team can review and merge it under
   the existing rules.
6. Report back with a plain list: on `main`, waiting for review, or left out
   and why.

## What I will not do

- Bypass the required checks or the review on `main`
- Force anything over newer work from Louis's team
- Publish the live site; this is only about the code on GitHub
- Delete any branches

## Your decision

- Weglot key: say the word if you want the newer key put back and sent to
  `main` with the rest. Otherwise the current key stays.

## Technical details

- Working branch `edit/ast-MJFOIQDP` is 4 commits ahead of `origin/main`
  (`13d4463b`) and 0 behind; the substantive commit is `443156a5`.
- Files to deliver: `index.html`, `src/index.css`, `src/pages/Index.tsx`,
  `src/components/landing/OAHero.tsx`, `HomePeopleBand.tsx`,
  `HomeToolsBand.tsx`, `src/components/__tests__/HeaderTopMenu.test.ts`,
  `roadmap.md`, and the archived plan.
- Files to keep out of the pull request: `src/integrations/supabase/*`,
  `supabase/config.toml`, `supabase/functions/_shared/cron-auth.ts`,
  `drizzle*`, and the `@supabase/supabase-js`, `drizzle-*` and `postgres`
  lines in `package.json` / `bun.lock`. These trip
  `no-removed-backends.test.ts` and `website-risk-boundaries.test.ts`.
- Earlier commit ids (`ace495bd`, `93985b93`, `5c15eeb3`) are not ancestors
  of `main`, but their content is there; it arrived through the team's
  squash-merged pull requests.
- I cannot push, fetch or switch branches myself. Lovable sends commits to
  GitHub after each turn, and a pull request is opened from a draft. If
  `main`'s protection sends the work to a `lovable-sync` branch, the merge
  itself is a step for someone with write access on GitHub.
