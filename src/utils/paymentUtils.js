/**
 * Payment utilities for Flutterwave integration
 */

/**
 * Generate a unique transaction reference
 * Format: SOLAS-{timestamp}-{randomId}
 * @returns {string} Transaction reference
 */
export const generateTransactionRef = () => {
  const timestamp = Date.now()
  const randomId = Math.random().toString(36).substring(2, 9).toUpperCase()
  return `SOLAS-${timestamp}-${randomId}`
}

/**
 * Get Uganda mobile money networks
 * @returns {Array} Array of network objects
 */
export const getMobileMoneyNetworks = () => [
  { id: 'MTN', label: 'MTN Mobile Money' },
  { id: 'AIRTEL', label: 'Airtel Money' }
]

/**
 * Handle Flutterwave redirect URL
 * If response contains redirectLink, navigate there
 * @param {string} redirectLink - Flutterwave redirect URL
 */
export const handleFlutterwaveRedirect = (redirectLink) => {
  if (redirectLink) {
    window.location.href = redirectLink
  }
}

/**
 * Format currency amount for display
 * @param {number} amount - Amount in UGX
 * @returns {string} Formatted string with UGX
 */
export const formatCurrency = (amount) => {
  return `UGX ${amount.toLocaleString()}`
}

/**
 * Validate phone number format (Uganda numbers)
 * @param {string} phone - Phone number
 * @returns {boolean} True if valid Uganda format
 */
export const isValidPhoneNumber = (phone) => {
  // Uganda format: 256XXXXXXXXX or +256XXXXXXXXX or 0XXXXXXXXX
  const ugandaPhoneRegex = /^(\+256|256|0)[7][0-9]{8}$/
  return ugandaPhoneRegex.test(phone?.replace(/\s+/g, ''))
}

/**
 * Normalize phone number to 256 format (without +)
 * @param {string} phone - Phone number in any format
 * @returns {string} Normalized phone number
 */
export const normalizePhoneNumber = (phone) => {
  if (!phone) return ''
  let normalized = phone.replace(/\s+/g, '')
  
  if (normalized.startsWith('+256')) {
    return normalized.substring(1)
  } else if (normalized.startsWith('256')) {
    return normalized
  } else if (normalized.startsWith('0')) {
    return '256' + normalized.substring(1)
  }
  
  return normalized
}

/**
 * Parse Flutterwave API error response
 * @param {object} error - Axios error object
 * @returns {string} Error message
 */
export const getPaymentErrorMessage = (error) => {
  console.error('Payment Error:', error)
  
  if (error.response?.data?.message) {
    return error.response.data.message
  }
  if (error.response?.data?.error) {
    return typeof error.response.data.error === 'string' 
      ? error.response.data.error 
      : JSON.stringify(error.response.data.error)
  }
  if (error.response?.status === 401) {
    return 'Your session has expired. Please log in again.'
  }
  if (error.response?.status === 400) {
    return 'Invalid request. Please check your input and try again.'
  }
  if (error.response?.status === 500) {
    return 'Server error. Please try again later.'
  }
  if (error.response?.data?.status === 'failed') {
    return 'Payment initiation failed. Please try again.'
  }
  if (error.message === 'Network Error') {
    return 'Network error. Please check your connection.'
  }
  return error.message || 'An error occurred during payment. Please try again.'
}

/**
 * Store payment session data for post-payment verification
 * @param {string} txRef - Transaction reference
 * @param {object} paymentData - Payment data to store
 */
export const storePaymentSession = (txRef, paymentData) => {
  const session = {
    txRef,
    ...paymentData,
    timestamp: Date.now()
  }
  sessionStorage.setItem(`payment_${txRef}`, JSON.stringify(session))
}

/**
 * Retrieve payment session data
 * @param {string} txRef - Transaction reference
 * @returns {object} Payment session data
 */
export const getPaymentSession = (txRef) => {
  const session = sessionStorage.getItem(`payment_${txRef}`)
  return session ? JSON.parse(session) : null
}

/**
 * Clear payment session data
 * @param {string} txRef - Transaction reference
 */
export const clearPaymentSession = (txRef) => {
  sessionStorage.removeItem(`payment_${txRef}`)
}
