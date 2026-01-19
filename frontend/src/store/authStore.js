// Authentication state management - Zustand দিয়ে
import { create } from 'zustand';
import Cookies from 'js-cookie';
import { authAPI } from '@/lib/api';

// Auth store তৈরি করা
const useAuthStore = create((set) => ({
  // Initial state
  user: null,
  token: null,
  isAuthenticated: false,
  isLoading: true,

  // User initialize করা - page load হলে token check করা
  initialize: () => {
    const token = Cookies.get('token');
    const userStr = Cookies.get('user');
    
    if (token && userStr) {
      try {
        const user = JSON.parse(userStr);
        set({ 
          user, 
          token, 
          isAuthenticated: true, 
          isLoading: false 
        });
      } catch (error) {
        // Invalid user data হলে clear করা
        Cookies.remove('token');
        Cookies.remove('refreshToken');
        Cookies.remove('user');
        set({ 
          user: null, 
          token: null, 
          isAuthenticated: false, 
          isLoading: false 
        });
      }
    } else {
      set({ isLoading: false });
    }
  },

  // Login করা
  login: async (credentials) => {
    try {
      const response = await authAPI.login(credentials);
      const { token, refreshToken, user } = response.data;

      // Token এবং user data cookies এ save করা
      Cookies.set('token', token);
      Cookies.set('refreshToken', refreshToken);
      Cookies.set('user', JSON.stringify(user));

      // State update করা
      set({ 
        user, 
        token, 
        isAuthenticated: true 
      });

      return { success: true };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.message || 'Login failed' 
      };
    }
  },

  // Logout করা
  logout: async () => {
    try {
      await authAPI.logout();
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      // Cookies clear করা
      Cookies.remove('token');
      Cookies.remove('refreshToken');
      Cookies.remove('user');

      // State reset করা
      set({ 
        user: null, 
        token: null, 
        isAuthenticated: false 
      });
    }
  },

  // Password change করা
  changePassword: async (data) => {
    try {
      await authAPI.changePassword(data);
      return { success: true };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.message || 'Password change failed' 
      };
    }
  },
}));

export default useAuthStore;
