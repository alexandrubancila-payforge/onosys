import { getViteConfig } from 'astro/config'
import { configDefaults } from 'vitest/config'

// Runs the tests through Astro's Vite setup, so components render with the Astro container API and
// `astro:assets` works as it does in the dev server.
// Tests always check the main site at the root, even inside a build for GitHub Pages: BASE_PATH is
// replaced by base '/', and the dev copy's PUBLIC_NOINDEX is dropped, or it would hide the launch switch.
// The helpers in src/lib/paths.ts and robotsContent() in src/lib/seo.ts are tested with values of their own.
delete process.env.PUBLIC_NOINDEX

export default getViteConfig(
  {
    test: {
      include: ['tests/**/*.test.ts'],
      // The phone test needs the built site and Chrome: `npm run test:phone` (vitest.phone.config.ts).
      exclude: [...configDefaults.exclude, 'tests/phone/**'],
    },
  },
  { base: '/' },
)
