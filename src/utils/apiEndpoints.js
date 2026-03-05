/**
 * Centralized API endpoint constants
 * Ensures consistency across the application
 */

export const API_ENDPOINTS = {
  // Authentication
  AUTH: {
    REGISTER: '/auth/register',
    LOGIN: '/auth/login',
    VERIFY: '/auth/verify',
    PROFILE: '/auth/profile',
    CHANGE_PASSWORD: '/auth/change-password',
    ADMIN_USERS: '/auth/admin/users',
    ADMIN_USER_ROLE: (userId) => `/auth/admin/users/${userId}/role`,
    ADMIN_DELETE_USER: (userId) => `/auth/admin/users/${userId}`
  },

  // Cakes/Products
  CAKES: {
    LIST: '/cakes',
    GET: (id) => `/cakes/${id}`,
    CREATE: '/cakes',
    UPDATE: (id) => `/cakes/${id}`,
    DELETE: (id) => `/cakes/${id}`,
    FEATURED: '/cakes?featured=true',
    BY_CATEGORY: (category) => `/cakes?category=${category}`
  },

  // Orders
  ORDERS: {
    CREATE: '/orders',
    GET_ALL: '/orders',
    GET: (id) => `/orders/${id}`,
    TRACK: (orderNumber) => `/orders/track/${orderNumber}`,
    UPDATE: (id) => `/orders/${id}`,
    DELETE: (id) => `/orders/${id}`,
    BY_USER: '/orders/user/me'
  },

  // Catering
  CATERING: {
    LIST: '/catering',
    GET: (id) => `/catering/${id}`,
    CREATE: '/catering',
    UPDATE: (id) => `/catering/${id}`,
    DELETE: (id) => `/catering/${id}`
  },

  // Events
  EVENTS: {
    LIST: '/events',
    GET: (id) => `/events/${id}`,
    CREATE: '/events',
    UPDATE: (id) => `/events/${id}`,
    DELETE: (id) => `/events/${id}`
  },

  // Testimonials
  TESTIMONIALS: {
    LIST: '/testimonials',
    GET: (id) => `/testimonials/${id}`,
    CREATE: '/testimonials',
    UPDATE: (id) => `/testimonials/${id}`,
    DELETE: (id) => `/testimonials/${id}`,
    FEATURED: '/testimonials?featured=true'
  },

  // Payments
  PAYMENTS: {
    MOBILE_MONEY: {
      INITIATE: '/payments/mobile-money/initiate',
      VERIFY: (txRef) => `/payments/mobile-money/verify/${txRef}`,
      VERIFY_SPLIT: '/payments/mobile-money/verify-split'
    },
    CARD: {
      INITIATE: '/payments/card/initiate',
      VALIDATE: '/payments/card/validate',
      VERIFY_SPLIT: '/payments/card/verify-split'
    }
  }
}

/**
 * Query parameter builders for common fetch operations
 */
export const buildQueryParams = {
  pagination: (page = 1, limit = 12) => `?page=${page}&limit=${limit}`,
  featured: (limit = 6) => `?featured=true&limit=${limit}`,
  categoryFilter: (category, page = 1) => `?category=${category}&page=${page}`,
  search: (query, page = 1) => `?search=${query}&page=${page}`
}
