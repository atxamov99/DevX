import { useDispatch, useSelector } from 'react-redux';
import { addNotification, markNotificationAsRead } from '../store/slices/uiSlice';

export const useNotifications = () => {
  const dispatch = useDispatch();
  const notifications = useSelector(state => state.ui.notifications);

  const notify = (message, type = 'info', duration = 5000) => {
    const notification = {
      message,
      type,
      duration,
    };
    dispatch(addNotification(notification));

    if (duration > 0) {
      setTimeout(() => {
        markAsRead(notification.id);
      }, duration);
    }
  };

  const markAsRead = (id) => {
    dispatch(markNotificationAsRead(id));
  };

  const notifySuccess = (message) => notify(message, 'success');
  const notifyError = (message) => notify(message, 'error');
  const notifyWarning = (message) => notify(message, 'warning');
  const notifyInfo = (message) => notify(message, 'info');

  return {
    notifications,
    notify,
    markAsRead,
    notifySuccess,
    notifyError,
    notifyWarning,
    notifyInfo,
  };
};

export default useNotifications;