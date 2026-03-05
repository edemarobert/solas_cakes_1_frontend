/**
 * Standardized error messages and utilities
 * Reduces duplication and ensures consistency
 */

export const ERROR_MESSAGES = {
  // Generic messages
  GENERIC_ERROR: 'Something went wrong. Please try again.',
  NETWORK_ERROR: 'Network error. Please check your connection.',
  UNAUTHORIZED: 'Please log in to continue.',
  FORBIDDEN: 'You do not have permission to perform this action.',
  NOT_FOUND: 'The requested item was not found.',
  BAD_REQUEST: 'Please check your input and try again.',
  SERVER_ERROR: 'Server error. Please try again later.',

  // Authentication
  AUTH: {
    LOGIN_FAILED: 'Invalid email or password.',
    REGISTER_FAILED: 'Registration failed. Please try again.',
    PASSWORD_CHANGE_FAILED: 'Password change failed. Please check your current password.',
    UPDATE_PROFILE_FAILED: 'Failed to update profile.',
    VERIFY_TOKEN_FAILED: 'Session expired. Please log in again.'
  },

  // Products
  PRODUCTS: {
    FETCH_FAILED: 'Failed to load products.',
    PRODUCT_NOT_FOUND: 'Product not found.',
    ADD_FAILED: 'Failed to add product.',
    UPDATE_FAILED: 'Failed to update product.',
    DELETE_FAILED: 'Failed to delete product.'
  },

  // Orders
  ORDERS: {
    CREATE_FAILED: 'Failed to create order. Please try again.',
    FETCH_FAILED: 'Failed to load orders.',
    FETCH_SINGLE_FAILED: 'Failed to load order details.',
    TRACK_FAILED: 'Failed to track order.',
    UPDATE_FAILED: 'Failed to update order.',
    DELETE_FAILED: 'Failed to delete order.',
    INVALID_DATA: 'Invalid order information. Please check all required fields.'
  },

  // Cart
  CART: {
    ADD_FAILED: 'Failed to add item to cart.',
    REMOVE_FAILED: 'Failed to remove item from cart.',
    UPDATE_FAILED: 'Failed to update cart item.',
    CLEAR_FAILED: 'Failed to clear cart.'
  },

  // Catering
  CATERING: {
    FETCH_FAILED: 'Failed to load catering services.',
    SERVICE_NOT_FOUND: 'Catering service not found.'
  },

  // Events
  EVENTS: {
    FETCH_FAILED: 'Failed to load events.',
    EVENT_NOT_FOUND: 'Event not found.'
  },

  // Testimonials
  TESTIMONIALS: {
    FETCH_FAILED: 'Failed to load testimonials.'
  }
}

/**
 * Extract API error message with fallback
 */
export const getApiErrorMessage = (error, defaultFallback = ERROR_MESSAGES.GENERIC_ERROR) => {
  // Try to get message from response data
  if (error?.response?.data?.message) {
    return error.response.data.message
  }

  // Try to get message from error message
  if (error?.response?.data?.error) {
    return error.response.data.error
  }

  // Check HTTP status codes
  const status = error?.response?.status
  if (status === 401) return ERROR_MESSAGES.UNAUTHORIZED
  if (status === 403) return ERROR_MESSAGES.FORBIDDEN
  if (status === 404) return ERROR_MESSAGES.NOT_FOUND
  if (status === 400) return ERROR_MESSAGES.BAD_REQUEST
  if (status >= 500) return ERROR_MESSAGES.SERVER_ERROR

  // Network error
  if (!error?.response) return ERROR_MESSAGES.NETWORK_ERROR

  return defaultFallback
}

/**
 * Log error for debugging (development only)
 */
export const logError = (context, error) => {
  if (import.meta.env.MODE === 'development') {
    console.error(`[${context}]`, error)
  }
}
