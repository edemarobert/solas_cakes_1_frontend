import React, { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { FaCheck, FaTrophy } from 'react-icons/fa'
import { useFetchMultiple } from '../hooks/useFetchData'
import { API_ENDPOINTS } from '../utils/apiEndpoints'
import { ROUTES, COMPANY_VALUES } from '../constants'
import { defaultCakes, defaultTestimonials } from '../data/defaults'
import VideoCarousel from '../components/VideoCarousel'
import TestimonialsCarousel from '../components/TestimonialsCarousel'

const HomePage = () => {
  // Memoize endpoints to prevent recreating array on every render
  const endpoints = useMemo(() => [
    { 
      url: API_ENDPOINTS.CAKES.FEATURED + '&limit=3',
      fallback: defaultCakes 
    },
    { 
      url: API_ENDPOINTS.TESTIMONIALS.FEATURED + '&limit=3',
      fallback: defaultTestimonials 
    }
  ], [])

  // Fetch featured cakes and testimonials concurrently
  const { data: [featuredCakes, testimonials], loading } = useFetchMultiple(endpoints)

  return (
    <>
      <Helmet>
        <title>Solas Cakes - Premium Wedding Cakes & Event Planning in Uganda</title>
        <meta name="description" content="Artisanal custom cakes and full-service event planning in Kampala, Uganda. From wedding cakes to catering services." />
      </Helmet>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <VideoCarousel autoPlayInterval={6000} showBrandContent={false} />
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title text-center mb-12">Why Choose Solas Cakes?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {COMPANY_VALUES.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="text-center p-6 card-hover rounded-lg"
              >
                <FaTrophy className="text-4xl text-accent-gold mx-auto mb-4" />
                <h3 className="text-xl font-serif font-bold mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Cakes */}
      <section className="py-20 bg-gradient-warm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title text-center mb-12">Featured Creations</h2>
          {loading ? (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
            </div>
          ) : featuredCakes.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {featuredCakes.map((cake) => (
                <motion.div
                  key={cake._id}
                  whileHover={{ scale: 1.05 }}
                  className="bg-white rounded-lg overflow-hidden shadow-lg card-hover"
                >
                  {cake.images?.[0] && (
                    <img
                      src={cake.images[0]}
                      alt={cake.name}
                      className="w-full h-64 object-cover"
                    />
                  )}
                  <div className="p-6">
                    <h3 className="text-xl font-serif font-bold mb-2">{cake.name}</h3>
                    <p className="text-gray-600 mb-2 text-sm">{cake.description?.substring(0, 60) || cake.flavors?.join(', ')}...</p>
                    <p className="text-primary-600 font-bold mb-4">UGX {cake.basePrice?.toLocaleString()}</p>
                    <Link to={ROUTES.SHOP} className="text-primary-600 font-semibold hover:text-primary-700">
                      View Details →
                    </Link>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg">Featured cakes loading... Please visit our Shop to browse all our delicious creations.</p>
              <Link to={ROUTES.SHOP} className="btn-primary mt-6 inline-block">
                Browse All Cakes
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title text-center mb-12">What Our Clients Say</h2>
          <TestimonialsCarousel 
            testimonials={testimonials && testimonials.length > 0 ? testimonials : []}
            autoPlayInterval={5000}
          />
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-serif font-bold mb-4">Ready to Celebrate?</h2>
          <p className="text-xl mb-8 font-light">
            Let's create something magical together. Book your consultation today!
          </p>
          <Link to={ROUTES.CONTACT} className="btn-primary inline-block">
            Get In Touch
          </Link>
        </div>
      </section>
    </>
  )
}

export default HomePage
