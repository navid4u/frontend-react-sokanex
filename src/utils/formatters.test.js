import { describe, expect, it, vi } from 'vitest'
import { durationToHMS, formatDate, formatDateTime, formatDecimal, formatWalletDisplay, timeAgo } from './formatters'

describe('formatters', () => {
  it('formats financial strings consistently', () => {
    expect(formatDecimal('1234.5')).toBe('1,234.50')
    expect(formatDecimal('not-a-number')).toBe('0')
    expect(formatWalletDisplay('42')).toBe('42.00')
  })
  it('formats durations for short and long content', () => {
    expect(durationToHMS(65)).toBe('1:05')
    expect(durationToHMS(3661)).toBe('1:01:01')
    expect(durationToHMS(0)).toBe('')
  })
  it('handles relative and invalid dates safely', () => {
    vi.useFakeTimers(); vi.setSystemTime(new Date('2026-07-19T12:00:00Z'))
    expect(timeAgo('2026-07-19T11:58:00Z')).toBe('2 دقیقه پیش')
    expect(formatDate('not-a-date')).toBe('')
    expect(formatDateTime('not-a-date')).toBe('')
    vi.useRealTimers()
  })
})
