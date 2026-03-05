import { useState, useEffect } from 'react'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { FaUsers, FaShoppingCart, FaChartBar, FaEdit, FaTrash, FaLock, FaBox, FaLink } from 'react-icons/fa'
import { Link } from 'react-router-dom'
import { ROUTES } from '../constants'
import toast from 'react-hot-toast'
import { useAuth } from '../context/AuthProvider'

const AdminDashboardPage = () => {
  const { getAllUsers, updateUserRole, deleteUserAccount } = useAuth()
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('users')
  const [selectedUser, setSelectedUser] = useState(null)
  const [showModal, setShowModal] = useState(false)
  const [editRole, setEditRole] = useState('')

  // Fetch users on mount
  useEffect(() => {
   
    fetchUsers()
  }, [])

  const fetchUsers = async () => {
    try {
      setLoading(true)
      const data = await getAllUsers()
      setUsers(data.users || [])
    } catch (error) {
      toast.error('Failed to load users');
      console.log(error)
    } finally {
      setLoading(false)
    }
  }

  const handleRoleChange = async (userId, newRole) => {
    try {
      await updateUserRole(userId, newRole)
      toast.success('User role updated successfully')
      fetchUsers()
      setShowModal(false)
    } catch (error) {
      toast.error('Failed to update role');
      console.log(error)
    }
  }

  const handleDeleteUser = async (userId) => {
    if (!window.confirm('Are you sure you want to delete this user?')) return

    try {
      await deleteUserAccount(userId)
      toast.success('User deleted successfully')
      fetchUsers()
    } catch (error) {
      toast.error('Failed to delete user');
      console.log(error)
    }
  }

  const stats = [
    { label: 'Total Users', value: users.length, icon: FaUsers, color: 'bg-blue-500' },
    { label: 'Admins', value: users.filter(u => u.role === 'admin').length, icon: FaLock, color: 'bg-purple-500' },
    { label: 'Customers', value: users.filter(u => u.role === 'customer').length, icon: FaShoppingCart, color: 'bg-green-500' },
    { label: 'Cakes', value: '24', icon: FaChartBar, color: 'bg-pink-500' },
  ]

  return (
    <>
      <Helmet>
        <title>Admin Dashboard - Solas Cakes</title>
        <meta name="description" content="Admin dashboard for Solas Cakes" />
      </Helmet>

      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12"
          >
            <h1 className="text-4xl font-serif font-bold text-primary-900 mb-2">Admin Dashboard</h1>
            <p className="text-gray-600">Manage users, orders, and products</p>
          </motion.div>

          {/* Stats Grid */}
          <div className="grid md:grid-cols-4 gap-6 mb-12">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-lg shadow-md p-6"
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-gray-600 font-semibold">{stat.label}</h3>
                  <div className={`${stat.color} text-white p-3 rounded-lg`}>
                    <stat.icon className="text-xl" />
                  </div>
                </div>
                <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
              </motion.div>
            ))}
          </div>

          {/* Tabs */}
          <div className="flex gap-4 mb-8 border-b border-gray-200 flex-wrap">
            <button
              onClick={() => setActiveTab('users')}
              className={`px-6 py-3 font-semibold border-b-2 transition-colors ${
                activeTab === 'users'
                  ? 'text-primary-600 border-primary-600'
                  : 'text-gray-600 border-transparent hover:text-gray-900'
              }`}
            >
              <FaUsers className="inline mr-2" /> Users Management
            </button>
            <button
              onClick={() => setActiveTab('products')}
              className={`px-6 py-3 font-semibold border-b-2 transition-colors ${
                activeTab === 'products'
                  ? 'text-primary-600 border-primary-600'
                  : 'text-gray-600 border-transparent hover:text-gray-900'
              }`}
            >
              <FaBox className="inline mr-2" /> Products
            </button>
            <button
              onClick={() => setActiveTab('orders')}
              className={`px-6 py-3 font-semibold border-b-2 transition-colors ${
                activeTab === 'orders'
                  ? 'text-primary-600 border-primary-600'
                  : 'text-gray-600 border-transparent hover:text-gray-900'
              }`}
            >
              <FaShoppingCart className="inline mr-2" /> Orders
            </button>
            <button
              onClick={() => setActiveTab('analytics')}
              className={`px-6 py-3 font-semibold border-b-2 transition-colors ${
                activeTab === 'analytics'
                  ? 'text-primary-600 border-primary-600'
                  : 'text-gray-600 border-transparent hover:text-gray-900'
              }`}
            >
              <FaChartBar className="inline mr-2" /> Analytics
            </button>
          </div>

          {/* Content */}
          <motion.div
            key={activeTab}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-white rounded-lg shadow-lg p-8"
          >
            {/* Users Tab */}
            {activeTab === 'users' && (
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">User Management</h2>

                {loading ? (
                  <div className="text-center py-12">
                    <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b-2 border-gray-200">
                          <th className="text-left py-3 px-4 font-semibold text-gray-900">Name</th>
                          <th className="text-left py-3 px-4 font-semibold text-gray-900">Email</th>
                          <th className="text-left py-3 px-4 font-semibold text-gray-900">Phone</th>
                          <th className="text-left py-3 px-4 font-semibold text-gray-900">Role</th>
                          <th className="text-left py-3 px-4 font-semibold text-gray-900">Joined</th>
                          <th className="text-left py-3 px-4 font-semibold text-gray-900">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {users.map((user) => (
                          <tr key={user._id} className="border-b border-gray-200 hover:bg-gray-50">
                            <td className="py-3 px-4">{user.firstName} {user.lastName}</td>
                            <td className="py-3 px-4">{user.email}</td>
                            <td className="py-3 px-4">{user.phone || '-'}</td>
                            <td className="py-3 px-4">
                              <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                                user.role === 'admin'
                                  ? 'bg-purple-100 text-purple-700'
                                  : 'bg-blue-100 text-blue-700'
                              }`}>
                                {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
                              </span>
                            </td>
                            <td className="py-3 px-4 text-sm text-gray-500">
                              {new Date(user.createdAt).toLocaleDateString()}
                            </td>
                            <td className="py-3 px-4">
                              <button
                                onClick={() => {
                                  setSelectedUser(user)
                                  setEditRole(user.role)
                                  setShowModal(true)
                                }}
                                className="text-blue-600 hover:text-blue-700 mr-3"
                              >
                                <FaEdit />
                              </button>
                              <button
                                onClick={() => handleDeleteUser(user._id)}
                                className="text-red-600 hover:text-red-700"
                              >
                                <FaTrash />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}

            {/* Orders Tab */}
            {activeTab === 'orders' && (
              <div className="text-center py-12">
                <p className="text-gray-600">Orders management coming soon...</p>
              </div>
            )}

            {/* Products Tab */}
            {activeTab === 'products' && (
              <div className="text-center py-12">
                <FaBox className="text-6xl text-primary-600 mx-auto mb-4" />
                <p className="text-gray-600 text-lg mb-6">Manage all your products here</p>
                <Link
                  to={ROUTES.ADMIN_PRODUCTS}
                  className="btn-primary inline-flex items-center gap-2"
                >
                  <FaLink /> Go to Product Management
                </Link>
              </div>
            )}

            {/* Analytics Tab */}
            {activeTab === 'analytics' && (
              <div className="text-center py-12">
                <p className="text-gray-600">Analytics dashboard coming soon...</p>
              </div>
            )}
          </motion.div>
        </div>
      </div>

      {/* Role Change Modal */}
      {showModal && selectedUser && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-lg shadow-lg p-6 max-w-md w-full"
          >
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Change Role</h2>
            <p className="text-gray-600 mb-6">
              Update role for {selectedUser.firstName} {selectedUser.lastName}
            </p>

            <div className="space-y-3 mb-6">
              {['customer', 'admin'].map((role) => (
                <label key={role} className="flex items-center gap-3 p-3 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50">
                  <input
                    type="radio"
                    value={role}
                    checked={editRole === role}
                    onChange={(e) => setEditRole(e.target.value)}
                    className="w-4 h-4"
                  />
                  <span className="font-semibold text-gray-900 capitalize">{role}</span>
                </label>
              ))}
            </div>

            <div className="flex gap-4">
              <button
                onClick={() => setShowModal(false)}
                className="flex-1 btn-secondary"
              >
                Cancel
              </button>
              <button
                onClick={() => handleRoleChange(selectedUser._id, editRole)}
                className="flex-1 btn-primary"
              >
                Update
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </>
  )
}

export default AdminDashboardPage
