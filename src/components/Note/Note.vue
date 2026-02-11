<template>
  <div class="card">
    <div class="card-content">
      <div class="content">
        <p v-if="note.content?.trim()" class="mb-3">
          {{ note.content }}
        </p>
        <p v-else class="has-text-grey is-italic">(No content)</p>

        <div class="columns is-mobile has-text-grey mt-3 is-size-7">
          <div class="column">
            {{ dateFormatted }}
          </div>
          <div class="column has-text-right">
            {{ characterLength }}
          </div>
        </div>
      </div>
    </div>

    <footer class="card-footer">
      <RouterLink :to="`/editNote/${note.id}`" class="card-footer-item has-text-link">
        Edit
      </RouterLink>

      <a
        @click.prevent="modal.deleteNote = true"
        class="card-footer-item has-text-danger"
        role="button"
      >
        Delete
      </a>
    </footer>

    <DeleteModalNote v-if="modal.deleteNote" v-model="modal.deleteNote" :note-id="note.id" />
  </div>
</template>

<script setup lang="ts">
import { computed, reactive } from 'vue'
import { useDateFormat } from '@vueuse/core'
import { useStoreNotes } from '@/stores/storeNotes'
import DeleteModalNote from '@/components/Note/DeleteModalNote.vue'

// تایپ دقیق برای props
interface Note {
  id: string
  user_id: string
  content: string | null
  created_at: string
  updated_at: string
  isOptimistic?: boolean
}

const props = defineProps<{
  note: Note
}>()

const storeNotes = useStoreNotes()

// طول کاراکترها
const characterLength = computed(() => {
  const length = props.note.content?.length || 0
  const word = length === 1 ? 'character' : 'characters'
  return `${length} ${word}`
})

// فرمت تاریخ
const dateFormatted = computed(() => {
  // اگر updated_at معتبر نباشد، مقدار fallback نمایش می‌دهیم
  if (!props.note.updated_at) return 'Unknown date'

  const date = new Date(props.note.updated_at)
  if (isNaN(date.getTime())) return 'Invalid date'

  return useDateFormat(date, 'MMM D, YYYY • HH:mm').value
})

// مدیریت مودال حذف
const modal = reactive({
  deleteNote: false,
})
</script>
