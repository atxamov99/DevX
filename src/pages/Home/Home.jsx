import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { fetchProducts } from '../../store/slices/productsSlice';
import { useAuth } from '../../hooks/useAuth';
import { t } from '../../utils/translations';
import PetCard from '../../components/Pets/PetCard';
import Layout from '../../components/Layout/Layout';
import { Heart, Search, Users, FileText, Shield, Star, ArrowRight, PawPrint, Hop as HomeIcon, CircleCheck as CheckCircle } from 'lucide-react';

export const Home = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { language } = useSelector(state => state.ui);
  const { filteredItems, loading } = useSelector(state => state.products);
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  // Get featured pets (first 6 available pets)
  const featuredPets = filteredItems
    .filter(pet => pet.status === 'available')
    .slice(0, 6);

  const features = [
    {
      icon: Heart,
      title: language === 'uz' ? 'Sevgi bilan parvarishlash' : language === 'ru' ? 'Уход с любовью' : 'Care with Love',
      description: language === 'uz' 
        ? 'Har bir hayvon maxsus g\'amxo\'rlik va sevgi bilan parvarish qilinadi'
        : language === 'ru'
        ? 'Каждое животное получает особую заботу и любовь'
        : 'Every pet receives special care and attention with love'
    },
    {
      icon: Shield,
      title: language === 'uz' ? 'Xavfsiz jarayon' : language === 'ru' ? 'Безопасный процесс' : 'Safe Process',
      description: language === 'uz'
        ? 'Barcha hayvonlar veterinar tomonidan tekshirilgan va emlangan'
        : language === 'ru'
        ? 'Все животные проверены и привиты ветеринаром'
        : 'All pets are vet-checked and vaccinated for your safety'
    },
    {
      icon: Users,
      title: language === 'uz' ? 'Hamjamiyat' : language === 'ru' ? 'Сообщество' : 'Community',
      description: language === 'uz'
        ? 'Katta oila a\'zosi bo\'ling va yangi do\'stlar toping'
        : language === 'ru'
        ? 'Станьте частью большой семьи и найдите новых друзей'
        : 'Join our community of pet lovers and find your perfect match'
    },
    {
      icon: Star,
      title: language === 'uz' ? 'Mutaxassis yordam' : language === 'ru' ? 'Помощь экспертов' : 'Expert Support',
      description: language === 'uz'
        ? 'Mutaxassislardan maslahat va yordam oling'
        : language === 'ru'
        ? 'Получите консультации и помощь от экспертов'
        : 'Get guidance and support from our pet adoption experts'
    }
  ];

  const stats = [
    {
      number: '500+',
      label: language === 'uz' ? 'Baxtli oilalar' : language === 'ru' ? 'Счастливые семьи' : 'Happy Families'
    },
    {
      number: '1000+',
      label: language === 'uz' ? 'Qutqarilgan hayvonlar' : language === 'ru' ? 'Спасенные животные' : 'Rescued Pets'
    },
    {
      number: '50+',
      label: language === 'uz' ? 'Hamkor tashkilotlar' : language === 'ru' ? 'Партнеры' : 'Partner Organizations'
    },
    {
      number: '24/7',
      label: language === 'uz' ? 'Yordam xizmati' : language === 'ru' ? 'Поддержка' : 'Support Available'
    }
  ];

  const adoptionSteps = [
    {
      step: '1',
      title: language === 'uz' ? 'Hayvonni toping' : language === 'ru' ? 'Найдите питомца' : 'Find a Pet',
      description: language === 'uz'
        ? 'Bizning katalogdan o\'zingizga mos hayvonni tanlang'
        : language === 'ru'
        ? 'Выберите подходящего питомца из нашего каталога'
        : 'Browse our catalog and find the perfect pet for you',
      icon: Search
    },
    {
      step: '2',
      title: language === 'uz' ? 'Ariza yuboring' : language === 'ru' ? 'Подайте заявку' : 'Submit Application',
      description: language === 'uz'
        ? 'Adoption uchun ariza to\'ldiring va yuboring'
        : language === 'ru'
        ? 'Заполните и отправьте заявку на усыновление'
        : 'Fill out our adoption application form',
      icon: FileText
    },
    {
      step: '3',
      title: language === 'uz' ? 'Suhbat' : language === 'ru' ? 'Собеседование' : 'Meet & Greet',
      description: language === 'uz'
        ? 'Hayvon bilan tanishing va mutaxassislar bilan suhbatlashing'
        : language === 'ru'
        ? 'Познакомьтесь с питомцем и пообщайтесь с экспертами'
        : 'Meet your potential pet and talk with our experts',
      icon: Users
    },
    {
      step: '4',
      title: language === 'uz' ? 'Uyga olib keting' : language === 'ru' ? 'Забирайте домой' : 'Take Home',
      description: language === 'uz'
        ? 'Barcha jarayondan so\'ng hayvonni uyga olib keting'
        : language === 'ru'
        ? 'После всех процедур забирайте питомца домой'
        : 'Complete the adoption and welcome your new family member',
      icon: HomeIcon
    }
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-blue-600 to-purple-700 text-white py-20">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              {language === 'uz' 
                ? 'Sevimli do\'stingizni toping'
                : language === 'ru'
                ? 'Найдите своего лучшего друга'
                : 'Find Your Perfect Companion'
              }
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
              {language === 'uz'
                ? 'Minglab hayvonlar sizning sevgi va g\'amxo\'rligingizni kutmoqda. Bugun o\'z do\'stingizni toping!'
                : language === 'ru'
                ? 'Тысячи животных ждут вашей любви и заботы. Найдите своего друга уже сегодня!'
                : 'Thousands of pets are waiting for your love and care. Find your new best friend today!'
              }
            </p>
            <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
              <button
                onClick={() => navigate('/pets')}
                className="px-8 py-4 bg-white text-blue-600 font-semibold rounded-lg hover:bg-gray-100 transition-colors flex items-center justify-center"
              >
                <PawPrint className="w-5 h-5 mr-2" />
                {t('pets', language)}
              </button>
              {!isAuthenticated && (
                <button
                  onClick={() => navigate('/register')}
                  className="px-8 py-4 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-blue-600 transition-colors"
                >
                  {t('register', language)}
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-white dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-blue-600 mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600 dark:text-gray-300">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              {language === 'uz' 
                ? 'Nima uchun bizni tanlaysiz?'
                : language === 'ru'
                ? 'Почему выбирают нас?'
                : 'Why Choose Us?'
              }
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              {language === 'uz'
                ? 'Biz har bir hayvonning baxtli hayot kechirishi uchun harakat qilamiz'
                : language === 'ru'
                ? 'Мы стремимся к тому, чтобы каждое животное жило счастливой жизнью'
                : 'We are committed to ensuring every pet finds a loving, forever home'
              }
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="text-center p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
                  <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-8 h-8 text-blue-600 dark:text-blue-400" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Pets Section */}
      <section className="py-16 bg-white dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                {language === 'uz' 
                  ? 'Taniqli hayvonlar'
                  : language === 'ru'
                  ? 'Популярные питомцы'
                  : 'Featured Pets'
                }
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300">
                {language === 'uz'
                  ? 'Yangi uy izlayotgan sevimli hayvonlar'
                  : language === 'ru'
                  ? 'Милые животные в поисках нового дома'
                  : 'Adorable pets looking for their forever homes'
                }
              </p>
            </div>
            <button
              onClick={() => navigate('/pets')}
              className="hidden md:flex items-center text-blue-600 hover:text-blue-700 font-medium"
            >
              {language === 'uz' ? 'Barchasini ko\'rish' : language === 'ru' ? 'Посмотреть всех' : 'View All'}
              <ArrowRight className="w-5 h-5 ml-1" />
            </button>
          </div>

          {loading ? (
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
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredPets.map(pet => (
                <PetCard key={pet.id} pet={pet} />
              ))}
            </div>
          )}

          <div className="text-center mt-8">
            <button
              onClick={() => navigate('/pets')}
              className="md:hidden inline-flex items-center px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
            >
              {language === 'uz' ? 'Barchasini ko\'rish' : language === 'ru' ? 'Посмотреть всех' : 'View All Pets'}
              <ArrowRight className="w-5 h-5 ml-2" />
            </button>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              {language === 'uz' 
                ? 'Qanday ishlaydi?'
                : language === 'ru'
                ? 'Как это работает?'
                : 'How It Works'
              }
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              {language === 'uz'
                ? 'Oddiy 4 bosqichda yangi do\'stingizni toping'
                : language === 'ru'
                ? 'Найдите нового друга всего за 4 простых шага'
                : 'Find your new companion in just 4 simple steps'
              }
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {adoptionSteps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={index} className="text-center relative">
                  {index < adoptionSteps.length - 1 && (
                    <div className="hidden lg:block absolute top-8 left-1/2 w-full h-0.5 bg-gray-300 dark:bg-gray-600 transform translate-x-1/2"></div>
                  )}
                  
                  <div className="relative z-10 w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                    {step.step}
                  </div>
                  
                  <Icon className="w-8 h-8 text-blue-600 mx-auto mb-4" />
                  
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                    {step.title}
                  </h3>
                  
                  <p className="text-gray-600 dark:text-gray-300">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            {language === 'uz' 
              ? 'Bugun o\'z do\'stingizni toping!'
              : language === 'ru'
              ? 'Найдите своего друга уже сегодня!'
              : 'Find Your Friend Today!'
            }
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            {language === 'uz'
              ? 'Minglab hayvonlar sizning sevgingizni kutmoqda. Hoziroq boshlang!'
              : language === 'ru'
              ? 'Тысячи животных ждут вашей любви. Начните прямо сейчас!'
              : 'Thousands of pets are waiting for your love. Start your journey today!'
            }
          </p>
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <button
              onClick={() => navigate('/pets')}
              className="px-8 py-4 bg-white text-blue-600 font-semibold rounded-lg hover:bg-gray-100 transition-colors flex items-center justify-center"
            >
              <Search className="w-5 h-5 mr-2" />
              {language === 'uz' ? 'Hayvonlarni ko\'rish' : language === 'ru' ? 'Посмотреть животных' : 'Browse Pets'}
            </button>
            {!isAuthenticated && (
              <button
                onClick={() => navigate('/register')}
                className="px-8 py-4 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-blue-600 transition-colors"
              >
                {t('register', language)}
              </button>
            )}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Home;