# Replace the existing Weglot key

## Goal
Use the Weglot key you supplied without adding a second translation script or changing the site's existing privacy protections.

## Confirmed setup
- `index.html` already loads `public/security/weglot-consent.js`.
- That loader uses a different client-side key and starts Weglot only after preferences consent.
- It includes a warning for translated medical content and prevents duplicate initialization.

## Change
Replace only the key value in the existing loader with the supplied value. Preserve consent checks, asynchronous loading, duplicate-initialization protection and the translation warning. Do not insert the pasted inline snippet into `index.html`.

Leave languages, page content, navigation, search metadata, dependencies and security settings unchanged. Do not publish as part of this request.

## Verification
- Add a focused test for the loader's existing consent and single-initialization behaviour, without printing the key.
- Check that Weglot is not requested before consent and is requested once after consent.
- Check translation and the warning on an available non-English language, including navigation to another page and returning to English.
- Read the latest build check and run the focused tests.
- If Weglot rejects the key or domain, report that clearly rather than changing account settings or purchasing a plan.

## Technical details
The implementation change is limited to the `KEY` constant in `public/security/weglot-consent.js`. The supplied value is for the existing browser integration; this task does not introduce a private server credential or a new service connection.

## Completion
Report what was verified and any Weglot account restrictions that remain. The published site will not receive the update until a separately approved publication.