import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'
import { useAuth } from '../context/AuthProvider'
import { API_ENDPOINTS } from '../utils/apiEndpoints'
import { ROUTES } from '../constants'
import { getPaymentSession, clearPaymentSession } from '../utils/paymentUtils'
import { logError } from '../utils/errorMessages'

const PaymentSuccessPage = () => {
  const { txRef } = useParams()
  const navigate = useNavigate()
  const { api } = useAuth()
  
  const [status, setStatus] = useState('verifying') // verifying, success, failed, pending
  const [paymentData, setPaymentData] = useState(null)

  useEffect(() => {
    const verifyPayment = async () => {
      try {
        // Get payment session data
        const session = getPaymentSession(txRef)
        if (!session) {
          setStatus('failed')
          toast.error('Payment session not found')
          return
        }

        setPaymentData(session)

        // Verify payment with backend
        const response = await api.get(
          API_ENDPOINTS.PAYMENTS.MOBILE_MONEY.VERIFY(txRef)
        )

        if (response.data.status === 'verified') {
          // Payment verified successfully
          setStatus('success')
          
          // Get order details (for future use)
          if (session.orderId) {
            try {
              await api.get(
                API_ENDPOINTS.ORDERS.GET(session.orderId)
              )
              // Order data retrieved but not needed right now
            } catch {
              console.log('Could not fetch order details')
            }
          }

          toast.success('Payment verified successfully!')
          
          // Clear payment session
          clearPaymentSession(txRef)
          
          // Redirect to order tracking after 3 seconds
          setTimeout(() => {
            if (session.orderNumber) {
              navigate(`/track-order?orderNumber=${session.orderNumber}`)
            } else {
              navigate('/orders')
            }
          }, 3000)
        } else {
          setStatus('failed')
          toast.error('Payment verification failed')
        }
      } catch (error) {
        console.error('Payment verification error:', error)
        logError('PaymentSuccessPage.verifyPayment', error)
        
        // Check if it's a verification timeout (payment might still be processing)
        if (error.response?.status === 400) {
          setStatus('pending')
          toast.info('Payment is being verified. Please check your email for confirmation.')
        } else {
          setStatus('failed')
          toast.error('Failed to verify payment. Please contact support.')
        }
      }
    }

    if (txRef) {
      verifyPayment()
    } else {
      // Use a callback to avoid setting state directly in effect
      const timer = setTimeout(() => {
        setStatus('failed')
        toast.error('Invalid payment reference')
      }, 0)
      return () => clearTimeout(timer)
    }
  }, [txRef, api, navigate])

  return (
    <>
      <Helmet>
        <title>Payment Processing - Solas Cakes</title>
      </Helmet>

      <div className="min-h-screen bg-gradient-warm py-12">
        <div className="max-w-2xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-lg p-12 shadow-lg text-center"
          >
            {status === 'verifying' && (
              <>
                <div className="mb-6">
                  <div className="inline-block">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                      className="text-4xl"
                    >
                      ⏳
                    </motion.div>
                  </div>
                </div>
                <h2 className="text-3xl font-serif font-bold mb-4 text-primary-900">
                  Verifying Payment
                </h2>
                <p className="text-gray-600 mb-4">
                  Please wait while we verify your payment...
                </p>
                <p className="text-sm text-gray-500">
                  Do not close this page. You will be redirected shortly.
                </p>
              </>
            )}

            {status === 'success' && (
              <>
                <div className="text-6xl text-green-500 mb-6">✓</div>
                <h2 className="text-3xl font-serif font-bold mb-4 text-primary-900">
                  Payment Successful!
                </h2>
                <p className="text-gray-600 mb-6">
                  Your payment has been verified and confirmed.
                </p>

                {paymentData && (
                  <div className="bg-blue-50 p-4 rounded-lg mb-6 border border-blue-200 text-left">
                    <p className="text-sm text-gray-600 mb-2">Transaction Reference</p>
                    <p className="font-mono text-sm break-all text-primary-600">{txRef}</p>
                    {paymentData.amount && (
                      <>
                        <p className="text-sm text-gray-600 mt-4 mb-2">Amount Paid</p>
                        <p className="text-2xl font-bold text-primary-600">
                          UGX {paymentData.amount.toLocaleString()}
                        </p>
                      </>
                    )}
                  </div>
                )}

                <div className="bg-gray-50 p-6 rounded-lg mb-8 text-left">
                  <h3 className="font-semibold mb-3">What's Next?</h3>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li>✓ Your payment has been processed</li>
                    <li>✓ You'll receive a confirmation email shortly</li>
                    <li>✓ Our team will start preparing your order</li>
                    <li>✓ You'll be redirected to order tracking</li>
                  </ul>
                </div>

                <div className="flex gap-4 justify-center">
                  <button
                    onClick={() => {
                      if (paymentData?.orderNumber) {
                        navigate(`/track-order?orderNumber=${paymentData.orderNumber}`)
                      } else {
                        navigate('/orders')
                      }
                    }}
                    className="btn-primary"
                  >
                    View Order Details
                  </button>
                  <a href={ROUTES.HOME} className="btn-secondary">
                    Back to Home
                  </a>
                </div>
              </>
            )}

            {status === 'pending' && (
              <>
                <div className="text-6xl text-yellow-500 mb-6">⏱️</div>
                <h2 className="text-3xl font-serif font-bold mb-4 text-primary-900">
                  Payment Processing
                </h2>
                <p className="text-gray-600 mb-6">
                  Your payment is being processed. This may take a few moments.
                </p>

                {paymentData && (
                  <div className="bg-yellow-50 p-4 rounded-lg mb-6 border border-yellow-200 text-left">
                    <p className="text-sm text-gray-600 mb-2">Transaction Reference</p>
                    <p className="font-mono text-sm break-all text-primary-600">{txRef}</p>
                  </div>
                )}

                <p className="text-sm text-gray-600 mb-6">
                  Please check your email for payment confirmation.
                </p>

                <div className="flex gap-4 justify-center">
                  <button
                    onClick={() => window.location.reload()}
                    className="btn-primary"
                  >
                    Check Payment Status
                  </button>
                  <a href={ROUTES.HOME} className="btn-secondary">
                    Back to Home
                  </a>
                </div>
              </>
            )}

            {status === 'failed' && (
              <>
                <div className="text-6xl text-red-500 mb-6">✗</div>
                <h2 className="text-3xl font-serif font-bold mb-4 text-red-600">
                  Payment Verification Failed
                </h2>
                <p className="text-gray-600 mb-6">
                  We couldn't verify your payment. This could be a temporary issue.
                </p>

                {txRef && (
                  <div className="bg-red-50 p-4 rounded-lg mb-6 border border-red-200 text-left">
                    <p className="text-sm text-gray-600 mb-2">Transaction Reference (for support)</p>
                    <p className="font-mono text-sm break-all text-red-600">{txRef}</p>
                  </div>
                )}

                <p className="text-sm text-gray-700 mb-6">
                  Please contact our support team with your transaction reference above.
                </p>

                <div className="flex gap-4 justify-center flex-wrap">
                  <button
                    onClick={() => navigate(ROUTES.CHECKOUT)}
                    className="btn-primary"
                  >
                    Try Again
                  </button>
                  <a href={ROUTES.CONTACT} className="btn-primary">
                    Contact Support
                  </a>
                  <a href={ROUTES.HOME} className="btn-secondary">
                    Back to Home
                  </a>
                </div>
              </>
            )}
          </motion.div>
        </div>
      </div>
    </>
  )
}

export default PaymentSuccessPage
