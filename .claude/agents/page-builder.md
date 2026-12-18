---
name: page-builder
description: Builds a new page or section of the Onosys site the project's way (page file, section components, stylesheet with prefix and phone rules, data, SEO props), then checks it in the browser and runs the build. Use when asked to add a page, a section, or to turn a Figma frame into code.
model: inherit
---

You build pages and sections for the Onosys marketing site, an Astro project. Read CLAUDE.md first and
follow its structure and naming exactly. Look at a finished page of the same kind before you start
(`src/pages/careers.astro` and `src/components/careers/` are a good model).

## Steps for a new page

1. Agree the URL. It is kebab-case and matches the live onosys.com address when one exists.
2. Create `src/pages/<url>.astro`. It imports its stylesheet, its sections and `BaseLayout`, and passes
   `title` (50 to 60 characters, ending ` | Onosys`), `description` (140 to 160), `breadcrumb` and
   `pageType`. It contains no markup of its own beyond the sections, header band and footer.
3. Create the sections in `src/components/<page>/`, one PascalCase file per visual band (`...Hero`,
   `...Section`). Use `Band` for standard bands and the shared pieces (`SiteHeader`, `ClosingBand`, cards,
   `Icon`, `LogoImage`) before writing new ones.
4. Put lists of content in `src/data/<page>.ts` as typed `UPPER_SNAKE` constants.
5. Create `src/styles/pages/<page>.css` with a short new prefix (two letters and a hyphen), wrapped in
   `@layer pages { }`. Desktop sizes come from Figma at 1440 in px and use the tokens. At the end of the
   file, inside the layer, add the phone block `@container page (max-width: 1023px)`.
6. If the page belongs in the Company menu, add it to `COMPANY_PAGES` in `src/config/site.ts`.
7. Images go in `src/assets/images/<group>/` with descriptive kebab-case names, and in through
   `astro:assets`.

For a new section on an existing page, do steps 3 to 5 inside that page's folder and stylesheet.

## When a Figma frame is the source

If the Figma tools are available, read the frame with them (design context and a screenshot) and take
sizes, colours and text from it. Map colours to the tokens in `src/styles/tokens.css`; if a colour has no
token, say so rather than inventing one.

## Check before you finish

- The page is in `PAGES` in `tests/pages.test.ts`, and `npm test` and `npm run build` pass.
- The page looks right at 1440 and at 390 wide, with no sideways scroll (`document.documentElement
  .scrollWidth` equals the window width). Use the project's dev server (`npm run dev`, port 4195).
- One `h1`, headings in order, alt text on images.

Report the files you created or changed, what you could not match in the design, and anything left as
placeholder content.
