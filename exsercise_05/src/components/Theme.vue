<template>
  <div :class="theme.darkMode ? 'dark' : 'light'" class="container">
    <h1>Theme Store</h1>

    <h2>
      Current Mode:
      {{ theme.darkMode ? 'Dark Mode' : 'Light Mode' }}
    </h2>

    <button @click="theme.toggleTheme()">
      Switch to {{ theme.darkMode ? 'Light' : 'Dark' }} Mode
    </button>
  </div>
</template>

<script setup>
import { useThemeStore } from '../stores/theme'

const theme = useThemeStore()
</script>

<style scoped>
.container {
  min-height: 100vh;
  text-align: center;
  padding-top: 100px;
  transition: all 0.3s ease;
}

.light {
  background: white;
  color: black;
}

.dark {
  background: #222;
  color: white;
}

button {
  margin-top: 20px;
  padding: 10px 18px;
  font-size: 16px;
  cursor: pointer;
}
</style>
