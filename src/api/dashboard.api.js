import api from "./client";

const dashboardApi = {
  get: () => api.get("/api/dashboard/"),
  users: (params) => api.get("/api/accounts/users/", { params }),
  createUser: (payload) => api.post("/api/accounts/users/", payload),
  updateUser: (id, payload) => api.patch(`/api/accounts/users/${id}/`, payload),
  deleteUser: (id) => api.delete(`/api/accounts/users/${id}/`),
  updateUserRole: (id, role) => api.patch(`/api/accounts/users/${id}/role/`, { role }),
  toggleUser: (id) => api.post(`/api/accounts/users/${id}/toggle/`),
};

export default dashboardApi;
