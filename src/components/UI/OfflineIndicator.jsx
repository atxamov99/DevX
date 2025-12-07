import { useSelector } from 'react-redux';
import { t } from '../../utils/translations';
import { WifiOff } from 'lucide-react';

export const OfflineIndicator = () => {
  const { language } = useSelector(state => state.ui);

  return (
    <div className="bg-yellow-600 dark:bg-yellow-700 text-white px-4 py-2 text-sm flex items-center justify-center space-x-2 shadow-md">
      <WifiOff className="w-4 h-4" />
      <span>
        {language === 'uz' 
          ? "Internet aloqasi yo'q - oflayn rejimda ishlayapti"
          : language === 'ru'
          ? 'Нет подключения к интернету - работает в офлайн режиме'
          : 'No internet connection - working in offline mode'
        }
      </span>
    </div>
  );
};

export default OfflineIndicator;