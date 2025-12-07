import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { addToFavorites, removeFromFavorites } from '../../store/slices/productsSlice';
import { openModal } from '../../store/slices/uiSlice';
import { useAuth } from '../../hooks/useAuth';
import { t } from '../../utils/translations';
import { Heart, MapPin, Calendar, Eye } from 'lucide-react';

export const PetCard = ({ pet, onAdoptClick }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { language } = useSelector(state => state.ui);
  const { favorites } = useSelector(state => state.products);
  const { isAuthenticated } = useAuth();
  const [imageLoaded, setImageLoaded] = useState(false);

  const isFavorite = favorites.includes(pet.id);

  const handleFavoriteToggle = (e) => {
    e.stopPropagation();
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    if (isFavorite) {
      dispatch(removeFromFavorites(pet.id));
    } else {
      dispatch(addToFavorites(pet.id));
    }
  };

  const handleAdoptClick = (e) => {
    e.stopPropagation();
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    
    dispatch(openModal({ modalName: 'adoptionForm', item: pet }));
  };

  const handleCardClick = () => {
    navigate(`/pets/${pet.id}`);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'available':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'adopted':
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      default:
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'available':
        return t('available', language);
      case 'adopted':
        return t('adopted', language);
      case 'pending':
        return t('pending', language);
      default:
        return status;
    }
  };

  return (
    <div 
      onClick={handleCardClick}
      className="bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer group overflow-hidden"
    >
      <div className="relative h-48 overflow-hidden">
        <img
          src={pet.images?.[0] || 'https://images.pexels.com/photos/1108099/pexels-photo-1108099.jpeg'}
          alt={pet.name}
          className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 ${
            imageLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          onLoad={() => setImageLoaded(true)}
        />
        
        {!imageLoaded && (
          <div className="absolute inset-0 bg-gray-200 dark:bg-gray-700 animate-pulse flex items-center justify-center">
            <div className="w-12 h-12 bg-gray-300 dark:bg-gray-600 rounded-full"></div>
          </div>
        )}

        <div className="absolute top-3 left-3">
          <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(pet.status)}`}>
            {getStatusText(pet.status)}
          </span>
        </div>

        <button
          onClick={handleFavoriteToggle}
          className={`absolute top-3 right-3 p-2 rounded-full transition-all ${
            isFavorite 
              ? 'bg-red-500 text-white' 
              : 'bg-white bg-opacity-80 text-gray-600 hover:bg-red-500 hover:text-white'
          }`}
        >
          <Heart className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
        </button>

        <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
          <div className="bg-white bg-opacity-90 p-2 rounded-full">
            <Eye className="w-4 h-4 text-gray-600" />
          </div>
        </div>
      </div>

      <div className="p-4">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{pet.name}</h3>
          <div className="flex items-center space-x-1 text-sm text-gray-500 dark:text-gray-400">
            <Calendar className="w-4 h-4" />
            <span>{pet.age} {language === 'uz' ? 'yosh' : language === 'ru' ? 'лет' : 'years'}</span>
          </div>
        </div>

        {/* Breed and Size */}
        <p className="text-gray-600 dark:text-gray-300 mb-2">
          {pet.breed} • {t(pet.size, language)} • {t(pet.gender, language)}
        </p>

        {/* Location */}
        <div className="flex items-center space-x-1 text-sm text-gray-500 dark:text-gray-400 mb-3">
          <MapPin className="w-4 h-4" />
          <span>{pet.location}</span>
        </div>

        {/* Description */}
        <p className="text-gray-600 dark:text-gray-300 text-sm mb-4 line-clamp-2">
          {pet.description}
        </p>

        {/* Actions */}
        <div className="flex space-x-2">
          {pet.status === 'available' && (
            <button
              onClick={handleAdoptClick}
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg font-medium transition-colors"
            >
              {t('adoptPet', language)}
            </button>
          )}
          
          <button
            onClick={(e) => {
              e.stopPropagation();
              navigate(`/pets/${pet.id}`);
            }}
            className={`px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg font-medium transition-colors ${
              pet.status === 'available' ? '' : 'flex-1'
            }`}
          >
            {t('petDetails', language)}
          </button>
        </div>
      </div>
    </div>
  );
};

export default PetCard;