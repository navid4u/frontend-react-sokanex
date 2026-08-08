import api from './client'

const quiet = { skipFeedback: true }
const productApi = {
  // The deployed OpenAPI contract currently exposes this endpoint without
  // query parameters. Filtering favorites is intentionally done client-side.
  marketQuotes: () => api.get('/api/market/quotes/', { ...quiet, timeout: 7000 }),
  signalChannel: (params = {}) => api.get('/api/channels/vip-signals/', { params, ...quiet }),
  internalAnalysis: (params = {}) => api.get('/api/channels/internal-analysis/', { params, ...quiet }),
  economicCalendar: (params = {}) => api.get('/api/market/economic-calendar/', { params, ...quiet }),
  newsFeed: (params = {}) => api.get('/api/market/news/', { params, ...quiet, timeout: 6500 }).catch((error) => {
    if (error.response?.status === 404) return api.get('/api/news/feed/', { params, ...quiet, timeout: 6500 })
    throw error
  }),
  brokerConnection: () => api.get('/api/accounts/broker-connection/', quiet),
  saveBrokerConnection: (payload) => api.post('/api/accounts/broker-connection/', payload),
  supportConversation: () => api.get('/api/support/conversation/', quiet),
  supportMessages: (conversationId, params = {}) => api.get(`/api/support/conversations/${conversationId}/messages/`, { params, ...quiet }),
  sendSupportMessage: (conversationId, payload) => api.post(`/api/support/conversations/${conversationId}/messages/`, payload),
  livePresence: (slug) => api.get(`/api/livestream/${slug}/presence/`, quiet),
  requestToSpeak: (slug) => api.post(`/api/livestream/${slug}/speak-requests/`, {}),
}
export default productApi
