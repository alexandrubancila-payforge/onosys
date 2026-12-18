/// <reference types="vitest/config" />
import { getViteConfig } from 'astro/config'

// Runs the tests through Astro's Vite setup, so components render with the Astro container API and
// `astro:assets` works as it does in the dev server.
export default getViteConfig({
  test: {
    include: ['tests/**/*.test.ts'],
  },
})
