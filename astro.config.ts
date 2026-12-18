import sitemap from '@astrojs/sitemap'
import { defineConfig } from 'astro/config'
import { SITE } from './src/config/site'

export default defineConfig({
  site: SITE.url,
  // Addresses match the live onosys.com: /about-us, never /about-us/ or /about-us.html.
  trailingSlash: 'never',
  build: { format: 'file' },
  server: { port: 4195 },
  integrations: [
    sitemap({
      // Design previews stay out of search.
      filter: (page) => !page.includes('/preview/'),
    }),
  ],
})
