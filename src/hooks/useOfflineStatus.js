import { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { setOfflineStatus } from '../store/slices/uiSlice';

export const useOfflineStatus = () => {
  const [isOffline, setIsOffline] = useState(!navigator.onLine);
  const dispatch = useDispatch();

  useEffect(() => {
    const handleOnline = () => {
      setIsOffline(false);
      dispatch(setOfflineStatus(false));
    };

    const handleOffline = () => {
      setIsOffline(true);
      dispatch(setOfflineStatus(true));
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, [dispatch]);

  return isOffline;
};

export default useOfflineStatus;