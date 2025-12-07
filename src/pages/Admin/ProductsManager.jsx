import { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchProducts, deleteProduct, updateProduct } from '../../store/slices/productsSlice';
import { useAuth } from '../../hooks/useAuth';
import { t } from '../../utils/translations';
import Layout from '../../components/Layout/Layout';
import { Trash2, Edit2, Plus, Search, Filter, X } from 'lucide-react';
import Modal from '../../components/UI/Modal';

export const ProductsManager = () => {
  const dispatch = useDispatch();
  const { language } = useSelector(state => state.ui);
  const { items: products, loading } = useSelector(state => state.products);
  const { canEditProducts } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [editingProduct, setEditingProduct] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    type: 'dog',
    breed: '',
    age: '',
    status: 'available',
    image: '',
    description: '',
  });

  useEffect(() => {
    if (canEditProducts) {
      dispatch(fetchProducts());
    }
  }, [dispatch, canEditProducts]);

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === 'all' || product.type === filterType;
    const matchesStatus = filterStatus === 'all' || product.status === filterStatus;
    return matchesSearch && matchesType && matchesStatus;
  });

  const handleAddProduct = async () => {
    if (!formData.name || !formData.breed) {
      alert('Please fill in required fields');
      return;
    }
    // TODO: Add product creation API call
    setFormData({
      name: '',
      type: 'dog',
      breed: '',
      age: '',
      status: 'available',
      image: '',
      description: '',
    });
    setShowAddModal(false);
  };

  const handleUpdateProduct = async () => {
    if (!editingProduct) return;
    try {
      await dispatch(updateProduct({ id: editingProduct.id, ...editingProduct }));
      setEditingProduct(null);
    } catch (error) {
      alert('Error updating product: ' + error.message);
    }
  };

  const handleDeleteProduct = async (id) => {
    if (!window.confirm('Are you sure you want to delete this product?')) return;
    try {
      await dispatch(deleteProduct(id));
    } catch (error) {
      alert('Error deleting product: ' + error.message);
    }
  };

  if (!canEditProducts) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-red-600 mb-4">Access Denied</h2>
            <p className="text-gray-600 dark:text-gray-300">You don't have permission to manage products.</p>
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
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Products Manager</h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">Manage all pets in the system</p>
            </div>
            <button
              onClick={() => setShowAddModal(true)}
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition"
            >
              <Plus className="w-5 h-5" />
              Add New Pet
            </button>
          </div>

          {/* Filters */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 mb-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search pets..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* Type Filter */}
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white"
              >
                <option value="all">All Types</option>
                <option value="dog">Dogs</option>
                <option value="cat">Cats</option>
                <option value="other">Other</option>
              </select>

              {/* Status Filter */}
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white"
              >
                <option value="all">All Status</option>
                <option value="available">Available</option>
                <option value="adopted">Adopted</option>
                <option value="pending">Pending</option>
              </select>

              {/* Results */}
              <div className="flex items-center justify-end">
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  {filteredProducts.length} products
                </span>
              </div>
            </div>
          </div>

          {/* Products Table */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
            {loading ? (
              <div className="flex items-center justify-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
              </div>
            ) : filteredProducts.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-100 dark:bg-gray-700">
                    <tr>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900 dark:text-white">Pet Name</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900 dark:text-white">Type</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900 dark:text-white">Breed</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900 dark:text-white">Age</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900 dark:text-white">Status</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900 dark:text-white">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                    {filteredProducts.map((product) => (
                      <tr key={product.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                        <td className="px-6 py-4 text-sm text-gray-900 dark:text-white">{product.name}</td>
                        <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-400">{product.type}</td>
                        <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-400">{product.breed}</td>
                        <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-400">{product.age}</td>
                        <td className="px-6 py-4 text-sm">
                          <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                            product.status === 'available' ? 'bg-green-100 text-green-800' :
                            product.status === 'adopted' ? 'bg-blue-100 text-blue-800' :
                            'bg-yellow-100 text-yellow-800'
                          }`}>
                            {product.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm">
                          <div className="flex items-center gap-3">
                            <button
                              onClick={() => setEditingProduct(product)}
                              className="text-blue-600 hover:text-blue-800 transition"
                            >
                              <Edit2 className="w-5 h-5" />
                            </button>
                            <button
                              onClick={() => handleDeleteProduct(product.id)}
                              className="text-red-600 hover:text-red-800 transition"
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
                <p className="text-gray-600 dark:text-gray-400">No products found</p>
              </div>
            )}
          </div>
        </div>

        {/* Add/Edit Product Modal */}
        <Modal isOpen={showAddModal || !!editingProduct} onClose={() => {
          setShowAddModal(false);
          setEditingProduct(null);
        }}>
          <div className="max-w-md w-full">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              {editingProduct ? 'Edit Pet' : 'Add New Pet'}
            </h2>
            <form onSubmit={(e) => {
              e.preventDefault();
              editingProduct ? handleUpdateProduct() : handleAddProduct();
            }}>
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Pet Name"
                  value={editingProduct ? editingProduct.name : formData.name}
                  onChange={(e) => editingProduct ? setEditingProduct({...editingProduct, name: e.target.value}) : setFormData({...formData, name: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white"
                />
                <select
                  value={editingProduct ? editingProduct.type : formData.type}
                  onChange={(e) => editingProduct ? setEditingProduct({...editingProduct, type: e.target.value}) : setFormData({...formData, type: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white"
                >
                  <option value="dog">Dog</option>
                  <option value="cat">Cat</option>
                  <option value="other">Other</option>
                </select>
                <input
                  type="text"
                  placeholder="Breed"
                  value={editingProduct ? editingProduct.breed : formData.breed}
                  onChange={(e) => editingProduct ? setEditingProduct({...editingProduct, breed: e.target.value}) : setFormData({...formData, breed: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white"
                />
                <input
                  type="text"
                  placeholder="Age"
                  value={editingProduct ? editingProduct.age : formData.age}
                  onChange={(e) => editingProduct ? setEditingProduct({...editingProduct, age: e.target.value}) : setFormData({...formData, age: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white"
                />
                <select
                  value={editingProduct ? editingProduct.status : formData.status}
                  onChange={(e) => editingProduct ? setEditingProduct({...editingProduct, status: e.target.value}) : setFormData({...formData, status: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white"
                >
                  <option value="available">Available</option>
                  <option value="adopted">Adopted</option>
                  <option value="pending">Pending</option>
                </select>
                <textarea
                  placeholder="Description"
                  value={editingProduct ? editingProduct.description : formData.description}
                  onChange={(e) => editingProduct ? setEditingProduct({...editingProduct, description: e.target.value}) : setFormData({...formData, description: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white h-24"
                />
              </div>
              <div className="flex gap-3 mt-6">
                <button
                  type="submit"
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition font-medium"
                >
                  {editingProduct ? 'Update' : 'Add'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowAddModal(false);
                    setEditingProduct(null);
                  }}
                  className="flex-1 bg-gray-300 dark:bg-gray-600 hover:bg-gray-400 dark:hover:bg-gray-700 text-gray-900 dark:text-white px-4 py-2 rounded-lg transition font-medium"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </Modal>
      </div>
    </Layout>
  );
};

export default ProductsManager;
