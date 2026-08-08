import axios from 'axios'
import { mockAdapter } from '../mocks/mockAdapter'
import { getApiError } from '../utils/errorHandler'

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || 'https://api.sokanex.com').replace(/\/$/, '')
const useMockApi = import.meta.env.VITE_USE_MOCK_API === 'true'
export const api = axios.create({ baseURL: API_BASE_URL, timeout: 20000, headers: { Accept: 'application/json' }, ...(useMockApi ? { adapter: mockAdapter } : {}) })

let refreshPromise = null
const clearStoredTokens = () => { ['access_token', 'refresh_token', 'mock_role', 'mock_username'].forEach((key) => localStorage.removeItem(key)) }
export const isPublicAuthRequest = (url = '') => url.includes('/api/token/') || url.includes('/api/accounts/auth/otp/') || url.includes('/api/accounts/register/')
export const shouldRefreshAccessToken = (token, now = Date.now(), leewaySeconds = 60) => {
  try {
    const encoded = token?.split('.')[1]
    if (!encoded) return false
    const normalized = encoded.replace(/-/g, '+').replace(/_/g, '/')
    const payload = JSON.parse(atob(normalized.padEnd(Math.ceil(normalized.length / 4) * 4, '=')))
    return Number(payload.exp) * 1000 <= now + leewaySeconds * 1000
  } catch { return false }
}
const refreshAccessToken = () => {
  if (refreshPromise) return refreshPromise
  const refresh = localStorage.getItem('refresh_token')
  if (!refresh) return Promise.reject(new Error('Refresh token is unavailable'))
  const client = useMockApi ? api : axios
  refreshPromise = client.post(useMockApi ? '/api/token/refresh/' : `${API_BASE_URL}/api/token/refresh/`, { refresh }, { timeout: 20000 })
    .then(({ data }) => {
      const payload = data?.data || data
      if (!payload?.access) throw new Error('Token refresh response is incomplete')
      localStorage.setItem('access_token', payload.access)
      return payload.access
    })
    .finally(() => { refreshPromise = null })
  return refreshPromise
}
const expireSession = () => {
  clearStoredTokens()
  if (window.location.pathname !== '/login') window.location.assign('/login')
}
const requestEvent = (detail) => window.dispatchEvent(new CustomEvent('sokanex:request', { detail }))
const isSilentAuthRequest = (url = '') => url.includes('/api/token') || url.includes('/logout/')
const mutationFeedback = (response) => {
  const method = response.config?.method?.toLowerCase(); const url = response.config?.url || ''
  if (response.config?.skipFeedback || !['post', 'patch', 'put', 'delete'].includes(method) || isSilentAuthRequest(url)) return
  let message = method === 'delete' ? 'مورد انتخاب‌شده با موفقیت حذف شد.' : method === 'post' ? 'اطلاعات جدید با موفقیت ثبت شد.' : 'تغییرات با موفقیت ذخیره شد.'
  if (url.includes('/categories/')) message = method === 'delete' ? 'دسته‌بندی حذف شد.' : method === 'post' ? 'دسته‌بندی جدید اضافه شد.' : 'دسته‌بندی ویرایش شد.'
  if (url.includes('/upgrade-requests/')) message = 'درخواست ارتقای شما با موفقیت ثبت شد.'
  if (url.includes('/sessions/')) message = method === 'delete' ? 'جلسه آموزشی حذف شد.' : method === 'post' ? 'جلسه جدید به دوره اضافه شد.' : 'جلسه آموزشی به‌روزرسانی شد.'
  window.dispatchEvent(new CustomEvent('sokanex:feedback', { detail: { type: 'success', title: 'انجام شد', message } }))
}

api.interceptors.request.use(async (config) => {
  const url = config.url || ''
  let accessToken = localStorage.getItem('access_token')
  if (!isPublicAuthRequest(url) && accessToken && shouldRefreshAccessToken(accessToken)) {
    try { accessToken = await refreshAccessToken() }
    catch (error) {
      if ([400, 401, 403].includes(error.response?.status)) expireSession()
      return Promise.reject(error)
    }
  }
  requestEvent('start')
  if (accessToken && !isPublicAuthRequest(url)) config.headers.Authorization = `Bearer ${accessToken}`
  else if (config.headers?.delete) config.headers.delete('Authorization')
  if (config.data instanceof FormData && config.headers?.delete) config.headers.delete('Content-Type')
  return config
})

api.interceptors.response.use(
  (response) => { requestEvent('end'); mutationFeedback(response); return response },
  async (error) => {
    requestEvent('end')
    const originalRequest = error.config
    const method = originalRequest?.method?.toLowerCase()
    const url = originalRequest?.url || ''
    if (!originalRequest?.skipFeedback && !isSilentAuthRequest(url) && ['post', 'patch', 'put', 'delete'].includes(method) && error.response?.status !== 401) {
      window.dispatchEvent(new CustomEvent('sokanex:feedback', { detail: { type: 'error', title: 'عملیات انجام نشد', message: getApiError(error) } }))
    }
    // Login/logout failures must be returned to their own forms. A stale token
    // must never trigger a refresh-and-retry cycle for the token endpoint.
    if (error.response?.status !== 401 || originalRequest?._retry || isSilentAuthRequest(url)) return Promise.reject(error)
    originalRequest._retry = true
    try {
      const access = await refreshAccessToken()
      originalRequest.headers.Authorization = `Bearer ${access}`
      return api(originalRequest)
    } catch (refreshError) {
      // Losing connectivity or a temporary 5xx response is not a logout.
      // Clear credentials only when the refresh token is explicitly rejected.
      if ([400, 401, 403].includes(refreshError.response?.status)) expireSession()
      return Promise.reject(refreshError)
    }
  },
)

export { useMockApi }
export default api
