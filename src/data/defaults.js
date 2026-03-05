/**
 * Default/Fallback data for when API calls fail
 * Ensures consistent user experience even without network
 */

export const defaultTestimonials = [
  {
    _id: 1,
    clientName: 'Sarah & John',
    eventType: 'Wedding',
    rating: 5,
    testimonial:
      'Solas Cakes made our wedding day even more special. The attention to detail and taste were exceptional!',
    image: 'https://via.placeholder.com/80?text=Sarah'
  },
  {
    _id: 2,
    clientName: 'Amara',
    eventType: 'Birthday',
    rating: 5,
    testimonial:
      'My custom cake was absolutely stunning! Exactly what I imagined. Highly recommended!',
    image: 'https://via.placeholder.com/80?text=Amara'
  },
  {
    _id: 3,
    clientName: 'Corporate Finance Ltd',
    eventType: 'Corporate Event',
    rating: 5,
    testimonial:
      'Professional, reliable, and delicious. Perfect for our annual gala. Will definitely book again!',
    image: 'https://via.placeholder.com/80?text=Corporate'
  }
]

export const defaultCakes = [
  {
    _id: '1',
    name: 'Chocolate Dream',
    category: 'Chocolate',
    price: 150000,
    rating: 4.8,
    image: 'https://via.placeholder.com/300?text=Chocolate+Dream',
    description: 'Rich chocolate cake with layers of decadence',
    featured: true
  },
  {
    _id: '2',
    name: 'Vanilla Elegance',
    category: 'Vanilla',
    price: 120000,
    rating: 4.9,
    image: 'https://via.placeholder.com/300?text=Vanilla+Elegance',
    description: 'Classic vanilla cake with premium finishing',
    featured: true
  },
  {
    _id: '3',
    name: 'Strawberry Bliss',
    category: 'Fruit',
    price: 180000,
    rating: 4.7,
    image: 'https://via.placeholder.com/300?text=Strawberry+Bliss',
    description: 'Fresh strawberries with whipped cream',
    featured: true
  }
]

export const defaultCateringServices = [
  {
    _id: '1',
    serviceName: 'Plated Dinner',
    serviceType: 'PlatedDinner',
    description: 'Elegant, multi-course dining experience',
    basePrice: 85000,
    pricePerPerson: 85000,
    inclusions: [
      'Professional service staff',
      'Fine dining presentation',
      'Multiple course options',
      'Premium tableware included',
      'Customizable menus'
    ],
    minimumGuests: 20,
    menuItems: [
      {
        category: 'Starters',
        description:
          'Shrimp Coconut Broth, Beef Tartare, Seasonal Vegetables'
      },
      {
        category: 'Mains',
        description: 'Pan-Seared Fish, Beef Tenderloin, Herb-Roasted Chicken'
      },
      {
        category: 'Desserts',
        description: 'Solas Signature Cake, Chocolate Mousse, Fruit Tart'
      }
    ]
  },
  {
    _id: '2',
    serviceName: 'Buffet Service',
    serviceType: 'Buffet',
    description: 'Abundant variety for all guests to enjoy',
    basePrice: 65000,
    pricePerPerson: 65000,
    inclusions: [
      'Self-service style',
      'Multiple stations',
      'Wide selection of dishes',
      'Setup and cleanup included',
      'Serving staff available'
    ],
    minimumGuests: 25,
    menuItems: [
      {
        category: 'Appetizers',
        description:
          'Spring Rolls, Cheese Board, Crudités Platter'
      },
      {
        category: 'Main Course',
        description: 'Grilled Meats, Vegetarian Options, Seasonal Vegetables'
      },
      {
        category: 'Sides',
        description: 'Rice, Potatoes, Salads'
      }
    ]
  },
  {
    _id: '3',
    serviceName: 'Cocktail Reception',
    serviceType: 'CocktailReception',
    description: 'Modern, elegant passed appetizers and mingling experience',
    basePrice: 45000,
    pricePerPerson: 45000,
    inclusions: [
      'Passed hors d\'oeuvres',
      'Beverage stations',
      'Professional bartenders',
      'Modern presentation',
      'Elegant service'
    ],
    minimumGuests: 30,
    menuItems: [
      {
        category: 'Hot Bites',
        description: 'Spiced Chicken, Beef Sliders, Vegetable Samosas'
      },
      {
        category: 'Cold Bites',
        description: 'Shrimp Skewers, Cheese Board, Crudités Platter'
      },
      {
        category: 'Sweet',
        description: 'Mini Pastries, Chocolate Truffles, Fruit Skewers'
      }
    ]
  }
]

export const defaultEvents = [
  {
    _id: '1',
    eventName: 'Mountain Wedding Reception',
    eventType: 'Wedding',
    location: 'Entebbe, Uganda',
    guestCount: 150,
    cuisine: 'Contemporary',
    images: ['https://via.placeholder.com/400?text=Wedding+1'],
    description: 'A breathtaking mountain ceremony with elegant plated dinner',
    testimonial: {
      clientName: 'James & Lisa',
      quote: 'Our wedding was a dream come true!',
      rating: 5
    }
  },
  {
    _id: '2',
    eventName: 'Corporate Annual Gala',
    eventType: 'Corporate Event',
    location: 'Kampala, Uganda',
    guestCount: 200,
    cuisine: 'International',
    images: ['https://via.placeholder.com/400?text=Corporate+1'],
    description: 'Sophisticated buffet service for annual corporate celebration',
    testimonial: {
      clientName: 'TechCorp Uganda',
      quote: 'Professional and delicious!',
      rating: 5
    }
  },
  {
    _id: '3',
    eventName: 'Intimate Birthday Celebration',
    eventType: 'Birthday Party',
    location: 'Kampala, Uganda',
    guestCount: 30,
    cuisine: 'Fusion',
    images: ['https://via.placeholder.com/400?text=Birthday+1'],
    description: 'Custom cocktail reception with personalized touches',
    testimonial: {
      clientName: 'Patricia',
      quote: 'The most memorable birthday ever!',
      rating: 5
    }
  }
]

/**
 * Feature items for homepage
 */
export const defaultFeatures = [
  {
    title: 'Custom Designs',
    description: 'Expert team dedicated to perfection'
  },
  {
    title: 'Premium Ingredients',
    description: 'Only the finest quality sourced locally'
  },
  {
    title: 'Fast Delivery',
    description: 'Same-day delivery available for orders'
  },
  {
    title: '24/7 Support',
    description: 'Our team is always ready to help'
  }
]
