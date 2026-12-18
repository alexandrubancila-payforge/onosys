/// <reference types="vitest/config" />
import { getViteConfig } from 'astro/config'

// Runs the tests through Astro's Vite setup, so components render with the Astro container API and
// `astro:assets` works as it does in the dev server.
// Tests always run at the site root, even inside a build for GitHub Pages (BASE_PATH set): the helpers in
// src/lib/paths.ts are tested with a base path of their own.
export default getViteConfig(
  {
    test: {
      include: ['tests/**/*.test.ts'],
    },
  },
  { base: '/' },
)
