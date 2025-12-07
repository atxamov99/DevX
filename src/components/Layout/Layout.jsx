import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import Header from './Header';
import Footer from './Footer';
import Sidebar from './Sidebar';
import AdminSidebar from './AdminSidebar';
import NotificationToast from '../UI/NotificationToast';
import OfflineIndicator from '../UI/OfflineIndicator';
import LoadingSpinner from '../UI/LoadingSpinner';

export const Layout = ({ children, showSidebar = false, sidebarType = 'main' }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const { theme, isOffline } = useSelector(state => state.ui);

  useEffect(() => {
   
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col">
    
      {isOffline && <OfflineIndicator />}
  
      {sidebarType === 'main' ? (
        <Header onMenuToggle={toggleSidebar} />
      ) : null}
      
      <div className="flex flex-1">
     
        {showSidebar && sidebarType === 'admin' && (
          <AdminSidebar
            isOpen={isSidebarOpen}
            onClose={() => setIsSidebarOpen(false)}
          />
        )}
        
        {showSidebar && sidebarType === 'main' && (
          <Sidebar
            isOpen={isSidebarOpen}
            onClose={() => setIsSidebarOpen(false)}
            type={sidebarType}
          />
        )}
        
        <main className={`flex-1 ${showSidebar && sidebarType === 'admin' ? 'md:ml-64' : ''} ${showSidebar && sidebarType === 'main' ? 'lg:ml-64' : ''}`}>
          <div className="min-h-full">
            {children}
          </div>
        </main>
        
        {showSidebar && isSidebarOpen && (
          <div
            className="fixed inset-0 bg-black bg-opacity-50 z-20 lg:hidden"
            onClick={() => setIsSidebarOpen(false)}
          />
        )}
      </div>
      
      {!showSidebar && <Footer />}
      
      <NotificationToast />
      
      <LoadingSpinner />
    </div>
  );
};

export default Layout;