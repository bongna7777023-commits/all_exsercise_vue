<template>
  <div class="container">
    <h1>Todo List</h1>

    <!-- Add Todo -->
    <input
      type="text"
      v-model="newTodo"
      placeholder="Enter a new todo"
    />

    <button @click="addNewTodo">
      Add Todo
    </button>

    <hr />

    <!-- Todo List -->
    <ul>
      <li
        v-for="todo in todoStore.todos"
        :key="todo.id"
      >
        <input
          type="checkbox"
          :checked="todo.completed"
          @change="todoStore.toggleTodo(todo.id)"
        />

        <span
          :style="{
            textDecoration: todo.completed ? 'line-through' : 'none'
          }"
        >
          {{ todo.title }}
        </span>

        <button @click="todoStore.deleteTodo(todo.id)">
          Delete
        </button>
      </li>
    </ul>

    <hr />

    <!-- Statistics -->
    <h2>Todo Statistics</h2>

    <p>Total Todos: {{ todoStore.totalTodos }}</p>
    <p>Completed: {{ todoStore.completedTodos.length }}</p>
    <p>Pending: {{ todoStore.pendingTodos.length }}</p>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useTodoStore } from '../stores/todo'

const todoStore = useTodoStore()

const newTodo = ref('')

function addNewTodo() {
  todoStore.addTodo(newTodo.value)
  newTodo.value = ''
}
</script>

<style scoped>
.container {
  width: 500px;
  margin: 40px auto;
}

input[type="text"] {
  width: 300px;
  padding: 8px;
}

button {
  margin-left: 10px;
  padding: 6px 12px;
  cursor: pointer;
}

li {
  margin: 12px 0;
}

span {
  margin: 0 10px;
}
</style>
