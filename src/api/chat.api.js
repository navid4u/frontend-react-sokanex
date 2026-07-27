import api from "./client";

const chatApi = {
  rooms: (params) => api.get("/api/chat/", { params }),
  getBySlug: (slug) => api.get(`/api/chat/${slug}/`),
  create: (data) => api.post("/api/chat/", data),
  update: (slug, data) => api.patch(`/api/chat/${slug}/`, data),
  remove: (slug) => api.delete(`/api/chat/${slug}/`),
  join: (slug) => api.post(`/api/chat/${slug}/join/`),
  leave: (slug) => api.post(`/api/chat/${slug}/leave/`),
  messages: (slug, params) => api.get(`/api/chat/${slug}/messages/`, { params }),
  sendMessage: (slug, formData) => api.post(`/api/chat/${slug}/messages/`, formData),
  deleteMessage: (id) => api.delete(`/api/chat/messages/${id}/`),
};

export default chatApi;
