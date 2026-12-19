import { describe, expect, it } from 'vitest'
import { uniqueId } from '../../src/lib/ids'

describe('uniqueId', () => {
  it('starts with the prefix and never repeats', () => {
    const ids = Array.from({ length: 5 }, () => uniqueId('pin'))
    expect(ids.every((id) => id.startsWith('pin-'))).toBe(true)
    expect(new Set(ids).size).toBe(5)
  })
})
