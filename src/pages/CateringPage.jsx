import React, { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FaUsers, FaUtensils, FaWineGlassAlt } from 'react-icons/fa'
import { useFetchData } from '../hooks/useFetchData'
import { API_ENDPOINTS } from '../utils/apiEndpoints'
import { ROUTES } from '../constants'

const CateringPage = () => {
  const [activeTab, setActiveTab] = useState('0')

  // Fetch catering services from API with fallback
  const { data: services, loading } = useFetchData(
    API_ENDPOINTS.CATERING.LIST,
    defaultCateringServices
  )

  return (
    <>
      <Helmet>
        <title>Catering Services - Solas Cakes</title>
        <meta name="description" content="Full-service catering for weddings, corporate events, and celebrations in Uganda." />
      </Helmet>

      {/* Hero */}
      <section className="bg-gradient-warm py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="section-title text-center">Premium Catering Services</h1>
          <p className="section-subtitle text-center">
            Exquisite catering for every occasion, customized to your vision
          </p>
        </div>
      </section>

      {/* Service Options */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {services.map((service, index) => (
              <motion.button
                key={service._id || index}
                onClick={() => setActiveTab(String(index))}
                whileHover={{ scale: 1.05 }}
                className={`p-8 rounded-lg border-2 transition-all text-left ${
                  activeTab === String(index)
                    ? 'bg-primary-600 text-white border-primary-600'
                    : 'bg-white border-gray-300 hover:border-primary-600'
                }`}
              >
                <div className={`mb-4 text-4xl text-accent-gold`}>
                  {index === 0 && <FaUtensils />}
                  {index === 1 && <FaWineGlassAlt />}
                  {index === 2 && <FaUsers />}
                </div>
                <h3 className="text-2xl font-serif font-bold mb-3">{service.serviceName}</h3>
                <p className={`mb-4 ${activeTab === String(index) ? 'text-white' : 'text-gray-600'}`}>
                  {service.description}
                </p>
                <p className={`text-lg font-bold ${activeTab === String(index) ? 'text-primary-100' : 'text-primary-600'}`}>
                  From UGX {service.pricePerPerson?.toLocaleString()}
                </p>
              </motion.button>
            ))}
          </div>

          {/* Active Service Details */}
          {!loading && services[parseInt(activeTab)] && (
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-lg shadow-lg p-8 md:p-12"
            >
              {(() => {
                const service = services[parseInt(activeTab)]
                return (
                  <div>
                    <h2 className="text-3xl font-serif font-bold mb-8">{service.serviceName}</h2>

                    {/* Features */}
                    <div className="grid md:grid-cols-2 gap-8 mb-12">
                      <div>
                        <h3 className="text-xl font-serif font-bold mb-4">What's Included</h3>
                        <ul className="space-y-3">
                          {service.inclusions?.map((feature, index) => (
                            <li key={index} className="flex items-center gap-3">
                              <span className="text-accent-gold text-xl">✓</span>
                              <span className="text-gray-700">{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Menu Items */}
                      <div>
                        <h3 className="text-xl font-serif font-bold mb-4">Sample Menu Items</h3>
                        {service.menuItems?.map((section, index) => (
                          <div key={index} className="mb-6">
                            <h4 className="font-semibold text-primary-900 mb-2">{section.category}</h4>
                            <p className="text-gray-700 text-sm">{section.description}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* CTA */}
                    <Link to={ROUTES.CONTACT} className="btn-primary">
                      Request a Quote
                    </Link>
                  </div>
                )
              })()}
            </motion.div>
          )}
        </div>
      </section>

      {/* Process Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title text-center mb-12">Our Catering Process</h2>

          <div className="space-y-8">
            {[
              { step: 1, title: 'Initial Consultation', desc: 'Discuss your vision, guest count, and dietary requirements' },
              { step: 2, title: 'Menu Planning', desc: 'Customize your perfect menu from our offerings' },
              { step: 3, title: 'Tasting Session', desc: 'Sample our dishes and finalize your selections' },
              { step: 4, title: 'Day of Event', desc: 'Professional setup, service, and cleanup included' }
            ].map((item) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                className="flex gap-6"
              >
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-md bg-primary-600 text-white text-lg font-bold">
                    {item.step}
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-serif font-bold mb-2">{item.title}</h3>
                  <p className="text-gray-600">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export default CateringPage
