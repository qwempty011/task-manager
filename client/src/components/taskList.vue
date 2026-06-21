<script setup>
import api from '../services/api'

defineProps({
  tasks: Array
})

const emit = defineEmits(['deleted', 'updated'])

const removeTask = async (id) => {
  await api.delete(`/tasks/${id}`)
  emit('deleted')
}

const toggleTask = async (id) => {
  await api.patch(`/tasks/${id}/toggle`)
  emit('updated')
}
</script>

<template>
  <div class="space-y-3 mt-4">

    <div
      v-for="task in tasks"
      :key="task.id"
      class="bg-white border border-gray-200 rounded-xl p-4 flex items-start justify-between hover:shadow-sm transition"
    >

      <!-- LEFT SIDE -->
      <div class="flex items-start gap-3 flex-1">

        <!-- CHECKBOX -->
        <input
          type="checkbox"
          :checked="task.completed"
          @change="toggleTask(task.id)"
          class="mt-1 w-4 h-4 accent-gray-800 cursor-pointer"
        />

        <!-- TEXT -->
        <div>
          <h3
            class="font-medium"
            :class="task.completed
              ? 'text-gray-400 line-through'
              : 'text-gray-800'"
          >
            {{ task.title }}
          </h3>

          <p
            class="text-sm mt-1"
            :class="task.completed
              ? 'text-gray-300 line-through'
              : 'text-gray-500'"
          >
            {{ task.description }}
          </p>
        </div>

      </div>

      <!-- DELETE -->
      <button
        @click="removeTask(task.id)"
        class="text-sm text-red-500 hover:text-red-700 ml-3"
      >
        Delete
      </button>

    </div>

  </div>
</template>