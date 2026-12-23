# Onosys website

The redesigned onosys.com marketing site, built with Astro from the Figma file "onosys" (section `202:2`).
It shows the 1440 desktop design from 1024 px up, and a phone and tablet layout below that.

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:4195. To open it on a phone on the same network, use `npm run phone` instead.

`npm test` runs the unit tests. `npm run lint` checks the code and the CSS (`npm run lint:fix` fixes
what it can). `npm run build` checks the types, lints, runs the tests and builds the static site into
`dist/`. `npm run preview` serves that build.

## Online

GitHub builds and publishes the site on every push to `main` or `dev`:

- `main`: https://alexandrubancila-payforge.github.io/onosys/
- `dev`: https://alexandrubancila-payforge.github.io/onosys/dev/

Both stay out of Google until launch, and `dev` for good. The workflow is
`.github/workflows/pages.yml`, and the details are in CLAUDE.md under "Hosting".

To turn it on the first time (the repository must be public on a free GitHub plan): Settings, Pages, and
under "Build and deployment" set Source to "GitHub Actions".

## Changes

Work happens on its own branch, started from `dev`. Every change goes into `dev` through a pull request
that Alexandru reviews and merges, and `dev` goes into `main` (the released site) in a release pull
request, also merged by Alexandru. Claude can open the pull request for you ("open a PR"), but it never
merges. GitHub checks every pull request (`.github/workflows/checks.yml`): the branch and title, lint,
types, tests and the build. The steps are in CLAUDE.md under "Branches and pull requests".

## Pages

| Address | Page |
|---|---|
| `/` | Homepage (version D, "Seamless") |
| `/about-us` | About us |
| `/onosys-in-action` | Onosys in action |
| `/careers` | Careers |
| `/contact-us` | Contact us |
| `/privacy-policy` | Privacy Policy |
| `/terms-and-conditions-of-use` | Terms and Conditions of Use |
| `/cookie-policy` | Cookie Policy |
| `/preview/home-a`, `/preview/home-b`, `/preview/home-c` | Homepage versions A, B and C, design previews kept out of search |

The site shows version D only. The other versions open by their address; a bar at the bottom of them leads back to D.

## Before launch

- Set `SITE.indexable` to `true` in `src/config/site.ts`. Until then every page is `noindex`.
- Connect the demo form to a real endpoint.
- Point the LinkedIn, Privacy Policy and Terms links at real pages.

How the code is organised, the naming rules and the SEO rules are in [CLAUDE.md](CLAUDE.md).
