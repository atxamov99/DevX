import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { login } from '../../store/slices/authSlice';
import { t } from '../../utils/translations';
import Layout from '../../components/Layout/Layout';
import { Mail, Lock, User, Phone, MapPin, Building2, Eye, EyeOff } from 'lucide-react';

export const Register = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { language } = useSelector(state => state.ui);
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
    role: 'user', // user, veterinarian, clinic
    location: '',
    clinicName: '',
    licenseNumber: '',
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [registrationSuccess, setRegistrationSuccess] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = language === 'uz' ? 'Ism majburiy' : language === 'ru' ? 'Имя обязательно' : 'Name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = language === 'uz' ? 'Email majburiy' : language === 'ru' ? 'Email обязателен' : 'Email is required';
    } else if (!formData.email.includes('@')) {
      newErrors.email = language === 'uz' ? 'Email notog\'ri' : language === 'ru' ? 'Email некорректен' : 'Invalid email';
    }

    if (!formData.password.trim()) {
      newErrors.password = language === 'uz' ? 'Parol majburiy' : language === 'ru' ? 'Пароль обязателен' : 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = language === 'uz' ? 'Parol kamida 6 belgisi' : language === 'ru' ? 'Пароль минимум 6 символов' : 'Password must be at least 6 characters';
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = language === 'uz' ? 'Parollar mos emas' : language === 'ru' ? 'Пароли не совпадают' : 'Passwords do not match';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = language === 'uz' ? 'Telefon majburiy' : language === 'ru' ? 'Телефон обязателен' : 'Phone is required';
    }

    if ((formData.role === 'veterinarian' || formData.role === 'clinic') && !formData.licenseNumber.trim()) {
      newErrors.licenseNumber = language === 'uz' ? 'Litsenziya raqami majburiy' : language === 'ru' ? 'Номер лицензии обязателен' : 'License number is required';
    }

    if (formData.role === 'clinic' && !formData.clinicName.trim()) {
      newErrors.clinicName = language === 'uz' ? 'Klinika nomi majburiy' : language === 'ru' ? 'Название клиники обязательно' : 'Clinic name is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      // Simulate registration - in real app, send to backend
      const newUser = {
        id: Date.now(),
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        role: formData.role,
        location: formData.location,
        clinicName: formData.clinicName,
        licenseNumber: formData.licenseNumber,
        dateRegistered: new Date().toISOString(),
      };

      // Save to localStorage (mock)
      const users = JSON.parse(localStorage.getItem('users') || '[]');
      users.push(newUser);
      localStorage.setItem('users', JSON.stringify(users));

      setRegistrationSuccess(true);

      // Auto login
      dispatch(login({ user: newUser, rememberMe: false }));

      setTimeout(() => {
        navigate('/');
      }, 2000);
    } catch (error) {
      setErrors({ submit: 'Registration failed. Please try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-gray-900 dark:to-gray-800 py-12 px-4 theme-transition">
        <div className="max-w-md mx-auto bg-white dark:bg-gray-800 rounded-lg shadow-xl p-8 theme-transition">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              {language === 'uz' ? 'Ro\'yxatdan o\'tish' : language === 'ru' ? 'Регистрация' : 'Register'}
            </h1>
            <p className="text-gray-600 dark:text-gray-300">
              {language === 'uz' ? 'Yangi akkaunt oching' : language === 'ru' ? 'Создайте новый аккаунт' : 'Create a new account'}
            </p>
          </div>

          {registrationSuccess ? (
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-green-600 dark:text-green-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </div>
              <h2 className="text-xl font-semibold text-green-600 dark:text-green-400 mb-2">
                {language === 'uz' ? 'Ro\'yxatdan o\'tildi!' : language === 'ru' ? 'Успешно зарегистрировано!' : 'Registration successful!'}
              </h2>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                {language === 'uz' ? 'Bosh sahifaga o\'tylishda...' : language === 'ru' ? 'Перенаправление на главную...' : 'Redirecting to home...'}
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  <User className="w-4 h-4 inline mr-1" />
                  {language === 'uz' ? 'Ism' : language === 'ru' ? 'Имя' : 'Name'}
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-2 border rounded-lg bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white theme-transition ${
                    errors.name ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                  }`}
                  placeholder={language === 'uz' ? 'To\'liq ismingiz' : language === 'ru' ? 'Ваше полное имя' : 'Your full name'}
                />
                {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  <Mail className="w-4 h-4 inline mr-1" />
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-2 border rounded-lg bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white theme-transition ${
                    errors.email ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                  }`}
                  placeholder="you@example.com"
                />
                {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
              </div>

              {/* Phone */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  <Phone className="w-4 h-4 inline mr-1" />
                  {language === 'uz' ? 'Telefon' : language === 'ru' ? 'Телефон' : 'Phone'}
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-2 border rounded-lg bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white theme-transition ${
                    errors.phone ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                  }`}
                  placeholder="+998 90 123 45 67"
                />
                {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
              </div>

              {/* Role Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  {language === 'uz' ? 'Rol' : language === 'ru' ? 'Роль' : 'Role'}
                </label>
                <select
                  name="role"
                  value={formData.role}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white theme-transition"
                >
                  <option value="user">{language === 'uz' ? 'Foydalanuvchi' : language === 'ru' ? 'Пользователь' : 'User'}</option>
                  <option value="veterinarian">{language === 'uz' ? 'Veterinar' : language === 'ru' ? 'Ветеринар' : 'Veterinarian'}</option>
                  <option value="clinic">{language === 'uz' ? 'Veterinar klinikasi' : language === 'ru' ? 'Ветклиника' : 'Clinic'}</option>
                </select>
              </div>

              {/* Clinic Name (for clinics) */}
              {formData.role === 'clinic' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    <Building2 className="w-4 h-4 inline mr-1" />
                    {language === 'uz' ? 'Klinika nomi' : language === 'ru' ? 'Название клиники' : 'Clinic name'}
                  </label>
                  <input
                    type="text"
                    name="clinicName"
                    value={formData.clinicName}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-2 border rounded-lg bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white theme-transition ${
                      errors.clinicName ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                    }`}
                  />
                  {errors.clinicName && <p className="text-red-500 text-sm mt-1">{errors.clinicName}</p>}
                </div>
              )}

              {/* License Number */}
              {(formData.role === 'veterinarian' || formData.role === 'clinic') && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    {language === 'uz' ? 'Litsenziya raqami' : language === 'ru' ? 'Номер лицензии' : 'License number'}
                  </label>
                  <input
                    type="text"
                    name="licenseNumber"
                    value={formData.licenseNumber}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-2 border rounded-lg bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white theme-transition ${
                      errors.licenseNumber ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                    }`}
                  />
                  {errors.licenseNumber && <p className="text-red-500 text-sm mt-1">{errors.licenseNumber}</p>}
                </div>
              )}

              {/* Location */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  <MapPin className="w-4 h-4 inline mr-1" />
                  {language === 'uz' ? 'Shahar/Viloyat' : language === 'ru' ? 'Город/Область' : 'City/Region'}
                </label>
                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white theme-transition"
                  placeholder={language === 'uz' ? 'Tashkent' : language === 'ru' ? 'Ташкент' : 'Tashkent'}
                />
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  <Lock className="w-4 h-4 inline mr-1" />
                  {language === 'uz' ? 'Parol' : language === 'ru' ? 'Пароль' : 'Password'}
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-2 pr-10 border rounded-lg bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white theme-transition ${
                      errors.password ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-2.5 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
                {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password}</p>}
              </div>

              {/* Confirm Password */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  {language === 'uz' ? 'Parolni tasdiqlang' : language === 'ru' ? 'Подтверждение пароля' : 'Confirm password'}
                </label>
                <div className="relative">
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-2 pr-10 border rounded-lg bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white theme-transition ${
                      errors.confirmPassword ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-2.5 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                  >
                    {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
                {errors.confirmPassword && <p className="text-red-500 text-sm mt-1">{errors.confirmPassword}</p>}
              </div>

              {errors.submit && (
                <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-3">
                  <p className="text-red-600 dark:text-red-400 text-sm">{errors.submit}</p>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-blue-600 hover:bg-blue-700 dark:bg-blue-700 dark:hover:bg-blue-800 text-white font-medium py-2 rounded-lg transition duration-300 disabled:opacity-50 disabled:cursor-not-allowed theme-transition"
              >
                {isSubmitting ? (language === 'uz' ? 'Kutilmoqda...' : language === 'ru' ? 'Ожидание...' : 'Processing...') : (language === 'uz' ? 'Ro\'yxatdan o\'tish' : language === 'ru' ? 'Зарегистрироваться' : 'Register')}
              </button>

              {/* Login Link */}
              <div className="text-center mt-4">
                <p className="text-gray-600 dark:text-gray-400">
                  {language === 'uz' ? 'Allaqachon akkauntingiz bormi?' : language === 'ru' ? 'У вас уже есть аккаунт?' : 'Already have an account?'}{' '}
                  <button
                    type="button"
                    onClick={() => navigate('/login')}
                    className="text-blue-600 dark:text-blue-400 hover:underline font-medium"
                  >
                    {language === 'uz' ? 'Kirish' : language === 'ru' ? 'Войти' : 'Login'}
                  </button>
                </p>
              </div>
            </form>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default Register;
