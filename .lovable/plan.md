# Homepage refresh and whole-site health pass

## What stays exactly as it is

- The top menu. On wide screens it stays a horizontal bar under the logo
  (About Arthritis, Managing Arthritis, Community & Support, Get Involved,
  Research, Resources, Shop, Donate Now, Ways to Help). It will not become a
  side menu, and its links, order and wording do not change.
- A check is added that fails if the wide-screen menu ever stops being a
  horizontal bar at the top of the page.
- Brand name, charity details, medical wording, reviewer details and the
  search listings reworded on 5-16 December.

## Step 1 - Homepage (what visitors see)

Seen in the preview today: the main heading runs to five large lines, so on a
laptop the two buttons sit near the bottom of the screen and the photo is
small beside a large empty red area.

1. Opening section: keep the heading wording, set it smaller and tighter so
   the heading, intro and both buttons fit on one laptop screen; make the
   photo larger so it balances the text.
2. Move the long safety note out from under the buttons into a compact strip
   directly below the opening section, so it is still shown in full but no
   longer pushes the buttons down.
3. "Browse all blogs" link: it is currently red text, which breaks the
   site's colour rule (text is black, red is for buttons). Change to black
   text with a red outline.
4. Even spacing and matching heading sizes across the homepage sections
   (people, start path, exercises, tools, answers, conditions, impact,
   donate), and gentle fade-in as each section scrolls into view, switched
   off for visitors who ask for reduced motion.
5. Check on desktop, laptop and phone, in normal and high-contrast modes.

## Step 2 - Search, AI assistants and answer engines (homepage)

Most of this was done in earlier passes, so this step is check-then-fix, not
a rewrite:

1. Build the site and read the homepage as a search engine and an AI
   assistant receive it: title, description, sharing preview, headings and
   the organisation details in the page data.
2. Fix any mismatch between that first response and what the page shows
   after it loads.
3. Confirm the two summary files for AI assistants still list only current
   pages after the homepage changes.
4. Report before and after; change nothing that already passes.

## Step 3 - Behind the scenes

1. Run the security scan and the database health check and report what they
   find. Fix only clear, low-risk items; anything that changes who can read
   or write data is reported for a decision first.
2. Measure homepage loading speed before and after Step 1 so the refresh
   does not make it slower.
3. Run the full test suite and the build.

## Not included (still waiting on Louis)

- Short answer blocks on medical pages and naming him as reviewer on more
  guides.
- PostHog visitor tracking.
- Further rewrites of search listings before about 12 January, when four
  weeks of figures exist.

## Optional idea

On phones and small laptops the menu opens from a button as a panel sliding
in from the right. The plan leaves that as it is. If you would rather it
drop down from the top bar instead, say so and I will add it.

## Technical details

- Files: `src/components/landing/OAHero.tsx`, `src/pages/Index.tsx`, the
  landing band components, `src/index.css` for shared section spacing and a
  CSS-only reveal (no Framer Motion; honours `prefers-reduced-motion`).
- `src/components/Header.tsx` is not edited. New test beside the existing
  header/home tests asserts `nav[aria-label="Main navigation"]` keeps its
  `xl:flex` horizontal layout inside the sticky `<header>`.
- The opening section is also painted before the app starts (covered by
  `bootHero.test.ts`); any size change is applied to both so there is no
  jump, and `home-structure.test.ts` is updated only where the order of the
  safety note changes.
- White text on solid red and the AA-calibrated red stay as set on 15 Dec.
- Static head parity is checked against the built `dist/index.html`;
  fixes go through the existing head sources, not new ones.
- Nothing is published; Louis reads the homepage before it goes live.
