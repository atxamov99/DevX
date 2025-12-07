import { createSlice } from '@reduxjs/toolkit';

const getInitialTheme = () => {
  const saved = localStorage.getItem('theme');
  if (saved) return saved;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
};

const getInitialLanguage = () => {
  return localStorage.getItem('language') || 'en';
};

const initialState = {
  theme: getInitialTheme(),
  language: getInitialLanguage(),
  notifications: JSON.parse(localStorage.getItem('notifications')) || [],
  isOffline: !navigator.onLine,
  loading: {
    global: false,
    products: false,
    requests: false,
    users: false,
  },
  modals: {
    adoptionForm: false,
    productForm: false,
    userForm: false,
    confirmDelete: false,
  },
  selectedItem: null,
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setTheme: (state, action) => {
      state.theme = action.payload;
      localStorage.setItem('theme', action.payload);
      document.documentElement.classList.toggle('dark', action.payload === 'dark');
    },
    toggleTheme: (state) => {
      const newTheme = state.theme === 'light' ? 'dark' : 'light';
      state.theme = newTheme;
      localStorage.setItem('theme', newTheme);
      document.documentElement.classList.toggle('dark', newTheme === 'dark');
    },
    setLanguage: (state, action) => {
      state.language = action.payload;
      localStorage.setItem('language', action.payload);
    },
    addNotification: (state, action) => {
      const notification = {
        id: Date.now(),
        ...action.payload,
        timestamp: new Date().toISOString(),
        read: false,
      };
      state.notifications.unshift(notification);
      localStorage.setItem('notifications', JSON.stringify(state.notifications));
    },
    markNotificationAsRead: (state, action) => {
      const notification = state.notifications.find(n => n.id === action.payload);
      if (notification) {
        notification.read = true;
        localStorage.setItem('notifications', JSON.stringify(state.notifications));
      }
    },
    clearNotifications: (state) => {
      state.notifications = [];
      localStorage.removeItem('notifications');
    },
    setOfflineStatus: (state, action) => {
      state.isOffline = action.payload;
    },
    setLoading: (state, action) => {
      const { type, isLoading } = action.payload;
      state.loading[type] = isLoading;
    },
    openModal: (state, action) => {
      const { modalName, item } = action.payload;
      state.modals[modalName] = true;
      state.selectedItem = item || null;
    },
    closeModal: (state, action) => {
      const modalName = action.payload;
      state.modals[modalName] = false;
      if (modalName === 'productForm' || modalName === 'userForm') {
        state.selectedItem = null;
      }
    },
    closeAllModals: (state) => {
      Object.keys(state.modals).forEach(key => {
        state.modals[key] = false;
      });
      state.selectedItem = null;
    },
  },
});

export const {
  setTheme,
  toggleTheme,
  setLanguage,
  addNotification,
  markNotificationAsRead,
  clearNotifications,
  setOfflineStatus,
  setLoading,
  openModal,
  closeModal,
  closeAllModals,
} = uiSlice.actions;

export default uiSlice.reducer;