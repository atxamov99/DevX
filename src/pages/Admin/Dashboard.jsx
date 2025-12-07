import { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchProducts } from '../../store/slices/productsSlice';
import { fetchUsers } from '../../store/slices/usersSlice';
import { fetchRequests } from '../../store/slices/requestsSlice';
import { useAuth } from '../../hooks/useAuth';
import { t } from '../../utils/translations';
import Layout from '../../components/Layout/Layout';
import { ChartBar as BarChart3, Users, PawPrint, FileText, TrendingUp, Calendar, Activity, Heart } from 'lucide-react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  PointElement,
  LineElement,
} from 'chart.js';
import { Bar, Pie, Line } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  PointElement,
  LineElement
);

export const Dashboard = () => {
  const dispatch = useDispatch();
  const { language } = useSelector(state => state.ui);
  const { items: products } = useSelector(state => state.products);
  const { items: users } = useSelector(state => state.users);
  const { items: requests } = useSelector(state => state.requests);
  const { canViewDashboard } = useAuth();

  useEffect(() => {
    if (canViewDashboard) {
      dispatch(fetchProducts());
      dispatch(fetchUsers());
      dispatch(fetchRequests());
    }
  }, [dispatch, canViewDashboard]);

  // Calculate statistics
  const stats = {
    totalPets: products.length,
    availablePets: products.filter(p => p.status === 'available').length,
    adoptedPets: products.filter(p => p.status === 'adopted').length,
    pendingPets: products.filter(p => p.status === 'pending').length,
    totalUsers: users.filter(u => u.role === 'user').length,
    adminUsers: users.filter(u => u.role !== 'user').length,
    pendingRequests: requests.filter(r => r.status === 'pending').length,
    approvedRequests: requests.filter(r => r.status === 'approved').length,
    rejectedRequests: requests.filter(r => r.status === 'rejected').length,
    totalRequests: requests.length,
  };

  // Pet types distribution
  const petTypeData = {
    labels: ['Dogs', 'Cats', 'Others'],
    datasets: [
      {
        data: [
          products.filter(p => p.type === 'dog').length,
          products.filter(p => p.type === 'cat').length,
          products.filter(p => p.type !== 'dog' && p.type !== 'cat').length,
        ],
        backgroundColor: ['#3B82F6', '#10B981', '#F59E0B'],
        borderWidth: 0,
      },
    ],
  };

  // Monthly adoption trends (mock data)
  const monthlyData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        label: 'Adoptions',
        data: [12, 19, 15, 25, 22, 18],
        backgroundColor: '#3B82F6',
        borderColor: '#3B82F6',
        borderWidth: 1,
      },
      {
        label: 'New Pets',
        data: [8, 15, 12, 18, 16, 14],
        backgroundColor: '#10B981',
        borderColor: '#10B981',
        borderWidth: 1,
      },
    ],
  };

  // Request status distribution
  const requestStatusData = {
    labels: ['Pending', 'Approved', 'Rejected'],
    datasets: [
      {
        data: [stats.pendingRequests, stats.approvedRequests, stats.rejectedRequests],
        backgroundColor: ['#F59E0B', '#10B981', '#EF4444'],
        borderWidth: 0,
      },
    ],
  };

  const statCards = [
    {
      title: t('totalPets', language),
      value: stats.totalPets,
      change: '+12%',
      changeType: 'positive',
      icon: PawPrint,
      color: 'blue',
      description: `${stats.availablePets} available, ${stats.adoptedPets} adopted`,
    },
    {
      title: t('totalUsers', language),
      value: stats.totalUsers,
      change: '+8%',
      changeType: 'positive',
      icon: Users,
      color: 'green',
      description: `${stats.adminUsers} staff members`,
    },
    {
      title: t('pendingRequests', language),
      value: stats.pendingRequests,
      change: '-5%',
      changeType: 'negative',
      icon: FileText,
      color: 'yellow',
      description: `${stats.totalRequests} total requests`,
    },
    {
      title: 'Adoption Rate',
      value: `${Math.round((stats.adoptedPets / stats.totalPets) * 100)}%`,
      change: '+3%',
      changeType: 'positive',
      icon: Heart,
      color: 'purple',
      description: 'This month',
    },
  ];

  if (!canViewDashboard) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-red-600 mb-4">Access Denied</h2>
            <p className="text-gray-600 dark:text-gray-300">You don't have permission to view this page.</p>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout showSidebar sidebarType="admin">
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              {t('dashboard', language)}
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Welcome back! Here's an overview of your pet adoption platform.
            </p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {statCards.map((stat, index) => {
              const Icon = stat.icon;
              const colorClasses = {
                blue: 'bg-blue-500',
                green: 'bg-green-500',
                yellow: 'bg-yellow-500',
                purple: 'bg-purple-500',
              };

              return (
                <div key={index} className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
                  <div className="flex items-center">
                    <div className={`p-3 rounded-full ${colorClasses[stat.color]} text-white`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <div className="ml-4 flex-1">
                      <p className="text-sm text-gray-600 dark:text-gray-400">{stat.title}</p>
                      <p className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
                    </div>
                  </div>
                  <div className="mt-4 flex items-center justify-between">
                    <p className="text-xs text-gray-500 dark:text-gray-400">{stat.description}</p>
                    <span className={`text-xs font-medium ${
                      stat.changeType === 'positive' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {stat.change}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            {/* Pet Types Distribution */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Pet Types Distribution
              </h3>
              <div className="h-64">
                <Pie 
                  data={petTypeData} 
                  options={{
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                      legend: {
                        position: 'bottom',
                      },
                    },
                  }}
                />
              </div>
            </div>

            {/* Request Status */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Request Status
              </h3>
              <div className="h-64">
                <Pie 
                  data={requestStatusData} 
                  options={{
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                      legend: {
                        position: 'bottom',
                      },
                    },
                  }}
                />
              </div>
            </div>

            {/* Activity Overview */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Recent Activity
              </h3>
              <div className="space-y-4">
                <div className="flex items-center text-sm">
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                  <span className="text-gray-600 dark:text-gray-300">
                    5 new adoption requests today
                  </span>
                </div>
                <div className="flex items-center text-sm">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                  <span className="text-gray-600 dark:text-gray-300">
                    3 pets adopted this week
                  </span>
                </div>
                <div className="flex items-center text-sm">
                  <div className="w-2 h-2 bg-yellow-500 rounded-full mr-3"></div>
                  <span className="text-gray-600 dark:text-gray-300">
                    8 new pets added
                  </span>
                </div>
                <div className="flex items-center text-sm">
                  <div className="w-2 h-2 bg-purple-500 rounded-full mr-3"></div>
                  <span className="text-gray-600 dark:text-gray-300">
                    12 new users registered
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Monthly Trends */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Monthly Trends
            </h3>
            <div className="h-80">
              <Bar 
                data={monthlyData} 
                options={{
                  responsive: true,
                  maintainAspectRatio: false,
                  scales: {
                    y: {
                      beginAtZero: true,
                    },
                  },
                  plugins: {
                    legend: {
                      position: 'top',
                    },
                  },
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Dashboard;