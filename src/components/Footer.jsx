import React from 'react'
import { Link } from 'react-router-dom'
import { FaFacebook, FaInstagram, FaWhatsapp, FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa'
import { ROUTES, BUSINESS_INFO, SOCIAL_MEDIA } from '../constants'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-primary-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* About */}
          <div>
            <h3 className="text-2xl font-serif font-bold mb-4">{BUSINESS_INFO.name}</h3>
            <p className="text-gray-300 text-sm">
              Crafting artisanal cakes and planning unforgettable celebrations in Uganda.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-serif font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to={ROUTES.HOME} className="hover:text-accent-gold transition-colors">Home</Link></li>
              <li><Link to={ROUTES.SHOP} className="hover:text-accent-gold transition-colors">Shop</Link></li>
              <li><Link to={ROUTES.CATERING} className="hover:text-accent-gold transition-colors">Catering</Link></li>
              <li><Link to={ROUTES.EVENTS} className="hover:text-accent-gold transition-colors">Portfolio</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-serif font-bold mb-4">Contact</h4>
            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-2">
                <FaPhone className="text-accent-gold" />
                <a href={`tel:${BUSINESS_INFO.phone.replace(/\s/g, '')}`} className="hover:text-accent-gold transition-colors">{BUSINESS_INFO.phone}</a>
              </div>
              <div className="flex items-center gap-2">
                <FaEnvelope className="text-accent-gold" />
                <a href={`mailto:${BUSINESS_INFO.email}`} className="hover:text-accent-gold transition-colors">{BUSINESS_INFO.email}</a>
              </div>
              <div className="flex items-center gap-2">
                <FaMapMarkerAlt className="text-accent-gold" />
                <span>{BUSINESS_INFO.location}</span>
              </div>
            </div>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-lg font-serif font-bold mb-4">Follow Us</h4>
            <div className="flex gap-4">
              <a href={SOCIAL_MEDIA.facebook} target="_blank" rel="noopener noreferrer" className="text-2xl hover:text-accent-gold transition-colors">
                <FaFacebook />
              </a>
              <a href={SOCIAL_MEDIA.instagram} target="_blank" rel="noopener noreferrer" className="text-2xl hover:text-pink-400 transition-colors">
                <FaInstagram />
              </a>
              <a href={SOCIAL_MEDIA.whatsapp} target="_blank" rel="noopener noreferrer" className="text-2xl hover:text-green-400 transition-colors">
                <FaWhatsapp />
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-primary-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © {currentYear} Solas Cakes. All rights reserved.
            </p>
            <div className="flex gap-6 mt-4 md:mt-0 text-sm">
              <a href="#" className="text-gray-400 hover:text-accent-gold transition-colors">Privacy Policy</a>
              <a href="#" className="text-gray-400 hover:text-accent-gold transition-colors">Terms of Service</a>
              <a href="#" className="text-gray-400 hover:text-accent-gold transition-colors">Sitemap</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
