import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { FaPlus, FaMinus, FaShoppingCart, FaTimes } from 'react-icons/fa'
import { useCart } from '../hooks/useCart'
import toast from 'react-hot-toast'

const AddToCartModal = ({ product, isOpen, onClose }) => {
  const { addToCart } = useCart()
  const [quantity, setQuantity] = useState(1)
  const [customizations, setCustomizations] = useState({
    size: product?.sizes?.[0]?.name || 'Standard',
    flavor: product?.flavors?.[0] || '',
    message: '',
    priceAdjustment: product?.sizes?.[0]?.priceAdjustment || 0
  })

  const selectedSize = product?.sizes?.find(s => s.name === customizations.size)
  const priceAdjustment = selectedSize?.priceAdjustment || 0
  const finalPrice = (product?.basePrice || 0) + priceAdjustment

  const handleAddToCart = () => {
    addToCart(product, quantity, customizations)
    toast.success(`${product.name} added to cart!`)
    onClose()
    setQuantity(1)
  }

  if (!isOpen || !product) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        className="bg-white rounded-lg max-w-md w-full shadow-lg overflow-hidden"
      >
        {/* Header */}
        <div className="relative bg-gradient-warm p-6 text-white">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 hover:bg-white hover:bg-opacity-20 rounded-lg transition-colors"
          >
            <FaTimes />
          </button>
          <h2 className="text-2xl font-serif font-bold pr-8">{product.name}</h2>
          <p className="text-sm text-white text-opacity-90">{product.category}</p>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Price */}
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold text-primary-600">
              UGX {finalPrice.toLocaleString()}
            </span>
            {priceAdjustment > 0 && (
              <span className="text-sm text-gray-500">
                (Base: UGX {product.basePrice.toLocaleString()})
              </span>
            )}
          </div>

          {/* Size Selection */}
          {product.sizes && product.sizes.length > 0 && (
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-3">
                Size
              </label>
              <div className="space-y-2">
                {product.sizes.map(size => (
                  <label key={size.name} className="flex items-center gap-3 p-3 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50">
                    <input
                      type="radio"
                      name="size"
                      value={size.name}
                      checked={customizations.size === size.name}
                      onChange={(e) => setCustomizations({
                        ...customizations,
                        size: e.target.value,
                        priceAdjustment: size.priceAdjustment || 0
                      })}
                      className="w-4 h-4"
                    />
                    <div className="flex-1">
                      <p className="font-semibold text-gray-900">{size.name}</p>
                      <p className="text-sm text-gray-500">{size.servings} servings</p>
                    </div>
                    {size.priceAdjustment > 0 && (
                      <span className="text-sm text-primary-600">+UGX {size.priceAdjustment.toLocaleString()}</span>
                    )}
                  </label>
                ))}
              </div>
            </div>
          )}

          {/* Flavor Selection */}
          {product.flavors && product.flavors.length > 0 && (
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-3">
                Flavor
              </label>
              <select
                value={customizations.flavor}
                onChange={(e) => setCustomizations({
                  ...customizations,
                  flavor: e.target.value
                })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                {product.flavors.map(flavor => (
                  <option key={flavor} value={flavor}>
                    {flavor}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Custom Message */}
          {product.customizable && (
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-3">
                Custom Message (Optional)
              </label>
              <textarea
                value={customizations.message}
                onChange={(e) => setCustomizations({
                  ...customizations,
                  message: e.target.value
                })}
                placeholder="Add a special message..."
                rows="3"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>
          )}

          {/* Quantity */}
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-3">
              Quantity
            </label>
            <div className="flex items-center gap-4 bg-gray-100 rounded-lg p-4 w-fit">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="p-2 hover:bg-gray-300 rounded transition-colors"
              >
                <FaMinus />
              </button>
              <span className="text-xl font-bold text-gray-900 w-8 text-center">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="p-2 hover:bg-gray-300 rounded transition-colors"
              >
                <FaPlus />
              </button>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex gap-3 pt-4">
            <button
              onClick={onClose}
              className="flex-1 py-3 border-2 border-gray-300 text-gray-900 font-semibold rounded-lg hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleAddToCart}
              className="flex-1 py-3 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 transition-colors flex items-center justify-center gap-2"
            >
              <FaShoppingCart /> Add to Cart
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default AddToCartModal
