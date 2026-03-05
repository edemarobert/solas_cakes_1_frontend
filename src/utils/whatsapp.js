// WhatsApp Bot Integration
export const whatsappMessages = {
  greeting: 'Hello! 👋 Welcome to Solas Cakes. How can we help you celebrate today?',
  cakeInquiry: 'Tell us about your cake needs! Your event type, date, and guest count help us suggest the perfect creation.',
  cateringInquiry: 'Our catering service offers Plated Dinner, Buffet, and Cocktail Reception options. What are you interested in?',
  orderStatus: 'You can track your order status here. Please provide your order number.',
  contactInfo: 'Phone: +256 700 000 000\nEmail: info@solascakes.com\nAddress: Kampala, Uganda'
}

// Generate WhatsApp message templates
export const generateWhatsAppMessage = (type, data = {}) => {
  const businessPhone = '256700000000'
  const baseUrl = `https://wa.me/${businessPhone}`

  const messages = {
    newOrder: `Hello Solas Cakes! I'd like to place an order for a ${data.cakeType || 'custom cake'} for ${data.eventDate || 'my event'}.`,
    inquiry: `Hi! I'm interested in learning more about your ${data.service || 'cakes and catering services'}.`,
    quote: `I'd like to request a quote for ${data.guestCount || 'an'} guest${data.guestCount !== 1 ? 's' : ''} event.`,
    tasting: `Can I book a cake tasting session? My preferred dates are ${data.dates || 'flexible'}.`,
    delivery: `What's the delivery area coverage? I'm located in ${data.location || 'Kampala'}.`
  }

  const message = messages[type] || whatsappMessages.greeting
  return `${baseUrl}?text=${encodeURIComponent(message)}`
}

// Quick reply buttons
export const whatsappQuickReplies = [
  { text: 'Order a Cake', value: 'newOrder' },
  { text: 'Catering Inquiry', value: 'inquiry', data: { service: 'catering' } },
  { text: 'Request a Quote', value: 'quote' },
  { text: 'Book a Tasting', value: 'tasting' },
  { text: 'Delivery Info', value: 'delivery' }
]

// Send WhatsApp message
export const sendWhatsAppMessage = (phone = '256700000000', message = '') => {
  const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`
  window.open(url, '_blank')
}

// WhatsApp business details
export const whatsappConfig = {
  businessPhone: '+256 700 000 000',
  businessName: 'Solas Cakes',
  responseTime: 'Typically replies within 1 hour',
  availability: 'Monday - Saturday, 8 AM - 6 PM'
}
