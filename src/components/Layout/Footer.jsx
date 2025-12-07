import { useSelector } from 'react-redux';
import { t } from '../../utils/translations';
import { Heart, Mail, Phone, MapPin } from 'lucide-react';

export const Footer = () => {
  const { language } = useSelector(state => state.ui);

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <Heart className="w-8 h-8 text-blue-400" />
              <span className="text-2xl font-bold">PetAdopt</span>
            </div>
            <p className="text-gray-300 mb-4">
              {language === 'uz' 
                ? "Bizning maqsadimiz - har bir uy hayvoni uchun sevgi va g'amxo'rlik to'la uy topishdir."
                : language === 'ru'
                ? "Наша миссия - найти любящий дом для каждого питомца."
                : "Our mission is to find loving homes for every pet in need. Join us in making a difference in their lives."
              }
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">
              {language === 'uz' ? 'Aloqa' : language === 'ru' ? 'Контакты' : 'Contact'}
            </h3>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-blue-400" />
                <span className="text-gray-300">info@petadopt.uz</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-blue-400" />
                <span className="text-gray-300">+998 71 123 45 67</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="w-4 h-4 text-blue-400" />
                <span className="text-gray-300">
                  {language === 'uz' ? "Toshkent, O'zbekiston" : language === 'ru' ? 'Ташкент, Узбекистан' : 'Tashkent, Uzbekistan'}
                </span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">
              {language === 'uz' ? 'Havolalar' : language === 'ru' ? 'Ссылки' : 'Quick Links'}
            </h3>
            <ul className="space-y-2">
              <li><a href="/pets" className="text-gray-300 hover:text-blue-400">{t('pets', language)}</a></li>
              <li><a href="/about" className="text-gray-300 hover:text-blue-400">
                {language === 'uz' ? 'Biz haqimizda' : language === 'ru' ? 'О нас' : 'About Us'}
              </a></li>
              <li><a href="/contact" className="text-gray-300 hover:text-blue-400">
                {language === 'uz' ? 'Aloqa' : language === 'ru' ? 'Контакты' : 'Contact'}
              </a></li>
              <li><a href="/privacy" className="text-gray-300 hover:text-blue-400">
                {language === 'uz' ? 'Maxfiylik siyosati' : language === 'ru' ? 'Политика конфиденциальности' : 'Privacy Policy'}
              </a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col sm:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © 2024 PetAdopt. {language === 'uz' ? 'Barcha huquqlar himoyalangan.' : language === 'ru' ? 'Все права защищены.' : 'All rights reserved.'}
          </p>
          <div className="flex space-x-4 mt-4 sm:mt-0">
            <a href="#" className="text-gray-400 hover:text-blue-400">Facebook</a>
            <a href="#" className="text-gray-400 hover:text-blue-400">Instagram</a>
            <a href="#" className="text-gray-400 hover:text-blue-400">Twitter</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;