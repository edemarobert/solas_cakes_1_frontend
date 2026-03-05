import React, { useState, useEffect } from 'react'
import { CartContext } from './CartContext'


export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(() => {
    // Initialize from localStorage
    const savedCart = localStorage.getItem('solas_cart')
    return savedCart ? JSON.parse(savedCart) : []
  })

  // Persist cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('solas_cart', JSON.stringify(cartItems))
  }, [cartItems])

  const addToCart = (product, quantity = 1, customizations = {}) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(
        item => item._id === product._id && 
                 JSON.stringify(item.customizations) === JSON.stringify(customizations)
      )

      if (existingItem) {
        return prevItems.map(item =>
          item._id === product._id && 
          JSON.stringify(item.customizations) === JSON.stringify(customizations)
            ? { ...item, quantity: item.quantity + quantity }
            : item
        )
      }

      return [
        ...prevItems,
        {
          ...product,
          quantity,
          customizations,
          cartItemId: `${product._id}-${Date.now()}`
        }
      ]
    })
  }

  const removeFromCart = (cartItemId) => {
    setCartItems(prevItems => prevItems.filter(item => item.cartItemId !== cartItemId))
  }

  const updateQuantity = (cartItemId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(cartItemId)
      return
    }

    setCartItems(prevItems =>
      prevItems.map(item =>
        item.cartItemId === cartItemId ? { ...item, quantity } : item
      )
    )
  }

  const clearCart = () => {
    setCartItems([])
  }

  const getTotalItems = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0)
  }

  const getTotalPrice = () => {
    return cartItems.reduce((total, item) => {
      const itemPrice = (item.basePrice || 0) + (item.customizations?.priceAdjustment || 0)
      return total + itemPrice * item.quantity
    }, 0)
  }

  const value = {
    cartItems,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getTotalItems,
    getTotalPrice
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export default CartContext
