import { describe, expect, test } from 'vitest'
import { stagger } from '../../src/lib/motion'
import { joinStyles } from '../../src/lib/style'

describe('joinStyles', () => {
  test('joins strings and objects into one style attribute', () => {
    expect(joinStyles('background-image: url("a.webp");', { '--i': 2 })).toBe('background-image: url("a.webp"); --i: 2')
  })

  test('skips empty parts', () => {
    expect(joinStyles(undefined, false, '', 'color: red')).toBe('color: red')
  })

  test('takes the stagger of an entrance', () => {
    expect(joinStyles('top: 0', stagger(3))).toBe('top: 0; --i: 3')
  })
})
