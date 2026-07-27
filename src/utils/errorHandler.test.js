import { describe, expect, it } from 'vitest'
import { getApiError, getFieldError } from './errorHandler'

describe('API error handling', () => {
  it('shows a clear network error', () => expect(getApiError({ code: 'ERR_NETWORK' })).toContain('شبکه'))
  it('reads detail and field validation errors', () => {
    const detail = { response: { data: { errors: { detail: 'اجازه دسترسی ندارید.' } } } }
    const field = { response: { data: { errors: { email: ['این ایمیل قبلاً ثبت شده است.'] } } } }
    expect(getApiError(detail)).toBe('اجازه دسترسی ندارید.')
    expect(getApiError(field)).toBe('این ایمیل قبلاً ثبت شده است.')
    expect(getFieldError(field, 'email')).toBe('این ایمیل قبلاً ثبت شده است.')
  })
})
