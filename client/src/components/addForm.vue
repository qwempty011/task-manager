<script setup>
import { ref } from 'vue'
import api from '../services/api'

const emit = defineEmits(['created'])

const title = ref('')
const description = ref('')
const loading = ref(false)

const submit = async () => {
  if (!title.value) return

  loading.value = true

  await api.post('/tasks', {
    title: title.value,
    description: description.value
  })

  title.value = ''
  description.value = ''

  loading.value = false
  emit('created')
}
</script>

<template>
  <form
    @submit.prevent="submit"
    class="bg-white border border-gray-200 rounded-xl p-4 space-y-3"
  >
    <input
      v-model="title"
      placeholder="Title"
      class="w-full px-3 py-2 border rounded-lg bg-gray-50 focus:outline-none focus:bg-white"
    />

    <input
      v-model="description"
      placeholder="Description"
      class="w-full px-3 py-2 border rounded-lg bg-gray-50 focus:outline-none focus:bg-white"
    />

    <button
      type="submit"
      class="w-full py-2 rounded-lg bg-gray-800 text-white hover:bg-gray-700 transition disabled:opacity-50"
      :disabled="loading"
    >
      {{ loading ? 'Adding...' : 'Add task' }}
    </button>
  </form>
</template>