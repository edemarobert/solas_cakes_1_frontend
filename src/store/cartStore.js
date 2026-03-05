import { create } from 'zustand'

export const useCartStore = create((set, get) => ({
  items: [],
  
  addItem: (product) =>
    set((state) => {
      const existingItem = state.items.find(item => item.id === product.id)
      if (existingItem) {
        return {
          items: state.items.map(item =>
            item.id === product.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          ),
        }
      }
      return { items: [...state.items, { ...product, quantity: 1 }] }
    }),

  removeItem: (productId, customizations) =>
    set((state) => ({
      items: state.items.filter(item => 
        customizations 
          ? !(item.id === productId && JSON.stringify(item.customizations) === JSON.stringify(customizations))
          : item.id !== productId
      ),
    })),

  updateQuantity: (productId, quantity) =>
    set((state) => ({
      items: state.items.map(item =>
        item.id === productId ? { ...item, quantity } : item
      ),
    })),

  clearCart: () => set({ items: [] }),

  getCartSummary: () => {
    const state = get()
    const subtotal = state.items.reduce((sum, item) => sum + (item.basePrice || item.price || 0) * item.quantity, 0)
    const tax = Math.round(subtotal * 0.18)
    const deliveryFee = 25000
    const total = subtotal + tax + deliveryFee
    
    return {
      itemCount: state.items.reduce((sum, item) => sum + item.quantity, 0),
      subtotal,
      tax,
      deliveryFee,
      total,
    }
  },
}))


