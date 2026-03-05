export const BUSINESS_INFO = {
  name: 'Solas Cakes',
  email: 'info@solascakes.com',
  phone: '+256 700 000 000',
  phoneRaw: '+256700000000', // For WhatsApp and URLs
  location: 'Kampala, Uganda',
  currency: 'UGX',
  currencySymbol: 'UGX',
  timezone: 'Africa/Kampala'
}

export const BUSINESS_HOURS = {
  monday: { open: '8:00 AM', close: '6:00 PM' },
  tuesday: { open: '8:00 AM', close: '6:00 PM' },
  wednesday: { open: '8:00 AM', close: '6:00 PM' },
  thursday: { open: '8:00 AM', close: '6:00 PM' },
  friday: { open: '8:00 AM', close: '6:00 PM' },
  saturday: { open: '9:00 AM', close: '4:00 PM' },
  sunday: { open: 'Closed', close: 'Closed' }
}


export const PRICING = {
  currency: 'UGX',
  deliveryFee: 10000, // Fixed delivery fee in UGX
  taxRate: 0.18, // 18% VAT
  minimumOrderValue: 50000,
  minimumOrderLeadTime: 48, // hours
  paymentMethods: {
    FLUTTERWAVE: 'flutterwave',
    BANK_TRANSFER: 'bank',
    CASH_ON_DELIVERY: 'cash'
  }
}


export const SOCIAL_MEDIA = {
  facebook: 'https://facebook.com/solascakes',
  instagram: 'https://instagram.com/solascakes',
  twitter: 'https://twitter.com/solascakes',
  tiktok: 'https://tiktok.com/@solascakes',
  youtube: 'https://youtube.com/@solascakes',
  whatsapp: 'https://wa.me/256700000000'
}

export const INSTAGRAM_CONFIG = {
  handle: '@solascakes',
  accessToken: import.meta.env.VITE_INSTAGRAM_ACCESS_TOKEN || '',
  businessAccountId: import.meta.env.VITE_INSTAGRAM_BUSINESS_ID || '',
  feedUrl: 'https://www.instagram.com/solascakes/',
  hashtags: [
    '#SolasCakes',
    '#CustomCakes',
    '#EventPlanning',
    '#CakeDesign',
    '#UgandaEvents'
  ]
}

export const WHATSAPP_CONFIG = {
  businessPhone: BUSINESS_INFO.phoneRaw,
  businessName: BUSINESS_INFO.name,
  responseTime: 'Typically replies within 1 hour',
  availability: 'Monday - Saturday, 8 AM - 6 PM'
}


export const PAGINATION = {
  defaultPage: 1,
  defaultLimit: 12,
  defaultFeaturedLimit: 6,
  maxLimit: 100
}

export const PRODUCT_CATEGORIES = [
  'Chocolate',
  'Vanilla',
  'Fruit',
  'Wedding',
  'Birthday',
  'Custom',
  'Seasonal'
]


export const EVENT_TYPES = [
  'Wedding',
  'Corporate Event',
  'Birthday Party',
  'Anniversary',
  'Graduation',
  'Other'
]


export const OCCASION_TYPES = [
  'Wedding',
  'Birthday',
  'Corporate Event',
  'Anniversary',
  'Graduation',
  'Engagement',
  'Baby Shower',
  'Bridal Shower',
  'Other'
]


export const DELIVERY_TYPES = {
  DELIVERY: 'delivery',
  PICKUP: 'pickup'
}


export const ORDER_STATUS = {
  PENDING: 'Pending',
  CONFIRMED: 'Confirmed',
  PREPARING: 'Preparing',
  READY: 'Ready for Pickup',
  DELIVERED: 'Delivered',
  CANCELLED: 'Cancelled'
}



export const CATERING_TYPES = {
  PLATED_DINNER: 'PlatedDinner',
  BUFFET: 'Buffet',
  COCKTAIL_RECEPTION: 'CocktailReception'
}



export const RATINGS = {
  excellent: 5,
  veryGood: 4,
  good: 3,
  fair: 2,
  poor: 1
}



export const TEAM_MEMBERS = [
  {
    name: 'Margaret Muwanya',
    role: 'Founder & Head Pastry Chef',
    image: 'https://via.placeholder.com/300x300?text=Margaret',
    bio: 'With 15 years of experience in artisanal baking, Margaret brings passion and precision.'
  },
  {
    name: 'James Nakayima',
    role: 'Head Chef & Event Planner',
    image: 'https://via.placeholder.com/300x300?text=James',
    bio: 'James orchestrates every detail to create magical celebrations.'
  },
  {
    name: 'Amara Ssemakula',
    role: 'Design & Decoration Lead',
    image: 'https://via.placeholder.com/300x300?text=Amara',
    bio: 'Amara transforms visions into reality with her artistic flair.'
  },
  {
    name: 'Robert Okafor',
    role: 'Operations Manager',
    image: 'https://via.placeholder.com/300x300?text=Robert',
    bio: 'Robert ensures every order meets our high standards.'
  }
]



export const COMPANY_VALUES = [
  {
    title: 'Craftsmanship',
    icon: 'FaFire',
    description: 'Every cake is a work of art, created with meticulous attention to detail.'
  },
  {
    title: 'Quality',
    icon: 'FaStar',
    description: 'Premium ingredients and innovative recipes define our cakes.'
  },
  {
    title: 'Passion',
    icon: 'FaHeart',
    description: 'We love what we do and it shows in every creation.'
  },
  {
    title: 'Reliability',
    icon: 'FaCheck',
    description: 'On-time delivery and consistent excellence, every single time.'
  }
]



export const PORTFOLIO_STATS = {
  eventsServed: '500+',
  yearsInBusiness: '15+',
  happyClients: '1000+'
}


export const ROUTES = {
  HOME: '/',
  SHOP: '/shop',
  PRODUCT_DETAILS: '/product/:productId',
  CATERING: '/catering',
  EVENTS: '/portfolio',
  ABOUT: '/about',
  CONTACT: '/contact',
  TESTIMONIALS: '/testimonials',
  CART: '/cart',
  CHECKOUT: '/checkout',
  PAYMENT_SUCCESS: '/payment/success/:txRef',
  ORDER_TRACKING: '/track-order',
  LOGIN: '/login',
  REGISTER: '/register',
  PROFILE: '/profile',
  ADMIN_DASHBOARD: '/admin/dashboard',
  ADMIN_PRODUCTS: '/admin/products',
  CUSTOM_BUILDER: '/custom-cake'
}


export const ANIMATION_TIMINGS = {
  fast: 200,
  normal: 300,
  slow: 500,
  slower: 800,
  carousel: 5000, // 5 seconds for carousel auto-play
  debounce: 500
}



export const VALIDATION_PATTERNS = {
  email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  phone: /^[\d+\-\s()]+$/,
  phoneLength: 10, // minimum phone length
  strongPassword: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d@$!%*?&]{8,}$/,
  zipCode: /^\d{5}$/
}

export const FORM_DEFAULTS = {
  minLength: {
    name: 2,
    message: 10,
    password: 8
  },
  maxLength: {
    name: 50,
    email: 100,
    message: 1000,
    phone: 20
  }
}


export const CAROUSEL_SETTINGS = {
  testimonialsAutoPlayInterval: 5000, // 5 seconds
  videoCarouselAutoPlayInterval: 6000, // 6 seconds
  defaultTransitionDuration: 0.5
}



export const MODAL_SIZES = {
  small: 'max-w-sm',
  medium: 'max-w-md',
  large: 'max-w-lg',
  xlarge: 'max-w-xl',
  full: 'max-w-3xl'
}


export const BREAKPOINTS = {
  xs: '0px',
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  '2xl': '1536px'
}



export const CURRENCY_RATES = {
  UGX_TO_USD: 0.00027, // Approximate rate (update as needed)
  UGX_TO_GBP: 0.00021
}


export const API_CONFIG = {
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  timeout: 10000, // 10 seconds
  retryAttempts: 3,
  retryDelay: 1000 // 1 second
}



export const STORAGE_KEYS = {
  authToken: 'auth_token',
  user: 'user_data',
  cart: 'solas_cart',
  lastOrderNumber: 'lastOrderNumber',
  preferences: 'user_preferences',
  theme: 'app_theme'
}


export const ERROR_CODES = {
  NETWORK_ERROR: 'NETWORK_ERROR',
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  BAD_REQUEST: 400,
  SERVER_ERROR: 500
}


export const SUCCESS_MESSAGES = {
  LOGIN: 'Successfully logged in!',
  REGISTER: 'Account created successfully!',
  ORDER_CREATED: 'Order created successfully!',
  PRODUCT_ADDED: 'Product added successfully!',
  PRODUCT_UPDATED: 'Product updated successfully!',
  PRODUCT_DELETED: 'Product deleted successfully!',
  PROFILE_UPDATED: 'Profile updated successfully!',
  ITEM_ADDED_TO_CART: 'Item added to cart!',
  ITEM_REMOVED: 'Item removed!',
  PAYMENT_SUCCESSFUL: 'Payment processed successfully!'
}



export const FEATURE_FLAGS = {
  enableInstagramFeed: false,
  enableSocialSharing: true,
  enableWishlist: false,
  enableProductComparison: false,
  enableReviews: true,
  enableLiveChat: false,
  enableBlog: false
}



export const IS_DEVELOPMENT = import.meta.env.MODE === 'development'
export const IS_PRODUCTION = import.meta.env.MODE === 'production'
export const API_TIMEOUT = IS_DEVELOPMENT ? 30000 : 10000 // Longer timeout in dev
