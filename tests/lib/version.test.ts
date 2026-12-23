import { describe, expect, test } from 'vitest'
import { findVersion, lookOf, switcherVersions, versionHref, versionOrDefault } from '../../src/lib/version'

const a = versionOrDefault('a')
const b = versionOrDefault('b')
const d = versionOrDefault('d')

describe('findVersion and versionOrDefault', () => {
  test('find a version by its id', () => {
    expect(findVersion('d')?.path).toBe('/')
    expect(findVersion('a')?.path).toBe('/preview/home-a')
    expect(findVersion('x')).toBeUndefined()
    expect(findVersion(null)).toBeUndefined()
  })

  test('fall back to the default, D, for anything unknown', () => {
    expect(versionOrDefault(undefined).id).toBe('d')
    expect(versionOrDefault('toString').id).toBe('d')
  })
})

describe('switcherVersions', () => {
  test('gives nothing to pick on D and on other pages: D is the only version offered', () => {
    expect(switcherVersions('d')).toEqual([])
    expect(switcherVersions()).toEqual([])
  })

  test('gives a hidden version and D on that version’s own homepage', () => {
    expect(switcherVersions('b').map((version) => version.id)).toEqual(['b', 'd'])
  })
})

describe('versionHref', () => {
  test('sends homepage links to the version’s homepage', () => {
    expect(versionHref('/', a, '/')).toBe('/preview/home-a')
    expect(versionHref('/#news', a, '/')).toBe('/preview/home-a#news')
    expect(versionHref('/onosys/', a, '/onosys')).toBe('/onosys/preview/home-a')
    expect(versionHref('/onosys/#demo', a, '/onosys/')).toBe('/onosys/preview/home-a#demo')
  })

  test('keeps section links on the homepage at / when the version’s homepage lacks those sections', () => {
    expect(versionHref('/', b, '/')).toBe('/preview/home-b')
    expect(versionHref('/#features', b, '/')).toBe('/#features')
  })

  test('changes nothing for D or for other pages', () => {
    expect(versionHref('/#news', d, '/')).toBe('/#news')
    expect(versionHref('/about-us', a, '/')).toBe('/about-us')
    expect(versionHref('/onosys/careers', a, '/onosys')).toBe('/onosys/careers')
    expect(versionHref('mailto:jobs@onosys.com', a, '/')).toBe('mailto:jobs@onosys.com')
  })
})

describe('lookOf', () => {
  test('gives the look of a homepage’s version, the default look elsewhere', () => {
    expect(lookOf('d')).toBe('seamless')
    expect(lookOf('a')).toBe('classic')
    expect(lookOf(undefined)).toBe('seamless')
  })
})
