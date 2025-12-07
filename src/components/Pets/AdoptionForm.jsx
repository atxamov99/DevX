import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addRequest } from '../../store/slices/requestsSlice';
import { closeModal } from '../../store/slices/uiSlice';
import { useAuth } from '../../hooks/useAuth';
import { useNotifications } from '../../hooks/useNotifications';
import { t } from '../../utils/translations';
import { validateEmail, validatePhone } from '../../utils/helpers';
import Modal from '../UI/Modal';
import { User, Mail, Phone, MapPin, MessageSquare } from 'lucide-react';

export const AdoptionForm = () => {
  const dispatch = useDispatch();
  const { modals, selectedItem } = useSelector(state => state.ui);
  const { language } = useSelector(state => state.ui);
  const { user } = useAuth();
  const { notifySuccess, notifyError } = useNotifications();

  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: '',
    address: '',
    message: '',
    hasExperience: false,
    hasOtherPets: false,
    livingCondition: 'apartment',
    reason: '',
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!validatePhone(formData.phone)) {
      newErrors.phone = 'Please enter a valid phone number (+998XXXXXXXXX)';
    }

    if (!formData.address.trim()) {
      newErrors.address = 'Address is required';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Please tell us why you want to adopt this pet';
    } else if (formData.message.trim().length < 50) {
      newErrors.message = 'Please provide more details (at least 50 characters)';
    }

    if (!formData.reason.trim()) {
      newErrors.reason = 'Please tell us your reason for adoption';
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
      const requestData = {
        productId: selectedItem.id,
        userId: user.id,
        status: 'pending',
        message: formData.message,
        contactInfo: {
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          address: formData.address,
        },
        adoptionDetails: {
          hasExperience: formData.hasExperience,
          hasOtherPets: formData.hasOtherPets,
          livingCondition: formData.livingCondition,
          reason: formData.reason,
        }
      };

      await dispatch(addRequest(requestData)).unwrap();
      
      notifySuccess(t('requestSubmitted', language));
      dispatch(closeModal('adoptionForm'));
      
      setFormData({
        name: user?.name || '',
        email: user?.email || '',
        phone: '',
        address: '',
        message: '',
        hasExperience: false,
        hasOtherPets: false,
        livingCondition: 'apartment',
        reason: '',
      });
    } catch (error) {
      notifyError(error.message || t('errorOccurred', language));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    dispatch(closeModal('adoptionForm'));
  };

  if (!selectedItem) return null;

  return (
    <Modal
      isOpen={modals.adoptionForm}
      onClose={handleClose}
      title={`Adopt ${selectedItem.name}`}
      size="lg"
    >
      <div className="space-y-6">
        <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
          <div className="flex items-center space-x-4">
            <img
              src={selectedItem.images?.[0]}
              alt={selectedItem.name}
              className="w-16 h-16 object-cover rounded-lg"
            />
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                {selectedItem.name}
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                {selectedItem.breed} • {selectedItem.age} years • {selectedItem.location}
              </p>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                <User className="w-4 h-4 inline mr-1" />
                {t('name', language)} *
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                className={`w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white ${
                  errors.name ? 'border-red-300 dark:border-red-600' : 'border-gray-300 dark:border-gray-600'
                }`}
              />
              {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                <Mail className="w-4 h-4 inline mr-1" />
                {t('email', language)} *
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className={`w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white ${
                  errors.email ? 'border-red-300 dark:border-red-600' : 'border-gray-300 dark:border-gray-600'
                }`}
              />
              {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                <Phone className="w-4 h-4 inline mr-1" />
                {t('phone', language)} *
              </label>
              <input
                type="tel"
                name="phone"
                placeholder="+998901234567"
                value={formData.phone}
                onChange={handleInputChange}
                className={`w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white ${
                  errors.phone ? 'border-red-300 dark:border-red-600' : 'border-gray-300 dark:border-gray-600'
                }`}
              />
              {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Living Condition *
              </label>
              <select
                name="livingCondition"
                value={formData.livingCondition}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              >
                <option value="apartment">Apartment</option>
                <option value="house">House</option>
                <option value="house_with_yard">House with Yard</option>
                <option value="farm">Farm</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              <MapPin className="w-4 h-4 inline mr-1" />
              {t('address', language)} *
            </label>
            <textarea
              name="address"
              rows={2}
              value={formData.address}
              onChange={handleInputChange}
              className={`w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white ${
                errors.address ? 'border-red-300 dark:border-red-600' : 'border-gray-300 dark:border-gray-600'
              }`}
            />
            {errors.address && <p className="text-red-500 text-sm mt-1">{errors.address}</p>}
          </div>

          <div className="space-y-3">
            <div className="flex items-center">
              <input
                type="checkbox"
                name="hasExperience"
                id="hasExperience"
                checked={formData.hasExperience}
                onChange={handleInputChange}
                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              />
              <label htmlFor="hasExperience" className="ml-2 block text-sm text-gray-700 dark:text-gray-300">
                I have experience with pets
              </label>
            </div>

            <div className="flex items-center">
              <input
                type="checkbox"
                name="hasOtherPets"
                id="hasOtherPets"
                checked={formData.hasOtherPets}
                onChange={handleInputChange}
                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              />
              <label htmlFor="hasOtherPets" className="ml-2 block text-sm text-gray-700 dark:text-gray-300">
                I have other pets at home
              </label>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Why do you want to adopt this pet? *
            </label>
            <textarea
              name="reason"
              rows={3}
              value={formData.reason}
              onChange={handleInputChange}
              placeholder="Please tell us your motivation for adopting this pet..."
              className={`w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white ${
                errors.reason ? 'border-red-300 dark:border-red-600' : 'border-gray-300 dark:border-gray-600'
              }`}
            />
            {errors.reason && <p className="text-red-500 text-sm mt-1">{errors.reason}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              <MessageSquare className="w-4 h-4 inline mr-1" />
              {t('message', language)} *
            </label>
            <textarea
              name="message"
              rows={4}
              value={formData.message}
              onChange={handleInputChange}
              placeholder="Tell us why you would be a great pet parent and how you plan to care for this pet..."
              className={`w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white ${
                errors.message ? 'border-red-300 dark:border-red-600' : 'border-gray-300 dark:border-gray-600'
              }`}
            />
            {errors.message && <p className="text-red-500 text-sm mt-1">{errors.message}</p>}
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              {formData.message.length}/50 characters minimum
            </p>
          </div>

          <div className="flex justify-end space-x-3 pt-4">
            <button
              type="button"
              onClick={handleClose}
              className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-md hover:bg-gray-50 dark:hover:bg-gray-700"
            >
              {t('cancel', language)}
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
            >
              {isSubmitting ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Submitting...
                </>
              ) : (
                t('submit', language)
              )}
            </button>
          </div>
        </form>
      </div>
    </Modal>
  );
};

export default AdoptionForm;