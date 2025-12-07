import { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchRequests, updateRequestStatus, deleteRequest } from '../../store/slices/requestsSlice';
import { useAuth } from '../../hooks/useAuth';
import { t } from '../../utils/translations';
import Layout from '../../components/Layout/Layout';
import { Trash2, Check, X as XIcon, Search } from 'lucide-react';

export const RequestsManager = () => {
  const dispatch = useDispatch();
  const { language } = useSelector(state => state.ui);
  const { items: requests, loading } = useSelector(state => state.requests);
  const { canManageRequests } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  useEffect(() => {
    if (canManageRequests) {
      dispatch(fetchRequests());
    }
  }, [dispatch, canManageRequests]);

  const filteredRequests = requests.filter(request => {
    const matchesSearch = 
      request.userId?.toString().includes(searchTerm.toLowerCase()) ||
      request.petName?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || request.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const handleApproveRequest = async (id) => {
    try {
      await dispatch(updateRequestStatus({ id, status: 'approved' }));
    } catch (error) {
      alert('Error approving request: ' + error.message);
    }
  };

  const handleRejectRequest = async (id) => {
    try {
      await dispatch(updateRequestStatus({ id, status: 'rejected' }));
    } catch (error) {
      alert('Error rejecting request: ' + error.message);
    }
  };

  const handleDeleteRequest = async (id) => {
    if (!window.confirm('Are you sure you want to delete this request?')) return;
    try {
      await dispatch(deleteRequest(id));
    } catch (error) {
      alert('Error deleting request: ' + error.message);
    }
  };

  if (!canManageRequests) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-red-600 mb-4">Access Denied</h2>
            <p className="text-gray-600 dark:text-gray-300">You don't have permission to manage requests.</p>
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
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Adoption Requests</h1>
            <p className="text-gray-600 dark:text-gray-400 mt-2">Manage adoption requests from users</p>
          </div>

          {/* Filters */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 mb-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search requests..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* Status Filter */}
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white"
              >
                <option value="all">All Status</option>
                <option value="pending">Pending</option>
                <option value="approved">Approved</option>
                <option value="rejected">Rejected</option>
              </select>

              {/* Results */}
              <div className="flex items-center justify-end">
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  {filteredRequests.length} requests
                </span>
              </div>
            </div>
          </div>

          {/* Requests Table */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
            {loading ? (
              <div className="flex items-center justify-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
              </div>
            ) : filteredRequests.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-100 dark:bg-gray-700">
                    <tr>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900 dark:text-white">ID</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900 dark:text-white">Pet Name</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900 dark:text-white">User ID</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900 dark:text-white">Status</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900 dark:text-white">Date</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900 dark:text-white">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                    {filteredRequests.map((request) => (
                      <tr key={request.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                        <td className="px-6 py-4 text-sm text-gray-900 dark:text-white">{request.id}</td>
                        <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-400">{request.petName || '-'}</td>
                        <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-400">{request.userId}</td>
                        <td className="px-6 py-4 text-sm">
                          <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                            request.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                            request.status === 'approved' ? 'bg-green-100 text-green-800' :
                            'bg-red-100 text-red-800'
                          }`}>
                            {request.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-400">
                          {new Date(request.createdAt).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4 text-sm">
                          <div className="flex items-center gap-2">
                            {request.status === 'pending' && (
                              <>
                                <button
                                  onClick={() => handleApproveRequest(request.id)}
                                  className="p-2 bg-green-100 hover:bg-green-200 text-green-700 rounded transition"
                                  title="Approve"
                                >
                                  <Check className="w-5 h-5" />
                                </button>
                                <button
                                  onClick={() => handleRejectRequest(request.id)}
                                  className="p-2 bg-red-100 hover:bg-red-200 text-red-700 rounded transition"
                                  title="Reject"
                                >
                                  <XIcon className="w-5 h-5" />
                                </button>
                              </>
                            )}
                            <button
                              onClick={() => handleDeleteRequest(request.id)}
                              className="p-2 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 rounded transition"
                              title="Delete"
                            >
                              <Trash2 className="w-5 h-5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="flex items-center justify-center h-64">
                <p className="text-gray-600 dark:text-gray-400">No requests found</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default RequestsManager;
