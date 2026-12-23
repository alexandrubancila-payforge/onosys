import type { AstroComponentFactory } from 'astro/runtime/server/index.js'
import type { HTMLElement } from 'node-html-parser'
import { afterEach, beforeAll, describe, expect, test } from 'vitest'
import { SITE, TRACKING } from '../src/config/site'
import { BLOG_POSTS } from '../src/data/blog'
import { NEWS_ARTICLES } from '../src/data/news'
import NotFound from '../src/pages/404.astro'
import AboutUs from '../src/pages/about-us.astro'
import CookiePolicy from '../src/pages/cookie-policy.astro'
import Careers from '../src/pages/careers.astro'
import ContactUs from '../src/pages/contact-us.astro'
import Blog from '../src/pages/faq.astro'
import BlogPostPage from '../src/pages/faq/[slug].astro'
import Home from '../src/pages/index.astro'
import GuideAfterCovid from '../src/pages/landing/6-things-weve-learned-about-online-ordering-after-covid.astro'
import GuideOrdering from '../src/pages/landing/guide-to-online-ordering-and-delivery.astro'
import VsLunchbox from '../src/pages/landing/onosys-vs-lunchbox.astro'
import News from '../src/pages/news.astro'
import NewsArticlePage from '../src/pages/news/[slug].astro'
import InAction from '../src/pages/onosys-in-action.astro'
import VsOlo from '../src/pages/onosys-vs-olo.astro'
import DealRegistration from '../src/pages/partner-deal-registration.astro'
import Partners from '../src/pages/partners.astro'
import HomeA from '../src/pages/preview/home-a.astro'
import HomeB from '../src/pages/preview/home-b.astro'
import HomeC from '../src/pages/preview/home-c.astro'
import PrivacyPolicy from '../src/pages/privacy-policy.astro'
import SolutionsCallCenter from '../src/pages/solutions/call-center-technology.astro'
import SolutionsCatering from '../src/pages/solutions/catering-service-management.astro'
import SolutionsDelivery from '../src/pages/solutions/delivery.astro'
import SolutionsMarketplace from '../src/pages/solutions/marketplace.astro'
import SolutionsOrdering from '../src/pages/solutions/ordering.astro'
import SolutionsPizza from '../src/pages/solutions/pizza.astro'
import Terms from '../src/pages/terms-and-conditions-of-use.astro'
import { renderPage } from './render'

/** SEO and link checks on every page, rendered the way the build renders it. */

const PAGES: { path: string; page: AstroComponentFactory; indexable: boolean; props?: Record<string, unknown> }[] = [
  { path: '/', page: Home, indexable: true },
  { path: '/about-us', page: AboutUs, indexable: true },
  { path: '/onosys-in-action', page: InAction, indexable: true },
  { path: '/careers', page: Careers, indexable: true },
  { path: '/contact-us', page: ContactUs, indexable: true },
  { path: '/faq', page: Blog, indexable: true },
  { path: '/news', page: News, indexable: true },
  { path: '/privacy-policy', page: PrivacyPolicy, indexable: true },
  { path: '/terms-and-conditions-of-use', page: Terms, indexable: true },
  { path: '/cookie-policy', page: CookiePolicy, indexable: true },
  { path: '/solutions/ordering', page: SolutionsOrdering, indexable: true },
  { path: '/solutions/marketplace', page: SolutionsMarketplace, indexable: true },
  { path: '/solutions/call-center-technology', page: SolutionsCallCenter, indexable: true },
  { path: '/solutions/catering-service-management', page: SolutionsCatering, indexable: true },
  { path: '/solutions/delivery', page: SolutionsDelivery, indexable: true },
  { path: '/solutions/pizza', page: SolutionsPizza, indexable: true },
  { path: '/partners', page: Partners, indexable: true },
  { path: '/partner-deal-registration', page: DealRegistration, indexable: true },
  { path: '/onosys-vs-olo', page: VsOlo, indexable: true },
  { path: '/landing/onosys-vs-lunchbox', page: VsLunchbox, indexable: true },
  { path: '/landing/guide-to-online-ordering-and-delivery', page: GuideOrdering, indexable: true },
  { path: '/landing/6-things-weve-learned-about-online-ordering-after-covid', page: GuideAfterCovid, indexable: true },
  { path: '/preview/home-a', page: HomeA, indexable: false },
  { path: '/preview/home-b', page: HomeB, indexable: false },
  { path: '/preview/home-c', page: HomeC, indexable: false },
  { path: '/404', page: NotFound, indexable: false },
  // Every article, with the props its page's getStaticPaths gives it.
  ...BLOG_POSTS.map((post) => ({ path: `/faq/${post.slug}`, page: BlogPostPage, indexable: true, props: { post } })),
  ...NEWS_ARTICLES.map((article) => ({ path: `/news/${article.slug}`, page: NewsArticlePage, indexable: true, props: { article } })),
]

const rendered = new Map<string, HTMLElement>()
beforeAll(async () => {
  for (const { path, page, props } of PAGES) rendered.set(path, await renderPage(page, path, props))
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
    for (const { path, page, props } of PAGES) expect(meta(await renderPage(page, path, props), 'robots'), path).toBe('noindex')
  })

  test('after launch the real pages are indexed and the previews and 404 are still not', async () => {
    SITE.indexable = true
    for (const { path, page, indexable, props } of PAGES) {
      const robots = meta(await renderPage(page, path, props), 'robots')
      expect(robots?.startsWith('index'), path).toBe(indexable)
    }
  })
})

describe('articles', () => {
  const articles = PAGES.filter(({ path }) => /^\/(faq|news)\/./.test(path))
  const text = (path: string) => rendered.get(path)!.querySelector('.ar-text')!

  test('there is a page for every Blog post and every announcement', () => {
    expect(articles).toHaveLength(BLOG_POSTS.length + NEWS_ARTICLES.length)
  })

  test('the Blog and News pages link to each of their articles on this site', () => {
    for (const [list, prefix] of [['/faq', '/faq/'], ['/news', '/news/']]) {
      const links = rendered.get(list)!.querySelectorAll('main a').map((a) => a.getAttribute('href'))
      for (const { path } of articles.filter((article) => article.path.startsWith(prefix))) expect(links, path).toContain(path)
    }
  })

  test('the text shows no Markdown left unread', () => {
    for (const { path } of articles) {
      expect(text(path).text.length, path).toBeGreaterThan(300)
      // Live text has its own # ("#1: Bring on the tech.", a press release's closing ###): only emphasis, escapes and links are checked.
      expect(text(path).text, path).not.toMatch(/\*|\\|\]\(/)
    }
  })

  test('its photos are drawn as AVIF with WebP, each described', () => {
    const photos = articles.flatMap(({ path }) => text(path).querySelectorAll('img').map((img) => ({ path, img })))
    expect(photos.length).toBeGreaterThan(40)
    for (const { path, img } of photos) {
      expect(img.closest('picture')?.querySelector('source[type="image/avif"]'), path).toBeTruthy()
      expect(img.getAttribute('alt')!.length, path).toBeGreaterThan(10)
      expect(img.getAttribute('src'), path).not.toMatch(/^photo:/)
    }
  })
  test('every Blog card shows its cover, as AVIF with WebP', () => {
    const cards = rendered.get('/faq')!.querySelectorAll('.article-card')
    expect(cards).toHaveLength(BLOG_POSTS.length)
    for (const card of cards) expect(card.querySelector('picture source[type="image/avif"]'), card.querySelector('h3')!.text).toBeTruthy()
  })

  test('the bar beside the text lists its sections, from two up, and shares the canonical address', () => {
    let listed = 0
    for (const { path } of articles) {
      const page = rendered.get(path)!
      const sections = page.querySelectorAll('.ar-text h2[id]').map((h2) => `#${h2.getAttribute('id')}`)
      const links = page.querySelectorAll('.ar-toc-link').map((a) => a.getAttribute('href'))
      expect(links, path).toEqual(sections.length >= 2 ? sections : [])
      if (links.length) listed++
      const canonical = page.querySelector('link[rel="canonical"]')!.getAttribute('href')!
      expect(page.querySelector('[data-copy-link]')!.getAttribute('data-copy-link'), path).toBe(canonical)
      expect(page.querySelector('.ar-share a[href*="linkedin.com"]')!.getAttribute('href'), path).toContain(encodeURIComponent(canonical))
    }
    expect(listed).toBeGreaterThan(40)
  })
})

describe('footer', () => {
  const footerOf = (path: string) => rendered.get(path)!.querySelector('footer')!
  const hrefs = (path: string) => footerOf(path).querySelectorAll('a').map((a) => a.getAttribute('href'))

  test('lists the company and resource pages, the homepage sections, the phone and the email', () => {
    expect(hrefs('/')).toEqual(expect.arrayContaining(['/about-us', '/onosys-in-action', '/careers', '/contact-us', '/faq', '/news', '/#solutions', '/#features', '/#demo', 'tel:8886667976', 'mailto:support@onosys.com']))
  })

  test('sends "Schedule a demo" to the form on a homepage, and to Contact us elsewhere', () => {
    const demo = (path: string) => footerOf(path).querySelectorAll('a').find((a) => a.text === 'Schedule a demo')?.getAttribute('href')
    expect(demo('/')).toBe('/#demo')
    expect(demo('/preview/home-b')).toBe('/preview/home-b#demo')
    expect(demo('/about-us')).toBe('/contact-us')
  })

  test('names its link lists, and gives the copyright to the company', () => {
    const footer = footerOf('/')
    for (const nav of footer.querySelectorAll('nav[aria-labelledby]')) expect(footer.querySelector(`#${nav.getAttribute('aria-labelledby')}`)?.text, nav.toString().slice(0, 40)).toMatch(/^(Product|Resources|Company)$/)
    expect(footer.querySelector('.footer-bottom p')?.text).toBe(`© ${new Date().getFullYear()} Onosys, Inc.`)
  })
})

describe('legal pages', () => {
  test.each([
    ['/privacy-policy', '2024-09-03', 'September 3, 2024'],
    ['/terms-and-conditions-of-use', '2021-08-16', 'August 16, 2021'],
    ['/cookie-policy', '2026-12-18', 'December 18, 2026'],
  ])('%s says when its text last changed', (path, datetime, text) => {
    const time = rendered.get(path)!.querySelector('.lg-updated time')!
    expect(time.getAttribute('datetime')).toBe(datetime)
    expect(time.text).toBe(text)
  })

  test('the footer links to each', () => {
    const footer = rendered.get('/')!.querySelector('footer')!
    for (const path of ['/privacy-policy', '/terms-and-conditions-of-use', '/cookie-policy']) expect(footer.querySelector(`a[href="${path}"]`), path).not.toBeNull()
  })

  test('the Cookie Policy has the one way back to the cookie choice, in the section that promises it', () => {
    for (const [path, page] of rendered) expect(page.querySelectorAll('[data-cookie-settings]'), path).toHaveLength(path === '/cookie-policy' ? 1 : 0)
    const button = rendered.get('/cookie-policy')!.querySelector('.lg-text button[data-cookie-settings]')!
    expect(button.text).toBe('Change your cookie choice')
    expect(button.getAttribute('type')).toBe('button')
  })

  test('the Terms link to the Cookie Policy they mention', () => {
    expect(rendered.get('/terms-and-conditions-of-use')!.querySelector('.lg-text a[href="/cookie-policy"]')).not.toBeNull()
  })

  test('the table of cookies scrolls in a box a keyboard can reach', () => {
    const box = rendered.get('/cookie-policy')!.querySelector('.lg-table')!
    expect(box.getAttribute('tabindex')).toBe('0')
    expect(box.getAttribute('aria-label')).toBeTruthy()
    expect(box.querySelector('table')).not.toBeNull()
  })
})

describe('cookie banner', () => {
  const launched = SITE.indexable
  afterEach(() => {
    SITE.indexable = launched
  })

  test('every page has one, hidden until its script finds no saved choice', () => {
    for (const [path, html] of rendered) {
      const banners = html.querySelectorAll('[data-cookie-banner]')
      expect(banners.length, path).toBe(1)
      expect(banners[0].hasAttribute('hidden'), path).toBe(true)
    }
  })

  test('offers Accept and Decline, and links to the Cookie Policy', () => {
    const banner = rendered.get('/')!.querySelector('[data-cookie-banner]')!
    expect(banner.querySelectorAll('[data-cookie-choice]').map((button) => button.getAttribute('data-cookie-choice'))).toEqual(['accepted', 'declined'])
    expect(banner.querySelector('a[href="/cookie-policy"]')).not.toBeNull()
  })

  test('before launch the page carries no tracker IDs, so nothing can load', async () => {
    SITE.indexable = false
    const banner = (await renderPage(Home, '/')).querySelector('[data-cookie-banner]')!
    expect(banner.hasAttribute('data-gtm')).toBe(false)
    expect(banner.hasAttribute('data-hubspot')).toBe(false)
  })

  test('after launch it carries the IDs, which load only once a visitor accepts', async () => {
    SITE.indexable = true
    const banner = (await renderPage(Home, '/')).querySelector('[data-cookie-banner]')!
    expect(banner.getAttribute('data-gtm')).toBe(TRACKING.googleTagManager)
    expect(banner.getAttribute('data-hubspot')).toBe(TRACKING.hubspot)
  })
})


describe('site version', () => {
  const HOMEPAGES: Record<string, { version: string; look: string }> = {
    '/': { version: 'd', look: 'seamless' },
    '/preview/home-a': { version: 'a', look: 'classic' },
    '/preview/home-b': { version: 'b', look: 'classic' },
    '/preview/home-c': { version: 'c', look: 'classic' },
  }

  test('a homepage is built as its own version and look, every other page in the default look (D, seamless)', () => {
    for (const [path, html] of rendered) {
      const root = html.querySelector('html')!
      expect(root.getAttribute('data-version'), path).toBe(HOMEPAGES[path]?.version)
      expect(root.getAttribute('data-look'), path).toBe(HOMEPAGES[path]?.look ?? 'seamless')
    }
  })

  test('only the design previews have the version switcher: the site shows D alone', () => {
    for (const [path, html] of rendered) expect(html.querySelectorAll('[data-version-switcher]').length, path).toBe(path.startsWith('/preview/') ? 1 : 0)
  })
})
