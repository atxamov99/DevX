import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Provider } from 'react-redux';
import { store } from './store/store';
import { setTheme } from './store/slices/uiSlice';
import { useAuth } from './hooks/useAuth';
import { useOfflineStatus } from './hooks/useOfflineStatus';

import Home from './pages/Home/Home';
import PetsList from './pages/Pets/PetsList';
import Login from './pages/Auth/Login';
import Register from './pages/Auth/Register';
import Veterinarians from './pages/Vets/Veterinarians';

// Admin Pages
import Dashboard from './pages/Admin/Dashboard';
import ProductsManager from './pages/Admin/ProductsManager';
import UsersManager from './pages/Admin/UsersManager';
import RequestsManager from './pages/Admin/RequestsManager';
import Reports from './pages/Admin/Reports';

const ProtectedRoute = ({ children, requiredRoles = [], redirectTo = '/login' }) => {
  const { isAuthenticated, user } = useAuth();
  
  if (!isAuthenticated) {
    return <Navigate to={redirectTo} replace />;
  }
  
  if (requiredRoles.length > 0 && !requiredRoles.includes(user?.role)) {
    return <Navigate to="/" replace />;
  }
  
  return children;
};

// App Content Component (needs to be inside Provider)
const AppContent = () => {
  const dispatch = useDispatch();
  const { theme } = useSelector(state => state.ui);
  
  // Use offline status hook
  useOfflineStatus();

  useEffect(() => {
    // Apply theme on app start and when it changes
    const isDark = theme === 'dark';
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  useEffect(() => {
    // Check for saved theme preference on mount
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      dispatch(setTheme(savedTheme));
    } else {
      // Use system preference if no saved theme
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      dispatch(setTheme(prefersDark ? 'dark' : 'light'));
    }
  }, [dispatch]);

  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/pets" element={<PetsList />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/veterinarians" element={<Veterinarians />} />
        
        {/* Admin Routes */}
        <Route 
          path="/admin/dashboard" 
          element={
            <ProtectedRoute requiredRoles={['super_admin', 'moderator', 'volunteer']}>
              <Dashboard />
            </ProtectedRoute>
          } 
        />
        
        <Route 
          path="/admin/products" 
          element={
            <ProtectedRoute requiredRoles={['super_admin', 'moderator']}>
              <ProductsManager />
            </ProtectedRoute>
          } 
        />
        
        <Route 
          path="/admin/users" 
          element={
            <ProtectedRoute requiredRoles={['super_admin']}>
              <UsersManager />
            </ProtectedRoute>
          } 
        />
        
        <Route 
          path="/admin/requests" 
          element={
            <ProtectedRoute requiredRoles={['super_admin', 'moderator']}>
              <RequestsManager />
            </ProtectedRoute>
          } 
        />
        
        <Route 
          path="/admin/reports" 
          element={
            <ProtectedRoute requiredRoles={['super_admin']}>
              <Reports />
            </ProtectedRoute>
          } 
        />
        
        {/* Redirect /admin to dashboard */}
        <Route 
          path="/admin" 
          element={<Navigate to="/admin/dashboard" replace />} 
        />
        
        {/* Catch all route */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
};

// Main App Component
function App() {
  return (
    <Provider store={store}>
      <AppContent />
    </Provider>
  );
}

export default App;