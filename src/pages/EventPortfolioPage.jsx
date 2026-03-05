import React, { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { FaHeart, FaTrophy, FaCalendar } from 'react-icons/fa'
import { useFetchData } from '../hooks/useFetchData'
import { API_ENDPOINTS } from '../utils/apiEndpoints'
import { defaultEvents } from '../data/defaults'
import { ROUTES } from '../constants'

const EventPortfolioPage = () => {
  const { data: events, loading } = useFetchData(
    API_ENDPOINTS.EVENTS.LIST + '?page=1&limit=12',
    defaultEvents
  )

  return (
    <>
      <Helmet>
        <title>Event Portfolio - Solas Cakes</title>
        <meta name="description" content="Explore our portfolio of stunning weddings, corporate events, and celebrations." />
      </Helmet>

      {/* Hero */}
      <section className="bg-gradient-warm py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="section-title text-center">Our Portfolio</h1>
          <p className="section-subtitle text-center">
            Celebrating unforgettable moments we've had the honor to create
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}>
              <div className="text-4xl font-bold text-primary-600 mb-2">500+</div>
              <p className="text-gray-600">Events Catered</p>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
              <div className="text-4xl font-bold text-primary-600 mb-2">10K+</div>
              <p className="text-gray-600">Happy Guests</p>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
              <div className="text-4xl font-bold text-primary-600 mb-2">98%</div>
              <p className="text-gray-600">Client Satisfaction</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading && (
            <div className="flex justify-center items-center h-96">
              <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-primary-600"></div>
            </div>
          )}
          {!loading && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {events.map((event, index) => (
                <motion.div
                  key={event._id || event.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05 }}
                  className="group cursor-pointer"
                >
                  <div className="relative overflow-hidden rounded-lg h-80 mb-4 shadow-lg">
                    {event.images?.[0] && (
                    <img
                      src={event.images[0]}
                      alt={event.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  )}
                  {!event.images?.[0] && (
                    <div className="w-full h-full bg-gradient-warm flex items-center justify-center">
                      <span className="text-white text-center font-serif text-2xl">{event.title}</span>
                    </div>
                  )}
                    <div className="absolute inset-0 bg-gradient-to-t from-primary-900 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                      <div className="p-6 text-white w-full">
                        <p className="text-sm font-semibold mb-2">{event.date}</p>
                        <p className="italic">{event.testimonial || event.description}</p>
                      </div>
                    </div>
                  </div>

                  <h3 className="text-xl font-serif font-bold mb-2 text-primary-900">{event.title}</h3>
                  <div className="flex flex-wrap gap-4 text-sm text-gray-600 mb-3">
                    <span className="flex items-center gap-1">
                      <FaCalendar className="text-primary-600" /> {event.date}
                    </span>
                    <span>📍 {event.location}</span>
                    <span className="flex items-center gap-1">
                      <FaHeart className="text-accent-rose" /> {event.guests} Guests
                    </span>
                  </div>
                  <p className="text-gray-700 text-sm">{event.description}</p>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title text-center mb-12">Why Events Trust Solas Cakes</h2>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              { icon: <FaTrophy />, title: 'Award-Winning Team', desc: 'Professionally trained and experienced event specialists' },
              { icon: <FaHeart />, title: 'Personalized Service', desc: 'Every event is unique, treated with individual attention' },
              { icon: 'Q', title: 'Quality First', desc: 'Premium ingredients and meticulous attention to detail' },
              { icon: 'T', title: 'Timely Delivery', desc: 'Punctual setup and flawless execution, every time' }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="p-6 bg-gradient-warm rounded-lg"
              >
                {typeof item.icon === 'string' ? (
                  <div className="text-3xl font-serif font-bold text-primary-600 mb-3">{item.icon}</div>
                ) : (
                  <div className="text-3xl text-accent-gold mb-3">{item.icon}</div>
                )}
                <h3 className="font-serif font-bold text-lg mb-2">{item.title}</h3>
                <p className="text-gray-700">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-primary-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-serif font-bold mb-4">Let's Create Your Celebration</h2>
          <p className="text-lg mb-8 font-light">
            Inspired by our work? Let's discuss how Solas Cakes can bring your event to life
          </p>
          <a href={ROUTES.CONTACT} className="btn-primary bg-accent-gold text-primary-900">
            Schedule a Consultation
          </a>
        </div>
      </section>
    </>
  )
}

export default EventPortfolioPage
