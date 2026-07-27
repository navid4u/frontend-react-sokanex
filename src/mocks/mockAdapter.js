import { capabilitiesMap, mockDashboard, mockUser } from './data'
import * as data from './data'

const wait = () => new Promise((resolve) => setTimeout(resolve, 160))
const success = (config, data, status = 200) => ({ data, status, statusText: 'OK', headers: {}, config })
const parseBody = (data) => { try { return typeof data === 'string' ? JSON.parse(data) : data || {} } catch { return {} } }
const pagination = (items, params = {}) => {
  const page = Number(params.page || 1); const size = 20
  return { count: items.length, next: page * size < items.length ? `?page=${page + 1}` : null, previous: page > 1 ? `?page=${page - 1}` : null, results: items.slice((page - 1) * size, page * size) }
}
const mockRole = (username = '') => {
  const value = username.toLowerCase()
  if (value.includes('super')) return 'SUPER_ADMIN'
  if (value.includes('admin')) return 'ADMIN'
  if (value.includes('employee') || value.includes('staff')) return 'EMPLOYEE'
  if (value.includes('trader')) return 'TRADER'
  return 'USER'
}

export async function mockAdapter(config) {
  await wait()
  const method = (config.method || 'get').toLowerCase()
  const url = config.url || ''
  const body = parseBody(config.data)
  const role = localStorage.getItem('mock_role') || 'USER'

  if (method === 'post' && url === '/api/token/') {
    if (!body.username || !body.password) return Promise.reject({ config, response: success(config, { success: false, errors: { detail: 'نام کاربری و رمز عبور الزامی است.' } }, 400) })
    const assignedRole = mockRole(body.username)
    localStorage.setItem('mock_role', assignedRole)
    localStorage.setItem('mock_username', body.username)
    return success(config, { refresh: 'mock-refresh-token', access: 'mock-access-token', user: { ...mockUser, username: body.username, role: assignedRole } })
  }
  if (method === 'post' && url === '/api/token/refresh/') return success(config, { access: 'mock-access-token-refreshed' })
  if (method === 'post' && url === '/api/accounts/logout/') return success(config, { message: 'Logged out successfully.' })
  if (method === 'post' && url === '/api/accounts/register/') return success(config, { username: body.username, email: body.email, first_name: body.first_name, last_name: body.last_name }, 201)
  if (method === 'get' && url === '/api/dashboard/') return success(config, await mockDashboard(role))
  if (url === '/api/accounts/profile/') return success(config, { ...mockUser, username: localStorage.getItem('mock_username') || mockUser.username, role, ...(method === 'patch' ? body : {}) })
  if (method === 'get' && url === '/api/accounts/users/') return success(config, pagination(data.mockUsers, config.params))
  if (method === 'get' && url === '/api/accounts/upgrade-requests/') return success(config, pagination(data.mockUpgradeRequests, config.params))
  if (method === 'post' && url === '/api/accounts/upgrade-requests/') return success(config, { id: Date.now(), ...body, status: 'PENDING', created_at: new Date().toISOString() }, 201)
  if (method === 'get' && url === '/api/accounts/admin/upgrade-requests/') return success(config, pagination(data.mockUpgradeRequests.map((item) => ({ ...item, user: data.mockUsers[0] })), config.params))
  if (method === 'get' && url === '/api/accounts/roles/') return success(config, pagination(data.mockPlatformRoles, config.params))
  if (method === 'post' && url === '/api/accounts/roles/') return success(config, { id: Date.now(), slug: String(body.name || 'role').replace(/\s+/g, '-'), users_count: 0, ...body }, 201)
  if (method === 'patch' && /\/api\/accounts\/users\/\d+\/access-level\/$/.test(url)) return success(config, { user: { ...data.mockUsers.find((user) => url.includes(`/${user.id}/`)), access_level: body.access_level } })
  if (method === 'patch' && /\/api\/accounts\/users\/\d+\/custom-role\/$/.test(url)) return success(config, { user: data.mockUsers.find((user) => url.includes(`/${user.id}/`)) })
  if (method === 'get' && url === '/api/signals/') return success(config, pagination(data.mockSignals, config.params))
  if (method === 'get' && url === '/api/signals/my-signals/') return success(config, pagination(data.mockSignals.filter((item) => item.trader === mockUser.username), config.params))
  if (method === 'get' && url === '/api/signals/pending/') return success(config, pagination(data.mockSignals.filter((item) => item.status === 'pending'), config.params))
  if (method === 'get' && url === '/api/articles/') return success(config, pagination(data.mockArticles.filter((item) => item.status === 'PUBLISHED'), config.params))
  if (method === 'get' && url === '/api/articles/manage/') return success(config, pagination(data.mockArticles, config.params))
  if (method === 'get' && url === '/api/articles/categories/') return success(config, pagination(data.mockArticleCategories, config.params))
  if (method === 'get' && url === '/api/videos/') return success(config, pagination(data.mockVideos.filter((item) => item.status === 'PUBLISHED'), config.params))
  if (method === 'get' && url === '/api/videos/manage/') return success(config, pagination(data.mockVideos, config.params))
  if (method === 'get' && url === '/api/videos/categories/') return success(config, pagination(data.mockVideoCategories, config.params))
  if (method === 'get' && url === '/api/brokers/') return success(config, pagination(data.mockBrokers.filter((item) => item.is_active), config.params))
  if (method === 'get' && url === '/api/brokers/manage/') return success(config, pagination(data.mockBrokers, config.params))
  if (method === 'get' && url === '/api/chat/') return success(config, pagination(data.mockChatRooms, config.params))
  if (method === 'get' && /\/api\/chat\/[^/]+\/messages\/$/.test(url)) return success(config, pagination(data.mockChatMessages, config.params))
  if (method === 'get' && url.startsWith('/api/livestream')) return success(config, pagination(data.mockLiveEvents, config.params))
  if (method === 'get' && url === '/api/academy/courses/') return success(config, pagination(data.mockCourses.filter((course) => course.status === 'PUBLISHED'), config.params))
  if (method === 'get' && url === '/api/academy/courses/manage/') return success(config, pagination(data.mockCourses, config.params))
  if (method === 'get' && /\/api\/academy\/courses\/[^/]+\/sessions\/$/.test(url)) {
    const slug = url.split('/')[4]; return success(config, pagination(data.mockCourseSessions[slug] || [], config.params))
  }
  if (method === 'get' && /\/api\/academy\/courses\/[^/]+\/$/.test(url)) {
    const slug = url.split('/')[4]; return success(config, data.mockCourses.find((course) => course.slug === slug) || {}, data.mockCourses.some((course) => course.slug === slug) ? 200 : 404)
  }
  if (method === 'get' && url === '/api/notifications/') return success(config, pagination(data.mockNotifications, config.params))
  if (method === 'get' && url === '/api/wallet/') return success(config, data.mockWallet)
  if (method === 'get' && url === '/api/wallet/transactions/') return success(config, pagination(data.mockTransactions, config.params))
  return success(config, { success: true, message: 'Mock request completed', data: { capabilities: capabilitiesMap[role] } })
}
