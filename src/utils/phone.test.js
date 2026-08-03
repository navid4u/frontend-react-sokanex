import { describe, expect, it } from 'vitest'
import { isIranMobile, normalizeIranPhone } from './phone'

describe('Iran phone normalization', () => {
  it.each([
    ['۰۹۱۲۱۲۳۴۵۶۷', '09121234567'], ['+989121234567', '09121234567'],
    ['00989121234567', '09121234567'], ['989121234567', '09121234567'], ['9121234567', '09121234567'],
  ])('normalizes %s', (input, expected) => expect(normalizeIranPhone(input)).toBe(expected))
  it('rejects incomplete numbers', () => expect(isIranMobile('0912')).toBe(false))
})
