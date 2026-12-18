import { describe, expect, test } from 'vitest'
import { fieldProblem } from '../../src/lib/form-check'

describe('fieldProblem', () => {
  test('an empty answer, or only spaces, gets the field\'s own message', () => {
    expect(fieldProblem('text', '', 'Enter your first name.')).toBe('Enter your first name.')
    expect(fieldProblem('text', '   ', 'Enter your first name.')).toBe('Enter your first name.')
  })

  test('any text answers a text field', () => {
    expect(fieldProblem('text', 'Jane', 'Enter your first name.')).toBe('')
  })

  test('an email needs a name, an @ and a domain with a dot', () => {
    for (const email of ['jane@yourbrand.com', ' jane.smith@brand.co.uk ', 'j+demo@brand.io']) expect(fieldProblem('email', email, 'x'), email).toBe('')
    for (const email of ['jane', 'jane@', '@brand.com', 'jane@brand', 'jane@brand.c', 'jane smith@brand.com']) expect(fieldProblem('email', email, 'x'), email).toMatch(/jane@yourbrand\.com/)
  })

  test('a phone number needs 10 to 15 digits, written any way', () => {
    for (const phone of ['(555) 123-4567', '555.123.4567', '+1 555 123 4567', '+44 20 7946 0958']) expect(fieldProblem('tel', phone, 'x'), phone).toBe('')
    for (const phone of ['123-4567', 'call me', '1234567890123456']) expect(fieldProblem('tel', phone, 'x'), phone).toMatch(/area code/)
  })
})
