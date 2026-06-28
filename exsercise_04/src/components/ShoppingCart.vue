<template>
  <div class="container">
    <h1>Shopping Cart</h1>

    <div class="content">
      <!-- Product List -->
      <div class="products">
        <h2>Products</h2>

        <div
          v-for="product in cartStore.products"
          :key="product.id"
          class="product"
        >
          <span>
            {{ product.name }} - ${{ product.price }}
          </span>

          <button @click="cartStore.addToCart(product)">
            Add to Cart
          </button>
        </div>
      </div>

      <!-- Shopping Cart -->
      <div class="cart">
        <h2>Cart</h2>

        <div
          v-if="cartStore.cart.length === 0"
        >
          Cart is empty.
        </div>

        <div
          v-for="(item, index) in cartStore.cart"
          :key="index"
          class="cart-item"
        >
          <span>
            {{ item.name }} - ${{ item.price }}
          </span>

          <button
            @click="cartStore.removeFromCart(index)"
          >
            Remove
          </button>
        </div>

        <hr>

        <h3>Total Items: {{ cartStore.totalItems }}</h3>
        <h3>Total Price: ${{ cartStore.totalPrice }}</h3>

        <button
          @click="cartStore.clearCart"
          :disabled="cartStore.cart.length === 0"
        >
          Clear Cart
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useCartStore } from '../stores/cart'

const cartStore = useCartStore()
</script>

<style scoped>
.container {
  width: 900px;
  margin: 40px auto;
}

.content {
  display: flex;
  justify-content: space-between;
}

.products,
.cart {
  width: 45%;
}

.product,
.cart-item {
  display: flex;
  justify-content: space-between;
  margin-bottom: 12px;
}

button {
  padding: 6px 12px;
  cursor: pointer;
}

hr {
  margin: 20px 0;
}
</style>
