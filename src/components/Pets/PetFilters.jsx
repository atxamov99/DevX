import { useSelector, useDispatch } from 'react-redux';
import { setFilters, setSearchTerm, clearFilters } from '../../store/slices/productsSlice';
import { t } from '../../utils/translations';
import { Search, ListFilter as Filter, X } from 'lucide-react';
import { PET_TYPES, PET_SIZES, GENDERS, CITIES_UZ, AGE_RANGES } from '../../utils/constants';

export const PetFilters = () => {
  const dispatch = useDispatch();
  const { language } = useSelector(state => state.ui);
  const { filters, searchTerm } = useSelector(state => state.products);

  const handleFilterChange = (filterType, value) => {
    dispatch(setFilters({ [filterType]: value }));
  };

  const handleSearchChange = (e) => {
    dispatch(setSearchTerm(e.target.value));
  };

  const handleClearFilters = () => {
    dispatch(clearFilters());
  };

  const hasActiveFilters = Object.values(filters).some(value => value) || searchTerm;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center">
          <Filter className="w-5 h-5 mr-2" />
          {t('filter', language)}
        </h2>
        
        {hasActiveFilters && (
          <button
            onClick={handleClearFilters}
            className="text-blue-600 hover:text-blue-700 text-sm font-medium flex items-center"
          >
            <X className="w-4 h-4 mr-1" />
            {t('clear', language)}
          </button>
        )}
      </div>

      {/* Search Bar */}
      <div className="relative mb-4">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
        <input
          type="text"
          placeholder={t('search', language) + '...'}
          value={searchTerm}
          onChange={handleSearchChange}
          className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
        />
      </div>

      {/* Filters Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {/* Type Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Type
          </label>
          <select
            value={filters.type}
            onChange={(e) => handleFilterChange('type', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500"
          >
            <option value="">{t('allTypes', language)}</option>
            <option value={PET_TYPES.DOG}>{t('dog', language)}</option>
            <option value={PET_TYPES.CAT}>{t('cat', language)}</option>
          </select>
        </div>

        {/* Location Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            {t('location', language)}
          </label>
          <select
            value={filters.location}
            onChange={(e) => handleFilterChange('location', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500"
          >
            <option value="">All Locations</option>
            {CITIES_UZ.map(city => (
              <option key={city} value={city}>{city}</option>
            ))}
          </select>
        </div>

        {/* Age Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            {t('age', language)}
          </label>
          <select
            value={filters.age}
            onChange={(e) => handleFilterChange('age', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500"
          >
            <option value="">All Ages</option>
            <option value={AGE_RANGES.YOUNG}>{t('young', language)}</option>
            <option value={AGE_RANGES.ADULT}>{t('adult', language)}</option>
            <option value={AGE_RANGES.SENIOR}>{t('senior', language)}</option>
          </select>
        </div>

        {/* Size Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            {t('size', language)}
          </label>
          <select
            value={filters.size}
            onChange={(e) => handleFilterChange('size', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500"
          >
            <option value="">All Sizes</option>
            <option value={PET_SIZES.SMALL}>{t('small', language)}</option>
            <option value={PET_SIZES.MEDIUM}>{t('medium', language)}</option>
            <option value={PET_SIZES.LARGE}>{t('large', language)}</option>
          </select>
        </div>

        {/* Gender Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            {t('gender', language)}
          </label>
          <select
            value={filters.gender}
            onChange={(e) => handleFilterChange('gender', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500"
          >
            <option value="">All Genders</option>
            <option value={GENDERS.MALE}>{t('male', language)}</option>
            <option value={GENDERS.FEMALE}>{t('female', language)}</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default PetFilters;