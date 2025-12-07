import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { login, incrementLoginAttempts, resetLoginAttempts } from '../../store/slices/authSlice';
import { usersAPI } from '../../api/usersAPI';
import { useNotifications } from '../../hooks/useNotifications';
import { t } from '../../utils/translations';
import { validateEmail } from '../../utils/helpers';
import { LOGIN_ATTEMPT_LIMIT, LOGIN_LOCKOUT_TIME } from '../../utils/constants';
import Layout from '../../components/Layout/Layout';
import { Mail, Lock, Eye, EyeOff, LogIn, TriangleAlert as AlertTriangle } from 'lucide-react';

export const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();
  const { language } = useSelector(state => state.ui);
  const { loginAttempts, lastAttemptTime } = useSelector(state => state.auth);
  const { notifySuccess, notifyError } = useNotifications();

  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false,
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isLocked, setIsLocked] = useState(false);
  const [lockoutTimeRemaining, setLockoutTimeRemaining] = useState(0);

  // Check if account is locked
  useEffect(() => {
    if (loginAttempts >= LOGIN_ATTEMPT_LIMIT && lastAttemptTime) {
      const timePassed = Date.now() - new Date(lastAttemptTime).getTime();
      if (timePassed < LOGIN_LOCKOUT_TIME) {
        setIsLocked(true);
        setLockoutTimeRemaining(Math.ceil((LOGIN_LOCKOUT_TIME - timePassed) / 1000));
      } else {
        dispatch(resetLoginAttempts());
        setIsLocked(false);
      }
    }
  }, [loginAttempts, lastAttemptTime, dispatch]);

  // Countdown timer for lockout
  useEffect(() => {
    if (isLocked && lockoutTimeRemaining > 0) {
      const timer = setInterval(() => {
        setLockoutTimeRemaining(prev => {
          if (prev <= 1) {
            setIsLocked(false);
            dispatch(resetLoginAttempts());
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      return () => clearInterval(timer);
    }
  }, [isLocked, lockoutTimeRemaining, dispatch]);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.password.trim()) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (isLocked) {
      notifyError('Account is temporarily locked. Please try again later.');
      return;
    }

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      const user = await usersAPI.authenticate(formData.email, formData.password);
      
      if (user) {
        dispatch(login({ user, rememberMe: formData.rememberMe }));
        notifySuccess(t('loginSuccess', language));
        
        // Redirect to intended page or home
        const from = location.state?.from?.pathname || (user.role === 'user' ? '/' : '/admin');
        navigate(from, { replace: true });
      } else {
        dispatch(incrementLoginAttempts());
        notifyError('Invalid email or password');
        setErrors({ password: 'Invalid email or password' });
      }
    } catch (error) {
      dispatch(incrementLoginAttempts());
      notifyError(error.message || t('errorOccurred', language));
    } finally {
      setIsSubmitting(false);
    }
  };

  const remainingAttempts = LOGIN_ATTEMPT_LIMIT - loginAttempts;

  return (
    <Layout>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full space-y-8">
          <div className="text-center">
            <h2 className="mt-6 text-3xl font-bold text-gray-900 dark:text-white">
              {t('login', language)}
            </h2>
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
              {language === 'uz'
                ? 'Hisobingizga kiring va sevimli hayvonlaringizni toping'
                : language === 'ru'
                ? 'Войдите в свой аккаунт и найдите любимых питомцев'
                : 'Sign in to your account to find your perfect pet'
              }
            </p>
          </div>

          {/* Lockout Warning */}
          {isLocked && (
            <div className="bg-red-50 dark:bg-red-900 border border-red-200 dark:border-red-700 rounded-lg p-4">
              <div className="flex items-center">
                <AlertTriangle className="w-5 h-5 text-red-600 mr-2" />
                <div>
                  <h3 className="text-sm font-medium text-red-800 dark:text-red-200">
                    Account Temporarily Locked
                  </h3>
                  <p className="text-sm text-red-600 dark:text-red-300 mt-1">
                    Too many failed attempts. Please wait {Math.floor(lockoutTimeRemaining / 60)}:
                    {(lockoutTimeRemaining % 60).toString().padStart(2, '0')} before trying again.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Login Attempts Warning */}
          {!isLocked && loginAttempts > 0 && remainingAttempts <= 2 && (
            <div className="bg-yellow-50 dark:bg-yellow-900 border border-yellow-200 dark:border-yellow-700 rounded-lg p-4">
              <div className="flex items-center">
                <AlertTriangle className="w-5 h-5 text-yellow-600 mr-2" />
                <p className="text-sm text-yellow-800 dark:text-yellow-200">
                  Warning: {remainingAttempts} attempt{remainingAttempts !== 1 ? 's' : ''} remaining before account lockout.
                </p>
              </div>
            </div>
          )}

          <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
            <div className="space-y-4">
              {/* Email Field */}
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  <Mail className="w-4 h-4 inline mr-1" />
                  {t('email', language)}
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white ${
                    errors.email ? 'border-red-300 dark:border-red-600' : 'border-gray-300 dark:border-gray-600'
                  }`}
                  placeholder="admin@petadopt.com"
                  disabled={isLocked}
                />
                {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
              </div>

              {/* Password Field */}
              <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  <Lock className="w-4 h-4 inline mr-1" />
                  {t('password', language)}
                </label>
                <div className="relative">
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    value={formData.password}
                    onChange={handleInputChange}
                    className={`w-full px-3 py-2 pr-10 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white ${
                      errors.password ? 'border-red-300 dark:border-red-600' : 'border-gray-300 dark:border-gray-600'
                    }`}
                    placeholder="admin123"
                    disabled={isLocked}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
                {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password}</p>}
              </div>
            </div>

            {/* Remember Me */}
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <input
                  id="rememberMe"
                  name="rememberMe"
                  type="checkbox"
                  checked={formData.rememberMe}
                  onChange={handleInputChange}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  disabled={isLocked}
                />
                <label htmlFor="rememberMe" className="ml-2 block text-sm text-gray-700 dark:text-gray-300">
                  Remember me
                </label>
              </div>
              <button
                type="button"
                className="text-sm text-blue-600 hover:text-blue-700"
                onClick={() => navigate('/forgot-password')}
              >
                Forgot password?
              </button>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting || isLocked}
              className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Signing in...
                </>
              ) : (
                <>
                  <LogIn className="w-4 h-4 mr-2" />
                  {t('login', language)}
                </>
              )}
            </button>

            {/* Demo Accounts */}
            <div className="bg-blue-50 dark:bg-blue-900 border border-blue-200 dark:border-blue-700 rounded-lg p-4">
              <h4 className="text-sm font-medium text-blue-800 dark:text-blue-200 mb-2">Demo Accounts:</h4>
              <div className="text-xs text-blue-600 dark:text-blue-300 space-y-1">
                <div><strong>Admin:</strong> admin@petadopt.com / admin123</div>
                <div><strong>Moderator:</strong> mod@petadopt.com / mod123</div>
                <div><strong>User:</strong> john@example.com / user123</div>
              </div>
            </div>

            {/* Register Link */}
            <div className="text-center">
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Don't have an account?{' '}
                <button
                  type="button"
                  onClick={() => navigate('/register')}
                  className="font-medium text-blue-600 hover:text-blue-700"
                >
                  {t('register', language)}
                </button>
              </p>
            </div>
          </form>
        </div>
      </div>
    </Layout>
  );
};

export default Login;