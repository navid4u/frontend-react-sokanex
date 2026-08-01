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
  socialFeed: (params) => api.get('/api/chat/social/feed/', { params }),
  createPost: (payload) => api.post('/api/chat/social/feed/', payload),
  updatePost: (id, payload) => api.patch(`/api/chat/social/posts/${id}/`, payload),
  deletePost: (id) => api.delete(`/api/chat/social/posts/${id}/`),
  comments: (id, params) => api.get(`/api/chat/social/posts/${id}/comments/`, { params }),
  comment: (id, payload) => api.post(`/api/chat/social/posts/${id}/comments/`, payload),
  react: (id, payload = { reaction_type: 'LIKE' }) => api.post(`/api/chat/social/posts/${id}/reaction/`, payload),
  unreact: (id) => api.delete(`/api/chat/social/posts/${id}/reaction/`),
  savePost: (id) => api.post(`/api/chat/social/posts/${id}/save/`),
  unsavePost: (id) => api.delete(`/api/chat/social/posts/${id}/save/`),
  reportPost: (id, payload) => api.post(`/api/chat/social/posts/${id}/report/`, payload),
  follow: (id) => api.post(`/api/chat/social/users/${id}/follow/`),
  unfollow: (id) => api.delete(`/api/chat/social/users/${id}/follow/`),
  savedPosts: (params) => api.get('/api/chat/social/saved/', { params }),
  following: () => api.get('/api/chat/social/following/'),
};

export default chatApi;
