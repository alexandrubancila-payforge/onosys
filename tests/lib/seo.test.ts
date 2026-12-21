import { describe, expect, test } from 'vitest'
import { CONTACT, SITE } from '../../src/config/site'
import { article, breadcrumbs, graph, organization, robotsContent, webPage, website } from '../../src/lib/seo'

describe('structured data', () => {
  test('the organization has the phone in international form and the logo on the site', () => {
    const org = organization()
    expect(org.telephone).toBe('+1-888-666-7976')
    expect(org.logo).toBe(`${SITE.url}/logo.png`)
    expect(org.email).toBe(CONTACT.supportEmail)
  })

  test('the website and the page point to the organization by the same id', () => {
    const page = webPage({ url: `${SITE.url}/careers`, title: 'Careers', description: 'Jobs' })
    expect(website().publisher['@id']).toBe(organization()['@id'])
    expect(page.about['@id']).toBe(organization()['@id'])
    expect(page.isPartOf['@id']).toBe(website()['@id'])
  })

  test('an article is by Onosys, is the main content of its page, and is dated only where the page shows a date', () => {
    const url = `${SITE.url}/news/some-news`
    const news = article({ url, description: 'News', type: 'NewsArticle', headline: 'Some news', datePublished: '2026-09-16' })
    expect(news.author['@id']).toBe(organization()['@id'])
    expect(news.publisher.name).toBe(SITE.name)
    expect(news.mainEntityOfPage['@id']).toBe(webPage({ url, title: 'Some news', description: 'News' })['@id'])
    expect(news.datePublished).toBe('2026-09-16')
    expect(article({ url, description: 'Post', type: 'BlogPosting', headline: 'A post' })).not.toHaveProperty('datePublished')
  })

  test('a page is a WebPage unless a type is given', () => {
    expect(webPage({ url: 'u', title: 't', description: 'd' })['@type']).toBe('WebPage')
    expect(webPage({ url: 'u', title: 't', description: 'd', type: 'AboutPage' })['@type']).toBe('AboutPage')
  })

  test('breadcrumb positions start at 1 and follow the order given', () => {
    const trail = breadcrumbs([
      { name: 'Home', url: `${SITE.url}/` },
      { name: 'Careers', url: `${SITE.url}/careers` },
    ])
    expect(trail.itemListElement.map((item) => [item.position, item.name])).toEqual([
      [1, 'Home'],
      [2, 'Careers'],
    ])
  })

  test('graph wraps the nodes with the schema.org context', () => {
    expect(graph([website()])).toEqual({ '@context': 'https://schema.org', '@graph': [website()] })
  })
})

describe('robotsContent', () => {
  test('indexes a page meant for search once the site is launched', () => {
    expect(robotsContent({ launched: true, noindex: false, previewCopy: false })).toBe('index, follow, max-image-preview:large')
  })

  test.each([
    ['before launch', { launched: false, noindex: false, previewCopy: false }],
    ['a page kept out of search', { launched: true, noindex: true, previewCopy: false }],
    ['the dev copy online, even after launch', { launched: true, noindex: false, previewCopy: true }],
  ])('keeps %s out of search', (_, options) => {
    expect(robotsContent(options)).toBe('noindex')
  })
})
