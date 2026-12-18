import type { APIRoute } from 'astro'

/**
 * robots.txt. Crawling stays open everywhere, previews included: a page blocked here can't show search
 * engines its noindex tag. What stays out of search is decided by the robots meta tag (BaseLayout).
 */
export const GET: APIRoute = ({ site }) => {
  const sitemap = new URL('/sitemap-index.xml', site).href
  return new Response(`User-agent: *\nAllow: /\n\nSitemap: ${sitemap}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  })
}
