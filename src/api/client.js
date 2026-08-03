import axios from 'axios'
import { mockAdapter } from '../mocks/mockAdapter'
import { getApiError } from '../utils/errorHandler'

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || 'https://api.sokanex.com').replace(/\/$/, '')
const useMockApi = import.meta.env.VITE_USE_MOCK_API === 'true'
export const api = axios.create({ baseURL: API_BASE_URL, headers: { Accept: 'application/json' }, ...(useMockApi ? { adapter: mockAdapter } : {}) })

let isRefreshing = false; let failedQueue = []
const processQueue = (error, token = null) => { failedQueue.forEach((request) => error ? request.reject(error) : request.resolve(token)); failedQueue = [] }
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

api.interceptors.request.use((config) => {
  requestEvent('start')
  const accessToken = localStorage.getItem('access_token')
  if (accessToken) config.headers.Authorization = `Bearer ${accessToken}`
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
    if (isRefreshing) return new Promise((resolve, reject) => failedQueue.push({ resolve, reject })).then((token) => { originalRequest.headers.Authorization = `Bearer ${token}`; return api(originalRequest) })
    originalRequest._retry = true; isRefreshing = true
    const refresh = localStorage.getItem('refresh_token')
    if (!refresh) return Promise.reject(error)
    try {
      const client = useMockApi ? api : axios
      const { data } = await client.post(useMockApi ? '/api/token/refresh/' : `${API_BASE_URL}/api/token/refresh/`, { refresh })
      const payload = data?.data || data
      if (!payload?.access) throw new Error('Token refresh response is incomplete')
      localStorage.setItem('access_token', payload.access); processQueue(null, payload.access); originalRequest.headers.Authorization = `Bearer ${payload.access}`
      return api(originalRequest)
    } catch (refreshError) {
      processQueue(refreshError); ['access_token', 'refresh_token', 'mock_role', 'mock_username'].forEach((key) => localStorage.removeItem(key)); window.location.assign('/login'); return Promise.reject(refreshError)
    } finally { isRefreshing = false }
  },
)

export { useMockApi }
export default api
