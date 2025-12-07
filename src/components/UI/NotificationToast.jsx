import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { markNotificationAsRead } from '../../store/slices/uiSlice';
import { CircleCheck as CheckCircle, Circle as XCircle, CircleAlert as AlertCircle, Info, X } from 'lucide-react';

export const NotificationToast = () => {
  const dispatch = useDispatch();
  const notifications = useSelector(state => state.ui.notifications);
  
  const activeNotifications = notifications
    .filter(n => !n.read)
    .slice(0, 3); // Show max 3 notifications

  const getIcon = (type) => {
    switch (type) {
      case 'success': return CheckCircle;
      case 'error': return XCircle;
      case 'warning': return AlertCircle;
      default: return Info;
    }
  };

  const getColorClasses = (type) => {
    switch (type) {
      case 'success': return 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800 text-green-800 dark:text-green-300';
      case 'error': return 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800 text-red-800 dark:text-red-300';
      case 'warning': return 'bg-yellow-50 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-800 text-yellow-800 dark:text-yellow-300';
      default: return 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800 text-blue-800 dark:text-blue-300';
    }
  };

  const handleDismiss = (id) => {
    dispatch(markNotificationAsRead(id));
  };

  useEffect(() => {
    // Auto-dismiss notifications after their duration
    activeNotifications.forEach(notification => {
      if (notification.duration > 0) {
        setTimeout(() => {
          handleDismiss(notification.id);
        }, notification.duration);
      }
    });
  }, [activeNotifications]);

  if (activeNotifications.length === 0) return null;

  return (
    <div className="fixed top-4 right-4 z-50 space-y-2">
      {activeNotifications.map((notification) => {
        const Icon = getIcon(notification.type);
        const colorClasses = getColorClasses(notification.type);

        return (
          <div
            key={notification.id}
            className={`
              max-w-sm w-full border rounded-lg p-4 shadow-lg transform transition-all duration-300 ease-in-out
              ${colorClasses}
              animate-slide-in-right
            `}
          >
            <div className="flex items-start">
              <Icon className="w-5 h-5 mr-3 mt-0.5 flex-shrink-0" />
              <div className="flex-1">
                <p className="text-sm font-medium">{notification.message}</p>
                {notification.description && (
                  <p className="text-sm mt-1 opacity-80">{notification.description}</p>
                )}
              </div>
              <button
                onClick={() => handleDismiss(notification.id)}
                className="ml-2 p-1 hover:bg-white dark:hover:bg-black hover:bg-opacity-20 rounded"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default NotificationToast;