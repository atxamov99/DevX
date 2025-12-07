import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  user: JSON.parse(localStorage.getItem('currentUser')) || null,
  isAuthenticated: !!localStorage.getItem('currentUser'),
  loginAttempts: parseInt(localStorage.getItem('loginAttempts')) || 0,
  lastAttemptTime: localStorage.getItem('lastAttemptTime') || null,
  sessionTimeout: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    login: (state, action) => {
      const { user, rememberMe } = action.payload;
      state.user = user;
      state.isAuthenticated = true;
      state.loginAttempts = 0;
      
      localStorage.setItem('currentUser', JSON.stringify(user));
      localStorage.removeItem('loginAttempts');
      localStorage.removeItem('lastAttemptTime');
      
      if (rememberMe) {
        localStorage.setItem('rememberUser', 'true');
      }
      
      // Set session timeout (30 minutes for admin, 1 hour for users)
      const timeoutDuration = user.role === 'super_admin' || user.role === 'moderator' 
        ? 30 * 60 * 1000 
        : 60 * 60 * 1000;
      
      state.sessionTimeout = setTimeout(() => {
        authSlice.actions.logout();
      }, timeoutDuration);
    },
    logout: (state) => {
      state.user = null;
      state.isAuthenticated = false;
      localStorage.removeItem('currentUser');
      localStorage.removeItem('rememberUser');
      
      if (state.sessionTimeout) {
        clearTimeout(state.sessionTimeout);
        state.sessionTimeout = null;
      }
    },
    incrementLoginAttempts: (state) => {
      state.loginAttempts += 1;
      state.lastAttemptTime = new Date().toISOString();
      localStorage.setItem('loginAttempts', state.loginAttempts.toString());
      localStorage.setItem('lastAttemptTime', state.lastAttemptTime);
    },
    resetLoginAttempts: (state) => {
      state.loginAttempts = 0;
      state.lastAttemptTime = null;
      localStorage.removeItem('loginAttempts');
      localStorage.removeItem('lastAttemptTime');
    },
    refreshSession: (state) => {
      if (state.sessionTimeout) {
        clearTimeout(state.sessionTimeout);
      }
      
      const timeoutDuration = state.user?.role === 'super_admin' || state.user?.role === 'moderator' 
        ? 30 * 60 * 1000 
        : 60 * 60 * 1000;
      
      state.sessionTimeout = setTimeout(() => {
        authSlice.actions.logout();
      }, timeoutDuration);
    },
  },
});

export const { 
  login, 
  logout, 
  incrementLoginAttempts, 
  resetLoginAttempts, 
  refreshSession 
} = authSlice.actions;

export default authSlice.reducer;