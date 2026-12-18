import type { AstroComponentFactory } from 'astro/runtime/server/index.js'
import type { HTMLElement } from 'node-html-parser'
import { afterEach, beforeAll, describe, expect, test } from 'vitest'
import { SITE } from '../src/config/site'
import NotFound from '../src/pages/404.astro'
import AboutUs from '../src/pages/about-us.astro'
import Careers from '../src/pages/careers.astro'
import ContactUs from '../src/pages/contact-us.astro'
import Home from '../src/pages/index.astro'
import InAction from '../src/pages/onosys-in-action.astro'
import HomeB from '../src/pages/preview/home-b.astro'
import HomeC from '../src/pages/preview/home-c.astro'
import PrivacyPolicy from '../src/pages/privacy-policy.astro'
import Terms from '../src/pages/terms-and-conditions-of-use.astro'
import { renderPage } from './render'

/** SEO and link checks on every page, rendered the way the build renders it. */

const PAGES: { path: string; page: AstroComponentFactory; indexable: boolean }[] = [
  { path: '/', page: Home, indexable: true },
  { path: '/about-us', page: AboutUs, indexable: true },
  { path: '/onosys-in-action', page: InAction, indexable: true },
  { path: '/careers', page: Careers, indexable: true },
  { path: '/contact-us', page: ContactUs, indexable: true },
  { path: '/privacy-policy', page: PrivacyPolicy, indexable: true },
  { path: '/terms-and-conditions-of-use', page: Terms, indexable: true },
  { path: '/preview/home-b', page: HomeB, indexable: false },
  { path: '/preview/home-c', page: HomeC, indexable: false },
  { path: '/404', page: NotFound, indexable: false },
]

const rendered = new Map<string, HTMLElement>()
beforeAll(async () => {
  for (const { path, page } of PAGES) rendered.set(path, await renderPage(page, path))
})

const meta = (html: HTMLElement, name: string) => html.querySelector(`meta[name="${name}"]`)?.getAttribute('content')
const jsonLd = (html: HTMLElement) => html.querySelectorAll('script[type="application/ld+json"]').map((script) => JSON.parse(script.text))

describe.each(PAGES)('$path', ({ path, indexable }) => {
  const html = () => rendered.get(path)!

  test('has one h1, and headings go down one level at a time', () => {
    expect(html().querySelectorAll('h1')).toHaveLength(1)
    const levels = html().querySelectorAll('h1, h2, h3, h4, h5, h6').map((heading) => Number(heading.tagName[1]))
    levels.forEach((level, i) => {
      if (i > 0) expect(level, `h${levels[i - 1]} followed by h${level}`).toBeLessThanOrEqual(levels[i - 1] + 1)
    })
  })

  test('the title ends in " | Onosys" and fits in a search result', () => {
    const title = html().querySelector('title')!.text
    expect(title).toMatch(/ \| Onosys$/)
    expect(title.length).toBeLessThanOrEqual(60)
  })

  test('the description fits in a search result', () => {
    const description = meta(html(), 'description')!
    expect(description.length).toBeLessThanOrEqual(160)
    if (indexable) expect(description.length).toBeGreaterThanOrEqual(120)
  })

  test('every image has an alt attribute', () => {
    for (const img of html().querySelectorAll('img')) expect(img.hasAttribute('alt'), img.toString()).toBe(true)
  })

  test('ids are unique', () => {
    const ids = html().querySelectorAll('[id]').map((element) => element.id)
    expect(ids.filter((id, i) => ids.indexOf(id) !== i)).toEqual([])
  })

  test('internal links go to pages that exist, and their #anchors to ids on that page', () => {
    for (const link of html().querySelectorAll('a[href^="/"], a[href^="#"]')) {
      const href = link.getAttribute('href')!
      const url = new URL(href, `${SITE.url}${path}`)
      const target = rendered.get(url.pathname)
      expect(target, `${href} on ${path}`).toBeDefined()
      if (url.hash) expect(target!.querySelector(url.hash), `${href} on ${path}`).not.toBeNull()
    }
  })

  if (indexable) {
    test('has a canonical on the production domain, without a trailing slash', () => {
      const canonical = html().querySelector('link[rel="canonical"]')!.getAttribute('href')
      expect(canonical).toBe(path === '/' ? `${SITE.url}/` : `${SITE.url}${path}`)
      expect(html().querySelector('meta[property="og:url"]')?.getAttribute('content')).toBe(canonical)
    })

    test('has structured data for this page', () => {
      const [data] = jsonLd(html())
      expect(data['@context']).toBe('https://schema.org')
      const canonical = html().querySelector('link[rel="canonical"]')!.getAttribute('href')
      expect(data['@graph'].some((node: { url?: string; '@type': string }) => node.url === canonical && /Page$/.test(node['@type']))).toBe(true)
      if (path !== '/') expect(data['@graph'].some((node: { '@type': string }) => node['@type'] === 'BreadcrumbList')).toBe(true)
    })
  } else {
    test('stays out of search: noindex, no canonical, no structured data', () => {
      expect(meta(html(), 'robots')).toBe('noindex')
      expect(html().querySelector('link[rel="canonical"]')).toBeNull()
      expect(jsonLd(html())).toEqual([])
    })
  }
})

describe('the whole site', () => {
  test('titles and descriptions are unique', () => {
    const pages = [...rendered.values()]
    const titles = pages.map((html) => html.querySelector('title')!.text)
    const descriptions = pages.map((html) => meta(html, 'description'))
    expect(new Set(titles).size).toBe(titles.length)
    expect(new Set(descriptions).size).toBe(descriptions.length)
  })

  test('only the homepage carries the Organization and WebSite data', () => {
    for (const { path, indexable } of PAGES.filter((page) => page.indexable)) {
      const types = jsonLd(rendered.get(path)!).flatMap((data) => data['@graph'].map((node: { '@type': string }) => node['@type']))
      expect(types.includes('Organization'), path).toBe(path === '/' && indexable)
    }
  })
})

describe('the launch switch', () => {
  const launched = SITE.indexable
  afterEach(() => {
    SITE.indexable = launched
  })

  test('before launch every page is noindex', async () => {
    SITE.indexable = false
    for (const { path, page } of PAGES) expect(meta(await renderPage(page, path), 'robots'), path).toBe('noindex')
  })

  test('after launch the real pages are indexed and the previews and 404 are still not', async () => {
    SITE.indexable = true
    for (const { path, page, indexable } of PAGES) {
      const robots = meta(await renderPage(page, path), 'robots')
      expect(robots?.startsWith('index'), path).toBe(indexable)
    }
  })
})

describe('legal pages', () => {
  test.each([
    ['/privacy-policy', '2024-09-03', 'September 3, 2024'],
    ['/terms-and-conditions-of-use', '2021-08-16', 'August 16, 2021'],
  ])('%s says when its text last changed', (path, datetime, text) => {
    const time = rendered.get(path)!.querySelector('.lg-updated time')!
    expect(time.getAttribute('datetime')).toBe(datetime)
    expect(time.text).toBe(text)
  })

  test('the footer links to both', () => {
    const footer = rendered.get('/')!.querySelector('footer')!
    for (const path of ['/privacy-policy', '/terms-and-conditions-of-use']) expect(footer.querySelector(`a[href="${path}"]`), path).not.toBeNull()
  })
})

