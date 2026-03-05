import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { FaBars, FaTimes, FaPhone, FaInstagram, FaWhatsapp, FaUser, FaSignOutAlt, FaLock, FaChevronDown } from 'react-icons/fa'
import { motion } from 'framer-motion'
import Cart from './Cart'
import { useAuth } from '../context/AuthProvider'
import { ROUTES, BUSINESS_INFO } from '../constants'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
//   const [isScrolled, setIsScrolled] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isMoreOpen, setIsMoreOpen] = useState(false);
  const { isAuthenticated, isAdmin, user, logout } = useAuth()
  const navigate = useNavigate()

  const toggleMenu = () => setIsOpen(!isOpen)

  const handleLogout = async () => {
    await logout()
    setIsUserMenuOpen(false)
    navigate('/')
  }

//   useEffect(() => {
//     const handleSroll = () => {
//         if ( window.scrollY > 50) {
//             setIsScrolled(true);
//         } else {
//             setIsScrolled(false);
//         }
//     }
//     window.addEventListener('scroll', handleSroll);
//     return () => window.removeEventListener('scroll', handleSroll);
//   }, [])

  const navLinks = [
    { name: 'Home', path: ROUTES.HOME },
    { name: 'Shop', path: ROUTES.SHOP },
    { name: 'Custom Cake', path: ROUTES.CUSTOM_BUILDER },
    { name: 'Catering', path: ROUTES.CATERING },
    { name: 'Portfolio', path: ROUTES.EVENTS },
    { name: 'Reviews', path: ROUTES.TESTIMONIALS },
    { name: 'About', path: ROUTES.ABOUT },
    { name: 'Contact', path: ROUTES.CONTACT },
  ]

  return (
    <nav className={`top-0 z-50  bg-white shadow-md`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to={ROUTES.HOME} className="flex items-center">
            <h1 className="text-3xl font-serif font-bold bg-gradient-to-r from-primary-600 to-primary-800 bg-clip-text text-transparent">
              Solas
            </h1>
            <span className="text-xl font-serif ml-1 text-primary-600">Cakes</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.slice(0, 4).map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className="text-gray-700 hover:text-primary-600 font-medium transition-colors duration-300"
              >
                {link.name}
              </Link>
            ))}
            
            {/* More Dropdown */}
            <div className="relative">
              <button
                onClick={() => setIsMoreOpen(!isMoreOpen)}
                className="flex items-center gap-2 text-gray-700 hover:text-primary-600 font-medium transition-colors duration-300"
              >
                More
                <FaChevronDown className={`text-sm transition-transform ${isMoreOpen ? 'rotate-180' : ''}`} />
              </button>
              
              {isMoreOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="absolute top-full mt-2 left-0 bg-white rounded-lg shadow-lg border border-gray-200 min-w-40 z-50"
                >
                  {navLinks.slice(4).map((link) => (
                    <Link
                      key={link.name}
                      to={link.path}
                      className="block px-4 py-3 text-gray-700 hover:bg-primary-50 hover:text-primary-600 border-b last:border-b-0"
                      onClick={() => setIsMoreOpen(false)}
                    >
                      {link.name}
                    </Link>
                  ))}
                </motion.div>
              )}
            </div>
          </div>

          {/* Right Icons */}
          <div className="hidden md:flex items-center space-x-4">
            <a href={`tel:${BUSINESS_INFO.phone.replace(/\s/g, '')}`} className="text-primary-600 hover:text-primary-700 text-xl">
              <FaPhone />
            </a>
            <a href={`https://wa.me/${BUSINESS_INFO.phoneRaw}`} target="_blank" rel="noopener noreferrer" className="text-green-500 hover:text-green-600 text-xl">
              <FaWhatsapp />
            </a>
            <Cart />

            {/* Auth Section */}
            {isAuthenticated ? (
              <div className="relative">
                <button
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
                >
                  <FaUser /> {user?.firstName}
                </button>

                {isUserMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="absolute top-full mt-2 right-0 bg-white rounded-lg shadow-lg border border-gray-200 min-w-48 z-50"
                  >
                    <Link
                      to={ROUTES.PROFILE}
                      className="flex items-center gap-2 px-4 py-3 text-gray-700 hover:bg-gray-100 border-b"
                      onClick={() => setIsUserMenuOpen(false)}
                    >
                      <FaUser /> My Profile
                    </Link>
                    {isAdmin && (
                      <Link
                        to={ROUTES.ADMIN_DASHBOARD}
                        className="flex items-center gap-2 px-4 py-3 text-gray-700 hover:bg-gray-100 border-b"
                        onClick={() => setIsUserMenuOpen(false)}
                      >
                        <FaLock /> Admin Dashboard
                      </Link>
                    )}
                    <button
                      onClick={handleLogout}
                      className="w-full text-left flex items-center gap-2 px-4 py-3 text-red-600 hover:bg-red-50"
                    >
                      <FaSignOutAlt /> Logout
                    </button>
                  </motion.div>
                )}
              </div>
            ) : (
              <div className="flex gap-2">
                <Link
                  to={ROUTES.LOGIN}
                  className="px-4 py-2 text-primary-600 border border-primary-600 rounded-lg hover:bg-primary-50 font-semibold"
                >
                  Login
                </Link>
                <Link
                  to={ROUTES.REGISTER}
                  className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 font-semibold"
                >
                  Register
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden text-gray-700" onClick={toggleMenu}>
            {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden pb-4"
          >
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className="block py-2 text-gray-700 hover:text-primary-600 font-medium"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            ))}

            {/* Mobile Auth Section */}
            <div className="border-t pt-4 mt-4">
              {isAuthenticated ? (
                <>
                  <Link
                    to={ROUTES.PROFILE}
                    className="flex items-center gap-2 py-2 text-gray-700 hover:text-primary-600"
                    onClick={() => setIsOpen(false)}
                  >
                    <FaUser /> Profile
                  </Link>
                  {isAdmin && (
                    <Link
                      to={ROUTES.ADMIN_DASHBOARD}
                      className="flex items-center gap-2 py-2 text-gray-700 hover:text-primary-600"
                      onClick={() => setIsOpen(false)}
                    >
                      <FaLock /> Admin
                    </Link>
                  )}
                  <button
                    onClick={() => {
                      handleLogout()
                      setIsOpen(false)
                    }}
                    className="flex items-center gap-2 py-2 text-red-600 hover:text-red-700 w-full"
                  >
                    <FaSignOutAlt /> Logout
                  </button>
                </>
              ) : (
                <div className="flex gap-2">
                  <Link
                    to={ROUTES.LOGIN}
                    className="flex-1 px-4 py-2 text-center text-primary-600 border border-primary-600 rounded-lg hover:bg-primary-50 font-semibold"
                    onClick={() => setIsOpen(false)}
                  >
                    Login
                  </Link>
                  <Link
                    to={ROUTES.REGISTER}
                    className="flex-1 px-4 py-2 text-center bg-primary-600 text-white rounded-lg hover:bg-primary-700 font-semibold"
                    onClick={() => setIsOpen(false)}
                  >
                    Register
                  </Link>
                </div>
              )}
            </div>

            <div className="flex items-center gap-4 mt-4 pt-4 border-t">
              <a href={`tel:${BUSINESS_INFO.phone.replace(/\s/g, '')}`} className="text-primary-600 text-xl">
                <FaPhone />
              </a>
              <a href={`https://wa.me/${BUSINESS_INFO.phoneRaw}`} target="_blank" rel="noopener noreferrer" className="text-green-500 text-xl">
                <FaWhatsapp />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-pink-600 text-xl">
                <FaInstagram />
              </a>
            </div>
          </motion.div>
        )}
      </div>
    </nav>
  )
}

export default Navbar
