import { useNavigate, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { useAuth } from '../../hooks/useAuth';
import { t } from '../../utils/translations';
import { Hop as Home, Heart, ChartBar as BarChart3, Users, PawPrint, FileText, Settings, X } from 'lucide-react';

export const Sidebar = ({ isOpen, onClose, type = 'main' }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { language } = useSelector(state => state.ui);
  const { user, canManagePets, canManageUsers, canManageRequests, canViewDashboard } = useAuth();

  const isActive = (path) => location.pathname === path;

  const mainMenuItems = [
    { 
      path: '/', 
      icon: Home, 
      label: t('home', language),
      show: true
    },
    { 
      path: '/pets', 
      icon: PawPrint, 
      label: t('pets', language),
      show: true
    },
    { 
      path: '/favorites', 
      icon: Heart, 
      label: t('favorites', language),
      show: !!user
    },
  ];

  const adminMenuItems = [
    {
      path: '/admin',
      icon: BarChart3,
      label: t('dashboard', language),
      show: canViewDashboard
    },
    {
      path: '/admin/pets',
      icon: PawPrint,
      label: t('products', language),
      show: canManagePets
    },
    {
      path: '/admin/requests',
      icon: FileText,
      label: t('requests', language),
      show: canManageRequests
    },
    {
      path: '/admin/users',
      icon: Users,
      label: t('users', language),
      show: canManageUsers
    },
    {
      path: '/admin/settings',
      icon: Settings,
      label: 'Settings',
      show: user?.role === 'super_admin'
    },
  ];

  const menuItems = type === 'admin' ? adminMenuItems : mainMenuItems;

  const handleNavigation = (path) => {
    navigate(path);
    onClose();
  };

  return (
    <>
      <div className={`
        fixed inset-y-0 left-0 z-30 w-64 bg-white dark:bg-gray-800 shadow-lg transform transition-transform duration-300 ease-in-out
        lg:translate-x-0 lg:static lg:inset-0
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
            {type === 'admin' ? t('adminPanel', language) : 'Menu'}
          </h2>
          <button
            onClick={onClose}
            className="lg:hidden p-2 rounded-md text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="mt-4 px-4">
          <ul className="space-y-2">
            {menuItems
              .filter(item => item.show)
              .map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.path}>
                    <button
                      onClick={() => handleNavigation(item.path)}
                      className={`
                        w-full flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors
                        ${isActive(item.path)
                          ? 'bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300'
                          : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                        }
                      `}
                    >
                      <Icon className="w-5 h-5 mr-3" />
                      {item.label}
                    </button>
                  </li>
                );
              })}
          </ul>
        </nav>

        {user && (
          <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200 dark:border-gray-700">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                <span className="text-sm font-medium text-blue-700 dark:text-blue-300">
                  {user.name.charAt(0).toUpperCase()}
                </span>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-white">{user.name}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400 capitalize">{user.role.replace('_', ' ')}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default Sidebar;