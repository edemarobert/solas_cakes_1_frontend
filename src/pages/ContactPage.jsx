import React, { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaWhatsapp, FaClock } from 'react-icons/fa'
import toast from 'react-hot-toast'
import { BUSINESS_INFO } from '../constants'

const ContactPage = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    eventType: 'Wedding',
    eventDate: '',
    guestCount: '',
    subject: '',
    message: ''
  })

  const [isLoading, setIsLoading] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000))
      toast.success('Message sent successfully! We\'ll be in touch soon.')
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        eventType: 'Wedding',
        eventDate: '',
        guestCount: '',
        subject: '',
        message: ''
      })
    } catch (e) {
      toast.error('Error sending message. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <>
      <Helmet>
        <title>Contact Solas Cakes - Get in Touch</title>
        <meta name="description" content="Reach out to Solas Cakes for custom cakes, catering, and event planning services." />
      </Helmet>

      {/* Hero */}
      <section className="bg-gradient-warm py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="section-title text-center">Get In Touch</h1>
          <p className="section-subtitle text-center">
            Let's talk about creating your perfect celebration
          </p>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8                ">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-center p-8 bg-white rounded-lg shadow-lg card-hover"
            >
              <FaPhone className="text-4xl text-primary-600 mb-4 mx-auto" />
              <h3 className="text-lg font-serif font-bold mb-2">Phone</h3>
              <a href={`tel:${BUSINESS_INFO.phone.replace(/\s/g, '')}`} className="text-primary-600 hover:text-primary-700">
                {BUSINESS_INFO.phone}
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-center p-8 bg-white rounded-lg shadow-lg card-hover"
            >
              <FaEnvelope className="text-4xl text-primary-600 mb-4 mx-auto" />
              <h3 className="text-lg font-serif font-bold mb-2">Email</h3>
              <a href={`mailto:${BUSINESS_INFO.email}`} className="text-primary-600 hover:text-primary-700 text-sm break-all">
                {BUSINESS_INFO.email}
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-center p-8 bg-white rounded-lg shadow-lg card-hover"
            >
              <FaWhatsapp className="text-4xl text-green-500 mb-4 mx-auto" />
              <h3 className="text-lg font-serif font-bold mb-2">WhatsApp</h3>
              <a href={`https://wa.me/${BUSINESS_INFO.phoneRaw}`} target="_blank" rel="noopener noreferrer" className="text-green-500 hover:text-green-600">
                {BUSINESS_INFO.phone}
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-center p-8 bg-white rounded-lg shadow-lg card-hover"
            >
              <FaClock className="text-4xl text-primary-600 mb-4 mx-auto" />
              <h3 className="text-lg font-serif font-bold mb-2">Hours</h3>
              <div className="text-sm text-gray-600">
                <p>Mon - Fri: 8AM - 6PM</p>
                <p>Sat: 9AM - 4PM</p>
              </div>
            </motion.div>
          </div>

          {/* Main Content Grid */}
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
            >
              <h2 className="text-3xl font-serif font-bold mb-6 text-primary-900">Send us a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name *</label>
                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-600"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Email *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-600"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Phone *</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-600"
                      placeholder="+256 700 000 000"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Event Type</label>
                    <select
                      name="eventType"
                      value={formData.eventType}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-600"
                    >
                      <option>Wedding</option>
                      <option>Birthday</option>
                      <option>Corporate</option>
                      <option>Anniversary</option>
                      <option>Other</option>
                    </select>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Event Date</label>
                    <input
                      type="date"
                      name="eventDate"
                      value={formData.eventDate}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-600"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Guest Count</label>
                    <input
                      type="number"
                      name="guestCount"
                      value={formData.guestCount}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-600"
                      placeholder="Expected guests"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Subject</label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-600"
                    placeholder="What's this about?"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Message *</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="6"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-600 resize-none"
                    placeholder="Tell us more about your celebration..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            </motion.div>

            {/* Map and Additional Info */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
            >
              <h2 className="text-3xl font-serif font-bold mb-6 text-primary-900">Visit Us</h2>

              {/* Map Placeholder */}
              <div className="w-full h-96 bg-gray-200 rounded-lg mb-6 flex items-center justify-center overflow-hidden">
                <iframe
                  title="Solas Cakes Location"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.808143267343!2d32.58498!3d0.346099!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMMDCsDIwJzQ3LjYiTiAzMsKwMzUnMDMuMiJF!5e0!3m2!1sen!2sug!4v1234567890"
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>

              <div className="bg-white p-8 rounded-lg shadow-lg">
                <h3 className="text-xl font-serif font-bold mb-4 text-primary-900">Kampala, Uganda</h3>
                <p className="text-gray-700 mb-6">
                  Visit our showroom and kitchen to see our work in person. We're located in the heart of Kampala, easily accessible from all major areas.
                </p>

                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <FaMapMarkerAlt className="text-primary-600 text-lg mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-gray-900">Address</p>
                      <p className="text-gray-600">Kampala, Uganda</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <FaClock className="text-primary-600 text-lg mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-gray-900">Business Hours</p>
                      <p className="text-gray-600">Monday - Friday: 8:00 AM - 6:00 PM</p>
                      <p className="text-gray-600">Saturday: 9:00 AM - 4:00 PM</p>
                      <p className="text-gray-600">Sunday: Closed</p>
                    </div>
                  </div>
                </div>

                <button className="btn-primary w-full mt-6 flex items-center justify-center gap-2">
                  <FaWhatsapp /> Chat on WhatsApp
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title text-center mb-12">Frequently Asked Questions</h2>

          <div className="space-y-4">
            {[
              {
                q: 'How far in advance should I book?',
                a: 'We recommend booking 4-6 weeks in advance for custom cakes and catering services. For major events like weddings, 2-3 months notice is ideal.'
              },
              {
                q: 'Do you offer consultations?',
                a: 'Yes! We provide complimentary consultations to discuss your event needs and vision.'
              },
              {
                q: 'Can you accommodate dietary restrictions?',
                a: 'Absolutely. We can prepare vegan, gluten-free, nut-free, and other dietary-specific options.'
              },
              {
                q: 'What is your delivery area?',
                a: 'We deliver throughout Kampala and surrounding areas. Contact us for areas outside Kampala.'
              }
            ].map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="bg-white p-6 rounded-lg shadow"
              >
                <h4 className="font-serif font-bold text-lg text-primary-900 mb-2">{faq.q}</h4>
                <p className="text-gray-700">{faq.a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export default ContactPage
