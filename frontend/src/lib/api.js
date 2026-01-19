// API কল করার জন্য Axios instance এবং utility functions
import axios from 'axios';
import Cookies from 'js-cookie';

// API base URL - environment variable থেকে নেওয়া
const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

// Axios instance তৈরি করা
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor - প্রতিটি request এ token যুক্ত করা
api.interceptors.request.use(
  (config) => {
    const token = Cookies.get('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor - error handling এবং token refresh
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // যদি 401 error হয় এবং retry না করা হয়ে থাকে
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const refreshToken = Cookies.get('refreshToken');
        if (refreshToken) {
          // Refresh token দিয়ে নতুন access token পাওয়া
          const response = await axios.post(`${API_URL}/auth/refresh`, {
            refreshToken,
          });

          const { token } = response.data;
          Cookies.set('token', token);

          // নতুন token দিয়ে original request পুনরায় পাঠানো
          originalRequest.headers.Authorization = `Bearer ${token}`;
          return api(originalRequest);
        }
      } catch (refreshError) {
        // Refresh token ও invalid হলে logout করা
        Cookies.remove('token');
        Cookies.remove('refreshToken');
        window.location.href = '/admin/login';
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

// Auth API functions
export const authAPI = {
  // Login করা
  login: (credentials) => api.post('/auth/login', credentials),
  
  // Logout করা
  logout: () => api.post('/auth/logout'),
  
  // Password change করা
  changePassword: (data) => api.put('/auth/change-password', data),
  
  // Refresh token
  refreshToken: (refreshToken) => api.post('/auth/refresh', { refreshToken }),
};

// Posts API functions
export const postsAPI = {
  // সব posts পাওয়া (pagination সহ)
  getAll: (params) => api.get('/posts', { params }),
  
  // Single post পাওয়া (slug দিয়ে)
  getBySlug: (slug) => api.get(`/posts/slug/${slug}`),
  
  // Post তৈরি করা (admin only)
  create: (data) => api.post('/posts', data),
  
  // Post update করা (admin only)
  update: (id, data) => api.put(`/posts/${id}`, data),
  
  // Post delete করা (admin only)
  delete: (id) => api.delete(`/posts/${id}`),
  
  // Post view count বাড়ানো
  incrementViews: (id) => api.post(`/posts/${id}/view`),
  
  // Related posts পাওয়া
  getRelated: (id) => api.get(`/posts/${id}/related`),
  
  // Featured posts পাওয়া
  getFeatured: () => api.get('/posts/featured'),
  
  // Search posts
  search: (query) => api.get('/posts/search', { params: { q: query } }),
};

// Categories API functions
export const categoriesAPI = {
  // সব categories পাওয়া
  getAll: () => api.get('/categories'),
  
  // Single category পাওয়া
  getBySlug: (slug) => api.get(`/categories/slug/${slug}`),
  
  // Category তৈরি করা (admin only)
  create: (data) => api.post('/categories', data),
  
  // Category update করা (admin only)
  update: (id, data) => api.put(`/categories/${id}`, data),
  
  // Category delete করা (admin only)
  delete: (id) => api.delete(`/categories/${id}`),
};

// Tags API functions
export const tagsAPI = {
  // সব tags পাওয়া
  getAll: () => api.get('/tags'),
  
  // Single tag পাওয়া
  getBySlug: (slug) => api.get(`/tags/slug/${slug}`),
  
  // Tag তৈরি করা (admin only)
  create: (data) => api.post('/tags', data),
  
  // Tag update করা (admin only)
  update: (id, data) => api.put(`/tags/${id}`, data),
  
  // Tag delete করা (admin only)
  delete: (id) => api.delete(`/tags/${id}`),
};

// Comments API functions
export const commentsAPI = {
  // Post এর comments পাওয়া
  getByPost: (postId) => api.get(`/comments/post/${postId}`),
  
  // Comment তৈরি করা
  create: (data) => api.post('/comments', data),
  
  // Comment approve করা (admin only)
  approve: (id) => api.put(`/comments/${id}/approve`),
  
  // Comment delete করা (admin only)
  delete: (id) => api.delete(`/comments/${id}`),
  
  // Pending comments পাওয়া (admin only)
  getPending: () => api.get('/comments/pending'),
};

// Upload API functions
export const uploadAPI = {
  // Image upload করা
  uploadImage: (formData) => api.post('/upload', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  }),
  
  // সব uploaded images পাওয়া (admin only)
  getAll: () => api.get('/upload'),
  
  // Image delete করা (admin only)
  delete: (filename) => api.delete(`/upload/${filename}`),
};

// Users API functions
export const usersAPI = {
  // সব users পাওয়া (admin only)
  getAll: () => api.get('/users'),
  
  // User তৈরি করা (admin only)
  create: (data) => api.post('/users', data),
  
  // User update করা (admin only)
  update: (id, data) => api.put(`/users/${id}`, data),
  
  // User delete করা (admin only)
  delete: (id) => api.delete(`/users/${id}`),
  
  // User activate/deactivate করা (admin only)
  toggleStatus: (id) => api.put(`/users/${id}/toggle-status`),
};

// Dashboard API functions
export const dashboardAPI = {
  // Dashboard stats পাওয়া (admin only)
  getStats: () => api.get('/dashboard/stats'),
};

// Settings API functions (যদি backend এ থাকে)
export const settingsAPI = {
  // Site settings পাওয়া
  get: () => api.get('/settings'),
  
  // Settings update করা (admin only)
  update: (data) => api.put('/settings', data),
};

export default api;
