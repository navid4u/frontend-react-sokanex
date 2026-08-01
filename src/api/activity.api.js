import api from './client'

const activityApi = { recent: () => api.get('/api/activity/recent/') }
export default activityApi
