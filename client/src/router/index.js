import { createRouter, createWebHistory } from 'vue-router'

import Login from '../views/login.vue'
import Register from '../views/register.vue'
import Tasks from '../views/todo.vue'

const routes = [
  { path: '/', redirect: '/login' },
  { path: '/login', component: Login },
  { path: '/register', component: Register },
  { path: '/tasks', component: Tasks }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router