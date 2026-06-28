import { defineStore } from 'pinia'

export const useCartStore = defineStore('cart', {
  state: () => ({
    products: [
      {
        id: 1,
        name: 'Laptop',
        price: 800
      },
      {
        id: 2,
        name: 'Mouse',
        price: 20
      },
      {
        id: 3,
        name: 'Keyboard',
        price: 50
      },
      {
        id: 4,
        name: 'Headphone',
        price: 100
      }
    ],

    cart: []
  }),

  getters: {
    totalItems: (state) => state.cart.length,

    totalPrice: (state) =>
      state.cart.reduce((total, item) => total + item.price, 0)
  },

  actions: {
    addToCart(product) {
      this.cart.push(product)
    },

    removeFromCart(index) {
      this.cart.splice(index, 1)
    },

    clearCart() {
      this.cart = []
    }
  }
})
