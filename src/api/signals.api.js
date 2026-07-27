import api from "./client";

const signalsApi = {
  list: (params) => api.get("/api/signals/", { params }),
  getById: (id) => api.get(`/api/signals/${id}/`),
  mySignals: (params) => api.get("/api/signals/my-signals/", { params }),
  pending: (params) => api.get("/api/signals/pending/", { params }),
  create: (formData) => api.post("/api/signals/", formData),
  update: (id, formData) => api.patch(`/api/signals/${id}/`, formData),
  remove: (id) => api.delete(`/api/signals/${id}/`),
  approve: (id) => api.post(`/api/signals/${id}/approve/`),
  reject: (id, reason) => api.post(`/api/signals/${id}/reject/`, { reason }),
};

export default signalsApi;
