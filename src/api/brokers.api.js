import api from "./client";

const brokersApi = {
  list: (params) => api.get("/api/brokers/", { params }),
  manage: (params) => api.get("/api/brokers/manage/", { params }),
  getBySlug: (slug) => api.get(`/api/brokers/${slug}/`),
  create: (formData) => api.post("/api/brokers/", formData),
  update: (slug, formData) => api.patch(`/api/brokers/${slug}/`, formData),
  remove: (slug) => api.delete(`/api/brokers/${slug}/`),
};

export default brokersApi;
