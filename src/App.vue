<template>
  <v-app>
    <NavBar />

    <div class="container is-max-desktop px-2 py-4">
      <RouterView />
    </div>
  </v-app>
</template>

<script setup lang="ts">
/*
  Imports
*/
import { RouterView } from 'vue-router'
import NavBar from '@/components/Layout/NavBar.vue'
import { useStoreNotes } from '@/stores/storeNotes'
import { onMounted, onUnmounted } from 'vue'
import { supabase } from '@/lib/supabase'

const storeNotes = useStoreNotes()
let unsubscribe: (() => void) | null = null

onMounted(async () => {
  // ۱. لود اولیه
  await storeNotes.fetchNotes()

  // ۲. راه‌اندازی realtime
  unsubscribe = storeNotes.setupRealtime()

  // دیباگ وضعیت لاگین (اختیاری)
  const {
    data: { session },
  } = await supabase.auth.getSession()
  console.log('وضعیت لاگین:', session ? 'وارد شده' : 'مهمان')
})

onUnmounted(() => {
  if (unsubscribe) {
    unsubscribe()
    unsubscribe = null
  }
})
</script>
