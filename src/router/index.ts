import { createRouter, createWebHashHistory } from 'vue-router'

import viewNotes from '@/views/viewNotes.vue'
import statusNotes from '@/views/statusNotes.vue'
import viewEditNotes from '@/views/viewEditNotes.vue'
import viewAuth from '@/views/viewAuth.vue'

const routes = [
  {
    path: '/',
    name: 'notes',
    component: viewNotes,
  },
  {
    path: '/editNote/:id',
    name: 'edit-notes',
    component: viewEditNotes,
  },
  {
    path: '/stats',
    name: 'stats',
    component: statusNotes,
  },
  {
    path: '/auth',
    name: 'auth',
    component: viewAuth,
  },
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
})

export default router
