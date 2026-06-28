<template>
  <div class="counter">
    <h1>Counter Store</h1>

    <h2>Current Count: {{ counter.count }}</h2>

    <h2>Double Count: {{ counter.doubleCount }}</h2>

    <div class="buttons">
      <button @click="counter.increment">
        Increment
      </button>

      <button @click="counter.decrement">
        Decrement
      </button>

      <button @click="counter.reset">
        Reset
      </button>
    </div>
  </div>
</template>

<script setup>
import { useCounterStore } from '../stores/counter'

const counter = useCounterStore()
</script>

<style scoped>
.counter {
  text-align: center;
  margin-top: 50px;
}

.buttons {
  margin-top: 20px;
}

button {
  margin: 10px;
  padding: 10px 18px;
  font-size: 16px;
  cursor: pointer;
}
</style>
