import api from './client'

const academyApi = {
  list: (params) => api.get('/api/academy/courses/', { params }),
  manage: (params) => api.get('/api/academy/courses/manage/', { params, skipFeedback: true }).catch(() => api.get('/api/academy/courses/', { params })),
  get: (slug) => api.get(`/api/academy/courses/${slug}/`),
  create: (payload) => api.post('/api/academy/courses/', payload),
  update: (slug, payload) => api.patch(`/api/academy/courses/${slug}/`, payload),
  remove: (slug) => api.delete(`/api/academy/courses/${slug}/`),
  sessions: (slug) => api.get(`/api/academy/courses/${slug}/sessions/`),
  createSession: (slug, payload) => api.post(`/api/academy/courses/${slug}/sessions/`, payload),
  updateSession: (id, payload) => api.patch(`/api/academy/sessions/${id}/`, payload),
  removeSession: (id) => api.delete(`/api/academy/sessions/${id}/`),
  enrollments: () => api.get('/api/academy/enrollments/'),
  enroll: (slug) => api.post(`/api/academy/courses/${slug}/enroll/`),
  sessionProgress: (id, payload) => api.patch(`/api/academy/sessions/${id}/progress/`, payload),
}

export default academyApi
