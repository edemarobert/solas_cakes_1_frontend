import React, { useState, useEffect } from 'react'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { useParams, useNavigate } from 'react-router-dom'
import { FaArrowLeft, FaShoppingCart, FaStar, FaCheck, FaTruck, FaLeaf } from 'react-icons/fa'
import { useAuth } from '../context/AuthProvider'
import { useFetchData } from '../hooks/useFetchData'
import { API_ENDPOINTS } from '../utils/apiEndpoints'
import { getApiErrorMessage } from '../utils/errorMessages'
import { ROUTES } from '../constants'
import AddToCartModal from '../components/AddToCartModal'
import toast from 'react-hot-toast'

const ProductDetailsPage = () => {
  const { productId } = useParams()
  const navigate = useNavigate()
  const { api } = useAuth()
  
  const [selectedImageIndex, setSelectedImageIndex] = useState(0)
  const [isAddToCartModalOpen, setIsAddToCartModalOpen] = useState(false)
  const [quantity, setQuantity] = useState(1)
  const [relatedProducts, setRelatedProducts] = useState([])
  const [relatedLoading, setRelatedLoading] = useState(false)

  // Fetch main product
  const { data: product, loading, error: productError } = useFetchData(
    API_ENDPOINTS.CAKES.GET(productId),
    null,
    !productId
  )

  // Handle product error
  useEffect(() => {
    if (productError) {
      toast.error('Product not found')
      navigate(ROUTES.SHOP)
    }
  }, [productError, navigate])

  // Fetch related products when product category changes
  useEffect(() => {
    const fetchRelated = async () => {
      if (product?.category) {
        try {
          setRelatedLoading(true)
          const response = await api.get(`${API_ENDPOINTS.CAKES.LIST}?category=${product.category}&limit=4`)
          const filtered = (response.data.cakes || []).filter(c => c._id !== product._id)
          setRelatedProducts(filtered.slice(0, 3))
        } catch (error) {
          console.error('Error fetching related products:', error)
        } finally {
          setRelatedLoading(false)
        }
      }
    }

    if (product) {
      fetchRelated()
    }
  }, [product, api])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-warm">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mb-4"></div>
          <p className="text-gray-600">Loading product details...</p>
        </div>
      </div>
    )
  }

  if (!product) {
    return null
  }

  const images = product.images || []
  const currentImage = images[selectedImageIndex] || '/placeholder.jpg'

  return (
    <>
      <Helmet>
        <title>{product.name} - Solas Cakes</title>
        <meta name="description" content={product.description} />
      </Helmet>

      <div className="min-h-screen bg-gradient-warm pt-20 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Back Button */}
          <button
            onClick={() => navigate(ROUTES.SHOP)}
            className="flex items-center gap-2 text-primary-600 hover:text-primary-700 mb-8 font-semibold"
          >
            <FaArrowLeft /> Back to Shop
          </button>

          {/* Product Main Section */}
          <div className="grid lg:grid-cols-2 gap-8 mb-16">
            {/* Images */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-4"
            >
              {/* Main Image */}
              <div className="bg-white rounded-lg overflow-hidden shadow-lg h-96 flex items-center justify-center">
                <motion.img
                  key={selectedImageIndex}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                  src={currentImage}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Thumbnail Images */}
              {images.length > 1 && (
                <div className="flex gap-2 overflow-x-auto pb-2">
                  {images.map((img, idx) => (
                    <motion.button
                      key={idx}
                      onClick={() => setSelectedImageIndex(idx)}
                      whileHover={{ scale: 1.05 }}
                      className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-colors ${
                        selectedImageIndex === idx ? 'border-primary-600' : 'border-gray-300'
                      }`}
                    >
                      <img src={img} alt={`${product.name} ${idx}`} className="w-full h-full object-cover" />
                    </motion.button>
                  ))}
                </div>
              )}
            </motion.div>

            {/* Product Info */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              {/* Category Badge */}
              <div className="flex items-center gap-2">
                <span className="bg-primary-100 text-primary-700 px-4 py-1 rounded-full text-sm font-semibold">
                  {product.category}
                </span>
                {product.featured && (
                  <span className="bg-yellow-100 text-yellow-700 px-4 py-1 rounded-full text-sm font-semibold">
                    ⭐ Featured
                  </span>
                )}
              </div>

              {/* Title and Rating */}
              <div>
                <h1 className="text-4xl font-serif font-bold text-primary-900 mb-3">{product.name}</h1>
                {product.rating && (
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1 text-yellow-400">
                      {'★'.repeat(Math.floor(product.rating))}
                      {'☆'.repeat(5 - Math.floor(product.rating))}
                    </div>
                    <span className="text-gray-600 text-sm">({product.rating} / 5)</span>
                  </div>
                )}
              </div>

              {/* Price */}
              <div className="border-t border-b border-gray-300 py-4">
                <p className="text-gray-600 text-sm mb-2">Starting from</p>
                <p className="text-3xl font-bold text-primary-600">UGX {(product.basePrice || 0).toLocaleString()}</p>
              </div>

              {/* Description */}
              <div>
                <h3 className="font-semibold text-lg mb-2">Description</h3>
                <p className="text-gray-700 leading-relaxed">{product.description}</p>
              </div>

              {/* Flavors */}
              {product.flavors && product.flavors.length > 0 && (
                <div>
                  <h3 className="font-semibold text-lg mb-3">Available Flavors</h3>
                  <div className="flex flex-wrap gap-2">
                    {product.flavors.map(flavor => (
                      <span key={flavor} className="bg-primary-100 text-primary-700 px-4 py-2 rounded-lg text-sm font-medium">
                        {flavor}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Sizes */}
              {product.sizes && product.sizes.length > 0 && (
                <div>
                  <h3 className="font-semibold text-lg mb-3">Available Sizes</h3>
                  <div className="grid grid-cols-2 gap-3">
                    {product.sizes.map(size => (
                      <div key={size.name} className="bg-gray-50 p-3 rounded-lg border border-gray-300">
                        <p className="font-semibold text-gray-900">{size.name}</p>
                        <p className="text-sm text-gray-600">{size.servings} servings</p>
                        {size.priceAdjustment > 0 && (
                          <p className="text-sm text-primary-600 font-medium">+UGX {size.priceAdjustment.toLocaleString()}</p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Features */}
              <div className="space-y-3">
                <h3 className="font-semibold text-lg">Features</h3>
                <div className="space-y-2">
                  {product.customizable && (
                    <div className="flex items-center gap-2 text-gray-700">
                      <FaCheck className="text-green-500 flex-shrink-0" />
                      <span>Fully Customizable</span>
                    </div>
                  )}
                  <div className="flex items-center gap-2 text-gray-700">
                    <FaTruck className="text-blue-500 flex-shrink-0" />
                    <span>Free Delivery on orders above UGX 100,000</span>
                  </div>
                  {product.dietary && (
                    <div className="flex items-center gap-2 text-gray-700">
                      <FaLeaf className="text-green-600 flex-shrink-0" />
                      <span>Dietary Options: {product.dietary}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Add to Cart Section */}
              <div className="border-t pt-6 space-y-4">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2 bg-gray-100 rounded-lg p-3 w-fit">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="px-3 py-1 hover:bg-gray-300 rounded transition-colors"
                    >
                      −
                    </button>
                    <span className="w-8 text-center font-semibold">{quantity}</span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="px-3 py-1 hover:bg-gray-300 rounded transition-colors"
                    >
                      +
                    </button>
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setIsAddToCartModalOpen(true)}
                  className="w-full btn-primary flex items-center justify-center gap-2 py-4  text-sm"
                >
                  <FaShoppingCart /> Add {quantity} to Cart
                </motion.button>
              </div>

              {/* Preparation Time */}
              {/* {product.preparationTime && (
                <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                  <p className="text-sm text-blue-700">
                    <strong>Preparation Time:</strong> {product.preparationTime} days
                  </p>
                </div>
              )} */}
            </motion.div>
          </div>

          {/* Related Products */}
          {relatedProducts.length > 0 && (
            <div className="mt-16">
              <h2 className="text-4xl mb-8">Similar Products</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {relatedProducts.map((related, idx) => (
                  <motion.div
                    key={related._id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="bg-white rounded-lg overflow-hidden shadow-lg card-hover cursor-pointer"
                    onClick={() => navigate(ROUTES.PRODUCT_DETAILS.replace(':productId', related._id))}
                  >
                    <div className="relative overflow-hidden h-64 bg-gradient-warm">
                      <img
                        src={related.images?.[0] || '/placeholder.jpg'}
                        alt={related.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform"
                      />
                      <div className="absolute top-4 right-4 bg-primary-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                        {related.category}
                      </div>
                    </div>

                    <div className="p-4">
                      <h3 className="font-serif font-bold text-lg text-primary-900 mb-2">{related.name}</h3>
                      <p className="text-2xl font-bold text-primary-600 mb-4">UGX {(related.basePrice || 0).toLocaleString()}</p>
                      <button
                        onClick={(e) => {
                          e.stopPropagation()
                          navigate(ROUTES.PRODUCT_DETAILS.replace(':productId', related._id))
                        }}
                        className="btn-primary w-full text-sm"
                      >
                        View Details
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Add to Cart Modal */}
      <AddToCartModal
        product={product}
        isOpen={isAddToCartModalOpen}
        onClose={() => setIsAddToCartModalOpen(false)}
        initialQuantity={quantity}
      />
    </>
  )
}

export default ProductDetailsPage
