import { beforeEach, describe, expect, it } from 'vitest'
import { mockAdapter } from './mockAdapter'
import { allRoles, capabilitiesMap } from './data'

const request = (method, url, data, params) => mockAdapter({ method, url, data: data ? JSON.stringify(data) : undefined, params, headers: {} })

describe('Mock API contract', () => {
  beforeEach(() => localStorage.clear())
  it.each([['demo_user', 'USER'], ['demo_trader', 'TRADER'], ['demo_employee', 'EMPLOYEE'], ['demo_admin', 'ADMIN'], ['demo_super', 'SUPER_ADMIN']])('maps %s to %s during mock login', async (username, role) => {
    const response = await request('post', '/api/token/', { username, password: 'demo-pass' })
    expect(response.data.user.role).toBe(role)
    expect(localStorage.getItem('mock_role')).toBe(role)
  })
  it('returns dashboard capabilities for every supported role', async () => {
    for (const role of allRoles) {
      localStorage.setItem('mock_role', role)
      const response = await request('get', '/api/dashboard/')
      expect(response.data.success).toBe(true)
      expect(response.data.data.user.role).toBe(role)
      expect(response.data.data.capabilities).toEqual(capabilitiesMap[role])
    }
  })
  it('grants SuperAdmin every management capability used by the dashboard', () => {
    expect(capabilitiesMap.SUPER_ADMIN).toMatchObject({
      can_submit_signals: true,
      can_review_signals: true,
      can_manage_content: true,
      can_manage_users: true,
    })
  })
  it('keeps list responses paginated and public content published-only', async () => {
    const signals = await request('get', '/api/signals/', null, { page: 1 })
    const articles = await request('get', '/api/articles/', null, { page: 1 })
    expect(signals.data).toMatchObject({ count: expect.any(Number), results: expect.any(Array) })
    expect(articles.data.results.every((article) => article.status === 'PUBLISHED')).toBe(true)
  })
})
