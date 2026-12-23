import { existsSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { preview } from 'astro'
import { chromium, type Browser } from 'playwright-core'
import { afterAll, beforeAll, describe, it } from 'vitest'
import { HOME_VARIANTS, VERSION_STORAGE_KEY } from '../../src/config/site'

// No page may scroll sideways on a phone or a tablet: every built page, in Chrome, at the widths the phone and
// tablet rules cover, in the seamless look pages are built with, and in the classic one too while the switcher
// offers a version with it (none since 2026-12-22). It reads dist/ as it is, so it runs after a fresh build
// (`npm run test:phone`), with the BASE_PATH the build had. It drives the Chrome installed on the computer,
// which GitHub's runners have too.

const ROOT = join(import.meta.dirname, '../..')
const DIST = join(ROOT, 'dist')
const WIDTHS = [360, 390, 768, 1023]
// A classic version from the switcher, if it offers one: stored before the page loads, as if the visitor had picked it.
const OFFERED: { id: string; look: string }[] = HOME_VARIANTS.filter((variant) => variant.inSwitcher)
const CLASSIC = OFFERED.filter((variant) => variant.look === 'classic').slice(0, 1)
const LOOKS = [{ look: 'seamless', version: null }, ...CLASSIC.map(({ look, id }) => ({ look, version: id }))]
const CASES = WIDTHS.flatMap((width) => LOOKS.map((look) => ({ width, ...look })))
const BASE = (process.env.BASE_PATH ?? '/').replace(/\/+$/, '')

if (!existsSync(DIST)) throw new Error('There is no dist/ to check: run `npm run build` first.')

// The pages as they are served: dist/faq.html is /faq, dist/index.html is /. Not the 404, nor the design
// previews (B and C have no phone layout, and A's is the homepage's).
const PAGES = readdirSync(DIST, { recursive: true, encoding: 'utf8' })
  .filter((file) => file.endsWith('.html') && file !== '404.html' && !file.startsWith('preview/'))
  .map((file) => `${BASE}/${file.replace(/\.html$/, '').replace(/(^|\/)index$/, '$1')}`)
  .sort()

// Runs in the page: waits for the fonts, shows every entrance in its end state, then compares the page's width
// with the window's. When it is wider, it names the outermost elements that stick out and that nothing cuts off.
async function measure() {
  await document.fonts.ready
  document.querySelectorAll('[data-reveal], [data-enter]').forEach((el) => el.classList.add('is-in'))
  for (const animation of document.getAnimations()) {
    try {
      animation.finish()
    } catch {
      // It runs forever, like the logo marquee: its end state doesn't exist.
    }
  }
  const root = document.documentElement
  const width = root.clientWidth
  const look = root.dataset.look
  if (root.scrollWidth <= width) return { look, scrollWidth: root.scrollWidth, width, sticking: [] }

  const style = (el: Element) => getComputedStyle(el)
  const cutOff = (el: Element) => {
    for (let e = el.parentElement; e && e !== document.body; e = e.parentElement) if (style(e).overflowX !== 'visible') return true
    return false
  }
  const inFixed = (el: Element) => {
    for (let e: Element | null = el; e && e !== document.body; e = e.parentElement) if (style(e).position === 'fixed') return true
    return false
  }
  const out = [...document.body.querySelectorAll('*')].filter((el) => {
    const r = el.getBoundingClientRect()
    return r.width > 0 && (r.right > width + 1 || r.left < -1) && !cutOff(el) && !inFixed(el)
  })
  const name = (el: Element) => el.tagName.toLowerCase() + [...el.classList].slice(0, 3).map((c) => `.${c}`).join('')
  const outermost = out.filter((el) => !el.parentElement || !out.includes(el.parentElement))
  return { look, scrollWidth: root.scrollWidth, width, sticking: outermost.slice(0, 5).map((el) => `${name(el)} (${Math.round(el.getBoundingClientRect().right)})`) }
}

describe('no sideways scroll on phones and tablets', () => {
  let browser: Browser
  let server: Awaited<ReturnType<typeof preview>>

  beforeAll(async () => {
    server = await preview({ root: ROOT, logLevel: 'error', server: { host: 'localhost', port: 4198 } })
    browser = await chromium.launch({ channel: 'chrome' })
  })

  afterAll(async () => {
    await browser?.close()
    await server?.stop()
  })

  it('finds the built pages', ({ expect }) => {
    expect(PAGES.length).toBeGreaterThan(90)
    expect(PAGES).toContain(`${BASE}/`)
    expect(PAGES).toContain(`${BASE}/careers`)
  })

  it.concurrent.for(CASES)('every page at $width px wide, $look look', async ({ width, look, version }, { expect }) => {
    // Without motion, as a visitor who asked for less of it sees the page, and with nothing from other sites.
    const context = await browser.newContext({ viewport: { width, height: 800 }, reducedMotion: 'reduce' })
    await context.route((url) => url.hostname !== 'localhost', (route) => route.abort())
    if (version) await context.addInitScript(([key, id]) => localStorage.setItem(key, id), [VERSION_STORAGE_KEY, version])
    const page = await context.newPage()
    // A page, or its stylesheet, that isn't found can't be measured (the 404 never scrolls sideways): that fails.
    const missing: string[] = []
    page.on('response', (response) => {
      if (response.status() >= 400) missing.push(`${new URL(response.url()).pathname} (${response.status()})`)
    })
    const wide: string[] = []
    for (const path of PAGES) {
      missing.length = 0
      const response = await page.goto(`http://localhost:${server.port}${path}`)
      if (!response || missing.length) {
        wide.push(`${path}: not served whole, missing ${missing.slice(0, 3).join(', ') || 'the page'}`)
        continue
      }
      const result = await page.evaluate(measure)
      // A homepage always shows its own version; every other page must show the look picked.
      if (path !== `${BASE}/` && result.look !== look) wide.push(`${path}: shows the ${result.look} look, not the ${look} one`)
      if (result.scrollWidth > result.width) wide.push(`${path}: ${result.scrollWidth} px wide in ${result.width}, sticking out: ${result.sticking.join(', ') || 'nothing found'}`)
    }
    await context.close()
    expect(wide).toEqual([])
  })
})
