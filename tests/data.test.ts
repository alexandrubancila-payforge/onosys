import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, test } from 'vitest'
import { COMPANY_PAGES, CONTACT, HOME_VARIANTS, LEGAL_PAGES, SITE } from '../src/config/site'
import { REVIEWS, TRUSTED_BY } from '../src/data/brands'
import { FEATURES, NEWS, PEOPLE_POINTS, SOLUTIONS } from '../src/data/home'
import { ICONS } from '../src/lib/icons'
import { GET as robots } from '../src/pages/robots.txt'

const pageFile = (path: string) => join(import.meta.dirname, '../src/pages', path === '/' ? 'index.astro' : `${path}.astro`)

describe('site config', () => {
  test('menu, legal and homepage paths each have a page file', () => {
    for (const { path } of [...COMPANY_PAGES, ...HOME_VARIANTS, ...LEGAL_PAGES]) expect(existsSync(pageFile(path)), path).toBe(true)
  })

  test('the site URL is the production domain, without a trailing slash', () => {
    expect(SITE.url).toBe('https://www.onosys.com')
  })

  test('the phone link dials the number that is shown', () => {
    expect(CONTACT.phoneHref).toBe(`tel:${CONTACT.phoneNumber.replaceAll('.', '')}`)
  })
})

describe('content lists', () => {
  test('brand names are unique', () => {
    const names = TRUSTED_BY.map((brand) => brand.name)
    expect(new Set(names).size).toBe(names.length)
  })

  test('every review has text, a brand and a logo height', () => {
    for (const review of REVIEWS) {
      expect(review.text.length).toBeGreaterThan(0)
      expect(review.brand.length).toBeGreaterThan(0)
      expect(review.logoHeight).toBeGreaterThan(0)
    }
  })

  test('every feature uses an icon that exists', () => {
    for (const feature of FEATURES) expect(ICONS).toHaveProperty(feature.icon)
  })

  test('the lists the sections map over are not empty', () => {
    for (const list of [SOLUTIONS, FEATURES, PEOPLE_POINTS, NEWS, TRUSTED_BY, REVIEWS]) expect(list.length).toBeGreaterThan(0)
  })
})

describe('robots.txt', () => {
  test('leaves crawling open and points to the sitemap', async () => {
    const response = await robots({ site: new URL(SITE.url) } as Parameters<typeof robots>[0])
    expect(await response.text()).toBe('User-agent: *\nAllow: /\n\nSitemap: https://www.onosys.com/sitemap-index.xml\n')
  })
})

describe('hosting', () => {
  const workflow = readFileSync(join(import.meta.dirname, '../.github/workflows/pages.yml'), 'utf8')

  test('GitHub Pages builds main at /onosys and dev at /onosys/dev, dev kept out of search', () => {
    expect(workflow).toContain('branches: [main, dev]')
    expect(workflow).toContain('build main /onosys site false')
    expect(workflow).toContain('build dev /onosys/dev site/dev true')
    expect(workflow).toContain('PUBLIC_NOINDEX="$noindex" npm run build')
  })

  test('pins the Node version the build needs', () => {
    expect(readFileSync(join(import.meta.dirname, '../.nvmrc'), 'utf8').trim()).toBe('22')
    expect(workflow).toContain('node-version-file: dev/.nvmrc')
  })
})
