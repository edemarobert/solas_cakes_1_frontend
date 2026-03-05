import React, { useState, useEffect, useCallback } from 'react'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { FaStar, FaQuoteLeft, FaUser, FaComment } from 'react-icons/fa'
import toast from 'react-hot-toast'
import { useAuth } from '../context/AuthProvider'

const TestimonialsPage = () => {
  const { api } = useAuth()
  const [testimonials, setTestimonials] = useState([])
  const [loading, setLoading] = useState(true)
  const [filterRating, setFilterRating] = useState(0)

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    rating: 5,
    comment: '',
    occasion: 'Wedding'
  })

  const defaultTestimonials = [
    {
      _id: 1,
      clientName: 'Sarah Nakambi',
      rating: 5,
      comment: 'Absolutely stunning wedding cake! The attention to detail was incredible, and it tasted even better than it looked. Margaret and team were so professional and responsive throughout the entire process.',
      eventType: 'Wedding',
      date: 'Dec 2024'
    },
    {
      _id: 2,
      clientName: 'James Mwesigwa',
      rating: 5,
      comment: 'For our corporate event, Solas Cakes provided both catering and a beautiful cake. Every guest was impressed. The professionalism and quality of work exceeded our expectations.',
      eventType: 'Corporate Event',
      date: 'Nov 2024'
    },
    {
      _id: 3,
      clientName: 'Emily Adhiambo',
      rating: 4,
      comment: 'My daughter\'s birthday was made extra special with the custom cake design. The team was very accommodating with our requests and delivered on time. Highly recommended!',
      eventType: 'Birthday',
      date: 'Oct 2024'
    },
    {
      _id: 4,
      clientName: 'David Ssemanda',
      rating: 5,
      comment: 'Wedding cupcakes and cake service was flawless. From initial consultation to delivery day, everything was perfectly organized. The taste and presentation were world-class.',
      eventType: 'Wedding',
      date: 'Sep 2024'
    },
    {
      _id: 5,
      clientName: 'Grace Okonya',
      rating: 5,
      comment: 'The custom cake builder made it so easy to design exactly what I wanted. The final product was perfect! The delivery was smooth and the cake arrived in pristine condition.',
      eventType: 'Anniversary',
      date: 'Aug 2024'
    },
    {
      _id: 6,
      clientName: 'Robert Kato',
      rating: 4,
      comment: 'Ordered catering for a family gathering. The service was impeccable, food was delicious, and presentation was beautiful. Will definitely use Solas Cakes again.',
      eventType: 'Family Event',
      date: 'Jul 2024'
    }
  ]

  const fetchTestimonials = useCallback(async () => {
    try {
      const response = await api.get('/testimonials?page=1&limit=12')
      setTestimonials(response.data.testimonials || [])
    } catch (error) {
      console.error('Error fetching testimonials:', error)
      toast.error('Using demo testimonials')
      setTestimonials(defaultTestimonials)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchTestimonials()
  }, [])

  const filteredTestimonials = filterRating > 0
    ? testimonials.filter(t => t.rating === filterRating)
    : testimonials

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!formData.name || !formData.email || !formData.comment) {
      toast.error('Please fill in all required fields')
      return
    }
    
    try {
      await api.post('/testimonials', {
        clientName: formData.name,
        email: formData.email,
        rating: formData.rating,
        testimonialText: formData.comment,
        eventType: formData.occasion
      })
      toast.success('Thank you! Your review will be posted after moderation.')
      setFormData({
        name: '',
        email: '',
        rating: 5,
        comment: '',
        occasion: 'Wedding'
      })
    } catch (error) {
      console.error('Error submitting testimonial:', error)
      toast.error('Failed to submit review. Please try again.')
    }
  }

  const avgRating = (testimonials.reduce((sum, t) => sum + t.rating, 0) / testimonials.length).toFixed(1)

  return (
    <>
      <Helmet>
        <title>Customer Reviews & Testimonials - Solas Cakes</title>
        <meta name="description" content="Read authentic customer testimonials about Solas Cakes services" />
      </Helmet>

      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-gradient-warm py-12">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <h1 className="text-4xl font-serif font-bold text-primary-900 mb-4">Customer Reviews</h1>
              <p className="text-gray-600 text-lg">What our clients say about Solas Cakes</p>

              {/* Average Rating */}
              <div className="mt-8 inline-block bg-white rounded-lg shadow-lg p-6">
                <div className="flex items-center gap-4">
                  <div>
                    <div className="text-4xl font-bold text-primary-600">{avgRating}</div>
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, i) => (
                        <FaStar
                          key={i}
                          className={i < Math.round(avgRating) ? 'text-yellow-400' : 'text-gray-300'}
                        />
                      ))}
                    </div>
                    <p className="text-sm text-gray-600 mt-1">Based on {testimonials.length} reviews</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Reviews List */}
            <div className="lg:col-span-2">
              {/* Filter */}
              <div className="mb-8 flex gap-2 flex-wrap">
                <button
                  onClick={() => setFilterRating(0)}
                  className={`px-4 py-2 rounded-full font-semibold transition-all ${
                    filterRating === 0
                      ? 'bg-primary-600 text-white'
                      : 'bg-white border border-gray-300 text-gray-700 hover:border-primary-600'
                  }`}
                >
                  All Reviews
                </button>
                {[5, 4, 3].map(rating => (
                  <button
                    key={rating}
                    onClick={() => setFilterRating(rating)}
                    className={`px-4 py-2 rounded-full font-semibold transition-all flex gap-1 items-center ${
                      filterRating === rating
                        ? 'bg-primary-600 text-white'
                        : 'bg-white border border-gray-300 text-gray-700 hover:border-primary-600'
                    }`}
                  >
                    {rating} <FaStar size={14} />
                  </button>
                ))}
              </div>

              {/* Reviews */}
              {loading && (
                <div className="flex justify-center items-center h-96">
                  <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-primary-600"></div>
                </div>
              )}
              {!loading && (
                <div className="space-y-6">
                  {filteredTestimonials.map((testimonial, index) => (
                    <motion.div
                      key={testimonial._id || testimonial.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
                    >
                      {/* Quote Icon */}
                      <FaQuoteLeft className="text-primary-300 text-2xl mb-3" />

                      {/* Rating */}
                      <div className="flex gap-1 mb-3">
                        {[...Array(5)].map((_, i) => (
                          <FaStar
                            key={i}
                            className={i < (testimonial.rating || 5) ? 'text-yellow-400' : 'text-gray-300'}
                            size={16}
                          />
                        ))}
                      </div>

                      {/* Comment */}
                      <p className="text-gray-700 mb-4 leading-relaxed italic">"{testimonial.testimonialText || testimonial.comment}"</p>

                      {/* Author Info */}
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-warm flex items-center justify-center text-white font-bold text-sm">
                          {(testimonial.clientName || testimonial.name || 'U').charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <p className="font-semibold text-gray-900">{testimonial.clientName || testimonial.name}</p>
                          <p className="text-sm text-gray-500">{testimonial.eventType || testimonial.occasion} • {testimonial.date || (testimonial.createdAt ? new Date(testimonial.createdAt).toLocaleDateString() : 'N/A')}</p>
                        </div>
                      </div>

                      {/* Verified Badge */}
                      {testimonial.verified !== false && (
                        <div className="text-xs text-green-600 font-semibold">✓ Verified Customer</div>
                      )}
                    </motion.div>
                  ))}
                </div>
              )}

              {!loading && filteredTestimonials.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-gray-600">No reviews found for this rating.</p>
                </div>
              )}
            </div>

            {/* Review Form */}
            <div className="lg:col-span-1">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-white rounded-lg shadow-lg p-6 sticky top-24"
              >
                <h2 className="text-2xl font-serif font-bold text-primary-900 mb-4 flex items-center gap-2">
                  <FaComment /> Share Your Experience
                </h2>

                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Name */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-1">Your Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="John Doe"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-600"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-1">Email *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="john@example.com"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-600"
                    />
                  </div>

                  {/* Rating */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-2">Rating *</label>
                    <div className="flex gap-2">
                      {[1, 2, 3, 4, 5].map(rating => (
                        <button
                          key={rating}
                          type="button"
                          onClick={() => setFormData(prev => ({ ...prev, rating }))}
                          className="p-1 transition-transform hover:scale-110"
                        >
                          <FaStar
                            size={24}
                            className={formData.rating >= rating ? 'text-yellow-400' : 'text-gray-300'}
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Occasion */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-1">Occasion</label>
                    <select
                      name="occasion"
                      value={formData.occasion}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-600"
                    >
                      <option>Wedding</option>
                      <option>Birthday</option>
                      <option>Corporate Event</option>
                      <option>Anniversary</option>
                      <option>Other</option>
                    </select>
                  </div>

                  {/* Review Text */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-900 mb-1">Your Review *</label>
                    <textarea
                      name="comment"
                      value={formData.comment}
                      onChange={handleInputChange}
                      placeholder="Share your experience with Solas Cakes..."
                      rows="4"
                      maxLength="500"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-600 resize-none"
                    />
                    <p className="text-xs text-gray-500 mt-1">{formData.comment.length}/500 characters</p>
                  </div>

                  <button type="submit" className="btn-primary w-full">
                    Submit Review
                  </button>

                  <p className="text-xs text-gray-500 text-center mt-3">
                    Your review will appear after moderation
                  </p>
                </form>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default TestimonialsPage
