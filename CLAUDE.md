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
npm run dev      # http://localhost:4195 (fails if the port is taken, it does not move)
npm run phone    # same, also on the local network to open on a phone
npm run check    # astro check: type errors in .astro and .ts files
npm run build    # check, then build into dist/
npm run preview  # serve dist/ as it will be deployed
```

There are no tests, linter or formatter. `npm run build` is the check: run it after every change. Node
22.12 or newer.

## Pages

| URL | File | Notes |
|---|---|---|
| `/` | `src/pages/index.astro` | Homepage A, "Product first" (Figma `202:3`) |
| `/about-us` | `src/pages/about-us.astro` | Figma `202:2027` |
| `/onosys-in-action` | `src/pages/onosys-in-action.astro` | Figma `202:2289` |
| `/careers` | `src/pages/careers.astro` | Figma `202:2520` |
| `/contact-us` | `src/pages/contact-us.astro` | Figma `202:2853` |
| `/preview/home-b`, `/preview/home-c` | `src/pages/preview/` | Homepages B "Bento" (`202:541`) and C "Editorial" (`202:1099`). Design previews: `noindex`, not in the sitemap, no phone layout |
| 404 | `src/pages/404.astro` | `noindex` |
| `/robots.txt` | `src/pages/robots.txt.ts` | Generated |
| `/sitemap-index.xml` | `@astrojs/sitemap` | Generated at build, leaves out `/preview/` and the 404 |

The URLs match the live onosys.com, so existing links keep working after launch. Keep it that way.

## Folder structure

```
src/
  pages/              One file per URL. Composes sections and sets SEO; no markup of its own.
  layouts/
    BaseLayout.astro  Every page: <head> and SEO, fonts, base styles, page scaling, entrance animations.
  components/
    <page>/           Sections used by one page: home/, about/, in-action/, careers/, contact/.
    layout/           Site chrome: SiteHeader, CompanyMenu, SiteFooter, HomeSwitcher.
    sections/         Whole sections shared by pages: ClosingBand.
    cards/            Product cards drawn in the design: MenuCard, Ticket, OrderCard, ReadyCard...
    forms/            DemoForm.
    brand/            Logo, Pin, Grain.
    ui/               Small building blocks: Band, Icon, Badge, Food, LogoImage.
  data/               Content lists, typed: brands.ts (logos, reviews), home.ts (features, news...).
  config/site.ts      Site-wide facts: URL, the launch switch, phone, emails, nav pages, homepage paths.
  lib/                Helpers: seo.ts (structured data), paths.ts, motion.ts (stagger), icons.ts.
  styles/
    tokens.css        Brand tokens: colours, fonts, easing, shadows.
    base.css          Reset, layout, type, buttons, entrance motion, phone scaling helpers.
    components/       One stylesheet per shared component that needs one.
    pages/            One stylesheet per page.
  assets/images/      Pictures, optimised at build: food/, people/, team/, cases/, logos/, textures/.
public/               Files served as they are, at fixed URLs: favicon, touch icon, logo.png, social card.
.claude/agents/       The project's Claude Code agents (see Agents).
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

Class prefixes: homepage A and shared components have none. About `.ab-`, In action `.ia-`, Careers `.cr-`,
Contact `.ct-`, 404 `.nf-`, preview B `.hb-`, preview C `.hc-`. A new page gets a new two-letter prefix.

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
- The header sits inside the first band (`<SiteHeader ground="var(--moss)" />`), because it is drawn on
  that band's colour.

To add a page:

1. Create the page file and its folder in `src/components/`.
2. Create its stylesheet with a new prefix.
3. Add it to `COMPANY_PAGES` in `src/config/site.ts` if it belongs in the menu.
4. Write the phone rules.
5. Run `npm run build`, then the `seo-auditor` agent.

## Styling

- **Plain global CSS.** The component or page that owns a stylesheet imports it in its frontmatter. Don't
  use `<style>` blocks in components: one file per owner keeps the prefixes easy to search.
- **Cascade layers.** Every stylesheet wraps its rules in one layer: `tokens`, `base`, `components`, `pages`
  or `preview`. BaseLayout declares that order, and a later layer wins whatever order the files load in.
  A rule left outside a layer beats every layer, so always put new rules inside the file's layer block.
- **Tokens.** Colours, fonts, easing and shadows come from `src/styles/tokens.css` (`var(--moss)`,
  `var(--font-head)`...). A few one-off tints from Figma are written out where they are used.
- **Sizes.** Use px values from the Figma frame at 1440.
- **Phone rules.** Each stylesheet ends with its phone block, inside its layer:
  - `@container page (max-width: 1023px)` for phones and small tablets;
  - optionally `@container page (min-width: 640px) and (max-width: 1023px)` where two columns fit.

  Use container queries on `page`, not media queries: `.page` is scaled with `zoom`, and the container query
  sees its real width. Media queries are only for things outside `.page`, such as the homepage switcher.
- **Pictures drawn at fixed positions** (first-screen art, the pizza band): wrap them in
  `<div class="art x-art"><div class="art-frame">...</div></div>`. On desktop this changes nothing. In the
  phone block, set the window into the 1440 frame with `--art-x`, `--art-y`, `--art-w` and `--art-h`
  (at most 720 wide). The picture then shows as one image scaled by `--art-scale`. See `about.css` and
  `base.css`.
- **Inline styles.** Astro does not add `px` to numbers in `style={{ }}`, so write the unit:
  `` style={{ width: `${width}px` }} ``.

## Images

- Pictures go in `src/assets/images/<group>/` and are imported, so the build optimises them (WebP, 1x and 2x)
  and sets their size.
- `<Image>` from `astro:assets` with `alt`.
- Client logos: `LogoImage`, which fits a logo into a box.
- A per-item background (`Food`, `CaseStudy`): `getImage()`, then an inline `background-image`.
- A fixed background in CSS: a relative `url('../../assets/images/...')`.
- `public/` is only for files that need a fixed URL.
- `alt` describes the picture. Decorative pictures get `alt=""`, or `aria-hidden="true"` on a div.

## Scripts and motion

- **Scripts.** Interactive behaviour is a `<script>` in the component that needs it, in TypeScript. Astro
  bundles it and runs it once per page, so it must find every copy of the component by its `data-`
  attribute. See `SiteHeader` (phone menu), `CompanyMenu`, `RoleCard` and `DemoForm`.
- **Entrances.** Put `data-reveal` on an element (or `data-reveal="pop"`, `"turn"`, `"drop"`,
  `"surface"`), plus `style={stagger(i)}` for its place in a stagger. BaseLayout adds `.is-in` when it
  scrolls into view. Elements are only hidden once `.js` is on `<html>`, so the page reads without
  JavaScript. `prefers-reduced-motion` turns the movement off.

## SEO

- Every page goes through `BaseLayout` with:
  - `title`: 50 to 60 characters, ending in ` | Onosys`, unique;
  - `description`: 140 to 160 characters, unique;
  - `breadcrumb`: the page's name, on inner pages;
  - `pageType`: the schema.org type (`AboutPage`, `ContactPage`...).
- One `<h1>` per page. Headings go down one level at a time.
- **The launch switch.** `SITE.indexable` in `src/config/site.ts` is `false` until launch, so every page is
  `noindex`. Set it to `true` when the site replaces the live one.
- **Pages kept out of search for good.** Pass `noindex` for pages that must never be indexed (previews,
  404). They get no canonical tag and no structured data, and the sitemap leaves them out (add new ones to
  its filter in `astro.config.ts`).
- **URLs.** kebab-case, no trailing slash (`trailingSlash: 'never'`, `build.format: 'file'`). Canonicals use
  `https://www.onosys.com`.
- **Structured data** comes from `src/lib/seo.ts`:
  - the homepage gets Organization, WebSite and WebPage;
  - inner pages get a WebPage type and a BreadcrumbList.

  Only state what is true on the page.
- **Social card.** `public/social-card.jpg` (1200 x 630) is used for every page.
- **Links.** Internal links are plain `<a href="/about-us">`. Section links use anchors (`/#demo`), and the
  ids must exist.
- **Fonts** are self-hosted from Fontsource, and the two text fonts are preloaded.

## Agents

The agents are in `.claude/agents/`. Ask Claude to use one by name, for example "use the code-reviewer
agent".

| Agent | Use it to |
|---|---|
| `code-reviewer` | Check a change against the rules in this file before a commit |
| `seo-auditor` | Audit the built pages: titles, descriptions, headings, canonicals, structured data, sitemap |
| `page-builder` | Build a new page or section the project's way, from a brief or a Figma frame |
| `design-check` | Compare a page with its Figma frame at 1440, and check it on phones (needs the Figma tools) |

## Not real yet

- The demo form sends nothing: it shows a thank-you message. It needs an endpoint before launch.
- These links go nowhere:
  - LinkedIn on About;
  - Privacy Policy and Terms in the footer;
  - the review arrows on homepage A and preview C. Preview B's slider works.
- Sample content: the brand "Fennel & Fire", two of the three Careers roles, and the reworded reviews.
- Previews B and C have no phone layout. They show the 1440 design scaled down.

## Code style

- Single quotes, no semicolons, 2-space indent.
- Long single-line markup is normal: don't wrap at 80.
- Comments are short plain sentences that say why.
- There is no formatter, so match the surrounding code.
