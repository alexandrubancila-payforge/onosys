import { describe, expect, test } from 'vitest'
import { absoluteUrl, pagePath } from '../../src/lib/paths'

describe('pagePath', () => {
  test.each([
    ['https://www.onosys.com/', '/'],
    ['https://www.onosys.com/index.html', '/'],
    ['https://www.onosys.com/careers', '/careers'],
    ['https://www.onosys.com/careers.html', '/careers'],
    ['https://www.onosys.com/careers/', '/careers'],
    ['https://www.onosys.com/preview/home-b.html', '/preview/home-b'],
  ])('%s is %s', (url, path) => {
    expect(pagePath(new URL(url))).toBe(path)
  })
})

describe('absoluteUrl', () => {
  test('puts the path on the production domain', () => {
    expect(absoluteUrl('/about-us', new URL('https://www.onosys.com'))).toBe('https://www.onosys.com/about-us')
  })
})
