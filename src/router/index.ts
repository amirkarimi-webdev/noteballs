import { createRouter, createWebHashHistory } from 'vue-router'

import viewNotes from '@/views/viewNotes.vue'
import statusNotes from '@/views/statusNotes.vue'
import viewEditNotes from '@/views/viewEditNotes.vue'
import viewAuth from '@/views/viewAuth.vue'

import { useStoreAuth } from '@/stores/storeAuth'

const routes = [
  {
    path: '/',
    name: 'notes',
    component: viewNotes,
    meta: { requiresAuth: true },
  },
  {
    path: '/editNote/:id',
    name: 'edit-notes',
    component: viewEditNotes,
    meta: { requiresAuth: true },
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

// Navigation Guard برای حفاظت مسیرها
router.beforeEach(async (to, from, next) => {
  const authStore = useStoreAuth()

  // اگر کاربر هنوز لود نشده، وضعیت رو چک کنیم
  if (authStore.user === null) {
    await authStore.getCurrentUser()
  }

  const isAuthenticated = !!authStore.user

  // اگر مسیر نیاز به لاگین داره و کاربر لاگین نکرده → برو به auth
  if (to.meta.requiresAuth && !isAuthenticated) {
    next({ name: 'auth' })
  }
  // اگر کاربر لاگین کرده و می‌خواد بره صفحه auth → هدایت به notes
  else if (to.name === 'auth' && isAuthenticated) {
    next({ name: 'notes' }) // یا '/' یا هرجا که صفحه اصلیته
  }
  // بقیه موارد → اجازه بده بره
  else {
    next()
  }
})

export default router
