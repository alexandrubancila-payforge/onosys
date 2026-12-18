# Onosys website prototype

A clickable prototype of the redesigned onosys.com marketing site, built from the Figma file
"onosys" (section `202:2`, pages with tokens and components). Drawn at 1440 wide and scaled down
in narrower windows; there is no phone layout yet.

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:4195.

## Pages

| Address | Page |
|---|---|
| `/` | Homepage. Three versions: `/?home=a` Product first, `/?home=b` Bento, `/?home=c` Editorial. Switch with the bar at the bottom of the page. |
| `/about-us` | About us |
| `/onosys-in-action` | Onosys in action |
| `/careers` | Careers |
| `/contact-us` | Contact us |

## Code

- Vite, React and TypeScript, with plain CSS. Brand tokens are CSS custom properties in `src/home.css`.
- `src/site.tsx` holds the shared parts: header, footer, cards, demo form and the small router.
- Each homepage version has its own file and stylesheet: `Home.tsx` / `home.css`, `HomeB.tsx` /
  `home-b.css`, `HomeC.tsx` / `home-c.css`. Inner pages are in `src/pages/`.
- Pictures are in `public/`.

## Not real yet

- The demo form sends nothing.
- LinkedIn links on the About page go nowhere.
- Review arrows on homepage A and C do nothing (B's slider works).
- Sample content: the brand "Fennel & Fire", two of the three Careers roles, and the reworded reviews.
- `App.tsx`, `Header.tsx`, `DemoForm.tsx`, `content.ts` and `styles.css` are an older draft and are not used.
