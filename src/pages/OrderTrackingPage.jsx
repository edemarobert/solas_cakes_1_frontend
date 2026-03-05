import React, { useState, useEffect } from 'react'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { useParams, useSearchParams } from 'react-router-dom'
import { FaBox, FaTruck, FaCheckCircle, FaClock, FaMapMarkerAlt, FaPhoneAlt } from 'react-icons/fa'
import { useAuth } from '../context/AuthProvider'
import { API_ENDPOINTS } from '../utils/apiEndpoints'
import { getApiErrorMessage, logError, ERROR_MESSAGES } from '../utils/errorMessages'
import { BUSINESS_INFO } from '../constants'
import toast from 'react-hot-toast'

const OrderTrackingPage = () => {
  const { orderId: paramOrderId } = useParams()
  const [searchParams] = useSearchParams()
  const orderNumber = searchParams.get('orderNumber') || paramOrderId
  const { api } = useAuth()
  const [trackingId, setTrackingId] = useState(orderNumber || '')
  const [orderData, setOrderData] = useState(null)
  const [searched, setSearched] = useState(!!orderNumber)
  const [loading, setLoading] = useState(false)

  // Fetch order on mount if orderNumber is in params
  useEffect(() => {
    if (orderNumber) {
      fetchOrder(orderNumber)
    }
  }, [orderNumber])

  const fetchOrder = async (id) => {
    setLoading(true)
    try {
      const response = await api.get(API_ENDPOINTS.ORDERS.TRACK(id))
      setOrderData(response.data.order || response.data)
    } catch (error) {
      const errorMsg = getApiErrorMessage(error, ERROR_MESSAGES.ORDERS.TRACK_FAILED)
      toast.error(errorMsg)
      logError('OrderTrackingPage.fetchOrder', error)
      setOrderData(null)
    } finally {
      setLoading(false)
    }
  }

  const getStatusColor = (status) => {
    const statusLower = String(status).toLowerCase()
    if (statusLower.includes('delivered')) return 'text-green-600'
    if (statusLower.includes('ready') || statusLower.includes('prepared')) return 'text-amber-600'
    if (statusLower.includes('preparing') || statusLower.includes('production')) return 'text-blue-600'
    if (statusLower.includes('pending') || statusLower.includes('confirmed')) return 'text-indigo-600'
    return 'text-gray-600'
  }

  const getStatusBgColor = (status) => {
    const statusLower = String(status).toLowerCase()
    if (statusLower.includes('delivered')) return 'bg-green-100'
    if (statusLower.includes('ready') || statusLower.includes('prepared')) return 'bg-amber-100'
    if (statusLower.includes('preparing') || statusLower.includes('production')) return 'bg-blue-100'
    if (statusLower.includes('pending') || statusLower.includes('confirmed')) return 'bg-indigo-100'
    return 'bg-gray-100'
  }

  const handleSearch = (e) => {
    e.preventDefault()
    if (!trackingId.trim()) {
      toast.error('Please enter an order number')
      return
    }
    setSearched(true)
    fetchOrder(trackingId)
  }

  return (
    <>
      <Helmet>
        <title>Order Tracking - Solas Cakes</title>
        <meta name="description" content="Track your Solas Cakes order in real-time" />
      </Helmet>

      <div className="min-h-screen bg-gradient-warm py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl font-serif font-bold text-primary-900 mb-4">Order Tracking</h1>
            <p className="text-gray-600 text-lg">Track your delicious cake order in real-time</p>
          </motion.div>

          {/* Search Form */}
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            onSubmit={handleSearch}
            className="bg-white rounded-lg shadow-lg p-8 mb-8"
          >
            <label className="block text-gray-900 font-bold mb-4">Enter Your Order Number</label>
            <div className="flex gap-4">
              <input
                type="text"
                placeholder="e.g., ORD-1234567890-ABC123XYZ"
                value={trackingId}
                onChange={(e) => setTrackingId(e.target.value)}
                disabled={loading}
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-600 disabled:bg-gray-100"
              />
              <button type="submit" disabled={loading} className="btn-primary px-8 disabled:opacity-50">
                {loading ? 'Searching...' : 'Track Order'}
              </button>
            </div>
            <p className="text-sm text-gray-500 mt-3">
              Check your confirmation email for your order ID
            </p>
          </motion.form>

          {/* Loading */}
          {loading && searched && (
            <div className="flex justify-center py-12">
              <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-primary-600"></div>
            </div>
          )}

          {/* Order Details */}
          {searched && orderData && !loading && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              {/* Status Card */}
              <div className={`rounded-lg shadow-lg p-8 ${getStatusBgColor(orderData.status)}`}>
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">{orderData.orderNumber || orderData._id}</h2>
                    <p className={`text-lg font-semibold ${getStatusColor(orderData.status)}`}>
                      Status: {orderData.status}
                    </p>
                  </div>
                  <div className="text-5xl">
                    {String(orderData.status).toLowerCase().includes('delivered') && <FaCheckCircle className={getStatusColor(orderData.status)} />}
                    {(String(orderData.status).toLowerCase().includes('ready') || String(orderData.status).toLowerCase().includes('prepared')) && <FaBox className={getStatusColor(orderData.status)} />}
                    {(String(orderData.status).toLowerCase().includes('preparing') || String(orderData.status).toLowerCase().includes('production')) && <FaClock className={getStatusColor(orderData.status)} />}
                    {(String(orderData.status).toLowerCase().includes('pending') || String(orderData.status).toLowerCase().includes('confirmed')) && <FaClock className={getStatusColor(orderData.status)} />}
                  </div>
                </div>
              </div>

              {/* Timeline - Build from status history if available */}
              {orderData.statusHistory && orderData.statusHistory.length > 0 && (
                <div className="bg-white rounded-lg shadow-lg p-8">
                  <h3 className="text-xl font-bold text-gray-900 mb-8">Order Timeline</h3>
                  <div className="space-y-6">
                    {orderData.statusHistory.map((item, index) => (
                      <div key={index} className="flex gap-6">
                        <div className="flex flex-col items-center">
                          <div className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold bg-green-500">
                            ✓
                          </div>
                          {index < orderData.statusHistory.length - 1 && (
                            <div className="w-1 h-12 bg-green-500" />
                          )}
                        </div>
                        <div className="pb-6">
                          <p className="font-bold text-lg text-green-600">
                            {item.status}
                          </p>
                          <p className="text-gray-500 text-sm">
                            {new Date(item.timestamp).toLocaleString()}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Order Summary */}
              <div className="grid md:grid-cols-2 gap-6">
                {/* Items */}
                <div className="bg-white rounded-lg shadow-lg p-8">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Order Items</h3>
                  <div className="space-y-3">
                    {(orderData.items || []).map((item, index) => (
                      <div key={index} className="flex items-center gap-3 pb-3 border-b last:border-b-0">
                        <div className="w-12 h-12 bg-gradient-warm rounded-lg flex items-center justify-center">
                          <FaBox className="text-primary-600" />
                        </div>
                        <div className="flex-1">
                          <p className="font-semibold text-gray-900">
                            {item.name || item} {item.quantity && `(Qty: ${item.quantity})`}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 pt-4 border-t">
                    <p className="text-gray-600 mb-2">Total Amount</p>
                    <p className="text-2xl font-bold text-primary-600">
                      UGX {(orderData.total || orderData.totalAmount || 0).toLocaleString()}
                    </p>
                  </div>
                </div>

                {/* Delivery Info */}
                <div className="bg-white rounded-lg shadow-lg p-8">
                  <h3 className="text-xl font-bold text-gray-900 mb-6">Delivery Information</h3>
                  
                  <div className="space-y-6">
                    {/* Address */}
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <FaMapMarkerAlt className="text-primary-600" />
                        <p className="font-semibold text-gray-900">Delivery Address</p>
                      </div>
                      <p className="text-gray-600 ml-8">{orderData.deliveryAddress || 'N/A'}</p>
                    </div>

                    {/* Delivery Date */}
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <FaTruck className="text-primary-600" />
                        <p className="font-semibold text-gray-900">Delivery Date</p>
                      </div>
                      <p className="text-gray-600 ml-8">
                        {orderData.deliveryDate 
                          ? new Date(orderData.deliveryDate).toLocaleDateString() 
                          : 'To be confirmed'}
                      </p>
                    </div>

                    {/* Customer Info */}
                    {orderData.customerPhone && (
                      <div>
                        <div className="flex items-center gap-3 mb-2">
                          <FaPhoneAlt className="text-primary-600" />
                          <p className="font-semibold text-gray-900">Customer Phone</p>
                        </div>
                        <p className="text-gray-600 ml-8">{orderData.customerPhone}</p>
                      </div>
                    )}

                    {/* Contact Support */}
                    <div className="pt-4 border-t">
                      <p className="text-gray-600 text-sm mb-3">Need help? Contact us:</p>
                      <div className="flex gap-3">
                        <a href={`tel:${BUSINESS_INFO.phone.replace(/\s/g, '')}`} className="flex-1 btn-secondary text-center flex items-center justify-center gap-2">
                          <FaPhoneAlt /> Call
                        </a>
                        <a href={`https://wa.me/${BUSINESS_INFO.phoneRaw}`} target="_blank" rel="noopener noreferrer" className="flex-1 btn-secondary text-center flex items-center justify-center gap-2">
                          WhatsApp
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* No Results */}
          {searched && !orderData && !loading && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-lg shadow-lg p-12 text-center"
            >
              <div className="text-5xl mb-4">🔍</div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Order Not Found</h2>
              <p className="text-gray-600 mb-6">
                The order ID "{orderId}" could not be found in our system. Please double-check and try again.
              </p>
              <button
                onClick={() => { setOrderId(''); setSearched(false) }}
                className="btn-primary"
              >
                Search Again
              </button>
            </motion.div>
          )}

          {/* Help Section */}
          {!searched && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="grid md:grid-cols-3 gap-6 mt-12"
            >
              {[
                {
                  icon: FaBox,
                  title: "Find Your Order ID",
                  description: "Check your confirmation email - it contains your unique order ID (e.g., ORD-001)"
                },
                {
                  icon: FaClock,
                  title: "Real-time Updates",
                  description: "Track every step from production to delivery with live status updates"
                },
                {
                  icon: FaPhoneAlt,
                  title: "Need Help?",
                  description: "Contact our support team via WhatsApp or phone for any order questions"
                }
              ].map((item, index) => (
                <div key={index} className="bg-white rounded-lg shadow-lg p-6 text-center">
                  <item.icon className="text-4xl text-primary-600 mx-auto mb-4" />
                  <h3 className="font-bold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-600 text-sm">{item.description}</p>
                </div>
              ))}
            </motion.div>
          )}
        </div>
      </div>
    </>
  )
}

export default OrderTrackingPage
