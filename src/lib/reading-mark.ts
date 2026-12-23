/**
 * Marks the section being read in a list of links to them: the last heading above a line in the window, `line` of the
 * way down (0 to 1). Its link gets `aria-current`, with the `value` given. Used beside the articles and the legal pages.
 */
export function markReading(list: HTMLElement, { line, value }: { line: number; value: 'location' | 'true' }) {
  const links = [...list.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')]
  const headings = links.map((link) => document.getElementById(decodeURIComponent(link.hash.slice(1))))
  let frame = 0
  const mark = () => {
    frame = 0
    const current = headings.findLastIndex((heading) => heading !== null && heading.getBoundingClientRect().top <= innerHeight * line)
    links.forEach((link, i) => {
      if (i === current) link.setAttribute('aria-current', value)
      else link.removeAttribute('aria-current')
    })
  }
  // At most once a frame, however fast the scroll events come.
  const queue = () => {
    frame ||= requestAnimationFrame(mark)
  }
  addEventListener('scroll', queue, { passive: true })
  addEventListener('resize', queue)
  mark()
}
