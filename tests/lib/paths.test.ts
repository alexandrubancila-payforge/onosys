import { describe, expect, test } from 'vitest'
import { absoluteUrl, pagePath, withBase, withBaseInHtml } from '../../src/lib/paths'

describe('pagePath', () => {
  test.each([
    ['https://www.onosys.com/', '/'],
    ['https://www.onosys.com/index.html', '/'],
    ['https://www.onosys.com/careers', '/careers'],
    ['https://www.onosys.com/careers.html', '/careers'],
    ['https://www.onosys.com/careers/', '/careers'],
    ['https://www.onosys.com/preview/home-b.html', '/preview/home-b'],
  ])('%s is %s', (url, path) => {
    expect(pagePath(new URL(url), '/')).toBe(path)
  })

  test.each([
    ['https://x.github.io/onosys', '/'],
    ['https://x.github.io/onosys/', '/'],
    ['https://x.github.io/onosys/index.html', '/'],
    ['https://x.github.io/onosys/careers.html', '/careers'],
    ['https://x.github.io/onosys/onosys-in-action', '/onosys-in-action'],
    ['https://x.github.io/onosys/preview/home-b', '/preview/home-b'],
  ])('under the base path /onosys, %s is %s', (url, path) => {
    expect(pagePath(new URL(url), '/onosys')).toBe(path)
  })

  test('only strips the base path as a whole segment', () => {
    expect(pagePath(new URL('https://x.github.io/onosys-in-action'), '/onosys')).toBe('/onosys-in-action')
  })
})

describe('withBase', () => {
  test.each([
    ['/', '/'],
    ['/about-us', '/about-us'],
    ['/#demo', '/#demo'],
    ['/about-us#leadership', '/about-us#leadership'],
  ])('at the root, %s stays %s', (path, href) => {
    expect(withBase(path, '/')).toBe(href)
  })

  test.each([
    ['/', '/onosys/'],
    ['/about-us', '/onosys/about-us'],
    ['/#demo', '/onosys/#demo'],
    ['/about-us#leadership', '/onosys/about-us#leadership'],
    ['/favicon.svg', '/onosys/favicon.svg'],
  ])('under /onosys, %s is %s', (path, href) => {
    expect(withBase(path, '/onosys')).toBe(href)
    expect(withBase(path, '/onosys/')).toBe(href)
  })

  test('works for the dev copy too', () => {
    expect(withBase('/careers', '/onosys/dev')).toBe('/onosys/dev/careers')
  })
})

describe('absoluteUrl', () => {
  test('puts the path on the production domain', () => {
    expect(absoluteUrl('/about-us', new URL('https://www.onosys.com'))).toBe('https://www.onosys.com/about-us')
  })
})

describe('withBaseInHtml', () => {
  const html = '<a href="/privacy-policy">Privacy</a> <a href="/#demo">Demo</a> <a href="https://www.onosys.com/">Site</a> <a href="//cdn.example.com/x">CDN</a> <a href="#top">Top</a>'

  test('puts the base path in front of links from the site root only', () => {
    expect(withBaseInHtml(html, '/onosys')).toBe('<a href="/onosys/privacy-policy">Privacy</a> <a href="/onosys/#demo">Demo</a> <a href="https://www.onosys.com/">Site</a> <a href="//cdn.example.com/x">CDN</a> <a href="#top">Top</a>')
  })

  test('changes nothing at the root of a domain', () => {
    expect(withBaseInHtml(html, '/')).toBe(html)
  })
})
