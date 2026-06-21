<script setup>
import { ref } from 'vue'
import api from '../services/api'
import { useRouter } from 'vue-router'

const router = useRouter()

const email = ref('')
const password = ref('')
const username = ref('')

const register = async () => {
  const res = await api.post('/users/register', {
    email: email.value,
    password: password.value,
    username: username.value
  })

  localStorage.setItem('token', res.data.token)
  router.push('/tasks')
}
</script>

<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-100">
    <form
      @submit.prevent="register"
      class="w-full max-w-sm bg-white border border-gray-200 rounded-2xl shadow-sm p-8 space-y-3"
    >
      <h2 class="text-2xl font-semibold text-gray-800 text-center mb-4">
        Register
      </h2>

      <input
        v-model="email"
        type="email"
        placeholder="Email"
        class="w-full px-4 py-2 rounded-lg border border-gray-300 bg-gray-50 
               focus:outline-none focus:ring-2 focus:ring-gray-300 focus:bg-white transition"
      />

      <input
        v-model="username"
        placeholder="Username"
        class="w-full px-4 py-2 rounded-lg border border-gray-300 bg-gray-50 
               focus:outline-none focus:ring-2 focus:ring-gray-300 focus:bg-white transition"
      />

      <input
        v-model="password"
        type="password"
        placeholder="Password"
        class="w-full px-4 py-2 rounded-lg border border-gray-300 bg-gray-50 
               focus:outline-none focus:ring-2 focus:ring-gray-300 focus:bg-white transition"
      />

      <button
        type="submit"
        class="w-full py-2 rounded-lg bg-gray-800 text-white font-medium
               hover:bg-gray-700 active:bg-gray-900 transition"
      >
        Register
      </button>
    </form>
  </div>
</template>