import { describe, expect, test } from 'vitest'
import pepperoniPizza from '../../src/assets/images/food/pepperoni-pizza.jpg'
import { backgroundDeclarations, coverWidth, FINE_QUALITY, fileWidth, logoBox, PHOTO_QUALITY, photoBackground, srcsetWidths } from '../../src/lib/images'

describe('fileWidth', () => {
  test('defaults to the source width', () => {
    expect(fileWidth({ width: 720 })).toBe(720)
  })

  test('never enlarges a photo', () => {
    expect(fileWidth({ width: 640 }, 900)).toBe(640)
  })

  test('rounds to whole pixels', () => {
    expect(fileWidth({ width: 640 }, 287.6)).toBe(288)
  })
})

describe('srcsetWidths', () => {
  test('caps each width at the source, drops repeats and sorts', () => {
    expect(srcsetWidths({ width: 900 }, [1280, 640, 960, 260])).toEqual([260, 640, 900])
  })
})

describe('coverWidth', () => {
  test('is the box width for a photo narrower than the box', () => {
    expect(coverWidth({ width: 1500, height: 2000 }, { width: 300, height: 440 })).toBe(330)
    expect(coverWidth({ width: 800, height: 2000 }, { width: 300, height: 440 })).toBe(300)
  })

  test('is wider than the box for a landscape photo, rounded up', () => {
    expect(coverWidth({ width: 1200, height: 800 }, { width: 330, height: 460 })).toBe(690)
    expect(coverWidth({ width: 1000, height: 333 }, { width: 220, height: 360 })).toBe(1082)
  })
})

describe('backgroundDeclarations', () => {
  test('gives a plain WebP first, then AVIF and WebP in image-set', () => {
    expect(backgroundDeclarations('/a.avif', '/a.webp')).toBe(
      'background-image: url("/a.webp"); background-image: image-set(url("/a.avif") type("image/avif"), url("/a.webp") type("image/webp"))',
    )
  })
})

describe('quality', () => {
  test('fine quality is never below the default', () => {
    expect(FINE_QUALITY.avif).toBeGreaterThanOrEqual(PHOTO_QUALITY.avif)
    expect(FINE_QUALITY.webp).toBeGreaterThanOrEqual(PHOTO_QUALITY.webp)
  })
})

describe('photoBackground', () => {
  // In tests images go through Astro's dev endpoint, whose URL carries the format, width and quality.
  const params = (declarations: string) =>
    [...declarations.matchAll(/url\("([^"]+)"\)/g)].map(([, url]) => new URL(url, 'https://x').searchParams)

  test('makes an AVIF and a WebP at the default quality', async () => {
    const [fallback, avif, webp] = params(await photoBackground(pepperoniPizza))
    expect([fallback.get('f'), avif.get('f'), webp.get('f')]).toEqual(['webp', 'avif', 'webp'])
    expect(avif.get('q')).toBe(String(PHOTO_QUALITY.avif))
    expect(webp.get('q')).toBe(String(PHOTO_QUALITY.webp))
  })

  test('uses the width and quality asked for', async () => {
    const [, avif] = params(await photoBackground(pepperoniPizza, { width: 288, quality: FINE_QUALITY }))
    expect(avif.get('w')).toBe('288')
    expect(avif.get('q')).toBe(String(FINE_QUALITY.avif))
  })
})

describe('logoBox', () => {
  const box = { area: 4200, maxWidth: 140, maxHeight: 56 }

  test('keeps the logo\'s proportions', () => {
    // Within the rounding to whole pixels.
    const { width, height } = logoBox({ width: 400, height: 100 }, box)
    expect(Math.abs(width - height * 4)).toBeLessThanOrEqual(2)
  })

  test('gives a wide wordmark and a square mark about the same area', () => {
    const wide = logoBox({ width: 300, height: 100 }, box)
    const square = logoBox({ width: 200, height: 200 }, { ...box, maxHeight: 80 })
    expect(Math.abs(wide.width * wide.height - square.width * square.height)).toBeLessThan(200)
  })

  test('never goes past the box', () => {
    for (const size of [{ width: 900, height: 40 }, { width: 100, height: 300 }, { width: 50, height: 50 }]) {
      const { width, height } = logoBox(size, box)
      expect(width).toBeLessThanOrEqual(140)
      expect(height).toBeLessThanOrEqual(56)
    }
  })
})
