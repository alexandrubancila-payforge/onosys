---
name: add-photo
description: Add a photo or logo to the Onosys site the project's way, so it is optimised without visible loss. Use when a new picture, portrait, case-study photo, food shot or client logo goes into a page or section.
---

# Add a photo

Every picture goes through the build, as AVIF with WebP for older browsers. The qualities in
`src/lib/images.ts` were measured: each file stays at SSIM 0.99 or more against the original. Don't lower
them, and don't link a photo from CSS.

1. **File.** Put it in `src/assets/images/<group>/` (`food/`, `people/`, `team/`, `cases/`,
   `logos/trusted/`, `logos/reviews/`, or a new group for a new kind). Name it in kebab-case for what it
   shows: `people/call-center-agent.jpg`, never `img_1.jpg`. Keep the original at least twice the largest
   size it shows at on desktop.

2. **Pick how it shows.**
   - It carries content (a portrait, a case study, a photo a reader looks at): the `Photo` component.
     ```astro
     <Photo src={photo} alt="Portrait of Chris Anderle" widths={[260, 520, 800]} sizes="(min-width: 1024px) 260px, calc(100vw - 72px)" pictureClass="leader-picture" class="leader-photo" />
     ```
     `widths`: the desktop size, its double, and the widest phone size. `sizes`: how wide it shows at each
     screen width. Style the box through `pictureClass` and the image through `class`, with
     `object-fit: cover` for a crop.
   - It is cropped or zoomed art in a shape: `photoBackground()`, in the `style` attribute.
     ```astro
     const photo = await photoBackground(takeoutBags, { width: 440 })
     <div class="cr-pill" style={joinStyles(photo, stagger(2))} role="img" aria-label="..."></div>
     ```
     `width` is twice the size on screen, capped at the file's own width. The stylesheet keeps
     `background-position`, `background-size` and `background-repeat`, without a `url()`.
   - A client logo: `LogoImage` with the box it must fit (`maxWidth`, `maxHeight`).

3. **Quality.** For a portrait, or a file made 480 px wide or less, pass `quality: FINE_QUALITY`
   (`Photo` takes `quality={FINE_QUALITY}`). Otherwise leave the default.

4. **Text.** `alt` (or `aria-label` with `role="img"` on a background) says what the picture shows.
   Decorative pictures get `alt=""` or `aria-hidden="true"`.

5. **Check.** `npm test` (it fails on a photo linked from CSS, an unused image, a badly named file or a
   missing alt), then `npm run build`, then look at the page at 1440 and 390 wide.
