<script setup>
import { ref, onMounted } from 'vue'
import api from '../services/api'

import TaskForm from '../components/addForm.vue'
import TaskList from '../components/taskList.vue'

const tasks = ref([])
const loading = ref(false)

const fetchTasks = async () => {
  loading.value = true
  const res = await api.get('/tasks')
  tasks.value = res.data
  loading.value = false
}

onMounted(fetchTasks)
</script>

<template>
  <div class="max-w-2xl mx-auto">

    <h1 class="text-2xl font-semibold text-gray-800 mb-4">
      Tasks
    </h1>

    <TaskForm @created="fetchTasks" />

    <div v-if="loading" class="text-gray-500 mt-4">
      Loading...
    </div>

    <div v-else>
      <div v-if="tasks.length === 0" class="text-gray-400 mt-4 text-center">
        No tasks yet
      </div>

      <TaskList
        :tasks="tasks"
        @deleted="fetchTasks"
        @updated="fetchTasks"
        />
    </div>

  </div>
</template>