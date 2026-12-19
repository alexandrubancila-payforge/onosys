import { describe, expect, test } from 'vitest'
import { PIN_BOX, PIN_CUTS, PIN_DOT, PIN_PATH } from '../../src/lib/pin'

// The logo's own geometry (Daniel's drawing): these pin down the relations the logo depends on, so an edit that
// breaks the mark fails here before anyone sees it.
describe('pin', () => {
  test('the dot sits in the middle of the ring cut out around it, with a ring left between them', () => {
    const [ring] = PIN_CUTS
    expect([ring.cx, ring.cy]).toEqual([PIN_DOT.cx, PIN_DOT.cy])
    expect(PIN_DOT.r).toBeLessThan(ring.r)
  })

  test('the bite is three equal circles', () => {
    const bite = PIN_CUTS.slice(1)
    expect(bite).toHaveLength(3)
    expect(new Set(bite.map((circle) => circle.r)).size).toBe(1)
  })

  test('the outline is one closed path, and the dot and its ring fit inside the drawing box', () => {
    expect(PIN_PATH.startsWith('M')).toBe(true)
    expect(PIN_PATH.endsWith('Z')).toBe(true)
    const [ring] = PIN_CUTS
    expect(ring.cx - ring.r).toBeGreaterThan(PIN_BOX.x)
    expect(ring.cy - ring.r).toBeGreaterThan(PIN_BOX.y)
    expect(ring.cx + ring.r).toBeLessThan(PIN_BOX.x + PIN_BOX.size)
    expect(ring.cy + ring.r).toBeLessThan(PIN_BOX.y + PIN_BOX.size)
  })
})
