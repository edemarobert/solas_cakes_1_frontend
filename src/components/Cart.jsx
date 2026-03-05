import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { FaTimes, FaMinus, FaPlus, FaShoppingCart } from 'react-icons/fa'
import { motion, AnimatePresence } from 'framer-motion'
import { useCart } from '../hooks/useCart'
import { ROUTES, PRICING } from '../constants'

const Cart = () => {
  const { cartItems, removeFromCart, updateQuantity, clearCart, getTotalItems, getTotalPrice } = useCart()
  const [isOpen, setIsOpen] = useState(false)

  const deliveryFee = PRICING.deliveryFee
  const subtotal = getTotalPrice()
  const total = subtotal + deliveryFee

  return (
    <>
      {/* Cart Icon Badge */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative"
      >
        <FaShoppingCart className="text-2xl text-primary-600" />
        {getTotalItems() > 0 && (
          <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
            {getTotalItems()}
          </span>
        )}
      </button>

      {/* Cart Drawer */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black bg-opacity-50 z-40"
            />

            {/* Drawer */}
            <motion.div
              initial={{ x: 400 }}
              animate={{ x: 0 }}
              exit={{ x: 400 }}
              transition={{ type: 'tween' }}
              className="fixed right-0 top-0 h-screen w-full md:w-96 bg-white shadow-2xl z-50 flex flex-col"
            >
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b">
                <h2 className="text-2xl font-serif font-bold text-primary-900">Your Cart</h2>
                <button onClick={() => setIsOpen(false)} className="text-gray-500 hover:text-gray-700">
                  <FaTimes size={24} />
                </button>
              </div>

              {/* Items */}
              <div className="flex-1 overflow-y-auto p-6">
                {cartItems.length === 0 ? (
                  <div className="text-center py-12">
                    <FaShoppingCart className="text-5xl text-gray-300 mx-auto mb-4" />
                    <p className="text-gray-600 mb-4">Your cart is empty</p>
                    <Link
                      to={ROUTES.SHOP}
                      className="btn-primary inline-block"
                      onClick={() => setIsOpen(false)}
                    >
                      Continue Shopping
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {cartItems.map((item) => (
                      <motion.div
                        key={item.cartItemId}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="bg-gray-50 p-4 rounded-lg"
                      >
                        <div className="flex gap-4">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-20 h-20 object-cover rounded"
                          />
                          <div className="flex-1">
                            <h3 className="font-semibold text-primary-900">{item.name}</h3>
                            <p className="text-sm text-gray-600">{item.customizations?.size || 'Standard'}</p>
                            {item.customizations?.flavor && (
                              <p className="text-xs text-gray-500 mt-1">
                                Flavor: {item.customizations.flavor}
                              </p>
                            )}
                            <p className="font-bold text-primary-600 mt-2">
                              UGX {((item.basePrice + (item.customizations?.priceAdjustment || 0)) * item.quantity).toLocaleString()}
                            </p>
                          </div>
                          <button
                            onClick={() => removeFromCart(item.cartItemId)}
                            className="text-red-500 hover:text-red-700"
                          >
                            <FaTimes />
                          </button>
                        </div>

                        {/* Quantity Control */}
                        <div className="flex items-center gap-2 mt-3 bg-white p-2 rounded border">
                          <button
                            onClick={() => updateQuantity(item.cartItemId, item.quantity - 1)}
                            className="text-primary-600 hover:text-primary-700"
                          >
                            <FaMinus />
                          </button>
                          <span className="flex-1 text-center font-semibold">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.cartItemId, item.quantity + 1)}
                            className="text-primary-600 hover:text-primary-700"
                          >
                            <FaPlus />
                          </button>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>

              {/* Summary and Checkout */}
              {cartItems.length > 0 && (
                <div className="border-t p-6 space-y-4">
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Subtotal</span>
                      <span>UGX {subtotal.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Delivery Fee</span>
                      <span>UGX {deliveryFee.toLocaleString()}</span>
                    </div>
                    <div className="border-t pt-2 flex justify-between font-bold text-lg">
                      <span>Total</span>
                      <span className="text-primary-600">UGX {total.toLocaleString()}</span>
                    </div>
                  </div>

                  <Link
                    to={ROUTES.CHECKOUT}
                    className="btn-primary w-full text-center block"
                    onClick={() => setIsOpen(false)}
                  >
                    Proceed to Checkout
                  </Link>

                  <button
                    onClick={clearCart}
                    className="btn-secondary w-full"
                  >
                    Clear Cart
                  </button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}

export default Cart