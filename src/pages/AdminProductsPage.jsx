import { useState, useEffect, useCallback } from 'react'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { FaPlus, FaEdit, FaTrash, FaSearch } from 'react-icons/fa'
import { useAuth } from '../context/AuthProvider'
import { API_ENDPOINTS } from '../utils/apiEndpoints'
import { getApiErrorMessage, logError, ERROR_MESSAGES } from '../utils/errorMessages'
import toast from 'react-hot-toast'
import ProductForm from '../components/ProductForm'

const AdminProductsPage = () => {
  const { api } = useAuth()
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [editingProduct, setEditingProduct] = useState(null)

  // Fetch products callback
  const fetchProducts = useCallback(async () => {
    try {
      setLoading(true)
      const res = await api.get(API_ENDPOINTS.CAKES.LIST + '?limit=100')
      setProducts(res.data.cakes || [])
    } catch (error) {
      const errorMsg = getApiErrorMessage(error, ERROR_MESSAGES.PRODUCTS.FETCH_FAILED)
      toast.error(errorMsg)
      logError('AdminProductsPage.fetchProducts', error)
    } finally {
      setLoading(false)
    }
  }, [api])

  useEffect(() => {
    fetchProducts()
  }, [fetchProducts])

  const handleAddProduct = async (formData) => {
    try {
      await api.post(API_ENDPOINTS.CAKES.CREATE, formData)
      toast.success('Product added successfully')
      setShowForm(false)
      fetchProducts()
    } catch (error) {
      const errorMsg = getApiErrorMessage(error, ERROR_MESSAGES.PRODUCTS.ADD_FAILED)
      toast.error(errorMsg)
      logError('AdminProductsPage.handleAddProduct', error)
    }
  }

  const handleUpdateProduct = async (productId, formData) => {
    try {
      await api.put(API_ENDPOINTS.CAKES.UPDATE(productId), formData)
      toast.success('Product updated successfully')
      setEditingProduct(null)
      setShowForm(false)
      fetchProducts()
    } catch (error) {
      const errorMsg = getApiErrorMessage(error, ERROR_MESSAGES.PRODUCTS.UPDATE_FAILED)
      toast.error(errorMsg)
      logError('AdminProductsPage.handleUpdateProduct', error)
    }
  }

  const handleDeleteProduct = async (productId) => {
    if (!window.confirm('Are you sure you want to delete this product?')) return

    try {
      await api.delete(API_ENDPOINTS.CAKES.DELETE(productId))
      toast.success('Product deleted successfully')
      fetchProducts()
    } catch (error) {
      const errorMsg = getApiErrorMessage(error, ERROR_MESSAGES.PRODUCTS.DELETE_FAILED)
      toast.error(errorMsg)
      logError('AdminProductsPage.handleDeleteProduct', error)
    }
  }

  const filteredProducts = products.filter(
    (product) =>
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.category.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <>
      <Helmet>
        <title>Product Management - Admin | Solas Cakes</title>
        <meta name="description" content="Admin product management" />
      </Helmet>

      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-4xl font-serif font-bold text-primary-900 mb-2">Product Management</h1>
                <p className="text-gray-600">Add, update, and delete products</p>
              </div>
              {!showForm && !editingProduct && (
                <button
                  onClick={() => {
                    setEditingProduct(null)
                    setShowForm(true)
                  }}
                  className="btn-primary flex items-center gap-2"
                >
                  <FaPlus /> Add Product
                </button>
              )}
            </div>
          </motion.div>

          {/* Form Section */}
          {showForm && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-lg shadow-lg p-8 mb-8"
            >
              <ProductForm
                product={editingProduct}
                onSubmit={editingProduct ? (data) => handleUpdateProduct(editingProduct._id, data) : handleAddProduct}
                onCancel={() => {
                  setShowForm(false)
                  setEditingProduct(null)
                }}
              />
            </motion.div>
          )}

          {/* Search Bar */}
          {!showForm && !editingProduct && (
            <div className="mb-8">
              <div className="relative">
                <FaSearch className="absolute left-4 top-3.5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search products by name or category..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>
            </div>
          )}

          {/* Products Table */}
          {!showForm && !editingProduct && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-white rounded-lg shadow-lg overflow-hidden"
            >
              {loading ? (
                <div className="text-center py-12">
                  <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
                </div>
              ) : filteredProducts.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-100 border-b-2 border-gray-200">
                      <tr>
                        <th className="text-left py-4 px-6 font-semibold text-gray-900">Product Name</th>
                        <th className="text-left py-4 px-6 font-semibold text-gray-900">Category</th>
                        <th className="text-left py-4 px-6 font-semibold text-gray-900">Price (UGX)</th>
                        <th className="text-left py-4 px-6 font-semibold text-gray-900">Featured</th>
                        <th className="text-left py-4 px-6 font-semibold text-gray-900">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredProducts.map((product, index) => (
                        <motion.tr
                          key={product._id}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: index * 0.05 }}
                          className="border-b border-gray-200 hover:bg-gray-50 transition-colors"
                        >
                          <td className="py-4 px-6">
                            <div>
                              <p className="font-semibold text-gray-900">{product.name}</p>
                              <p className="text-sm text-gray-500 truncate max-w-md">{product.description?.substring(0, 50)}...</p>
                            </div>
                          </td>
                          <td className="py-4 px-6">
                            <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold">
                              {product.category}
                            </span>
                          </td>
                          <td className="py-4 px-6 font-semibold text-gray-900">
                            {product.basePrice?.toLocaleString() || 'N/A'}
                          </td>
                          <td className="py-4 px-6">
                            <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                              product.featured
                                ? 'bg-green-100 text-green-700'
                                : 'bg-gray-100 text-gray-700'
                            }`}>
                              {product.featured ? 'Yes' : 'No'}
                            </span>
                          </td>
                          <td className="py-4 px-6">
                            <div className="flex gap-3">
                              <button
                                onClick={() => {
                                  setEditingProduct(product)
                                  setShowForm(true)
                                }}
                                className="text-blue-600 hover:text-blue-700 p-2 hover:bg-blue-50 rounded transition-colors"
                                title="Edit product"
                              >
                                <FaEdit />
                              </button>
                              <button
                                onClick={() => handleDeleteProduct(product._id)}
                                className="text-red-600 hover:text-red-700 p-2 hover:bg-red-50 rounded transition-colors"
                                title="Delete product"
                              >
                                <FaTrash />
                              </button>
                            </div>
                          </td>
                        </motion.tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="text-center py-12">
                  <p className="text-gray-600 text-lg">
                    {searchTerm ? 'No products found matching your search.' : 'No products yet. Create your first product!'}
                  </p>
                  {!searchTerm && (
                    <button
                      onClick={() => {
                        setEditingProduct(null)
                        setShowForm(true)
                      }}
                      className="btn-primary mt-6 inline-flex items-center gap-2"
                    >
                      <FaPlus /> Add First Product
                    </button>
                  )}
                </div>
              )}
            </motion.div>
          )}
        </div>
      </div>
    </>
  )
}

export default AdminProductsPage
