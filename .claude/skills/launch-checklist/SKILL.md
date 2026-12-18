---
name: launch-checklist
description: The steps before this Astro site replaces the live onosys.com. Use when preparing the launch, or when asked what is left before going live.
disable-model-invocation: true
---

# Launch checklist

Work through these in order and report each one as done, not done, or needs a decision from the team.

1. **Placeholders.** Read "Not real yet" in CLAUDE.md. Each item there must be real or removed:
   - the demo form posts to a real endpoint and shows an error when it fails;
   - LinkedIn points at a real page;
   - a lawyer has approved the Cookie Policy (a draft written for this site) and the gaps listed for the
     Privacy Policy and the Terms;
   - the review arrows on the homepage work or are gone;
   - sample content (Fennel & Fire, the two sample Careers roles, the reworded reviews) is replaced with
     content the team has approved.
2. **URLs.** List every page of the live www.onosys.com (its sitemap) and check each one has a page here
   or a redirect planned at the host. Paths must match exactly, without a trailing slash.
3. **The launch switch.** Set `SITE.indexable` to `true` in `src/config/site.ts`. The tests check that the
   real pages then get `index, follow` and that the previews and the 404 stay `noindex`. The switch also
   lets the cookie banner load Google Tag Manager and HubSpot (`TRACKING` in the same file, the live
   site's IDs): ask the team whether they are still the ones to use, and after the switch check in a
   browser that nothing loads before Accept, both load after it, and Decline removes their cookies.
4. **Checks.** `npm run build` (types, tests, build), then the `seo-auditor` agent on `dist/`, then the
   pages on a phone (`npm run phone`).
5. **The domain.** The team decides where www.onosys.com is served from. On GitHub Pages: set www.onosys.com
   as the custom domain (Settings, Pages), build `main` without a base path (in
   `.github/workflows/pages.yml`, `build main / site false` and `build dev /dev site/dev true`, and the
   same lines in `tests/data.test.ts`), and the dev copy moves to www.onosys.com/dev, still noindex. Pointing
   www at the new host replaces Webflow, so agree the moment with the team, and check that onosys.com
   (without www) still redirects to www.
6. **After the switch at the host.** Submit `https://www.onosys.com/sitemap-index.xml` in Google Search
   Console, and check a few pages with its URL inspection.
