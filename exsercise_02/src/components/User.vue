<template>
  <div class="user-container">
    <h1>User Store</h1>

    <h2>User Information</h2>

    <p><strong>Name:</strong> {{ user.name }}</p>
    <p><strong>Age:</strong> {{ user.age }}</p>
    <p><strong>Email:</strong> {{ user.email }}</p>

    <hr>

    <h2>Update User</h2>

    <form @submit.prevent="updateUser">
      <div>
        <label>Name:</label>
        <input
          type="text"
          v-model="name"
          placeholder="Enter name"
        >
      </div>

      <div>
        <label>Age:</label>
        <input
          type="number"
          v-model="age"
          placeholder="Enter age"
        >
      </div>

      <div>
        <label>Email:</label>
        <input
          type="email"
          v-model="email"
          placeholder="Enter email"
        >
      </div>

      <button type="submit">
        Update User
      </button>
    </form>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useUserStore } from '../stores/user'

const user = useUserStore()

const name = ref(user.name)
const age = ref(user.age)
const email = ref(user.email)

function updateUser() {
  user.updateName(name.value)
  user.updateAge(Number(age.value))
  user.updateEmail(email.value)
}
</script>

<style scoped>
.user-container {
  width: 450px;
  margin: 40px auto;
  text-align: left;
}

h1 {
  text-align: center;
}

form div {
  margin-bottom: 15px;
}

label {
  display: inline-block;
  width: 70px;
}

input {
  width: 250px;
  padding: 8px;
}

button {
  padding: 10px 18px;
  cursor: pointer;
}
</style>
