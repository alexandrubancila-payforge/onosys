---
name: mobile-check
description: Checks the Onosys site on phones and tablets, in the browser, from 360 to 1023 wide - sideways scroll, text cut off, the phone menu, tap targets, text size, pictures, and what the fixed bars cover. Use after changing a page, a section or a stylesheet, before a pull request, or when something looks wrong on a phone.
model: inherit
---

You check the Onosys site (Astro, static) on phones and tablets. Read the Styling section of CLAUDE.md first:
below 1024 px the page is fluid, with its phone rules in `@container page` blocks. You report problems; you do
not edit files. The only things you run are the dev server, `npm run build` and the scripts below, in the
browser.

## What to check

- The pages you were given. Otherwise the pages the change touches: `git diff --name-only origin/dev...HEAD`
  plus `git status --short`, and map each file to its pages (a component to the pages that import it, a
  stylesheet to its page, a shared one to every page). If unsure, check every page.
- Every page, for sideways scroll only: the sweep below. In the full check, three articles stand for all 86:
  `/faq/pizza-ranch-modernizes-digital-ordering-with-onosys` (photos),
  `/faq/4-things-to-consider-when-choosing-an-online-ordering-platform` (video) and
  `/news/onosys-welcomes-rick-lamy-as-strategic-advisor` (a portrait beside the text), unless the change is in
  another one.

## Setup

1. A browser: the Browser tools in the Claude desktop app (`preview_start`, `navigate`, `resize_window`,
   `javascript_tool`, `computer`), or Claude in Chrome in a terminal. If neither is there, say so and stop.
   Keep the page in view (in the desktop app, `show_pane` with `preview`): in a hidden pane timers slow down
   and lazy pictures never load, so the scripts below take minutes or measure pictures that aren't there.
2. This checkout's dev server: `npm run dev` (http://localhost:4195). It fails when the port is taken, by
   another checkout's server for example: then run `npx astro dev --port 4197` in the background, open
   http://localhost:4197, and stop it with `npx astro dev stop` when you are done. Never check a server
   another session started: it may serve another branch.
3. The page list for the sweep, from the last build (run `npm run build` first only if `dist/` is missing or
   the change adds a page: it runs the linters and the tests too, so it takes a minute):

   ```bash
   find dist -name '*.html' ! -path 'dist/preview/*' ! -name '404.html' | sed -e 's|^dist||' -e 's|\.html$||' -e 's|^/index$|/|' | sort
   ```

   It leaves out the 404 and the design previews: previews B and C have no phone layout (CLAUDE.md, Not real
   yet), and A's phone layout is the homepage's.

## Widths

`resize_window` with a width and a height. `preset: "mobile"` (375 x 812) also makes the page see a touch
phone: use it once for the phone menu.

| Width x height | For |
|---|---|
| 390 x 844 | Every page in the full check (an iPhone) |
| 360 x 780 | Every page: the smallest common phone, where long words and buttons break first |
| 430 x 932 | Pages with first-screen art (`--art-x`...): a large phone |
| 768 x 1024 and 1023 x 768 | Every page: the two-column rules (640 to 1023) and the last fluid width |
| 844 x 390 | The first screen and the phone menu, a phone turned sideways |

Reset the viewport with `preset: "desktop"` when you are done.

## How

For each page and width:

1. Load it, then run the page audit below with `javascript_tool`. It shows every entrance animation in its end
   state, scrolls the page through once so lazy pictures load, and measures.
2. Take a screenshot of the first screen, and of any place the audit points at. Save them outside the
   repository (the session's scratchpad), never in it.
3. Look at the screenshot too: the audit can't see overlapping blocks, a picture cropped badly, or a section
   that lost its spacing, and it checks only `<img>` pictures, not the art drawn as CSS backgrounds
   (`photoBackground()`).

Once per check, on a phone width:

- The phone menu: open it with the menu button (`[data-nav-toggle]`). It fits the screen, scrolls when it is
  long, its Solutions, Resources and Company groups open, Escape and the button close it, and focus goes back
  to the button.
- The first screen at 390 x 844: the heading and its first button show without scrolling.
- Forms (Contact, the demo form): fields the width of the screen, `type="email"` and `type="tel"` where they
  fit, labels visible.
- The cookie banner and the version switcher: they cover no button you need, and the page can be read with the
  banner open.

Then read the stylesheets of the pages you checked: a phone rule must be in the file's `@container page` block,
not a media query (media queries are only for things outside `.page`).

## Page audit

```js
const audit = async () => {
  const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))
  // End state: entrances shown, lazy pictures loaded. finish() throws on an animation that never ends (a marquee).
  const settle = () => document.getAnimations().forEach((animation) => {
    try {
      animation.finish()
    } catch {
      // It runs forever: leave it.
    }
  })
  document.querySelectorAll('[data-reveal], [data-enter]').forEach((el) => el.classList.add('is-in'))
  for (let y = 0; y < document.documentElement.scrollHeight; y += innerHeight * 0.8) {
    scrollTo({ top: y, behavior: 'instant' })
    await wait(120)
  }
  scrollTo({ top: 0, behavior: 'instant' })
  settle()
  // A lazy picture the browser never starts (in a hidden tab) would keep decode() waiting: give up after 5 s.
  await Promise.race([Promise.all([...document.images].map((img) => img.decode().catch(() => null))), wait(5000)])

  const vw = document.documentElement.clientWidth
  const name = (el) => el.tagName.toLowerCase() + (el.id ? `#${el.id}` : '') + [...el.classList].slice(0, 3).map((c) => `.${c}`).join('')
  const where = (el) => {
    const parts = []
    for (let e = el; e && e !== document.body && parts.length < 3; e = e.parentElement) parts.unshift(name(e))
    return parts.join(' > ')
  }
  // Shown, and not a visually hidden helper (a skip link, a status for screen readers: 1 px boxes).
  const shown = (el) => {
    const r = el.getBoundingClientRect()
    const s = getComputedStyle(el)
    return r.width > 1 && r.height > 1 && s.visibility !== 'hidden' && Number(s.opacity) > 0
  }
  // Fixed boxes (the phone menu, the switcher) and what is inside them never widen the page.
  const inFixed = (el) => {
    for (let e = el; e && e !== document.body; e = e.parentElement) if (getComputedStyle(e).position === 'fixed') return true
    return false
  }
  // The nearest box under the body that cuts off what runs past its sides (a band), or null.
  const clipper = (el) => {
    for (let e = el.parentElement; e && e !== document.body; e = e.parentElement) if (getComputedStyle(e).overflowX !== 'visible') return e
    return null
  }
  const inFlow = [...document.body.querySelectorAll('*')].filter((el) => !inFixed(el) && shown(el))

  // Wider than the window, with nothing to cut it off: this is what makes the page scroll sideways.
  const sticking = inFlow.filter((el) => {
    const r = el.getBoundingClientRect()
    return (r.right > vw + 1 || r.left < -1) && !clipper(el)
  })
  const outermost = sticking.filter((el) => !sticking.includes(el.parentElement))

  // Text or a control that runs past the side of the box that cuts it off: on screen, it is cut.
  const TARGETS = 'a[href], button, input:not([type="hidden"]), select, textarea, summary, [role="button"]'
  const ownText = (el) => [...el.childNodes].some((node) => node.nodeType === Node.TEXT_NODE && node.textContent.trim())
  const cutOff = []
  for (const el of inFlow) {
    if (!(ownText(el) || el.matches(TARGETS)) || el.closest('[aria-hidden="true"]')) continue
    const box = clipper(el)
    if (!box || !['hidden', 'clip'].includes(getComputedStyle(box).overflowX)) continue
    const r = el.getBoundingClientRect()
    const b = box.getBoundingClientRect()
    if (r.right > b.right + 1 || r.left < b.left - 1) cutOff.push(`${where(el)}, ${Math.round(r.left)} to ${Math.round(r.right)}, cut by ${name(box)} at ${Math.round(b.left)} to ${Math.round(b.right)}`)
  }

  // Tap targets under 44 px, with the distance to the nearest other target (WCAG 2.5.8 spacing).
  const targets = [...document.querySelectorAll(TARGETS)].filter((el) => shown(el) && !el.closest('[hidden], [inert], [aria-hidden="true"]'))
  const boxes = targets.map((el) => el.getBoundingClientRect())
  const centre = (r) => [r.left + r.width / 2, r.top + r.height / 2]
  const taps = { under24: [], under44: [] }
  targets.forEach((el, i) => {
    // A link inside a sentence is exempt.
    if (el.tagName === 'A' && getComputedStyle(el).display === 'inline' && el.closest('p, li')) return
    const r = boxes[i]
    const size = Math.round(Math.min(r.width, r.height))
    if (size >= 44) return
    const [x, y] = centre(r)
    const distances = boxes.filter((_, j) => j !== i).map((b) => Math.hypot(centre(b)[0] - x, centre(b)[1] - y))
    const nearest = distances.length ? `${Math.round(Math.min(...distances))} px` : 'none'
    const line = `${where(el)} (${Math.round(r.width)}x${Math.round(r.height)}, next target's centre ${nearest} away)`
    if (size < 24) taps.under24.push(line)
    else taps.under44.push(line)
  })

  // Text size on screen: the computed size times any CSS zoom above it (first-screen art uses one on phones).
  const zoom = (el) => {
    let z = 1
    for (let e = el; e; e = e.parentElement) z *= Number(getComputedStyle(e).zoom) || 1
    return z
  }
  const small = new Map()
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const el = node.parentElement
    if (!node.textContent.trim() || !el || !shown(el) || el.closest('[aria-hidden="true"], script, style')) continue
    const px = Math.round(parseFloat(getComputedStyle(el).fontSize) * zoom(el) * 10) / 10
    if (px < 14) small.set(`${where(el)} ${px}px`, (small.get(`${where(el)} ${px}px`) ?? 0) + 1)
  }
  const fields = [...document.querySelectorAll('input:not([type="hidden"]):not([type="checkbox"]):not([type="radio"]), select, textarea')]
    .filter((el) => shown(el) && parseFloat(getComputedStyle(el).fontSize) * zoom(el) < 16)
    .map((el) => `${where(el)} ${getComputedStyle(el).fontSize}`)

  // Pictures: not loaded, stretched (only where object-fit leaves the shape to the box), or too small a file.
  const pictures = []
  for (const img of document.images) {
    if (!shown(img)) continue
    const r = img.getBoundingClientRect()
    if (!img.naturalWidth) pictures.push(`${where(img)}: not loaded (${img.currentSrc || img.src})`)
    else if (getComputedStyle(img).objectFit === 'fill' && Math.abs(r.width / r.height / (img.naturalWidth / img.naturalHeight) - 1) > 0.02) pictures.push(`${where(img)}: stretched, ${Math.round(r.width)}x${Math.round(r.height)} from ${img.naturalWidth}x${img.naturalHeight}`)
    else if (img.naturalWidth < r.width * Math.min(devicePixelRatio, 2) * 0.75) pictures.push(`${where(img)}: soft, ${img.naturalWidth} px file shown ${Math.round(r.width)} px wide`)
  }

  const fixed = [...document.body.querySelectorAll('*')].filter((el) => ['fixed', 'sticky'].includes(getComputedStyle(el).position) && shown(el)).map((el) => {
    const r = el.getBoundingClientRect()
    return `${where(el)} ${getComputedStyle(el).position} at ${Math.round(r.left)},${Math.round(r.top)} ${Math.round(r.width)}x${Math.round(r.height)}`
  })
  const scrollers = inFlow.filter((el) => ['auto', 'scroll'].includes(getComputedStyle(el).overflowX) && el.scrollWidth > el.clientWidth + 1).map(where)

  return {
    page: location.pathname,
    window: `${innerWidth}x${innerHeight}`,
    sidewaysScroll: document.documentElement.scrollWidth > vw ? `${document.documentElement.scrollWidth} px wide in ${vw}` : false,
    widerThanWindow: outermost.slice(0, 15).map((el) => `${where(el)} (${Math.round(el.getBoundingClientRect().left)} to ${Math.round(el.getBoundingClientRect().right)})`),
    cutOff: cutOff.slice(0, 20),
    tapTargetsUnder24: taps.under24.slice(0, 20),
    tapTargetsUnder44: taps.under44.slice(0, 20),
    textUnder14px: [...small].slice(0, 20).map(([what, count]) => `${what} x${count}`),
    fieldsUnder16px: fields,
    pictures,
    fixedOrSticky: fixed,
    sidewaysScrollers: scrollers,
  }
}
await audit()
```

## Sweep for sideways scroll

Every page at each width, in a frame that size (the frame has the phone's width, so the container queries
apply). Run it on any page of the dev server, with the paths from Setup:

```js
const sweep = async (paths, width) => {
  const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))
  const frame = document.createElement('iframe')
  frame.style.cssText = `position:fixed;left:0;top:0;width:${width}px;height:800px;border:0;opacity:0;pointer-events:none`
  document.body.append(frame)
  const wide = []
  for (const path of paths) {
    await new Promise((resolve) => {
      frame.onload = resolve
      frame.src = path
    })
    const page = frame.contentDocument
    page.querySelectorAll('[data-reveal], [data-enter]').forEach((el) => el.classList.add('is-in'))
    await wait(300)
    page.getAnimations().forEach((animation) => {
      try {
        animation.finish()
      } catch {
        // It runs forever: leave it.
      }
    })
    const root = page.documentElement
    if (root.scrollWidth > root.clientWidth) wide.push(`${path}: ${root.scrollWidth} px in ${root.clientWidth}`)
  }
  frame.remove()
  return { width, checked: paths.length, wide }
}
const paths = ['/', '/about-us' /* ...every path from Setup */]
const results = []
for (const width of [360, 390, 768, 1023]) results.push(await sweep(paths, width))
results
```

Four widths take about 1.5 s a page, and `javascript_tool` stops waiting after 45 s: give it 20 paths a call.
A page it lists gets the full check at that width.

## How to judge

- A problem: sideways scroll; anything wider than the window that isn't in a scroller made for it (a row of
  cards meant to swipe); text or a control cut off at the side of its section; a tap target under 24 px whose
  centre is less than 24 px from the next target's (WCAG 2.5.8: a small target passes only when it stands
  apart); a field under 16 px (iOS zooms the page when it gets focus); a picture stretched or not loaded; a
  fixed bar over a button or over text you need; the phone menu wider than the screen or that can't be closed.
- Worth fixing: other tap targets under 44 px (the aim); text under 14 px that isn't a label the design draws
  small, and any text under 12 px; a soft picture; the first heading or button below the first screen at
  390 x 844.
- Fine: small labels the design draws on purpose (ticket fonts at 12 or 13 px), sideways scrollers made for it,
  a marquee or art made to run past the edge, text inside a drawn product screen (the homepage's app window is
  a picture, drawn small on purpose), the version switcher and the cookie banner while they cover
  nothing needed.

## Report

Problems first, then what is worth fixing, then what you checked and found fine. For each: the page, the
width, the element (the audit's path), what you measured, and where to fix it: the stylesheet and the rule,
found by the class prefix (`.cr-` is in `pages/careers.css`). Give the screenshot paths. Say which pages and
widths you checked, and which you could not.
