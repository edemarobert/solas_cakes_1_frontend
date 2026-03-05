import React, { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { FaCreditCard, FaTruck, FaPhone, FaMapMarkerAlt } from 'react-icons/fa'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../hooks/useCart'
import { useAuth } from '../context/AuthProvider'
import { API_ENDPOINTS } from '../utils/apiEndpoints'
import { getApiErrorMessage, logError, ERROR_MESSAGES } from '../utils/errorMessages'
import toast from 'react-hot-toast'
import { ROUTES, PRICING, BUSINESS_INFO } from '../constants'
import { 
  generateTransactionRef, 
  normalizePhoneNumber, 
  isValidPhoneNumber,
  handleFlutterwaveRedirect,
  storePaymentSession,
  getPaymentErrorMessage 
} from '../utils/paymentUtils'

const CheckoutPage = () => {
  const navigate = useNavigate()
  const { api } = useAuth()
  const { cartItems, clearCart, getTotalPrice } = useCart()
  
  const deliveryFee = PRICING.deliveryFee
  const subtotal = getTotalPrice()

  const [step, setStep] = useState(1)
  const [orderId, setOrderId] = useState(null)
  const [formData, setFormData] = useState({
    // Delivery Info
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: 'Kampala',
    deliveryDate: '',
    deliveryType: 'delivery',
    specialRequests: '',
    // Payment
    paymentMethod: 'flutterwave'
  })

  const [isProcessing, setIsProcessing] = useState(false)

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const validateStep1 = () => {
    if (!formData.firstName || !formData.lastName || !formData.email || !formData.phone || !formData.address || !formData.deliveryDate) {
      toast.error('Please fill in all required fields')
      return false
    }
    if (!isValidPhoneNumber(formData.phone)) {
      toast.error('Please enter a valid Uganda phone number')
      return false
    }
    return true
  }

  const handlePayment = async () => {
    // Validate phone number
    if (!isValidPhoneNumber(formData.phone)) {
      toast.error('Please enter a valid Uganda phone number')
      return
    }

    setIsProcessing(true)
    try {
      // Step 1: Create order first
      const orderResponse = await api.post(API_ENDPOINTS.ORDERS.CREATE, {
        items: cartItems.map(item => ({
          cakeId: item._id,
          name: item.name,
          quantity: item.quantity,
          customizations: item.customizations,
          price: (item.basePrice || 0) + (item.customizations?.priceAdjustment || 0)
        })),
        deliveryAddress: formData.address,
        deliveryDate: formData.deliveryDate,
        deliveryType: formData.deliveryType,
        specialRequests: formData.specialRequests,
        paymentMethod: formData.paymentMethod,
        eventDate: formData.deliveryDate,
        eventType: 'Custom Order'
      })

      if (!orderResponse.data) {
        throw new Error('No order data received from server')
      }

      const orderId = orderResponse.data._id
      const orderNumber = orderResponse.data.orderNumber

      if (!orderId || !orderNumber) {
        throw new Error('Order missing _id or orderNumber in response')
      }

      const totalAmount = subtotal + (formData.deliveryType === 'delivery' ? deliveryFee : 0)

      // Store order info
      sessionStorage.setItem('lastOrderNumber', orderNumber)
      
      // Step 2: Handle payment based on method
      if (formData.paymentMethod === 'flutterwave') {
        // Generate transaction reference
        const txRef = generateTransactionRef()

        // Store payment session
        storePaymentSession(txRef, {
          orderId,
          orderNumber,
          amount: totalAmount,
          paymentMethod: 'flutterwave'
        })

        // Initiate Flutterwave payment (Mobile Money)
        const paymentResponse = await api.post(
          API_ENDPOINTS.PAYMENTS.MOBILE_MONEY.INITIATE,
          {
            amount: totalAmount,
            phone_number: normalizePhoneNumber(formData.phone),
            email: formData.email || `${orderNumber}@solas-cakes.ug`,
            tx_ref: txRef,
            network: 'MTN' // Default to MTN, could be configurable
          }
        )

        if (paymentResponse.data.status === 'success' && paymentResponse.data.redirectLink) {
          // Redirect to Flutterwave
          toast.success('Redirecting to payment gateway...')
          clearCart()
          handleFlutterwaveRedirect(paymentResponse.data.redirectLink)
        } else if (paymentResponse.data.status === 'otp_required') {
          // Show OTP modal (you can implement this later)
          toast.info('OTP required. Please check your phone for OTP.')
          clearCart()
          setOrderId(orderId)
          setStep(4)
        } else {
          toast.success('Payment initiated. Please complete payment on your device.')
          clearCart()
          setOrderId(orderId)
          setStep(4)
        }
      } else if (formData.paymentMethod === 'bank_transfer') {
        // Bank transfer: show bank details
        clearCart()
        setOrderId(orderId)
        sessionStorage.setItem('paymentMethod', 'bank_transfer')
        setStep(4)
        toast.success('Order created! Please transfer the amount to our bank account.')
      } else if (formData.paymentMethod === 'cash') {
        // Cash on delivery: confirm and proceed
        clearCart()
        setOrderId(orderId)
        sessionStorage.setItem('paymentMethod', 'cash')
        setStep(4)
        toast.success('Order created! Our team will contact you for payment details.')
      }
    } catch (error) {
      const errorMsg = getPaymentErrorMessage(error)
      toast.error(errorMsg)
      logError('CheckoutPage.handlePayment', error)
      
      // If error is due to authentication, redirect to login
      if (error.response?.status === 401) {
        navigate(ROUTES.LOGIN)
      }
    } finally {
      setIsProcessing(false)
    }
  }

  if (cartItems.length === 0 && step !== 4) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-warm">
        <div className="text-center">
          <h1 className="text-4xl font-serif font-bold mb-4">Cart is Empty</h1>
          <p className="text-gray-600 mb-6">Add some cakes before checking out!</p>
          <a href={ROUTES.SHOP} className="btn-primary">
            Continue Shopping
          </a>
        </div>
      </div>
    )
  }

  return (
    <>
      <Helmet>
        <title>Checkout - Solas Cakes</title>
      </Helmet>

      <div className="min-h-screen bg-gradient-warm py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-serif font-bold mb-12 text-center">Checkout</h1>

          {step !== 4 && (
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Main Content */}
              <div className="lg:col-span-2">
                {/* Progress Steps */}
                <div className="flex gap-4 mb-8">
                  {[1, 2, 3].map(s => (
                    <button
                      key={s}
                      onClick={() => s < step && setStep(s)}
                      className={`flex-1 py-3 rounded-lg font-semibold transition-all ${
                        step === s
                          ? 'bg-primary-600 text-white'
                          : step > s
                          ? 'bg-green-500 text-white cursor-pointer'
                          : 'bg-gray-300 text-gray-600'
                      }`}
                    >
                      Step {s}
                    </button>
                  ))}
                </div>

                {/* Step 1: Delivery Information */}
                {step === 1 && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white rounded-lg p-8 shadow-lg"
                  >
                    <h2 className="text-2xl font-serif font-bold mb-6 flex items-center gap-2">
                      <FaMapMarkerAlt /> Delivery Information
                    </h2>

                    <div className="space-y-6">
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-semibold mb-2">First Name *</label>
                          <input
                            type="text"
                            name="firstName"
                            value={formData.firstName}
                            onChange={handleInputChange}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-600"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold mb-2">Last Name *</label>
                          <input
                            type="text"
                            name="lastName"
                            value={formData.lastName}
                            onChange={handleInputChange}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-600"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-semibold mb-2">Phone Number *</label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-600"
                          placeholder="+256 700 000 000"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-semibold mb-2">Email Address *</label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-600"
                          placeholder="your@email.com"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-semibold mb-2">Delivery Address *</label>
                        <textarea
                          name="address"
                          value={formData.address}
                          onChange={handleInputChange}
                          rows="3"
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-600 resize-none"
                          placeholder="Street address, building, apartment..."
                        />
                      </div>

                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-semibold mb-2">City</label>
                          <input
                            type="text"
                            name="city"
                            value={formData.city}
                            onChange={handleInputChange}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-600"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold mb-2">Delivery Date *</label>
                          <input
                            type="date"
                            name="deliveryDate"
                            value={formData.deliveryDate}
                            onChange={handleInputChange}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-600"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-semibold mb-2">Delivery Type</label>
                        <div className="flex gap-4">
                          <label className="flex items-center gap-2 cursor-pointer">
                            <input
                              type="radio"
                              name="deliveryType"
                              value="delivery"
                              checked={formData.deliveryType === 'delivery'}
                              onChange={handleInputChange}
                            />
                            <span>Home Delivery (+UGX {deliveryFee.toLocaleString()})</span>
                          </label>
                          <label className="flex items-center gap-2 cursor-pointer">
                            <input
                              type="radio"
                              name="deliveryType"
                              value="pickup"
                              checked={formData.deliveryType === 'pickup'}
                              onChange={handleInputChange}
                            />
                            <span>Pickup (Free)</span>
                          </label>
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-semibold mb-2">Special Requests</label>
                        <textarea
                          name="specialRequests"
                          value={formData.specialRequests}
                          onChange={handleInputChange}
                          rows="3"
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-600 resize-none"
                          placeholder="Any special requests or dietary requirements?"
                        />
                      </div>

                      <button
                        onClick={() => validateStep1() && setStep(2)}
                        className="btn-primary w-full"
                      >
                        Continue to Review
                      </button>
                    </div>
                  </motion.div>
                )}

                {/* Step 2: Order Review */}
                {step === 2 && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white rounded-lg p-8 shadow-lg"
                  >
                    <h2 className="text-2xl font-serif font-bold mb-6">Review Your Order</h2>

                    <div className="space-y-6">
                      {/* Items */}
                      <div>
                        <h3 className="font-semibold text-lg mb-4">Items</h3>
                        <div className="space-y-3">
                          {cartItems.map((item) => {
                            const itemPrice = (item.basePrice || 0) + (item.customizations?.priceAdjustment || 0)
                            const itemTotal = itemPrice * item.quantity
                            return (
                              <div key={item.cartItemId} className="flex justify-between bg-gray-50 p-4 rounded">
                                <div>
                                  <p className="font-semibold">{item.name}</p>
                                  {item.customizations?.size && (
                                    <p className="text-sm text-gray-600">Size: {item.customizations.size}</p>
                                  )}
                                  {item.customizations?.flavor && (
                                    <p className="text-sm text-gray-600">Flavor: {item.customizations.flavor}</p>
                                  )}
                                  <p className="text-sm text-gray-600">Qty: {item.quantity} x UGX {itemPrice.toLocaleString()}</p>
                                </div>
                                <p className="font-bold">UGX {itemTotal.toLocaleString()}</p>
                              </div>
                            )
                          })}
                        </div>
                      </div>

                      {/* Delivery Info Summary */}
                      <div className="bg-gray-50 p-4 rounded">
                        <h3 className="font-semibold mb-3">Delivery to:</h3>
                        <p>{formData.firstName} {formData.lastName}</p>
                        <p className="text-sm text-gray-600">{formData.address}, {formData.city}</p>
                        <p className="text-sm text-gray-600">{formData.phone}</p>
                        <p className="text-sm text-gray-600 mt-2">Delivery Date: {new Date(formData.deliveryDate).toLocaleDateString()}</p>
                      </div>

                      <div className="flex gap-4 pt-4">
                        <button
                          onClick={() => setStep(1)}
                          className="btn-secondary flex-1"
                        >
                          Back
                        </button>
                        <button
                          onClick={() => setStep(3)}
                          className="btn-primary flex-1"
                        >
                          Continue to Payment
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Step 3: Payment */}
                {step === 3 && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white rounded-lg p-8 shadow-lg"
                  >
                    <h2 className="text-2xl font-serif font-bold mb-6 flex items-center gap-2">
                      <FaCreditCard /> Payment Method
                    </h2>

                    <div className="space-y-4 mb-8">
                      <label className="flex items-center gap-4 p-4 border-2 border-primary-600 rounded-lg cursor-pointer bg-blue-50">
                        <input
                          type="radio"
                          name="paymentMethod"
                          value="flutterwave"
                          checked={formData.paymentMethod === 'flutterwave'}
                          onChange={handleInputChange}
                          className="w-5 h-5"
                        />
                        <div>
                          <p className="font-semibold">Flutterwave</p>
                          <p className="text-sm text-gray-600">Debit/Credit Card, Mobile Money (MTN, Airtel)</p>
                        </div>
                      </label>

                      <label className="flex items-center gap-4 p-4 border-2 border-gray-300 rounded-lg cursor-pointer hover:border-primary-600">
                        <input
                          type="radio"
                          name="paymentMethod"
                          value="bank_transfer"
                          checked={formData.paymentMethod === 'bank_transfer'}
                          onChange={handleInputChange}
                          className="w-5 h-5"
                        />
                        <div>
                          <p className="font-semibold">Bank Transfer</p>
                          <p className="text-sm text-gray-600">Direct bank transfer (details provided after order)</p>
                        </div>
                      </label>

                      <label className="flex items-center gap-4 p-4 border-2 border-gray-300 rounded-lg cursor-pointer hover:border-primary-600">
                        <input
                          type="radio"
                          name="paymentMethod"
                          value="cash"
                          checked={formData.paymentMethod === 'cash'}
                          onChange={handleInputChange}
                          className="w-5 h-5"
                        />
                        <div>
                          <p className="font-semibold">Cash on Delivery</p>
                          <p className="text-sm text-gray-600">Pay when your order arrives</p>
                        </div>
                      </label>
                    </div>

                    <div className="flex gap-4">
                      <button
                        onClick={() => setStep(2)}
                        className="btn-secondary flex-1"
                      >
                        Back
                      </button>
                      <button
                        onClick={handlePayment}
                        disabled={isProcessing}
                        className="btn-primary flex-1 disabled:opacity-50"
                      >
                        {isProcessing ? 'Processing...' : 'Complete Order'}
                      </button>
                    </div>
                  </motion.div>
                )}
              </div>

              {/* Order Summary Sidebar */}
              <div className="lg:col-span-1">
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="bg-white rounded-lg p-6 shadow-lg sticky top-24"
                >
                  <h3 className="text-xl font-serif font-bold mb-6">Order Summary</h3>

                  <div className="space-y-3 mb-6 max-h-64 overflow-y-auto">
                    {cartItems.map((item) => {
                      const itemPrice = (item.basePrice || 0) + (item.customizations?.priceAdjustment || 0)
                      const itemTotal = itemPrice * item.quantity
                      return (
                        <div key={item.cartItemId} className="text-sm">
                          <div className="flex justify-between">
                            <span>{item.name}</span>
                            <span className="font-semibold">UGX {itemTotal.toLocaleString()}</span>
                          </div>
                          <p className="text-xs text-gray-600">Qty: {item.quantity}</p>
                        </div>
                      )
                    })}
                  </div>

                  <div className="border-t pt-4 space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Subtotal</span>
                      <span>UGX {subtotal.toLocaleString()}</span>
                    </div>
                    {formData.deliveryType === 'delivery' && (
                      <div className="flex justify-between">
                        <span>Delivery Fee</span>
                        <span>UGX {deliveryFee.toLocaleString()}</span>
                      </div>
                    )}
                    <div className="border-t pt-2 flex justify-between font-bold text-lg">
                      <span>Total</span>
                      <span className="text-primary-600">
                        UGX {(subtotal + (formData.deliveryType === 'delivery' ? deliveryFee : 0)).toLocaleString()}
                      </span>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          )}

          {/* Step 4: Success */}
          {step === 4 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="max-w-2xl mx-auto bg-white rounded-lg p-12 shadow-lg text-center"
            >
              <div className="text-6xl text-green-500 mb-4">✓</div>
              <h2 className="text-4xl font-serif font-bold mb-4 text-primary-900">Order Confirmed!</h2>
              <p className="text-lg text-gray-600 mb-6">
                Thank you for your order. We've sent you a confirmation email with all the details.
              </p>

              {orderId && (
                <div className="bg-blue-50 p-4 rounded-lg mb-6 border border-blue-200">
                  <p className="text-sm text-gray-600 mb-2">Order ID</p>
                  <p className="text-2xl font-bold text-primary-600 font-mono">{orderId}</p>
                  {sessionStorage.getItem('lastOrderNumber') && (
                    <>
                      <p className="text-sm text-gray-600 mt-4 mb-2">Order Number (for tracking)</p>
                      <p className="text-2xl font-bold text-primary-600 font-mono">{sessionStorage.getItem('lastOrderNumber')}</p>
                    </>
                  )}
                </div>
              )}

              {/* Payment Method Specific Info */}
              {sessionStorage.getItem('paymentMethod') === 'bank_transfer' && (
                <div className="bg-yellow-50 p-6 rounded-lg mb-8 border border-yellow-200">
                  <h3 className="font-semibold mb-4 text-left">Bank Transfer Details</h3>
                  <div className="text-left space-y-3 text-sm">
                    <div>
                      <p className="text-gray-600">Account Name</p>
                      <p className="font-semibold">{BUSINESS_INFO.accountName || 'Solas Cakes Ltd'}</p>
                    </div>
                    <div>
                      <p className="text-gray-600">Bank Account</p>
                      <p className="font-semibold font-mono">{BUSINESS_INFO.bankAccount || 'Provided in email'}</p>
                    </div>
                    <div>
                      <p className="text-gray-600">Amount to Transfer</p>
                      <p className="font-semibold">UGX {(subtotal + (formData.deliveryType === 'delivery' ? deliveryFee : 0)).toLocaleString()}</p>
                    </div>
                    <p className="text-xs text-gray-600 pt-2">Please reference your Order Number in the transfer description</p>
                  </div>
                </div>
              )}

              {sessionStorage.getItem('paymentMethod') === 'cash' && (
                <div className="bg-green-50 p-6 rounded-lg mb-8 border border-green-200">
                  <h3 className="font-semibold mb-4">Cash on Delivery</h3>
                  <p className="text-sm text-gray-700 mb-4">
                    Our team will contact you to confirm your delivery details and payment arrangements.
                  </p>
                  <div className="bg-white p-4 rounded border border-green-200">
                    <p className="text-sm text-gray-600">Amount Due on Delivery</p>
                    <p className="text-2xl font-bold text-primary-600">
                      UGX {(subtotal + (formData.deliveryType === 'delivery' ? deliveryFee : 0)).toLocaleString()}
                    </p>
                  </div>
                </div>
              )}

              <div className="bg-gray-50 p-6 rounded-lg mb-8 text-left">
                <h3 className="font-semibold mb-3">What's Next?</h3>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li>✓ You'll receive a confirmation email shortly</li>
                  {sessionStorage.getItem('paymentMethod') !== 'flutterwave' && (
                    <li>✓ Our team will contact you to confirm payment details</li>
                  )}
                  <li>✓ Your cakes will be prepared with care</li>
                  <li>✓ Delivery on {new Date(formData.deliveryDate).toLocaleDateString()}</li>
                </ul>
              </div>

              <div className="flex gap-4 flex-wrap justify-center">
                {sessionStorage.getItem('lastOrderNumber') && (
                  <button
                    onClick={() => navigate(`/track-order?orderNumber=${sessionStorage.getItem('lastOrderNumber')}`)}
                    className="btn-primary"
                  >
                    Track Your Order
                  </button>
                )}
                <a href={ROUTES.SHOP} className="btn-primary">
                  Continue Shopping
                </a>
                <a href="/" className="btn-secondary">
                  Back to Home
                </a>
              </div>

              <div className="mt-8 pt-8 border-t">
                <p className="text-gray-600 mb-4">Questions about your order?</p>
                <a href={`https://wa.me/${BUSINESS_INFO.phoneRaw}`} target="_blank" rel="noopener noreferrer" className="btn-primary inline-block">
                  Chat on WhatsApp
                </a>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </>
  )
}

export default CheckoutPage
