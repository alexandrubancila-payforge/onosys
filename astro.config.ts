import sitemap from '@astrojs/sitemap'
import { defineConfig, sharpImageService } from 'astro/config'
import { SITE } from './src/config/site'

// The path the site is served under. Empty on www.onosys.com; '/onosys' (main) and '/onosys/dev' (dev) on
// GitHub Pages, set by .github/workflows/pages.yml. Links go through withBase() in src/lib/paths.ts.
const base = process.env.BASE_PATH || '/'

export default defineConfig({
  site: SITE.url,
  base,
  // Addresses match the live onosys.com: /about-us, never /about-us/ or /about-us.html.
  trailingSlash: 'never',
  build: { format: 'file' },
  server: { port: 4195 },
  image: {
    // Defaults for any image that doesn't pass its own quality. Photos and logos do: the measured
    // values are in src/lib/images.ts.
    service: sharpImageService({ avif: { quality: 80 }, webp: { quality: 95 } }),
  },
  integrations: [
    sitemap({
      // Design previews stay out of search.
      filter: (page) => !page.includes('/preview/'),
      // List the canonical addresses on www.onosys.com, without the base path of a GitHub Pages copy.
      serialize: (item) => ({ ...item, url: item.url.replace(`${SITE.url}${base.replace(/\/+$/, '')}/`, `${SITE.url}/`) }),
    }),
  ],
})
