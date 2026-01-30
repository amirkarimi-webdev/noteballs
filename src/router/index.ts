import { createRouter, createWebHashHistory } from 'vue-router'

import viewNotes from '@/views/viewNotes.vue'
import statusNotes from '@/views/statusNotes.vue'

const routes = [
  {
    path: '/',
    name: 'notes',
    component: viewNotes,
  },
  {
    path: '/stats',
    name: 'stats',
    component: statusNotes,
  },
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
})

export default router
