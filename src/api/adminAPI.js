import axios from 'axios';
import { baseAPI } from './baseAPI';

const ADMIN_BASE_URL = `${baseAPI}/admin`;

export const productsAdminAPI = {
  getAll: async () => {
    try {
      const response = await axios.get(`${ADMIN_BASE_URL}/products`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  create: async (productData) => {
    try {
      const response = await axios.post(`${ADMIN_BASE_URL}/products`, productData);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  update: async (id, productData) => {
    try {
      const response = await axios.put(`${ADMIN_BASE_URL}/products/${id}`, productData);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  delete: async (id) => {
    try {
      const response = await axios.delete(`${ADMIN_BASE_URL}/products/${id}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },
};

export const usersAdminAPI = {
  getAll: async () => {
    try {
      const response = await axios.get(`${ADMIN_BASE_URL}/users`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  create: async (userData) => {
    try {
      const response = await axios.post(`${ADMIN_BASE_URL}/users`, userData);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  update: async (id, userData) => {
    try {
      const response = await axios.put(`${ADMIN_BASE_URL}/users/${id}`, userData);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  delete: async (id) => {
    try {
      const response = await axios.delete(`${ADMIN_BASE_URL}/users/${id}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  changeRole: async (id, newRole) => {
    try {
      const response = await axios.patch(`${ADMIN_BASE_URL}/users/${id}/role`, { role: newRole });
      return response.data;
    } catch (error) {
      throw error;
    }
  },
};

export const requestsAdminAPI = {
  getAll: async () => {
    try {
      const response = await axios.get(`${ADMIN_BASE_URL}/requests`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  update: async (id, status) => {
    try {
      const response = await axios.put(`${ADMIN_BASE_URL}/requests/${id}`, { status });
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  delete: async (id) => {
    try {
      const response = await axios.delete(`${ADMIN_BASE_URL}/requests/${id}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  approve: async (id) => {
    try {
      const response = await axios.patch(`${ADMIN_BASE_URL}/requests/${id}/approve`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  reject: async (id) => {
    try {
      const response = await axios.patch(`${ADMIN_BASE_URL}/requests/${id}/reject`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },
};

export const analyticsAPI = {
  getDashboardStats: async () => {
    try {
      const response = await axios.get(`${ADMIN_BASE_URL}/analytics/dashboard`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  getAdoptionTrends: async (period = 'monthly') => {
    try {
      const response = await axios.get(`${ADMIN_BASE_URL}/analytics/adoption-trends?period=${period}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  getUserEngagement: async () => {
    try {
      const response = await axios.get(`${ADMIN_BASE_URL}/analytics/user-engagement`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  getDetailedReport: async () => {
    try {
      const response = await axios.get(`${ADMIN_BASE_URL}/analytics/detailed-report`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  exportReport: async (format = 'json') => {
    try {
      const response = await axios.get(`${ADMIN_BASE_URL}/analytics/export?format=${format}`, {
        responseType: format === 'pdf' ? 'blob' : 'json',
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  },
};

export const logsAPI = {
  getActivityLogs: async (filters = {}) => {
    try {
      const response = await axios.get(`${ADMIN_BASE_URL}/logs`, { params: filters });
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  getUserActivity: async (userId) => {
    try {
      const response = await axios.get(`${ADMIN_BASE_URL}/logs/user/${userId}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },
};

export const settingsAPI = {
  getSettings: async () => {
    try {
      const response = await axios.get(`${ADMIN_BASE_URL}/settings`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  updateSettings: async (settings) => {
    try {
      const response = await axios.put(`${ADMIN_BASE_URL}/settings`, settings);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  sendNotification: async (notificationData) => {
    try {
      const response = await axios.post(`${ADMIN_BASE_URL}/notifications/send`, notificationData);
      return response.data;
    } catch (error) {
      throw error;
    }
  },
};
