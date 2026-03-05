import React from 'react'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FaShoppingCart, FaTrash, FaMinus, FaPlus, FaArrowLeft } from 'react-icons/fa'
import { useCart } from '../hooks/useCart'
import { ROUTES, PRICING } from '../constants'
import toast from 'react-hot-toast'

const CartPage = () => {
  const { cartItems, removeFromCart, updateQuantity, getTotalPrice, clearCart } = useCart()

  const handleClearCart = () => {
    if (window.confirm('Are you sure you want to clear your entire cart?')) {
      clearCart()
      toast.success('Cart cleared')
    }
  }

  if (cartItems.length === 0) {
    return (
      <>
        <Helmet>
          <title>Shopping Cart - Solas Cakes</title>
          <meta name="description" content="Your shopping cart" />
        </Helmet>

        <div className="min-h-screen bg-gradient-warm py-12">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center"
            >
              <FaShoppingCart className="text-6xl text-primary-600 mx-auto mb-6" />
              <h1 className="text-4xl font-serif font-bold text-primary-900 mb-4">Your Cart Is Empty</h1>
              <p className="text-gray-600 text-lg mb-8">
                Start adding some delicious cakes to your cart!
              </p>
              <Link to={ROUTES.SHOP} className="btn-primary inline-flex items-center gap-2">
                <FaArrowLeft /> Continue Shopping
              </Link>
            </motion.div>
          </div>
        </div>
      </>
    )
  }

  const totalPrice = getTotalPrice()

  return (
    <>
      <Helmet>
        <title>Shopping Cart - Solas Cakes</title>
        <meta name="description" content="Your shopping cart with selected cakes" />
      </Helmet>

      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12"
          >
            <h1 className="text-4xl font-serif font-bold text-primary-900 mb-2">Shopping Cart</h1>
            <p className="text-gray-600">{cartItems.length} item(s) in your cart</p>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="bg-white rounded-lg shadow-lg p-6 space-y-6"
              >
                {cartItems.map((item, index) => (
                  <motion.div
                    key={item.cartItemId}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="border-b border-gray-200 pb-6 last:border-b-0 last:pb-0"
                  >
                    <div className="flex gap-6">
                      {/* Product Image */}
                      {item.images?.[0] ? (
                        <img
                          src={item.images[0]}
                          alt={item.name}
                          className="w-24 h-24 object-cover rounded-lg"
                        />
                      ) : (
                        <div className="w-24 h-24 bg-gradient-warm rounded-lg flex items-center justify-center">
                          <FaShoppingCart className="text-white text-3xl" />
                        </div>
                      )}

                      {/* Product Details */}
                      <div className="flex-1">
                        <h3 className="text-xl font-serif font-bold text-gray-900 mb-1">
                          {item.name}
                        </h3>
                        <p className="text-gray-600 text-sm mb-3">{item.category}</p>

                        {/* Customizations */}
                        {item.customizations && Object.keys(item.customizations).length > 0 && (
                          <div className="text-sm text-gray-500 mb-3 space-y-1">
                            {item.customizations.size && (
                              <p>Size: <span className="font-semibold">{item.customizations.size}</span></p>
                            )}
                            {item.customizations.flavor && (
                              <p>Flavor: <span className="font-semibold">{item.customizations.flavor}</span></p>
                            )}
                            {item.customizations.message && (
                              <p>Message: <span className="font-semibold">"{item.customizations.message}"</span></p>
                            )}
                          </div>
                        )}

                        {/* Price */}
                        <p className="text-lg font-bold text-primary-600">
                          UGX {((item.basePrice || 0) * item.quantity).toLocaleString()}
                        </p>
                      </div>

                      {/* Quantity and Delete */}
                      <div className="flex flex-col items-end justify-between">
                        {/* Quantity Controls */}
                        <div className="flex items-center gap-2 bg-gray-100 rounded-lg p-2">
                          <button
                            onClick={() => updateQuantity(item.cartItemId, item.quantity - 1)}
                            className="p-1 hover:bg-gray-300 rounded transition-colors"
                            aria-label="Decrease quantity"
                          >
                            <FaMinus size={12} />
                          </button>
                          <span className="px-3 font-semibold text-gray-900">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.cartItemId, item.quantity + 1)}
                            className="p-1 hover:bg-gray-300 rounded transition-colors"
                            aria-label="Increase quantity"
                          >
                            <FaPlus size={12} />
                          </button>
                        </div>

                        {/* Delete Button */}
                        <button
                          onClick={() => {
                            removeFromCart(item.cartItemId)
                            toast.success('Item removed from cart')
                          }}
                          className="text-red-600 hover:text-red-700 p-2 hover:bg-red-50 rounded transition-colors mt-2"
                          aria-label="Remove item"
                        >
                          <FaTrash />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}

                {/* Clear Cart Button */}
                <button
                  onClick={handleClearCart}
                  className="w-full mt-6 py-2 border-2 border-red-300 text-red-600 hover:bg-red-50 rounded-lg font-semibold transition-colors"
                >
                  Clear Cart
                </button>
              </motion.div>
            </div>

            {/* Order Summary */}
            <div>
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-white rounded-lg shadow-lg p-6 sticky top-20"
              >
                <h2 className="text-2xl font-serif font-bold text-gray-900 mb-6">Order Summary</h2>

                <div className="space-y-4 mb-6 pb-6 border-b border-gray-200">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal</span>
                    <span>UGX {totalPrice.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Delivery Fee</span>
                    <span>UGX 10,000</span>
                  </div>
                </div>

                <div className="flex justify-between items-center mb-8">
                  <span className="text-xl font-bold text-gray-900">Total</span>
                  <span className="text-2xl font-bold text-primary-600">
                    UGX {(totalPrice + PRICING.deliveryFee).toLocaleString()}
                  </span>
                </div>

                <Link
                  to={ROUTES.CHECKOUT}
                  className="btn-primary w-full text-center mb-3 block"
                >
                  Proceed to Checkout
                </Link>

                <Link
                  to={ROUTES.SHOP}
                  className="btn-secondary w-full text-center"
                >
                  Continue Shopping
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default CartPage
