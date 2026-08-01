import api from "./client";

const livestreamApi = {
  list: (params) => api.get("/api/livestream/", { params }),
  manage: (params) => api.get("/api/livestream/manage/", { params }),
  getBySlug: (slug) => api.get(`/api/livestream/${slug}/`),
  create: (formData) => api.post("/api/livestream/", formData),
  update: (slug, formData) => api.patch(`/api/livestream/${slug}/`, formData),
  remove: (slug) => api.delete(`/api/livestream/${slug}/`),
  join: (slug) => api.post(`/api/livestream/${slug}/join/`),
};

export default livestreamApi;
