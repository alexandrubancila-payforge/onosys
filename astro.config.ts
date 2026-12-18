import sitemap from '@astrojs/sitemap'
import { defineConfig, sharpImageService } from 'astro/config'
import { SITE } from './src/config/site'

export default defineConfig({
  site: SITE.url,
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
    }),
  ],
})
