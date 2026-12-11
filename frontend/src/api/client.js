import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('rythumitra_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('rythumitra_token');
      localStorage.removeItem('rythumitra_user');
    }
    return Promise.reject(error);
  }
);

export const authApi = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  me: () => api.get('/auth/me'),
};

export const cropsApi = {
  browse: (params) => api.get('/crops', { params }),
  getById: (id) => api.get(`/crops/${id}`),
};

export const farmerApi = {
  getCrops: () => api.get('/farmer/crops'),
  createCrop: (data) => api.post('/farmer/crops', data),
  updateCrop: (id, data) => api.put(`/farmer/crops/${id}`, data),
  deleteCrop: (id) => api.delete(`/farmer/crops/${id}`),
  getRequests: () => api.get('/farmer/requests'),
  updateRequestStatus: (id, status) => api.patch(`/farmer/requests/${id}/status`, { status }),
  markNotificationsRead: () => api.post('/farmer/notifications/mark-read'),
  getStats: () => api.get('/farmer/stats'),
};

export const ownerApi = {
  getRequests: () => api.get('/owner/requests'),
  createRequest: (data) => api.post('/owner/requests', data),
  cancelRequest: (id) => api.patch(`/owner/requests/${id}/cancel`),
  markNotificationsRead: () => api.post('/owner/notifications/mark-read'),
  getStats: () => api.get('/owner/stats'),
};

export const messagesApi = {
  getThreads: () => api.get('/messages/threads'),
  getConversation: (peerId) => api.get(`/messages/with/${peerId}`),
  send: (data) => api.post('/messages', data),
};

export const uploadApi = {
  uploadCropImage: (file) => {
    const formData = new FormData();
    formData.append('file', file);
    return api.post('/uploads/crop-image', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
};

export const publicApi = {
  getStats: () => api.get('/stats/public'),
  submitContact: (data) => api.post('/contact', data),
};

export default api;
