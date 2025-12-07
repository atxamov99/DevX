import { configureStore } from '@reduxjs/toolkit';
import productsReducer from './slices/productsSlice';
import authReducer from './slices/authSlice';
import usersReducer from './slices/usersSlice';
import requestsReducer from './slices/requestsSlice';
import uiReducer from './slices/uiSlice';

export const store = configureStore({
  reducer: {
    products: productsReducer,
    auth: authReducer,
    users: usersReducer,
    requests: requestsReducer,
    ui: uiReducer,
  },
});

export default store;