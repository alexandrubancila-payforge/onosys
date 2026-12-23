import { expect, test } from 'vitest'
import { barMove } from '../../src/lib/floating-bar'

const inBlock = { passed: false, floating: false, inUse: false, scrolled: 300 }

test('the bar comes in once the first block has passed, and goes out when the block is back', () => {
  expect(barMove(inBlock)).toBeNull()
  expect(barMove({ ...inBlock, passed: true, scrolled: 900 })).toBe('in')
  expect(barMove({ ...inBlock, passed: true, floating: true, scrolled: 900 })).toBeNull()
  expect(barMove({ ...inBlock, floating: true })).toBe('out')
})

test('the bar stays with someone using it, except at the top of the page', () => {
  expect(barMove({ ...inBlock, floating: true, inUse: true })).toBeNull()
  expect(barMove({ ...inBlock, floating: true, inUse: true, scrolled: 0 })).toBe('out')
})
