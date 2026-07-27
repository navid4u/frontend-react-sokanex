import api from './client'

const accountsApi = {
  users: (params) => api.get('/api/accounts/users/', { params }),
  createUser: (payload) => api.post('/api/accounts/users/', payload),
  user: (id) => api.get(`/api/accounts/users/${id}/`),
  updateUser: (id, payload) => api.patch(`/api/accounts/users/${id}/`, payload),
  replaceUser: (id, payload) => api.put(`/api/accounts/users/${id}/`, payload),
  deleteUser: (id) => api.delete(`/api/accounts/users/${id}/`),
  profileDetails: () => api.get('/api/accounts/profile/details/'),
  updateProfileDetails: (payload, config = {}) => api.patch('/api/accounts/profile/details/', payload, config),
  adminProfileDetails: (id) => api.get(`/api/accounts/users/${id}/profile-details/`),
  upgradeRequests: () => api.get('/api/accounts/upgrade-requests/'),
  createUpgradeRequest: (payload) => api.post('/api/accounts/upgrade-requests/', payload),
  manageUpgradeRequests: (params) => api.get('/api/accounts/admin/upgrade-requests/', { params }),
  reviewUpgradeRequest: (id, payload) => api.patch(`/api/accounts/admin/upgrade-requests/${id}/review/`, payload),
  roles: () => api.get('/api/accounts/roles/'),
  createRole: (payload) => api.post('/api/accounts/roles/', payload),
  updateRole: (slug, payload) => api.patch(`/api/accounts/roles/${slug}/`, payload),
  deleteRole: (slug) => api.delete(`/api/accounts/roles/${slug}/`),
  updateAccessLevel: (id, access_level) => api.patch(`/api/accounts/users/${id}/access-level/`, { access_level }),
  updateCustomRole: (id, custom_role_id) => api.patch(`/api/accounts/users/${id}/custom-role/`, { custom_role_id }),
}

export default accountsApi
