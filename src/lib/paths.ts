/**
 * The site can be built under a base path: `/onosys` on GitHub Pages, nothing on www.onosys.com. Every
 * address of this site goes through these helpers, so it works under either.
 */

/** The base path without a trailing slash: '' at the root of a domain, '/onosys' on GitHub Pages. */
function root(base: string) {
  return base.replace(/\/+$/, '')
}

/**
 * Address of a page or file of this site, under the base path. Write it from the site root:
 * `withBase('/about-us')`, `withBase('/#demo')`, `withBase('/favicon.svg')`.
 */
export function withBase(path: string, base: string = import.meta.env.BASE_URL) {
  if (path === '/' || path.startsWith('/#')) return `${root(base)}/${path.slice(1)}`
  return `${root(base)}${path}`
}

/**
 * Puts the base path in front of every link from the site root in a piece of HTML. For text written in
 * Markdown (src/data/legal/), where a link can't go through withBase(): `[Privacy Policy](/privacy-policy)`.
 */
export function withBaseInHtml(html: string, base: string = import.meta.env.BASE_URL) {
  return html.replace(/href="(\/(?!\/)[^"]*)"/g, (_, path: string) => `href="${withBase(path, base)}"`)
}

/** The page's path from the site root, without the base path, a trailing slash or ".html": "/careers" or "/". */
export function pagePath(url: URL, base: string = import.meta.env.BASE_URL) {
  const prefix = root(base)
  let path = url.pathname
  if (prefix && (path === prefix || path.startsWith(`${prefix}/`))) path = path.slice(prefix.length)
  path = path.replace(/\.html$/, '').replace(/\/index$/, '').replace(/\/+$/, '')
  return path === '' ? '/' : path
}

/** Absolute URL on the production domain, for canonical links, Open Graph and structured data. */
export function absoluteUrl(path: string, site: URL | undefined) {
  return new URL(path, site).href
}
