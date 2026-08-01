import api from "./client";

const videosApi = {
  list: (params) => api.get("/api/videos/", { params }),
  manage: (params) => api.get("/api/videos/manage/", { params }),
  getBySlug: (slug) => api.get(`/api/videos/${slug}/`),
  create: (formData, config = {}) => api.post("/api/videos/", formData, config),
  update: (slug, formData, config = {}) => api.patch(`/api/videos/${slug}/`, formData, config),
  remove: (slug) => api.delete(`/api/videos/${slug}/`),
  categories: (params) => api.get("/api/videos/categories/", { params }),
  createCategory: (data) => api.post("/api/videos/categories/", data),
  getCategory: (id) => api.get(`/api/videos/categories/${id}/`),
  updateCategory: (id, data) => api.patch(`/api/videos/categories/${id}/`, data),
  removeCategory: (id) => api.delete(`/api/videos/categories/${id}/`),
};

export default videosApi;
