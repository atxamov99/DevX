import { useState } from 'react';
import { useSelector } from 'react-redux';
import Layout from '../../components/Layout/Layout';
import { Star, MapPin, Phone, Mail, Building2, Award, Calendar, Search, Clock, Briefcase } from 'lucide-react';

const veterinariansData = [
  {
    id: 1,
    name: 'Dr. Akmal Karimov',
    clinicName: 'Tashkent Veterinary Clinic',
    role: 'clinic',
    location: 'Tashkent',
    phone: '+998991234567',
    email: 'akmal@vetclinic.uz',
    licenseNumber: 'VET-2020-001',
    dateRegistered: '2020-03-15',
    rating: 4.8,
    experience: 15,
    services: ['General Checkup', 'Surgery', 'Dental Care', 'Vaccination'],
    workingHours: '9:00 AM - 6:00 PM',
    specialization: 'Small Animals'
  },
  {
    id: 2,
    name: 'Dr. Gulnara Abdullayeva',
    role: 'veterinarian',
    location: 'Samarkand',
    phone: '+998901234567',
    email: 'gulnara@vetcare.uz',
    licenseNumber: 'VET-2019-042',
    dateRegistered: '2019-06-20',
    rating: 4.6,
    experience: 12,
    services: ['General Checkup', 'Laboratory Tests', 'X-Ray'],
    workingHours: '8:00 AM - 5:00 PM',
    specialization: 'Diagnostics'
  },
  {
    id: 3,
    name: 'Namangan Pet Hospital',
    clinicName: 'Namangan Pet Hospital',
    role: 'clinic',
    location: 'Namangan',
    phone: '+998871234567',
    email: 'hospital@namangan.uz',
    licenseNumber: 'VET-2021-015',
    dateRegistered: '2021-01-10',
    rating: 4.7,
    experience: 8,
    services: ['Emergency Care', 'Surgery', 'Grooming', 'Boarding'],
    workingHours: '24/7',
    specialization: 'Emergency Services'
  },
  {
    id: 4,
    name: 'Dr. Aziz Mamanov',
    role: 'veterinarian',
    location: 'Bukhara',
    phone: '+998651234567',
    email: 'aziz@vetspecialist.uz',
    licenseNumber: 'VET-2018-098',
    dateRegistered: '2018-09-05',
    rating: 4.9,
    experience: 18,
    services: ['Surgery', 'Internal Medicine', 'Cardiology'],
    workingHours: '10:00 AM - 8:00 PM',
    specialization: 'Internal Medicine'
  },
  {
    id: 5,
    name: 'Fergana Veterinary Center',
    clinicName: 'Fergana Veterinary Center',
    role: 'clinic',
    location: 'Fergana',
    phone: '+998731234567',
    email: 'center@fergana.uz',
    licenseNumber: 'VET-2020-067',
    dateRegistered: '2020-05-12',
    rating: 4.5,
    experience: 10,
    services: ['Dental Care', 'Dermatology', 'Nutrition Consulting'],
    workingHours: '9:00 AM - 7:00 PM',
    specialization: 'Dental & Dermatology'
  },
  {
    id: 6,
    name: 'Dr. Otabek Shodmonov',
    role: 'veterinarian',
    location: 'Andijan',
    phone: '+998741234567',
    email: 'otabek@vetsolutions.uz',
    licenseNumber: 'VET-2017-201',
    dateRegistered: '2017-04-20',
    rating: 4.8,
    experience: 14,
    services: ['Vaccination', 'Preventive Care', 'Parasite Control'],
    workingHours: '8:30 AM - 6:30 PM',
    specialization: 'Preventive Medicine'
  },
  {
    id: 7,
    name: 'Khiva Pet Care',
    clinicName: 'Khiva Pet Care',
    role: 'clinic',
    location: 'Khiva',
    phone: '+998361234567',
    email: 'petcare@khiva.uz',
    licenseNumber: 'VET-2021-089',
    dateRegistered: '2021-07-15',
    rating: 4.4,
    experience: 6,
    services: ['General Checkup', 'Vaccination', 'Microchipping'],
    workingHours: '9:00 AM - 5:00 PM',
    specialization: 'General Practice'
  },
  {
    id: 8,
    name: 'Dr. Nasim Rahimov',
    role: 'veterinarian',
    location: 'Tashkent',
    phone: '+998991111111',
    email: 'nasim@vetexpert.uz',
    licenseNumber: 'VET-2019-156',
    dateRegistered: '2019-11-08',
    rating: 4.7,
    experience: 11,
    services: ['Orthopedics', 'Neurology', 'Surgery'],
    workingHours: '10:00 AM - 7:00 PM',
    specialization: 'Orthopedics & Surgery'
  },
  {
    id: 9,
    name: 'Urgench Veterinary Hospital',
    clinicName: 'Urgench Veterinary Hospital',
    role: 'clinic',
    location: 'Urgench',
    phone: '+998621234567',
    email: 'hospital@urgench.uz',
    licenseNumber: 'VET-2020-134',
    dateRegistered: '2020-08-22',
    rating: 4.3,
    experience: 9,
    services: ['General Checkup', 'Surgery', 'Laboratory Tests'],
    workingHours: '8:00 AM - 6:00 PM',
    specialization: 'General Surgery'
  },
  {
    id: 10,
    name: 'Dr. Shukrat Yuldashev',
    role: 'veterinarian',
    location: 'Tashkent',
    phone: '+998992222222',
    email: 'shukrat@vetcare.uz',
    licenseNumber: 'VET-2016-245',
    dateRegistered: '2016-12-03',
    rating: 4.9,
    experience: 20,
    services: ['Surgery', 'Orthopedics', 'Trauma Care', 'Rehabilitation'],
    workingHours: '9:00 AM - 7:00 PM',
    specialization: 'Orthopedic Surgery'
  }
];

export const Veterinarians = () => {
  const { language } = useSelector(state => state.ui);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterLocation, setFilterLocation] = useState('all');
  const [selectedVet, setSelectedVet] = useState(null);

  const veterinarians = veterinariansData;

  const filteredVets = veterinarians.filter(vet => {
    const matchesSearch = vet.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (vet.clinicName && vet.clinicName.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesLocation = filterLocation === 'all' || vet.location === filterLocation;
    return matchesSearch && matchesLocation;
  });

  const uniqueLocations = [...new Set(veterinarians.map(v => v.location).filter(Boolean))].sort();

  const getTitle = () => {
    if (language === 'uz') return 'Veterinarlar';
    if (language === 'ru') return 'Ветеринары';
    return 'Our Veterinarians';
  };

  const getSubtitle = () => {
    if (language === 'uz') return 'Ishonchli veterinar klinikalar va mutaxassislari bilan aloqa oling';
    if (language === 'ru') return 'Свяжитесь с надежными ветеринарными клиниками';
    return 'Connect with trusted veterinary professionals';
  };

  const getSearchPlaceholder = () => {
    if (language === 'uz') return 'Veterinar qidiring...';
    if (language === 'ru') return 'Поиск ветеринара...';
    return 'Search veterinarians...';
  };

  const getCityLabel = () => {
    if (language === 'uz') return 'Barcha shaharlar';
    if (language === 'ru') return 'Все города';
    return 'All cities';
  };

  const getResultsLabel = (count) => {
    if (language === 'uz') return `${count} natija`;
    if (language === 'ru') return `${count} результатов`;
    return `${count} results`;
  };

  const getRoleLabel = (role) => {
    if (role === 'clinic') {
      if (language === 'uz') return 'Klinika';
      if (language === 'ru') return 'Клиника';
      return 'Clinic';
    }
    if (language === 'uz') return 'Veterinar';
    if (language === 'ru') return 'Ветеринар';
    return 'Veterinarian';
  };

  const getLearnMoreLabel = () => {
    if (language === 'uz') return 'Batafsil';
    if (language === 'ru') return 'Подробнее';
    return 'Learn More';
  };

  const getNoResultsLabel = () => {
    if (language === 'uz') return 'Veterinar topilmadi';
    if (language === 'ru') return 'Ветеринаров не найдено';
    return 'No veterinarians found';
  };

  const getNameLabel = () => {
    if (language === 'uz') return 'Nomi';
    if (language === 'ru') return 'Имя';
    return 'Name';
  };

  const getRoleTextLabel = () => {
    if (language === 'uz') return 'Rol';
    if (language === 'ru') return 'Роль';
    return 'Role';
  };

  const getCityTextLabel = () => {
    if (language === 'uz') return 'Shahar';
    if (language === 'ru') return 'Город';
    return 'City';
  };

  const getPhoneLabel = () => {
    if (language === 'uz') return 'Telefon';
    if (language === 'ru') return 'Телефон';
    return 'Phone';
  };

  const getCallLabel = () => {
    if (language === 'uz') return 'Qo\'ng\'iroq qilish';
    if (language === 'ru') return 'Позвонить';
    return 'Call';
  };

  const getEmailLabel = () => {
    if (language === 'uz') return 'Email yuborish';
    if (language === 'ru') return 'Отправить письмо';
    return 'Email';
  };

  const getExperienceLabel = () => {
    if (language === 'uz') return 'Tajriba:';
    if (language === 'ru') return 'Опыт:';
    return 'Experience:';
  };

  const getServicesLabel = () => {
    if (language === 'uz') return 'Xizmatlar:';
    if (language === 'ru') return 'Услуги:';
    return 'Services:';
  };

  const getHoursLabel = () => {
    if (language === 'uz') return 'Ish vaqti:';
    if (language === 'ru') return 'Часы работы:';
    return 'Working Hours:';
  };

  const getSpecializationLabel = () => {
    if (language === 'uz') return 'Mutaxassislik:';
    if (language === 'ru') return 'Специализация:';
    return 'Specialization:';
  };

  return (
    <Layout>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12 px-4 theme-transition">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4 theme-transition">
              {getTitle()}
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 theme-transition">
              {getSubtitle()}
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 mb-8 theme-transition">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder={getSearchPlaceholder()}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 theme-transition"
                />
              </div>

              <select
                value={filterLocation}
                onChange={(e) => setFilterLocation(e.target.value)}
                className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white theme-transition"
              >
                <option value="all">{getCityLabel()}</option>
                {uniqueLocations.map(location => (
                  <option key={location} value={location}>{location}</option>
                ))}
              </select>

              <div className="flex items-center justify-end">
                <span className="text-sm text-gray-600 dark:text-gray-400 theme-transition">
                  {getResultsLabel(filteredVets.length)}
                </span>
              </div>
            </div>
          </div>

          {filteredVets.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredVets.map((vet) => (
                <div 
                  key={vet.id}
                  onClick={() => setSelectedVet(vet)}
                  className="bg-white dark:bg-gray-800 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden cursor-pointer group theme-transition"
                >
                  <div className="bg-gradient-to-r from-blue-600 to-indigo-600 h-24 relative group-hover:from-blue-700 group-hover:to-indigo-700 transition-all duration-300">
                    <div className="absolute -bottom-6 left-4">
                      <div className="w-20 h-20 bg-white dark:bg-gray-800 rounded-full flex items-center justify-center shadow-lg border-4 border-gray-100 dark:border-gray-700 theme-transition">
                        <Building2 className="w-10 h-10 text-blue-600" />
                      </div>
                    </div>
                  </div>

                  <div className="pt-12 px-6 pb-6">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1 theme-transition">
                      {vet.clinicName || vet.name}
                    </h3>
                    
                    <div className="mb-3">
                      <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                        vet.role === 'clinic' 
                          ? 'bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200' 
                          : 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200'
                      } theme-transition`}>
                        {getRoleLabel(vet.role)}
                      </span>
                    </div>

                    <div className="space-y-3 mb-4">
                      <div className="flex items-start gap-3">
                        <MapPin className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-gray-600 dark:text-gray-300 theme-transition">{vet.location || '-'}</span>
                      </div>

                      <div className="flex items-start gap-3">
                        <Phone className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" />
                        <a href={`tel:${vet.phone}`} className="text-sm text-blue-600 dark:text-blue-400 hover:underline theme-transition">
                          {vet.phone || '-'}
                        </a>
                      </div>

                      <div className="flex items-start gap-3">
                        <Mail className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" />
                        <a href={`mailto:${vet.email}`} className="text-sm text-blue-600 dark:text-blue-400 hover:underline theme-transition">
                          {vet.email || '-'}
                        </a>
                      </div>

                      {vet.licenseNumber && (
                        <div className="flex items-start gap-3">
                          <Award className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-600 dark:text-gray-300 theme-transition">
                            License: {vet.licenseNumber}
                          </span>
                        </div>
                      )}

                      <div className="flex items-start gap-3">
                        <Calendar className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-gray-600 dark:text-gray-300 theme-transition">
                          {new Date(vet.dateRegistered).toLocaleDateString()}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1 mb-4">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className={`w-4 h-4 ${i < Math.floor(vet.rating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300 dark:text-gray-600'}`} />
                      ))}
                      <span className="text-xs text-gray-600 dark:text-gray-400 ml-2 theme-transition">({vet.rating})</span>
                    </div>

                    <button className="w-full bg-blue-600 hover:bg-blue-700 dark:bg-blue-700 dark:hover:bg-blue-800 text-white font-medium py-2 rounded-lg transition duration-300 theme-transition">
                      {getLearnMoreLabel()}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-600 dark:text-gray-400 text-lg theme-transition">
                {getNoResultsLabel()}
              </p>
            </div>
          )}

          {selectedVet && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 theme-transition">
              <div className="bg-white dark:bg-gray-800 rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto theme-transition">
                <div className="sticky top-0 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 p-6 flex justify-between items-center theme-transition">
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white theme-transition">
                    {selectedVet.clinicName || selectedVet.name}
                  </h2>
                  <button
                    onClick={() => setSelectedVet(null)}
                    className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                  >
                    ✕
                  </button>
                </div>

                <div className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 theme-transition">{getNameLabel()}</p>
                      <p className="text-lg font-semibold text-gray-900 dark:text-white theme-transition">{selectedVet.name}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 theme-transition">{getRoleTextLabel()}</p>
                      <p className="text-lg font-semibold text-gray-900 dark:text-white theme-transition">{selectedVet.role}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 theme-transition">{getCityTextLabel()}</p>
                      <p className="text-lg font-semibold text-gray-900 dark:text-white theme-transition">{selectedVet.location}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 theme-transition">{getPhoneLabel()}</p>
                      <p className="text-lg font-semibold text-gray-900 dark:text-white theme-transition">{selectedVet.phone}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
                    <div>
                      <p className="text-sm font-semibold text-gray-700 dark:text-gray-300 theme-transition flex items-center gap-2">
                        <Briefcase className="w-4 h-4" /> {getExperienceLabel()}
                      </p>
                      <p className="text-lg font-bold text-gray-900 dark:text-white theme-transition">{selectedVet.experience} years</p>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-700 dark:text-gray-300 theme-transition flex items-center gap-2">
                        <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" /> Rating
                      </p>
                      <p className="text-lg font-bold text-gray-900 dark:text-white theme-transition">{selectedVet.rating}/5.0</p>
                    </div>
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-gray-700 dark:text-gray-300 theme-transition flex items-center gap-2 mb-2">
                      <Briefcase className="w-4 h-4" /> {getSpecializationLabel()}
                    </p>
                    <p className="text-gray-900 dark:text-white theme-transition">{selectedVet.specialization}</p>
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-gray-700 dark:text-gray-300 theme-transition flex items-center gap-2 mb-2">
                      <Clock className="w-4 h-4" /> {getHoursLabel()}
                    </p>
                    <p className="text-gray-900 dark:text-white theme-transition">{selectedVet.workingHours}</p>
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-gray-700 dark:text-gray-300 theme-transition mb-2">{getServicesLabel()}</p>
                    <div className="flex flex-wrap gap-2">
                      {selectedVet.services.map((service, idx) => (
                        <span key={idx} className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-3 py-1 rounded-full text-sm theme-transition">
                          {service}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                    <a
                      href={`tel:${selectedVet.phone}`}
                      className="flex-1 bg-blue-600 hover:bg-blue-700 dark:bg-blue-700 dark:hover:bg-blue-800 text-white font-medium py-2 rounded-lg text-center transition duration-300 theme-transition"
                    >
                      {getCallLabel()}
                    </a>
                    <a
                      href={`mailto:${selectedVet.email}`}
                      className="flex-1 bg-gray-300 hover:bg-gray-400 dark:bg-gray-600 dark:hover:bg-gray-700 text-gray-900 dark:text-white font-medium py-2 rounded-lg text-center transition duration-300 theme-transition"
                    >
                      {getEmailLabel()}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default Veterinarians;
