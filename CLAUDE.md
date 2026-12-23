# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

The redesigned onosys.com marketing site, built from the Figma file "onosys" (section `202:2`). Astro 7,
static output, plain CSS and TypeScript. No UI framework: the few interactive parts are small `<script>`s.
It started as Daniel's Vite and React prototype and was rebuilt in Astro with the same design.

- From 1024 px up the page is the 1440 Figma design, scaled down to fit the window.
- Below 1024 px it switches to a fluid phone and tablet layout. Figma has no phone frames: those rules were
  written from the desktop design.

## Commands

```bash
npm install
npm run dev        # http://localhost:4195 (fails if the port is taken, it does not move)
npm run phone      # same, also on the local network to open on a phone
npm run check      # astro check: type errors in .astro, .ts and test files
npm run lint       # ESLint (code, accessibility, code style) and Stylelint (CSS)
npm run lint:fix   # fix what the linters can fix by themselves, such as quotes and semicolons
npm test           # the unit tests (Vitest), about a second
npm run test:watch
npm run test:phone # after a fresh build: every page in Chrome from 360 to 1023 wide, none may scroll sideways
npm run build      # types, lint, tests, then build into dist/
npm run preview    # serve dist/ as it will be deployed
```

Run `npm test` after every change and `npm run build` before a commit. Node 22.23.4 or newer, 24.16 or
newer, or 26.3 or newer: Astro and the linters need those (`engines` in `package.json`).

## Pages

| URL | File | Notes |
|---|---|---|
| `/` | `src/pages/index.astro` | Homepage D "Seamless", the default version (see Site versions): homepage A's sections in the seamless look, Solutions as a stack of wide cards (`SolutionsSection layout="stack"`). Code only, phone layout from A |
| `/about-us` | `src/pages/about-us.astro` | Figma `202:2027` |
| `/onosys-in-action` | `src/pages/onosys-in-action.astro` | Figma `202:2289` |
| `/careers` | `src/pages/careers.astro` | Figma `202:2520` |
| `/contact-us` | `src/pages/contact-us.astro` | Figma `202:2853` |
| `/faq` | `src/pages/faq.astro` | The blog: the live onosys.com keeps it at `/faq` (its first posts answered common questions). Not in Figma. Every post's title and summary, word for word, in `data/blog.ts`; sections in `components/blog/`. Each card shows the post's cover (`cover` in `data/blog.ts`) and opens the post's page |
| `/news` | `src/pages/news.astro` | Not in Figma. The live onosys.com's announcements, word for word, in `data/news.ts`, grouped by year; sections in `components/news/`. With `/faq`, listed in `RESOURCE_PAGES`, the header's Resources menu, and shares its first screen (`sections/ResourcesHero`) |
| `/faq/<slug>`, `/news/<slug>` | `src/pages/faq/[slug].astro`, `src/pages/news/[slug].astro` | Not in Figma. One page per post and announcement (66 and 20), at the live addresses. The text, word for word, is Markdown in `data/articles/`, one file per article: the address is the `slug` in its frontmatter, not the file name (some live addresses break the naming rules). The title, summary and search text are in `data/blog.ts` and `data/news.ts`. Sections in `components/article/`: beside the text, a bar that stays in view (`ArticleAside`: the sections, sharing, a demo) |
| `/solutions/ordering`, `/solutions/marketplace`, `/solutions/call-center-technology`, `/solutions/catering-service-management`, `/solutions/delivery`, `/solutions/pizza` | `src/pages/solutions/` | Figma section `273:57260` (drawn in the seamless look). Built from `components/solutions/` and `data/solutions.ts`, styles in `pages/solutions.css`. Listed in `SOLUTION_PAGES`, the header's Solutions menu |
| `/partners`, `/partner-deal-registration` | `src/pages/` | Not in Figma. The live site's partner logos by kind, and the deal registration form (two steps). Built from `components/partners/` and `data/partners.ts`, styles in `pages/partners.css`, with the Solutions pages' parts. Partners is the last item of the Solutions menu, as on the live site |
| `/onosys-vs-olo`, `/landing/onosys-vs-lunchbox` | `src/pages/`, `src/pages/landing/` | Not in Figma. The live site's comparison pages, unlinked there too (listed in `COMPARE_PAGES`). Built from `components/compare/` and `data/compare.ts`, styles in `pages/compare.css` |
| `/landing/guide-to-online-ordering-and-delivery`, `/landing/6-things-weve-learned-about-online-ordering-after-covid` | `src/pages/landing/` | Not in Figma. The live site's two guide downloads: a form, then a link to the guide's PDF. Built from `components/guides/`, styles in `pages/guides.css` |
| `/privacy-policy`, `/terms-and-conditions-of-use`, `/cookie-policy` | `src/pages/` | Not in Figma. The text is Markdown in `src/data/legal/`: Privacy and Terms copied from the live onosys.com, the Cookie Policy written for this site |
| `/preview/home-a` | `src/pages/preview/home-a.astro` | Homepage A, "Product first" (Figma `202:3`, iteration 2 `241:1710`), in the classic look. The homepage until 2026-12-19. Design preview: `noindex`, not in the sitemap |
| `/preview/home-b`, `/preview/home-c` | `src/pages/preview/` | Homepages B "Bento" (`202:541`) and C "Editorial" (`202:1099`). Design previews: `noindex`, not in the sitemap, no phone layout |
| 404 | `src/pages/404.astro` | `noindex` |
| `/robots.txt` | `src/pages/robots.txt.ts` | Generated |
| `/sitemap-index.xml` | `@astrojs/sitemap` | Generated at build, leaves out `/preview/` and the 404 |

The URLs match the live onosys.com, so existing links keep working after launch. Keep it that way.

### Site versions

The site shows version D only (Daniel, 2026-12-22). A version is a homepage and the look of every other page
(`HOME_VARIANTS` in `src/config/site.ts`). D is the default (`DEFAULT_VERSION`), with its homepage at `/`. A, B and C
are hidden (`inSwitcher: false`): their homepages still open at `/preview/home-a`, `-b` and `-c`. The switcher
(`VersionSwitcher`, bottom left) shows only where there is something to pick: today on those previews, to go back to
D. A version picked before it was hidden is ignored. To compare versions again, set `inSwitcher` back to `true`; the
rest of this section then applies on every page.

- `classic` (A, B, C): the coloured bands of the Figma pages.
- `seamless` (D): one paper ground with no hard edge between sections. Light bands lose their colour, dark ones
  become rounded islands inset from the window, and the last dark band runs into the footer. All of it is in
  `src/styles/seamless.css`, keyed on `<html data-look="seamless">`, and it works from the band tones
  (`band--moss`, `band--paper`...), so a new page gets it without rules of its own. Behind it all sits `PageGround`:
  a fine paper grain and a soft butter-and-mint light that drifts after the mouse (resting on touch screens and
  under reduced motion).

A homepage is built with its own version on `<html>` and remembers it in local storage. Every other page is
built in the default look (seamless), and a script in `BaseLayout` applies the picked version before first
paint. On a homepage the switcher's options go to the other homepages; on other pages they change the look in
place. Links to the homepage at `/` (the logo, Solutions, Resources) follow the version (`src/lib/version.ts`).
Without JavaScript every page is seamless.

## Folder structure

```
src/
  pages/              One file per URL. Composes sections and sets SEO; no markup of its own.
  layouts/
    BaseLayout.astro  Every page: <head> and SEO, fonts, base styles, page scaling, entrance animations.
  components/
    <page>/           Sections used by one page or one group of pages: home/, about/, in-action/, careers/,
                      contact/, legal/, solutions/, partners/, compare/, guides/, blog/ (the page at /faq),
                      news/, article/ (a Blog post's or an announcement's page).
    layout/           Site chrome: SiteHeader (it scrolls away with the first block, then slides in on a bar of its
                      own once the block has passed), NavMenu (the Solutions, Resources and Company menus),
                      SiteFooter, VersionSwitcher, CookieBanner,
                      PageGround (the seamless look's paper: fine grain and a soft light that follows the mouse).
    sections/         Whole sections shared by pages: ClosingBand, ResourcesHero (the Blog and News first screen).
    cards/            Product cards drawn in the design: MenuCard, Ticket, OrderCard, ReadyCard... And ArticleCard,
                      the card of a Blog post or an announcement.
    forms/            DemoForm (also the guide forms, through its props), FormFields (the fields of a form,
                      from a list in data/forms.ts), DemoDialog ("Schedule a demo" as a dialog on every page:
                      BaseLayout renders it, and any link with `data-demo-open` opens it).
    brand/            Logo, Pin, Grain, ShaderGround (the moving mesh gradient, Paper Shaders),
                      TouchGround (the dots on every page's footer island, WebGL; SiteFooter renders it).
    ui/               Small building blocks: Band, Icon, Badge, Food, LogoImage, Photo.
  data/               Content lists, typed: brands.ts (logos, reviews), home.ts (features, news...),
                      solutions.ts (the Solutions pages, with their hero lights in HERO_GLOWS),
                      partners.ts, compare.ts, guides.ts, forms.ts (the fields of every form),
                      dishes.ts (the sample dishes' photos and crops, for every card that lists them),
                      blog.ts and news.ts (the live onosys.com's blog posts and announcements),
                      articles.ts (loads their text: Markdown in articles/blog/ and articles/news/).
                      legal/: the Privacy Policy, the Terms and the Cookie Policy, in Markdown.
  config/site.ts      Site-wide facts: URL, the company's legal name, the launch switch, phone, emails, nav pages, homepage paths,
                      the analytics IDs.
  lib/                Helpers: seo.ts (structured data), images.ts (photo formats and quality), style.ts,
                      paths.ts, motion.ts (stagger, step), icons.ts, money.ts (prices and totals),
                      pin.ts (the logo's shape, shared by Pin and TouchGround), version.ts (site versions),
                      ids.ts (ids unique on the page, for SVG masks), articles.ts (dates, photos in an article's text),
                      form-check.ts (the forms' checks and thank-you), dialog.ts (a dialog that closes softly;
                      its look is styles/components/dialog.css), tabs.ts (tabs and their panels, by click and
                      keyboard), reading-mark.ts (marks the section being read in a list of links),
                      floating-bar.ts (when the header's bar comes and goes).
  styles/
    tokens.css        Brand tokens: colours, fonts, easing, shadows.
    base.css          Reset, layout, type, buttons, entrance motion, phone scaling helpers.
    seamless.css      The seamless look of site version D, on every page (see Site versions).
    components/       One stylesheet per shared component that needs one.
    pages/            One stylesheet per page.
  assets/images/      Pictures, optimised at build: food/, people/, team/, cases/, logos/ (trusted/, reviews/,
                      marketplaces/, delivery/), screens/ (the live onosys.com's screens), articles/ (the Blog's and
                      News's pictures, from the live onosys.com; covers/, the Blog's), textures/.
public/               Files served as they are, at fixed URLs: favicon, touch icon, logo.png, social card.
tests/                Vitest: lib/, components/, pages, conventions, data, hooks, phone/ (see Tests).
.github/              The pull request template, dependabot.yml, and the workflows: pages.yml (GitHub
                      Pages) and checks.yml (pull requests).
.claude/
  agents/             The project's Claude Code agents (see Agents).
  skills/             Project skills: open-pr, add-photo, launch-checklist (see Skills and hooks).
  hooks/              Scripts run by the hooks in settings.json.
```

Where a new piece goes:

- Used on one page: `src/components/<page>/`.
- Used on two or more pages: the shared folder for its kind (`ui/`, `cards/`, `sections/`...).
- A list of content (cards, people, brands): `src/data/`, then map over it in the section.
- A fact used in several places (phone, email, a URL): `src/config/site.ts`.

## Naming

| What | Rule | Examples |
|---|---|---|
| Components | PascalCase `.astro`, named for what they are. Sections end in `Section`, `Hero` or `Band` | `HomeHero`, `PerksSection`, `RoleCard` |
| Pages | kebab-case, the file name is the URL | `about-us.astro` serves `/about-us` |
| Stylesheets | kebab-case, named for their page or component | `pages/in-action.css`, `components/site-header.css` |
| Images | kebab-case, say what the picture shows, in a folder for its kind | `food/smash-burger.jpg`, `people/call-center-agent.jpg`, `logos/trusted/pizza-ranch.png` |
| `.ts` modules | kebab-case files | `lib/paths.ts` |
| Code | camelCase functions and variables, PascalCase types, UPPER_SNAKE for constant data | `pagePath`, `HomeVariant`, `TRUSTED_BY` |
| CSS classes | kebab-case, modifiers with `--`, the file's prefix | `.btn--butter`, `.ab-photo`, `.cr-pill--a` |
| Data attributes for scripts | `data-` plus what it marks | `data-nav-toggle`, `data-demo-form` |

Never name a file after its position or a guess (`img_1.jpg`, `g_burger.jpg`, `action_2.jpg`, `Section3`).

Class prefixes: homepages A and D and shared components have none. About `.ab-`, In action `.ia-`, Careers `.cr-`,
Contact `.ct-`, the Solutions pages `.sl-`, Partners and deal registration `.pt-`, the comparison pages `.vs-`,
the guide pages `.gd-`, the legal pages `.lg-`, Blog `.bl-`, News `.nw-`, an article `.ar-`, 404 `.nf-`, preview B
`.hb-`, preview C `.hc-`. Homepage D has no
stylesheet of its own (it is A's sections in `seamless.css`). A new
page gets a new two-letter prefix.

## How a page is put together

A page file only imports and composes. Follow `src/pages/careers.astro`:

```astro
---
import '../styles/pages/careers.css'
import CareersHero from '../components/careers/CareersHero.astro'
import PerksSection from '../components/careers/PerksSection.astro'
import SiteFooter from '../components/layout/SiteFooter.astro'
import BaseLayout from '../layouts/BaseLayout.astro'
---

<BaseLayout title="..." description="..." breadcrumb="Careers">
  <CareersHero />
  <main>
    <PerksSection />
  </main>
  <SiteFooter />
</BaseLayout>
```

- A section is one visual band. Most use `<Band tone="paper">`, which gives the coloured ground and the
  1440 `.wrap`.
- Components declare `interface Props` at the top, with a short doc comment on anything that isn't obvious.
- The header sits inside the first band (`<SiteHeader />`, or `<SiteHeader light />` on a paper band),
  because it is drawn on that band's colour.

To add a page:

1. Create the page file and its folder in `src/components/`.
2. Create its stylesheet with a new prefix.
3. Add it to `COMPANY_PAGES` in `src/config/site.ts` if it belongs in the menu.
4. Write the phone rules.
5. Add it to `PAGES` in `tests/pages.test.ts`, so its SEO and links are tested.
6. Run `npm run build`, then the `seo-auditor` agent.

## Styling

- **Plain global CSS.** The component or page that owns a stylesheet imports it in its frontmatter. Don't
  use `<style>` blocks in components: one file per owner keeps the prefixes easy to search.
- **Cascade layers.** Every stylesheet wraps its rules in one layer: `tokens`, `base`, `components`, `pages`,
  `look` (only `seamless.css`, a site version's look over every page) or `preview` (the design previews B and C).
  BaseLayout declares that order, and a later layer wins whatever order the files load in.
  A rule left outside a layer beats every layer, so always put new rules inside the file's layer block.
- **Tokens.** Colours, fonts, easing and shadows come from `src/styles/tokens.css` (`var(--moss)`,
  `var(--font-head)`...). A few one-off tints from Figma are written out where they are used.
- **Sizes.** Use px values from the Figma frame at 1440.
- **Phone rules.** Each stylesheet ends with its phone block, inside its layer:
  - `@container page (max-width: 1023px)` for phones and small tablets;
  - optionally `@container page (min-width: 640px) and (max-width: 1023px)` where two columns fit.

  Use container queries on `page`, not media queries: `.page` is scaled with `zoom`, and the container query
  sees its real width. Media queries are only for things outside `.page`, such as the version switcher.
- **Pictures drawn at fixed positions** (first-screen art, the pizza band): wrap them in
  `<div class="art x-art"><div class="art-frame">...</div></div>`. On desktop this changes nothing. In the
  phone block, set the window into the 1440 frame with `--art-x`, `--art-y`, `--art-w` and `--art-h`
  (at most 720 wide). The picture then shows as one image scaled by `--art-scale`. See `about.css` and
  `base.css`.
- **Inline styles.** Astro does not add `px` to numbers in `style={{ }}`, so write the unit:
  `` style={{ width: `${width}px` }} ``.

## Images

Every photo is made at build as AVIF, with WebP for browsers that can't read AVIF, at the sizes the page
needs. The qualities in `src/lib/images.ts` were measured on every photo in the site: each file stays at
SSIM 0.99 or more against the original, so the loss can't be seen. Don't lower them to save bytes. The
`add-photo` skill walks through adding one.

- Pictures go in `src/assets/images/<group>/` and are imported. Never link a photo from CSS: the build can
  drop the file, and the tests fail.
- A photo that carries content (a portrait, a case study): `Photo` (`ui/Photo.astro`) with `alt`,
  `widths` (the desktop size, its double, the widest phone size) and `sizes`. The `<picture>` is the box in
  the layout: style it through `pictureClass`.
- A photo used as cropped or zoomed art: `photoBackground()` in the `style` attribute, joined with other
  styles by `joinStyles()`. The stylesheet keeps `background-position`, `-size` and `-repeat`.
- Portraits, and photos made 480 px wide or less: pass `FINE_QUALITY`.
- Client logos: `LogoImage`, which fits a logo into a box.
- A photo in an article's Markdown (`data/articles/`): a paragraph of its own,
  `![What it shows](photo:articles/file.jpg)`, with `"small"` after the file for a portrait beside the text.
  `ArticleText` draws it with `Photo`; Markdown alone would make neither AVIF nor the measured qualities.
- A Blog post's cover: `articles/covers/<the post's Markdown file name>.jpg`, as `cover` in `data/blog.ts`.
- Tiling textures (`textures/grain.webp`) are the one exception: stored in their final format, linked
  from CSS.
- `public/` is only for files that need a fixed URL.
- `alt` describes the picture. Decorative pictures get `alt=""`, or `aria-hidden="true"` on a div.

## Scripts and motion

- **Scripts.** Interactive behaviour is a `<script>` in the component that needs it, in TypeScript. Astro
  bundles it and runs it once per page, so it must find every copy of the component by its `data-`
  attribute. See `SiteHeader` (phone menu), `NavMenu`, `RoleCard`, `DemoForm` and `ArticleAside`.
- **Entrances.** Put `data-reveal` on an element (or `data-reveal="pop"`, `"turn"`, `"drop"`,
  `"surface"`), plus `style={stagger(i)}` for its place in a stagger. BaseLayout adds `.is-in` when it
  scrolls into view. Elements are only hidden once `.js` is on `<html>`, so the page reads without
  JavaScript. `prefers-reduced-motion` turns the movement off. On a first screen use `data-enter` instead
  (same names and stagger): it plays as soon as the page shows, without waiting for the scripts
  (`HomeHero`, `SolutionHero`; cards take an `enter` prop).
- **Cookies.** The site sets no cookies of its own. `CookieBanner` (on every page, from BaseLayout) asks
  once and keeps the answer in local storage (`src/lib/consent.ts`); "Change your cookie choice" in the
  Cookie Policy opens it again. Google Tag Manager and HubSpot (`TRACKING` in `src/config/site.ts`) load only after Accept, and
  only on the launched site: never before launch, never on the dev copy. Anything else that sets cookies
  or loads a script from another site goes through the banner too, and into the table in the Cookie
  Policy (`src/data/legal/cookie-policy.md`).

## SEO

- Every page goes through `BaseLayout` with:
  - `title`: at most 60 characters, ending in ` | Onosys`, unique;
  - `description`: 120 to 160 characters, unique;
  - `breadcrumb`: the page's name, on inner pages;
  - `pageType`: the schema.org type (`AboutPage`, `ContactPage`...).
- One `<h1>` per page. Headings go down one level at a time.
- **The launch switch.** `SITE.indexable` in `src/config/site.ts` is `false` until launch, so every page is
  `noindex`. Set it to `true` when the site replaces the live one. It also lets the cookie banner load the
  analytics after a visitor accepts (see Scripts and motion, Cookies).
- **Pages kept out of search for good.** Pass `noindex` for pages that must never be indexed (previews,
  404). They get no canonical tag and no structured data, and the sitemap leaves them out (add new ones to
  its filter in `astro.config.ts`).
- **URLs.** kebab-case, no trailing slash (`trailingSlash: 'never'`, `build.format: 'file'`). Canonicals use
  `https://www.onosys.com`.
- **Structured data** comes from `src/lib/seo.ts`:
  - the homepage gets Organization, WebSite and WebPage;
  - inner pages get a WebPage type and a BreadcrumbList;
  - a Blog post or an announcement also gets a BlogPosting or NewsArticle (`article` prop), `og:type` article,
    and a middle breadcrumb, Blog or News (`parent` prop). Only News states a date: the Blog shows none.

  Only state what is true on the page.
- **Social card.** `public/social-card.jpg` (1200 x 630) is used for every page.
- **Links.** Internal links, and files from `public/`, go through `withBase()` from `src/lib/paths.ts`:
  `<a href={withBase('/about-us')}>`, `withBase('/#demo')`, `withBase('/favicon.svg')`. Never write
  `href="/about-us"` directly: the site is also served under `/onosys` on GitHub Pages, where that link
  breaks, and the tests refuse it written in markup. Section links use anchors (`/#demo`), and the ids must
  exist. A link to a section of the page it is on can be a plain `#demo`.
- **Fonts** are self-hosted from Fontsource, and the two text fonts are preloaded.

## Hosting

The site is static files on GitHub Pages, built by `.github/workflows/pages.yml` on every push to `main`
or `dev`. Each push rebuilds both branches and publishes them together:

| Branch | Address | In search |
|---|---|---|
| `main` | https://alexandrubancila-payforge.github.io/onosys/ | `noindex` until launch (`SITE.indexable`) |
| `dev` | https://alexandrubancila-payforge.github.io/onosys/dev/ | Never: built with `PUBLIC_NOINDEX=true` |

- The build is `npm run build`, so a type error, a lint error or a failing test stops the deploy, and the site already
  online stays as it was. Both branches go online together, so a broken `main` also holds back `dev`.
  After each build the workflow checks that every `href` and `src` starts with that copy's base path.
- The base path comes from `BASE_PATH` (`/onosys`, `/onosys/dev`); without it the site builds for the
  root of a domain, as on www.onosys.com. That is why links go through `withBase()` (see SEO, Links).
  Canonicals, Open Graph, structured data and the sitemap always use `https://www.onosys.com`.
- GitHub serves `about-us.html` at `/onosys/about-us`, and unknown addresses get `main`'s `404.html`
  (also under `/onosys/dev/`).
- Work branches are not published. A pull request into `dev` or `main` gets the Checks workflow instead
  (see Branches and pull requests).
- GitHub builds with the latest Node 22 (`.nvmrc`).
- To see the build as GitHub Pages serves it: `BASE_PATH=/onosys npm run build`, then
  `BASE_PATH=/onosys npx astro preview --port 4196` and open http://localhost:4196/onosys/ (in the
  desktop app, the `github-pages` preview in `.claude/launch.json`).
- Anyone with the link can open the site, and the repository is public. Until the demo form sends, share
  the link with the team and the people meant to see the work, not more widely.
- www.onosys.com still points to the old Webflow site. Moving it is a launch step (`/launch-checklist`),
  never part of another change.

## Tests

Vitest runs through Astro's Vite setup, so tests render real components and whole pages with the Astro
container API (`tests/render.ts`), the way the build does.

| File | Checks |
|---|---|
| `tests/lib/` | The helpers in `src/lib/` |
| `tests/components/` | LogoImage, Photo, SiteHeader, DemoForm on their own |
| `tests/pages.test.ts` | Every page: one h1 and heading order, title and description length, unique titles, alt on every image, unique ids, internal links and `#anchors` that exist, canonical and structured data, noindex on previews and the 404, the launch switch. Every Blog post and announcement too, with checks of its own: no Markdown left unread, photos as AVIF |
| `tests/conventions.test.ts` | The rules of this file that can be read from the files: names, cascade layers, class prefixes, no photos in CSS, no `<style>` blocks, internal links through `withBase()`, no unused images |
| `tests/data.test.ts` | Site config, content lists, robots.txt, the GitHub workflows and Dependabot, the lint setup |
| `tests/hooks.test.ts` | The Claude Code hooks in `.claude/hooks/` |
| `tests/phone/` | Every built page in Chrome at 360, 390, 768 and 1023 wide, in the seamless look (and the classic one, while the switcher offers it): no sideways scroll, and when there is, what sticks out. Not in `npm test`: it needs Chrome installed and takes under a minute. It checks `dist/` as it is, so rebuild first (`npm run build`), then `npm run test:phone` (with the build's `BASE_PATH`, if it had one) |

- A new page goes in `PAGES` in `tests/pages.test.ts`.
- A new helper, or a component with logic, gets a test beside the others.
- One file: `npx vitest run tests/pages.test.ts`.

## Branches and pull requests

Two long-lived branches, both changed only by pull requests that Alexandru reviews and merges:

- `dev`, the development branch. Every change goes here first.
- `main`, what is released. It only takes `dev`, in a release pull request (`dev` into `main`), opened
  when Alexandru asks for one.

```
design/careers-hero ──PR──▶ dev ──release PR──▶ main
```

Claude may push a work branch and open a pull request into `dev`. Claude never merges, never pushes to
`dev` or `main`, never turns on auto-merge, and never opens a pull request into `main` from anything but
`dev`. The `no-merge` hook and the `deny` rules in `.claude/settings.json` enforce this, so don't look for
a way around them. To open one, follow the `open-pr` skill.

**Branch.** Never work on `dev` or `main`. Start from an up-to-date `dev` (`git fetch`, then
`git switch -c <branch> origin/dev`) and name the branch `<kind>/<what-it-does>` in kebab-case:

| Kind | For | Example |
|---|---|---|
| `design/` | How something looks: spacing, sizes, colours, motion | `design/careers-hero-spacing` |
| `content/` | Text, photos, logos | `content/new-leadership-photos` |
| `feat/` | A new page or section | `feat/pricing-page` |
| `fix/` | Something broken | `fix/phone-menu-focus` |
| `chore/` | Tooling, setup, dependencies | `chore/update-astro` |

One branch holds one change. Unrelated fixes get their own branch.

**Before a pull request**, all of these:

1. `npm run build` passes (types, lint, tests, build). `npm run lint:fix` fixes most lint errors.
2. Every page the change touches looks right at 1440 wide and at 390 wide, with no sideways scroll. The
   `mobile-check` agent checks the phone and tablet widths.
3. The `code-reviewer` agent finds nothing left to fix.
4. If text, headings, images, links or SEO changed: the `seo-auditor` agent finds nothing left to fix.
5. If the change follows a Figma frame: the `design-check` agent, when the Figma tools are connected.
6. Anything still fake (sample text, a link that goes nowhere) is listed under "Not real yet".
7. Nothing generated or private is committed: no `dist/`, `.env` or `.claude/settings.local.json`.

**Commits.** One line in English, in the imperative, at most 72 characters, saying what changed:
`Tighten the careers hero spacing on phones`. Never `fix`, `update` or `wip`.

**The pull request.** Into `dev` (`gh pr create --base dev`). The title is like a commit message. The
description follows `.github/pull_request_template.md`, which GitHub fills in: what changed, why, which
pages to look at, screenshots at 1440 and 390 for anything visible, the checks above ticked only when they
were done, and what is not done. Review changes go on the same branch, and the pull request updates by
itself.

**Checks on GitHub.** Every pull request into `dev` or `main` runs `.github/workflows/checks.yml`, and
GitHub shows the result on the pull request: a green tick, or a red cross with the step that failed. Click
**Details** next to it to read why. Fix it on the same branch and push: the checks run again.

| Check | Fails when |
|---|---|
| Pull request rules | The branch name doesn't follow the table above; a pull request into `main` comes from anything but `dev`; the title is longer than 72 characters or only says `fix`, `update` or `wip` |
| Lint, types, tests and build | `npm run lint`, `npm run check`, `npm test` or the build fails, a built page has an address without the GitHub Pages base path, or a page scrolls sideways at 360, 390, 768 or 1023 wide (`npm run test:phone`: the error names the page and what sticks out) |

Once Alexandru makes them required in the repository's rules, a pull request can't be merged until both
are green. Dependabot (`.github/dependabot.yml`) opens a pull request into `dev` once a month with
package and GitHub Actions updates; it goes through the same checks and the same review. It skips
TypeScript 7 for now, because `astro check` and typescript-eslint don't accept it yet (the note in
`dependabot.yml` says when to remove that).

**For people who don't write code** (the designer, for example). Talk to Claude in plain words, in any
language. A good way to work:

1. Say what you want and where: "On the Careers page, make the hero title smaller on phones, like Figma
   frame 202:2520". A Figma link, a screenshot or a page address helps.
2. Claude makes a branch, changes the code and shows you the page. Ask for changes until it looks right.
3. Say "open a PR". Claude runs the checks above, then asks you to allow the push and the pull request:
   click Allow. You get a link.
4. Drag your screenshots into the pull request on GitHub if Claude asks you to.
5. Wait for the review. If Alexandru asks for changes, open the same branch with Claude and say what
   the review asked. Never click Merge yourself. Once merged, the change is in `dev`; it reaches the
   real site when Alexandru releases `dev` into `main`.

To open pull requests from Claude Code in a terminal, the GitHub CLI must be installed and signed in once
by the person: `brew install gh`, then `gh auth login`. In the Claude desktop app, its Create PR button
works without it.

## Agents

The agents are in `.claude/agents/`. Ask Claude to use one by name, for example "use the code-reviewer
agent".

| Agent | Use it to |
|---|---|
| `code-reviewer` | Check a change against the rules in this file before a commit |
| `seo-auditor` | Audit the built pages: titles, descriptions, headings, canonicals, structured data, sitemap |
| `page-builder` | Build a new page or section the project's way, from a brief or a Figma frame |
| `design-check` | Compare a page with its Figma frame at 1440, and check it on phones (needs the Figma tools) |
| `mobile-check` | Check pages on phones and tablets, 360 to 1023 wide: sideways scroll, text cut off, the phone menu, tap targets, text size, pictures, the fixed bars (needs a browser: the Claude desktop app, or Claude in Chrome) |

## Skills and hooks

**Hooks** (`.claude/settings.json`, scripts in `.claude/hooks/`):

- `start-check.mjs`: before Claude starts on each message, it fetches `dev` from GitHub (at most once a
  minute) and tells Claude when this checkout is behind it, is on `dev` or `main`, is on a branch already
  merged, or misses commits pushed to its own branch (after a review, say). It also names the project skill
  or agent that fits the message (`open-pr` for a pull request, `add-photo` for a picture...) and the design
  skills for the step, so Claude says when one is missing and should be added. It only adds notes and
  never blocks; without a network it uses the last fetched copy.
- `check-on-stop.mjs`: when Claude finishes with uncommitted changes to the site, it runs the tests and
  the linters and sends any failure back, so Claude fixes it before stopping.
- `figma-use-first.mjs`: refuses a write to Figma (`use_figma`) until the `figma-use` skill is loaded in the
  session.
- `no-merge.mjs`: refuses merging a pull request, turning on auto-merge, pushing to `dev` or `main`, and
  a pull request into `main` from anything but `dev`, from the shell or a GitHub tool (see Branches and
  pull requests). It reads the whole command, so a command that only mentions such a push (in a heredoc,
  say) is refused too: write that text with the file tools instead.

**Project skills** (`.claude/skills/`):

- `open-pr`: check a finished change and open a pull request for review. Start it by saying "open a PR",
  or by typing `/open-pr`.
- `add-photo`: add a picture the project's way.
- `launch-checklist`: what is left before this site replaces onosys.com. Start it by typing
  `/launch-checklist`.

**Skills for design work**, by step. They come from plugins, so install the missing ones before relying on
them. Not installed: say so and work without it, don't imitate it.

| Step | Skills |
|---|---|
| Direction, palettes, type pairings | `frontend-design` (plugin directory), `ui-ux-pro-max` |
| Review a screen | `design:design-critique` and `design:accessibility-review` (installed), `critique`, `audit`, `break-ui` |
| Refine a screen | `arrange`, `typeset`, `distill`, `polish`, `clarify` |
| Decide what should move | `find-animation-opportunities`, `remove-animations` |
| Build motion | `emil-design-eng`, `animate`, `choreograph`, `gestures`, `animation-performance` |
| Phone | `adapt`, `mobile-native`; to check a page, the project's `mobile-check` agent |
| Figma | `figma:figma-use` (Figma plugin), before every Figma change; the hook above enforces it |
| Competitor work, in this order | `competitive-platform-analysis`, `benchmark-methodology`, `competitive-report-structure` |
| Search checks on onosys.com and the redesign | `seo`, the `seo-specialist` agent (reads and searches, changes nothing); here, the `seo-auditor` agent |

Only a person can start `/learn-taste`, `/review-animations`, `/prototype` and `/pick-ui-library`, by
typing them.

## Not real yet

- No form sends anything: the demo form, the deal registration and the two guide forms show a thank-you
  message. Each needs an endpoint before launch (on the live site they are HubSpot forms).
- The deal registration's second step ("The brand": brand, contact, phone, locations, notes) is a guess: the
  live form only shows its first step until it is filled in, and nothing was sent to it to see the second.
  Onosys should give the real fields.
- The guide forms link to the guides' PDFs on the live site (`landing.onosys.com/hubfs/...`), and the Lunchbox
  page to its comparison PDF on HubSpot. They break if Onosys moves those files.
- The comparison pages keep the live site's claims about Olo and Lunchbox word for word. Onosys must confirm
  them before launch: `docs/03-olo.md` found two of the Olo claims contradicted ("the same look for everyone",
  "legacy components"). The partner logos are the live site's files, trimmed, not official brand files.
- LinkedIn on About goes nowhere.
- The Cookie Policy is a draft written for this site, from the cookies Google Analytics and HubSpot document.
  A lawyer must approve it before launch, and whether changing the cookie choice is easy enough: it is the
  button in the Cookie Policy, a link away from every page's footer, while accepting is one click.
- The Privacy Policy and the Terms are the live onosys.com's, word for word, with gaps they already had
  there (only a lawyer should change them):
  - the Privacy Policy leaves a template choice open: "up to [45/90] days", and doesn't name HubSpot, which
    the live site and the cookie banner load;
  - the Terms give a different Compliance Department address from the Privacy Policy;
  - links the live Terms left empty or out: here "Privacy Policy" links to `/privacy-policy` and "Cookie
    Policy" to `/cookie-policy`.
- Before launch the cookie banner keeps the choice but loads nothing: no analytics run until
  `SITE.indexable` is `true`.
- The Solutions pages are code from Figma, not checked with the `design-check` agent yet. Their "Live on Onosys"
  screens, the Pizza page's five pizza photos and the marketplace and delivery logos are the live onosys.com's
  files, not official brand files. The 15 to 20% marketplace cut on Catering and Pizza is Onosys's own claim, from
  the live site.
- AI on the homepage: the headline "AI-powered ordering. Human-first hospitality.", the "AI suggestion" card
  beside All locations (raise Elm Street's lead time, approved), and the "With Onosys AI:" lines (`AiNote`) in
  the Solutions intro, under each Solutions card and in the Demand and capacity story (Figma 356:5780) describe
  AI features Onosys does not have yet. Onosys must confirm them, or they go, before launch.
- Sample content: the brand "Fennel & Fire" (with every number in the homepage's app screens, devices and
  feature stories), two of the three Careers roles, and the reworded reviews.
- Homepage A's first screen (the app window and the guest's phone) and its six feature stories are code
  only: Figma `241:1710` still shows the earlier first screen and feature cards. Homepage D, and the seamless look
  of the other pages, are code only too.
- Previews B and C have no phone layout. They show the 1440 design scaled down.
- The Blog (`/faq`) and News articles are the live onosys.com's text, word for word (read 2026-12-21), with the
  pictures they show. The live pages give the pictures no description: their `alt` text was written for this site,
  and so were each article's search title and description (the live ones were too long for search results).
  The videos the live articles embed (24 on YouTube, one on Vimeo) are links here, so nothing loads from those
  sites without a click. Three links still go to the Webflow site and break when it closes: the Pizza Ranch and Rudy's
  case study PDFs (on `cdn.prod.website-files.com`) and `/landing/6-things-weve-learned-about-online-ordering-after-covid`.
  The Blog cards keep the live order, which gives no dates, and the Blog's own pages show no date either, like the
  live ones. The covers are the live ones, in one 16:9 frame (the live ones run from 1:1 to 1.9:1), except ten
  AI-generated ones, replaced with Unsplash photos (free license), one shoot per post. Where a live
  cover is a video's YouTube thumbnail at 320 px, the same thumbnail is here at its largest, from YouTube; and
  "How Does a Restaurant Brand Enable Delivery" shows its own video's thumbnail, where the live page shows another
  video's. The "drive-by ORDER" cover exists only at 320 px.
- Link previews (Slack, LinkedIn) show no picture yet: the social card's address is on www.onosys.com,
  which still serves the Webflow site.

## Code style

- Single quotes, no semicolons, 2-space indent. ESLint enforces these, and `npm run lint:fix` fixes them.
- Long single-line markup is normal: don't wrap at 80.
- Comments are short plain sentences that say why.
- There is no formatter that rewrites whole files: it would rewrap the markup. Match the surrounding code.
- The linters' settings are in `eslint.config.js` and `stylelint.config.js`, each rule turned off with
  its reason. Don't silence a rule in the code (`eslint-disable`) to get a check through: fix the code,
  or change the config with a reason that holds for the whole project.
