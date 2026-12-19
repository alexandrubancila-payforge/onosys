import { describe, expect, test } from 'vitest'
import { formatPrice, sumPrices } from '../../src/lib/money'

describe('formatPrice', () => {
  test('writes dollars with two decimals and a thousands comma', () => {
    expect(formatPrice(19.75)).toBe('$19.75')
    expect(formatPrice(180)).toBe('$180.00')
    expect(formatPrice(1360)).toBe('$1,360.00')
  })
})

describe('sumPrices', () => {
  test('adds in cents, so the total prints exactly', () => {
    expect(sumPrices([16, 6.5, 3.99])).toBe(26.49)
    expect(sumPrices([])).toBe(0)
  })
})
