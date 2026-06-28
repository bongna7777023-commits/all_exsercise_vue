import { defineStore } from 'pinia'

export const useTodoStore = defineStore('todo', {
  state: () => ({
    todos: [
      {
        id: 1,
        title: 'Learn Vue',
        completed: false
      },
      {
        id: 2,
        title: 'Learn Pinia',
        completed: true
      }
    ]
  }),

  getters: {
    completedTodos: (state) =>
      state.todos.filter(todo => todo.completed),

    pendingTodos: (state) =>
      state.todos.filter(todo => !todo.completed),

    totalTodos: (state) =>
      state.todos.length
  },

  actions: {
    addTodo(title) {
      if (title.trim() === '') return

      this.todos.push({
        id: Date.now(),
        title,
        completed: false
      })
    },

    deleteTodo(id) {
      this.todos = this.todos.filter(todo => todo.id !== id)
    },

    toggleTodo(id) {
      const todo = this.todos.find(todo => todo.id === id)

      if (todo) {
        todo.completed = !todo.completed
      }
    }
  }
})
