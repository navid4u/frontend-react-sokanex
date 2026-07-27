import api from "./client";

const notificationsApi = {
  list: (params) => api.get("/api/notifications/", { params }),
  getById: (id) => api.get(`/api/notifications/${id}/`),
  create: (data) => api.post("/api/notifications/", data),
  update: (id, data) => api.patch(`/api/notifications/${id}/`, data, { skipFeedback: true }),
  remove: (id) => api.delete(`/api/notifications/${id}/`, { skipFeedback: true }),
  markRead: (id) => api.post(`/api/notifications/${id}/read/`),
  markAllRead: () => api.post("/api/notifications/read-all/"),
  unreadCount: () => api.get("/api/notifications/unread-count/"),
};

export default notificationsApi;
