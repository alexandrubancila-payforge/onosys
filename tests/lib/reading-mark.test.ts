import { afterEach, expect, test, vi } from 'vitest'
import { markReading } from '../../src/lib/reading-mark'

afterEach(() => vi.unstubAllGlobals())

test('marks the last heading above the line, and none above the first', () => {
  const tops: Record<string, number> = { one: 500, two: 900 }
  const links = Object.keys(tops).map((id) => {
    const attributes = new Map<string, string>()
    return { hash: `#${id}`, attributes, setAttribute: (name: string, value: string) => attributes.set(name, value), removeAttribute: (name: string) => attributes.delete(name) }
  })
  const events = new EventTarget()
  vi.stubGlobal('innerHeight', 900)
  vi.stubGlobal('addEventListener', events.addEventListener.bind(events))
  vi.stubGlobal('requestAnimationFrame', (run: () => void) => (run(), 0))
  vi.stubGlobal('document', { getElementById: (id: string) => ({ getBoundingClientRect: () => ({ top: tops[id] }) }) })
  const marked = () => links.map((link) => link.attributes.get('aria-current'))

  markReading({ querySelectorAll: () => links } as unknown as HTMLElement, { line: 1 / 3, value: 'location' })
  expect(marked()).toEqual([undefined, undefined])

  Object.assign(tops, { one: -100, two: 300 })
  events.dispatchEvent(new Event('scroll'))
  expect(marked()).toEqual([undefined, 'location'])

  Object.assign(tops, { one: 200, two: 600 })
  events.dispatchEvent(new Event('scroll'))
  expect(marked()).toEqual(['location', undefined])
})
