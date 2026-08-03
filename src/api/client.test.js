import { describe, expect, it, vi } from 'vitest'

vi.mock('../mocks/mockAdapter', () => ({ mockAdapter: vi.fn() }))

const encode = (value) => btoa(JSON.stringify(value)).replace(/=/g, '').replace(/\+/g, '-').replace(/\//g, '_')
const tokenWithExpiry = (exp) => `${encode({ alg: 'none' })}.${encode({ exp })}.signature`

describe('API authentication helpers', () => {
  it('refreshes a token shortly before it expires', async () => {
    const { shouldRefreshAccessToken } = await import('./client')
    const now = Date.parse('2026-08-03T10:00:00Z')
    expect(shouldRefreshAccessToken(tokenWithExpiry(now / 1000 + 30), now)).toBe(true)
    expect(shouldRefreshAccessToken(tokenWithExpiry(now / 1000 + 120), now)).toBe(false)
  })

  it('does not attach stale authorization to public authentication routes', async () => {
    const { isPublicAuthRequest } = await import('./client')
    expect(isPublicAuthRequest('/api/token/')).toBe(true)
    expect(isPublicAuthRequest('/api/token/refresh/')).toBe(true)
    expect(isPublicAuthRequest('/api/accounts/auth/otp/request/')).toBe(true)
    expect(isPublicAuthRequest('/api/dashboard/')).toBe(false)
  })
})
