import { useNavigate, useLocation } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../../store/slices/authSlice';
import { setTheme } from '../../store/slices/uiSlice';
import {
    LayoutDashboard,
    PawPrint,
    Users,
    FileText,
    BarChart3,
    LogOut,
    Menu,
    X,
    Sun,
    Moon
} from 'lucide-react';
import { useState } from 'react';

export const AdminSidebar = ({ isOpen = true, onClose }) => {
    const navigate = useNavigate();
    const location = useLocation();
    const dispatch = useDispatch();
    const [isExpanded, setIsExpanded] = useState(isOpen);
    const { theme, user } = useSelector(state => ({
        theme: state.ui.theme,
        user: state.auth.user,
    }));

    const menuItems = [
        {
            icon: LayoutDashboard,
            label: 'Dashboard',
            path: '/admin/dashboard',
        },
        {
            icon: PawPrint,
            label: 'Products',
            path: '/admin/products',
        },
        {
            icon: Users,
            label: 'Users',
            path: '/admin/users',
        },
        {
            icon: FileText,
            label: 'Requests',
            path: '/admin/requests',
        },
        {
            icon: BarChart3,
            label: 'Reports',
            path: '/admin/reports',
        },
    ];

    const handleLogout = () => {
        if (window.confirm('Are you sure you want to logout?')) {
            dispatch(logout());
            navigate('/login');
        }
    };

    const toggleTheme = () => {
        const newTheme = theme === 'dark' ? 'light' : 'dark';
        dispatch(setTheme(newTheme));
        localStorage.setItem('theme', newTheme);
    };

    const isActive = (path) => location.pathname === path;

    return (
        <>
      
            <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="md:hidden fixed top-4 left-4 z-50 p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
            >
                {isExpanded ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>

            <div
                className={`fixed left-0 top-0 h-full w-64 bg-gray-900 dark:bg-gray-800 text-white shadow-lg transition-transform duration-300 flex flex-col ${isExpanded ? 'translate-x-0' : '-translate-x-full'
                    } md:translate-x-0 md:relative z-40`}
            >

                <div className="p-6 border-b border-gray-700">
                    <h1 className="text-2xl font-bold text-white">Admin Panel</h1>
                    <p className="text-sm text-gray-400 mt-1">Pet Adoption Platform</p>
                </div>

                <nav className="mt-8 px-4 flex-1">
                    {menuItems.map((item) => {
                        const Icon = item.icon;
                        const active = isActive(item.path);
                        return (
                            <button
                                key={item.path}
                                onClick={() => {
                                    navigate(item.path);
                                    if (window.innerWidth < 768) {
                                        setIsExpanded(false);
                                    }
                                }}
                                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg mb-2 transition ${active
                                        ? 'bg-blue-600 text-white'
                                        : 'text-gray-300 hover:bg-gray-700'
                                    }`}
                            >
                                <Icon className="w-5 h-5" />
                                <span className="font-medium">{item.label}</span>
                            </button>
                        );
                    })}
                </nav>

                <div className="border-t border-gray-700 p-4 space-y-2 mt-auto">
     
                    {user && (
                        <div className="px-4 py-3 bg-gray-800 rounded-lg mb-2">
                            <p className="text-sm font-medium text-white truncate">{user.name}</p>
                            <p className="text-xs text-gray-400 uppercase tracking-wide">{user.role}</p>
                        </div>
                    )}

                    <button
                        onClick={toggleTheme}
                        className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-gray-300 hover:bg-gray-700 transition font-medium"
                    >
                        {theme === 'dark' ? (
                            <>
                                <Sun className="w-5 h-5" />
                                <span>Light Mode</span>
                            </>
                        ) : (
                            <>
                                <Moon className="w-5 h-5" />
                                <span>Dark Mode</span>
                            </>
                        )}
                    </button>

                    <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-gray-300 hover:bg-red-600 hover:text-white transition font-medium"
                    >
                        <LogOut className="w-5 h-5" />
                        <span>Logout</span>
                    </button>
                </div>
            </div>

            {isExpanded && (
                <div
                    onClick={() => setIsExpanded(false)}
                    className="md:hidden fixed inset-0 bg-black bg-opacity-50 z-30"
                />
            )}
        </>
    );
};

export default AdminSidebar;
