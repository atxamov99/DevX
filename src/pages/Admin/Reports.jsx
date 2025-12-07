import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchProducts } from '../../store/slices/productsSlice';
import { fetchUsers } from '../../store/slices/usersSlice';
import { fetchRequests } from '../../store/slices/requestsSlice';
import { useAuth } from '../../hooks/useAuth';
import { t } from '../../utils/translations';
import Layout from '../../components/Layout/Layout';
import { Download, TrendingUp, Users, PawPrint, FileText } from 'lucide-react';
import { Line, Bar } from 'react-chartjs-2';

export const Reports = () => {
  const dispatch = useDispatch();
  const { language } = useSelector(state => state.ui);
  const { items: products } = useSelector(state => state.products);
  const { items: users } = useSelector(state => state.users);
  const { items: requests } = useSelector(state => state.requests);
  const { canViewReports } = useAuth();

  useEffect(() => {
    if (canViewReports) {
      dispatch(fetchProducts());
      dispatch(fetchUsers());
      dispatch(fetchRequests());
    }
  }, [dispatch, canViewReports]);

  const adoptionTrends = {
    labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
    datasets: [
      {
        label: 'Adoption Requests',
        data: [12, 19, 15, 25],
        borderColor: '#3B82F6',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        tension: 0.4,
      },
      {
        label: 'Approved',
        data: [8, 12, 10, 18],
        borderColor: '#10B981',
        backgroundColor: 'rgba(16, 185, 129, 0.1)',
        tension: 0.4,
      },
    ],
  };

  // User engagement stats
  const userEngagement = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
      {
        label: 'Active Users',
        data: [45, 52, 48, 61, 55, 67, 54],
        backgroundColor: '#3B82F6',
      },
      {
        label: 'New Users',
        data: [12, 15, 11, 18, 14, 20, 16],
        backgroundColor: '#10B981',
      },
    ],
  };

  // Calculate detailed stats
  const stats = {
    totalAdoptions: products.filter(p => p.status === 'adopted').length,
    adoptionRate: Math.round((products.filter(p => p.status === 'adopted').length / products.length) * 100),
    totalRequests: requests.length,
    approvalRate: Math.round((requests.filter(r => r.status === 'approved').length / requests.length) * 100),
    activeUsers: users.filter(u => u.role === 'user').length,
    averageResponseTime: '2.4 days',
  };

  const handleDownloadReport = () => {
    const reportData = {
      generated: new Date().toISOString(),
      summary: stats,
      products: products,
      users: users,
      requests: requests,
    };
    
    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(reportData, null, 2)));
    element.setAttribute('download', `report-${new Date().toISOString().split('T')[0]}.json`);
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  if (!canViewReports) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-red-600 mb-4">Access Denied</h2>
            <p className="text-gray-600 dark:text-gray-300">You don't have permission to view reports.</p>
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
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Reports & Analytics</h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">Comprehensive data analytics for your platform</p>
            </div>
            <button
              onClick={handleDownloadReport}
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition"
            >
              <Download className="w-5 h-5" />
              Download Report
            </button>
          </div>

          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">Total Adoptions</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.totalAdoptions}</p>
                </div>
                <PawPrint className="w-8 h-8 text-blue-500" />
              </div>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">Adoption Rate</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.adoptionRate}%</p>
                </div>
                <TrendingUp className="w-8 h-8 text-green-500" />
              </div>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">Total Requests</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.totalRequests}</p>
                </div>
                <FileText className="w-8 h-8 text-yellow-500" />
              </div>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">Approval Rate</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.approvalRate}%</p>
                </div>
                <TrendingUp className="w-8 h-8 text-green-500" />
              </div>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">Active Users</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.activeUsers}</p>
                </div>
                <Users className="w-8 h-8 text-purple-500" />
              </div>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">Avg Response</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.averageResponseTime}</p>
                </div>
                <TrendingUp className="w-8 h-8 text-orange-500" />
              </div>
            </div>
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            {/* Adoption Trends */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Adoption Trends
              </h3>
              <div className="h-80">
                <Line 
                  data={adoptionTrends} 
                  options={{
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                      legend: {
                        position: 'top',
                      },
                    },
                    scales: {
                      y: {
                        beginAtZero: true,
                      },
                    },
                  }}
                />
              </div>
            </div>

            {/* User Engagement */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                User Engagement
              </h3>
              <div className="h-80">
                <Bar 
                  data={userEngagement} 
                  options={{
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                      legend: {
                        position: 'top',
                      },
                    },
                    scales: {
                      y: {
                        beginAtZero: true,
                      },
                    },
                  }}
                />
              </div>
            </div>
          </div>

          {/* Detailed Report */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">
              Detailed Summary
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h4 className="font-medium text-gray-900 dark:text-white mb-4">Pet Information</h4>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Total Pets:</span>
                    <span className="font-semibold text-gray-900 dark:text-white">{products.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Available:</span>
                    <span className="font-semibold text-gray-900 dark:text-white">{products.filter(p => p.status === 'available').length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Adopted:</span>
                    <span className="font-semibold text-gray-900 dark:text-white">{products.filter(p => p.status === 'adopted').length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Pending:</span>
                    <span className="font-semibold text-gray-900 dark:text-white">{products.filter(p => p.status === 'pending').length}</span>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-medium text-gray-900 dark:text-white mb-4">Request Statistics</h4>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Total Requests:</span>
                    <span className="font-semibold text-gray-900 dark:text-white">{requests.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Pending:</span>
                    <span className="font-semibold text-gray-900 dark:text-white">{requests.filter(r => r.status === 'pending').length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Approved:</span>
                    <span className="font-semibold text-gray-900 dark:text-white">{requests.filter(r => r.status === 'approved').length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Rejected:</span>
                    <span className="font-semibold text-gray-900 dark:text-white">{requests.filter(r => r.status === 'rejected').length}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Reports;
