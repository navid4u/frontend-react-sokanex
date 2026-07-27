import api from "./client";

const articlesApi = {
  list: (params) => api.get("/api/articles/", { params }),
  manage: (params) => api.get("/api/articles/manage/", { params }),
  getBySlug: (slug) => api.get(`/api/articles/${slug}/`),
  create: (formData) => api.post("/api/articles/", formData),
  update: (slug, formData) => api.patch(`/api/articles/${slug}/`, formData),
  remove: (slug) => api.delete(`/api/articles/${slug}/`),
  categories: (params) => api.get("/api/articles/categories/", { params }),
  createCategory: (data) => api.post("/api/articles/categories/", data),
  getCategory: (id) => api.get(`/api/articles/categories/${id}/`),
  updateCategory: (id, data) => api.patch(`/api/articles/categories/${id}/`, data),
  removeCategory: (id) => api.delete(`/api/articles/categories/${id}/`),
};

export default articlesApi;
