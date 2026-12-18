/** The page's path without a trailing slash or ".html", e.g. "/careers" or "/". */
export function pagePath(url: URL) {
  const path = url.pathname.replace(/\.html$/, '').replace(/\/index$/, '').replace(/\/+$/, '')
  return path === '' ? '/' : path
}

/** Absolute URL on the production domain, for canonical links, Open Graph and structured data. */
export function absoluteUrl(path: string, site: URL | undefined) {
  return new URL(path, site).href
}
