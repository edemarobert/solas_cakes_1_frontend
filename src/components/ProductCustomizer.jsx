import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaTimes, FaCheck } from 'react-icons/fa'
import toast from 'react-hot-toast'

const ProductCustomizer = ({ cake, isOpen, onClose, onAddToCart }) => {
  const [customization, setCustomization] = useState({
    quantity: 1,
    inscriptionText: '',
    deliveryDate: '',
    specialRequests: '',
    size: cake?.defaultSize || 'Medium (8-12 servings)'
  })

  const sizeOptions = [
    { label: 'Small (4-6 servings)', price: -30000 },
    { label: 'Medium (8-12 servings)', price: 0 },
    { label: 'Large (15-20 servings)', price: 100000 },
    { label: 'Extra Large (25+ servings)', price: 240000 }
  ]

  const basePrice = cake?.basePrice || 180000
  const sizePrice = sizeOptions.find(s => s.label === customization.size)?.price || 0
  const totalPrice = (basePrice + sizePrice) * customization.quantity

  const handleAddToCart = () => {
    if (!customization.deliveryDate) {
      toast.error('Please select a delivery date')
      return
    }

    onAddToCart({
      ...cake,
      quantity: customization.quantity,
      customization,
      finalPrice: totalPrice
    })

    toast.success('Added to cart!')
    onClose()
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black bg-opacity-50 z-40"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 max-h-screen overflow-y-auto"
          >
            <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full my-8">
              {/* Header */}
              <div className="sticky top-0 flex items-center justify-between p-6 bg-gradient-warm border-b">
                <h2 className="text-2xl font-serif font-bold text-primary-900">Customize {cake?.name}</h2>
                <button
                  onClick={onClose}
                  className="p-2 hover:bg-primary-100 rounded-full transition-colors"
                >
                  <FaTimes className="text-xl text-primary-900" />
                </button>
              </div>

              {/* Content */}
              <div className="p-6 space-y-6 max-h-[calc(100vh-300px)] overflow-y-auto">
                {/* Product Image & Description */}
                <div className="grid md:grid-cols-3 gap-4">
                  <img
                    src={cake?.image}
                    alt={cake?.name}
                    className="col-span-1 w-full h-40 object-cover rounded-lg"
                  />
                  <div className="col-span-2">
                    <p className="text-gray-600 mb-2">{cake?.description}</p>
                    <p className="text-sm text-gray-500 mb-4">
                      <strong>Category:</strong> {cake?.category}
                    </p>
                    <div className="flex items-center gap-4 mb-4">
                      <span className="text-3xl font-bold text-primary-600">
                        ₦{basePrice.toLocaleString()}
                      </span>
                      {cake?.rating && (
                        <div className="flex items-center gap-1">
                          <span className="text-yellow-500">★</span>
                          <span className="font-semibold">{cake.rating}</span>
                          <span className="text-gray-500 text-sm">({cake.reviews || 0} reviews)</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Quantity */}
                <div>
                  <label className="block font-semibold text-gray-900 mb-3">Quantity</label>
                  <div className="flex items-center gap-4 w-fit">
                    <button
                      onClick={() => setCustomization(prev => ({ ...prev, quantity: Math.max(1, prev.quantity - 1) }))}
                      className="bg-gray-200 hover:bg-gray-300 text-gray-900 font-bold py-2 px-4 rounded-lg transition-colors"
                    >
                      −
                    </button>
                    <input
                      type="number"
                      min="1"
                      value={customization.quantity}
                      onChange={(e) => setCustomization(prev => ({ ...prev, quantity: Math.max(1, parseInt(e.target.value) || 1) }))}
                      className="w-20 text-center border border-gray-300 rounded-lg py-2 font-semibold"
                    />
                    <button
                      onClick={() => setCustomization(prev => ({ ...prev, quantity: prev.quantity + 1 }))}
                      className="bg-gray-200 hover:bg-gray-300 text-gray-900 font-bold py-2 px-4 rounded-lg transition-colors"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Size */}
                <div>
                  <label className="block font-semibold text-gray-900 mb-3">Size</label>
                  <div className="grid grid-cols-2 gap-3">
                    {sizeOptions.map(option => (
                      <button
                        key={option.label}
                        onClick={() => setCustomization(prev => ({ ...prev, size: option.label }))}
                        className={`p-3 rounded-lg border-2 font-semibold transition-all text-left ${
                          customization.size === option.label
                            ? 'bg-primary-100 border-primary-600'
                            : 'bg-gray-50 border-gray-300 hover:border-primary-600'
                        }`}
                      >
                        <p>{option.label}</p>
                        <p className="text-xs text-primary-600 font-bold">
                          {option.price > 0 ? '+' : ''}{option.price === 0 ? 'Base' : `₦${option.price.toLocaleString()}`}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Inscription */}
                <div>
                  <label className="block font-semibold text-gray-900 mb-3">Inscription (Optional)</label>
                  <input
                    type="text"
                    placeholder="e.g., 'Happy Birthday Sarah!'"
                    value={customization.inscriptionText}
                    onChange={(e) => setCustomization(prev => ({ ...prev, inscriptionText: e.target.value }))}
                    maxLength="50"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-600"
                  />
                  <p className="text-xs text-gray-500 mt-1">{customization.inscriptionText.length}/50 characters</p>
                </div>

                {/* Delivery Date */}
                <div>
                  <label className="block font-semibold text-gray-900 mb-3">Delivery Date *</label>
                  <input
                    type="date"
                    value={customization.deliveryDate}
                    onChange={(e) => setCustomization(prev => ({ ...prev, deliveryDate: e.target.value }))}
                    min={new Date().toISOString().split('T')[0]}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-600"
                  />
                  <p className="text-xs text-gray-500 mt-1">We need at least 48 hours notice</p>
                </div>

                {/* Special Requests */}
                <div>
                  <label className="block font-semibold text-gray-900 mb-3">Special Requests (Optional)</label>
                  <textarea
                    placeholder="Any additional requests or notes for our bakers?"
                    value={customization.specialRequests}
                    onChange={(e) => setCustomization(prev => ({ ...prev, specialRequests: e.target.value }))}
                    maxLength="300"
                    rows="3"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-600 resize-none"
                  />
                  <p className="text-xs text-gray-500 mt-1">{customization.specialRequests.length}/300 characters</p>
                </div>
              </div>

              {/* Footer with Total & CTA */}
              <div className="sticky bottom-0 bg-gray-50 border-t p-6">
                <div className="mb-4 pb-4 border-b">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-600">Base Price:</span>
                    <span>₦{basePrice.toLocaleString()}</span>
                  </div>
                  {sizeOptions.find(s => s.label === customization.size)?.price !== 0 && (
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-gray-600">Size Adjustment:</span>
                      <span className={sizeOptions.find(s => s.label === customization.size)?.price > 0 ? 'text-primary-600' : ''}>
                        {sizeOptions.find(s => s.label === customization.size)?.price > 0 ? '+' : ''}
                        ₦{Math.abs(sizeOptions.find(s => s.label === customization.size)?.price || 0).toLocaleString()}
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Quantity:</span>
                    <span>x{customization.quantity}</span>
                  </div>
                </div>

                <div className="flex justify-between items-center mb-4">
                  <span className="text-lg font-bold text-gray-900">Total:</span>
                  <span className="text-3xl font-bold text-primary-600">₦{totalPrice.toLocaleString()}</span>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={onClose}
                    className="flex-1 btn-secondary"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleAddToCart}
                    className="flex-1 btn-primary flex items-center justify-center gap-2"
                  >
                    <FaCheck /> Add to Cart
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

export default ProductCustomizer
