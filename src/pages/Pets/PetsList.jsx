import { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchProducts } from '../../store/slices/productsSlice';
import { t } from '../../utils/translations';
import Layout from '../../components/Layout/Layout';
import PetCard from '../../components/Pets/PetCard';
import PetFilters from '../../components/Pets/PetFilters';
import AdoptionForm from '../../components/Pets/AdoptionForm';
import { Grid2x2 as Grid, List, ListFilter as Filter, Import as SortAsc, Dessert as SortDesc } from 'lucide-react';

export const PetsList = () => {
  const dispatch = useDispatch();
  const { filteredItems, loading, error } = useSelector(state => state.products);
  const { language } = useSelector(state => state.ui);
  
  const [viewMode, setViewMode] = useState('grid');
  const [sortBy, setSortBy] = useState('dateAdded');
  const [sortOrder, setSortOrder] = useState('desc');

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const sortedPets = [...filteredItems].sort((a, b) => {
    let aValue = a[sortBy];
    let bValue = b[sortBy];

    if (sortBy === 'dateAdded') {
      aValue = new Date(aValue);
      bValue = new Date(bValue);
    }

    if (sortOrder === 'asc') {
      return aValue > bValue ? 1 : -1;
    } else {
      return aValue < bValue ? 1 : -1;
    }
  });

  const handleSortChange = (field) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortOrder('desc');
    }
  };

  if (error) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-red-600 mb-4">{t('error', language)}</h2>
            <p className="text-gray-600 dark:text-gray-300">{error}</p>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Page Header */}
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              {t('pets', language)}
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              {language === 'uz' 
                ? 'Sevimli do\'stingizni toping va unga yangi uy bering'
                : language === 'ru'
                ? 'Найдите своего лучшего друга и дайте ему новый дом'
                : 'Find your perfect companion and give them a loving home'
              }
            </p>
          </div>

          {/* Filters */}
          <PetFilters />

          {/* Controls */}
          <div className="flex flex-col sm:flex-row justify-between items-center mb-6 space-y-4 sm:space-y-0">
            {/* Results Count */}
            <div className="text-gray-600 dark:text-gray-300">
              {loading ? (
                <div className="animate-pulse h-4 bg-gray-300 dark:bg-gray-600 rounded w-32"></div>
              ) : (
                <span>
                  {sortedPets.length} {sortedPets.length === 1 ? 'pet' : 'pets'} found
                </span>
              )}
            </div>

            <div className="flex items-center space-x-4">
              {/* Sort Controls */}
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-600 dark:text-gray-300">Sort by:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-3 py-1 border border-gray-300 dark:border-gray-600 rounded-md text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                >
                  <option value="dateAdded">Date Added</option>
                  <option value="name">Name</option>
                  <option value="age">Age</option>
                  <option value="location">Location</option>
                </select>
                <button
                  onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
                  className="p-1 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white"
                >
                  {sortOrder === 'asc' ? <SortAsc className="w-4 h-4" /> : <SortDesc className="w-4 h-4" />}
                </button>
              </div>

              {/* View Mode Toggle */}
              <div className="flex items-center border border-gray-300 dark:border-gray-600 rounded-md">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 ${viewMode === 'grid' ? 'bg-blue-600 text-white' : 'text-gray-600 dark:text-gray-300'}`}
                >
                  <Grid className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 ${viewMode === 'list' ? 'bg-blue-600 text-white' : 'text-gray-600 dark:text-gray-300'}`}
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Loading State */}
          {loading && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, index) => (
                <div key={index} className="animate-pulse">
                  <div className="bg-gray-300 dark:bg-gray-600 h-48 rounded-t-xl"></div>
                  <div className="p-4 bg-gray-200 dark:bg-gray-700 rounded-b-xl">
                    <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded mb-2"></div>
                    <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded mb-2 w-3/4"></div>
                    <div className="h-8 bg-gray-300 dark:bg-gray-600 rounded"></div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Pets Grid/List */}
          {!loading && (
            <>
              {sortedPets.length === 0 ? (
                <div className="text-center py-12">
                  <div className="w-24 h-24 bg-gray-200 dark:bg-gray-700 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <Filter className="w-12 h-12 text-gray-400" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                    {t('noResults', language)}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    {language === 'uz' 
                      ? 'Filtrlarni o\'zgartirib ko\'ring yoki qidiruvni tozalang'
                      : language === 'ru'
                      ? 'Попробуйте изменить фильтры или очистить поиск'
                      : 'Try adjusting your filters or clear your search'
                    }
                  </p>
                </div>
              ) : (
                <div className={
                  viewMode === 'grid' 
                    ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
                    : 'space-y-6'
                }>
                  {sortedPets.map(pet => (
                    <PetCard 
                      key={pet.id} 
                      pet={pet}
                      viewMode={viewMode}
                    />
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Adoption Form Modal */}
      <AdoptionForm />
    </Layout>
  );
};

export default PetsList;