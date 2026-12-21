<!-- The base branch is dev. Only a release pull request (dev into main) targets main. -->

## What changed

<!-- One or two sentences, in plain words. -->

## Why

<!-- The request, the Figma frame, or the problem it fixes. -->

## Where to look

<!-- Each page this changes, and what to look at. Check at 1440 wide and at 390 wide (phone). -->

- `/`

## Screenshots

<!-- For a visible change: before and after, at 1440 and at 390. Otherwise write "No visible change". -->

## Checks

- [ ] `npm run build` passes (types, lint, tests, build)
- [ ] Looked at every changed page at 1440 and at 390, with no sideways scroll
- [ ] Page or style changes: the `mobile-check` agent found nothing left to fix on phones and tablets
- [ ] The `code-reviewer` agent found nothing left to fix
- [ ] Page, text, heading, image or link changes: the `seo-auditor` agent found nothing left to fix
- [ ] Anything not real yet (placeholder text, a link that goes nowhere) is listed in CLAUDE.md under "Not real yet"

GitHub runs the Checks workflow on this pull request (rules, lint, types, tests, build). Wait for it to
turn green; if it is red, click Details, fix it on the same branch and push.

## Not done, or questions for the reviewer

<!-- Write "None" if there is nothing. -->
