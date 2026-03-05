import React, { useState, useEffect, useCallback } from 'react'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { Link, useNavigate } from 'react-router-dom'
import { FaFilter, FaShoppingCart } from 'react-icons/fa'
import { useAuth } from '../context/AuthProvider'
import { ROUTES } from '../constants'
import AddToCartModal from '../components/AddToCartModal'
import toast from 'react-hot-toast'

const ShopPage = () => {
  const { api } = useAuth()
  const navigate = useNavigate()
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [selectedSize, setSelectedSize] = useState('All')
  const [cakes, setCakes] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [selectedCakeForCart, setSelectedCakeForCart] = useState(null)
  const [isAddToCartModalOpen, setIsAddToCartModalOpen] = useState(false)

  const categories = ['All', 'Wedding', 'Birthday', 'Corporate', 'Anniversary']
  const sizes = ['All', 'Small (4-6 servings)', 'Medium (8-12 servings)', 'Large (15-20 servings)', 'Extra Large (25+ servings)']

  // Fetch cakes from backend
  const fetchCakes = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)
      
      const params = new URLSearchParams({
        page,
        limit: 12
      })
      
      if (selectedCategory !== 'All') {
        params.append('category', selectedCategory)
      }

      const response = await api.get(`/cakes?${params}`)
      setCakes(response.data.cakes || [])
      setTotalPages(response.data.pages || 1)
    } catch (err) {
      setError('Failed to load cakes. Using demo data.')
      toast.error('Failed to load cakes from server')
      console.error('Error fetching cakes:', err)
      // Fallback to demo data
      setCakes([])
    } finally {
      setLoading(false)
    }
  }, [api, selectedCategory, page])

  useEffect(() => {
    fetchCakes()
  }, [selectedCategory, page])

  const filteredCakes = cakes.filter(
    cake => selectedCategory === 'All' || cake.category === selectedCategory
  )

  return (
    <>
      <Helmet>
        <title>Custom Cake Shop - Solas Cakes</title>
        <meta name="description" content="Explore our selection of custom cakes for weddings, birthdays, corporate events, and more." />
      </Helmet>

      {/* Hero */}
      <section className="bg-gradient-warm py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center">
          <h1 className="section-title text-center">Our Cake Collection</h1>
          <p className="section-subtitle  ">
            Handcrafted cakes for every celebration. Customize your perfect cake today!
          </p>
        </div>
      </section>

      {/* Filters and Products */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar Filters */}
            <div className="lg:w-64 flex-shrink-0">
              <div className="bg-white p-6 rounded-lg shadow-md sticky top-24">
                <h3 className="text-lg font-serif font-bold mb-6 flex items-center gap-2">
                  <FaFilter /> Filters
                </h3>

                {/* Category Filter */}
                <div className="mb-6">
                  <h4 className="font-semibold mb-3 text-primary-900">Category</h4>
                  <div className="space-y-2">
                    {categories.map(category => (
                      <label key={category} className="flex items-center cursor-pointer">
                        <input
                          type="radio"
                          name="category"
                          value={category}
                          checked={selectedCategory === category}
                          onChange={(e) => setSelectedCategory(e.target.value)}
                          className="mr-3"
                        />
                        <span className="text-gray-700">{category}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Size Filter */}
                <div>
                  <h4 className="font-semibold mb-3 text-primary-900">Size</h4>
                  <div className="space-y-2">
                    {sizes.map(size => (
                      <label key={size} className="flex items-center cursor-pointer">
                        <input
                          type="radio"
                          name="size"
                          value={size}
                          checked={selectedSize === size}
                          onChange={(e) => setSelectedSize(e.target.value)}
                          className="mr-3"
                        />
                        <span className="text-gray-700 text-sm">{size}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Clear Filters */}
                <button
                  onClick={() => { setSelectedCategory('All'); setSelectedSize('All') }}
                  className="btn-secondary w-full mt-6"
                >
                  Clear Filters
                </button>
              </div>
            </div>

            {/* Products Grid */}
            <div className="flex-1">
              {loading ? (
                <div className="flex items-center justify-center py-12">
                  <div className="text-center">
                    <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mb-4"></div>
                    <p className="text-gray-600">Loading cakes...</p>
                  </div>
                </div>
              ) : error ? (
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
                  <p className="text-yellow-700 text-sm">{error}</p>
                </div>
              ) : null}

              {filteredCakes.length > 0 ? (
                <div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredCakes.map((cake, index) => (
                      <motion.div
                        key={cake._id}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className="bg-white rounded-lg overflow-hidden shadow-lg card-hover group cursor-pointer"
                        onClick={() => navigate(ROUTES.PRODUCT_DETAILS.replace(':productId', cake._id))}
                      >
                        <div className="relative overflow-hidden h-64 bg-gradient-warm">
                          {cake.images?.[0] ? (
                            <img
                              src={cake.images[0]}
                              alt={cake.name}
                              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center">
                              <div className="text-center">
                                <p className="text-white font-serif text-2xl">{cake.name}</p>
                              </div>
                            </div>
                          )}
                          <div className="absolute top-4 right-4 bg-primary-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                            {cake.category}
                          </div>
                        </div>

                        <div className="p-6">
                          <h3 className="text-lg font-serif font-bold mb-2 text-primary-900">{cake.name}</h3>
                          <p className="text-sm text-gray-600 mb-3">{cake.description && cake.description.substring(0, 60)}...</p>

                          {/* Flavors */}
                          {cake.flavors && cake.flavors.length > 0 && (
                            <div className="mb-4">
                              <p className="text-xs font-semibold text-gray-500 uppercase">Flavors</p>
                              <div className="flex flex-wrap gap-2 mt-2">
                                {cake.flavors.slice(0, 3).map(flavor => (
                                  <span key={flavor} className="bg-primary-100 text-primary-700 px-2 py-1 rounded text-xs">
                                    {flavor}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Rating */}
                          {cake.rating && (
                            <div className="flex items-center gap-2 mb-4">
                              <span className="text-yellow-400">{'★'.repeat(Math.floor(cake.rating))}</span>
                              <span className="text-sm text-gray-600">({cake.rating})</span>
                            </div>
                          )}

                          {/* Price and Button */}
                          <div className="flex justify-between items-center pt-4 border-t border-gray-200 gap-4">
                            <div>
                              <p className="text-xs text-gray-500">From</p>
                              <p className="text-2xl font-bold text-primary-600">UGX {cake.basePrice?.toLocaleString()}</p>
                            </div>
                            <div className="flex gap-2">
                              <button 
                                onClick={(e) => {
                                  e.stopPropagation()
                                  navigate(ROUTES.PRODUCT_DETAILS.replace(':productId', cake._id))
                                }}
                                className="btn-secondary flex-1 text-xs py-2"
                              >
                                Details
                              </button>
                              <button 
                                onClick={(e) => {
                                  e.stopPropagation()
                                  setSelectedCakeForCart(cake)
                                  setIsAddToCartModalOpen(true)
                                }}
                                className="btn-primary flex items-center justify-center gap-1 py-2 px-3"
                              >
                                <FaShoppingCart className="text-sm" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  {/* Pagination */}
                  {totalPages > 1 && (
                    <div className="mt-8 flex justify-center gap-2">
                      {Array.from({ length: totalPages }, (_, i) => i + 1).map(pageNum => (
                        <button
                          key={pageNum}
                          onClick={() => setPage(pageNum)}
                          className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
                            page === pageNum
                              ? 'bg-primary-600 text-white'
                              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                          }`}
                        >
                          {pageNum}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <div className="text-center py-12">
                  <p className="text-xl text-gray-600 mb-4">No cakes found with current filters.</p>
                  <button
                    onClick={() => { setSelectedCategory('All'); setPage(1) }}
                    className="btn-primary"
                  >
                    Reset Filters
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Custom Cake Builder CTA */}
      <section className="py-16 bg-primary-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-serif font-bold mb-4">Can't Find Your Perfect Cake?</h2>
          <p className="text-lg mb-8 font-light">
            Use our Custom Cake Builder to design your dream cake
          </p>
          <Link to={ROUTES.CUSTOM_BUILDER}>
            <button className="btn-primary bg-accent-gold text-primary-900 hover:bg-yellow-600">
              Launch Custom Builder
            </button>
          </Link>
        </div>
      </section>

      {/* Add to Cart Modal */}
      <AddToCartModal 
        product={selectedCakeForCart} 
        isOpen={isAddToCartModalOpen}
        onClose={() => {
          setIsAddToCartModalOpen(false)
          setSelectedCakeForCart(null)
        }}
      />
    </>
  )
}

export default ShopPage