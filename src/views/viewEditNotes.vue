<template>
  <div class="edit-note">
    <AddEditNote
      v-model="noteContent"
      ref="addEditNoteRef"
      bgColor="link"
      placeholder="Edit note"
      label="Edit Note"
    >
      <template #buttons>
        <button @click="router.back()" class="button is-link is-light mr-2">Cancel</button>

        <button
          @click="handleSave"
          class="button is-link has-background-link-dark"
          :disabled="!noteContent || isSaving"
          :class="{ 'is-loading': isSaving }"
        >
          Save Note
        </button>
      </template>
    </AddEditNote>

    <!-- نمایش خطا اگر وجود داشت -->
    <p v-if="storeNotes.error" class="has-text-danger mt-3">
      {{ storeNotes.error }}
    </p>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useStoreNotes } from '@/stores/storeNotes'
import AddEditNote from '@/components/Note/AddEditNote.vue'

const storeNotes = useStoreNotes()
const route = useRoute()
const router = useRouter()

const noteId = route.params.id
const isSaving = ref(false)

// محتوای یادداشت (از store می‌گیریم)
const noteContent = ref('')

// بهتر است به صورت computed بگیریم تا با تغییرات store همگام بماند
const currentNote = computed(() => {
  return storeNotes.notes.find((n) => n.id === noteId)
})

// همگام‌سازی اولیه و در تغییرات بعدی
watch(
  () => currentNote.value,
  (note) => {
    if (note) {
      noteContent.value = note.content || ''
    }
  },
  { immediate: true },
)

// اگر یادداشت پیدا نشد → هدایت به صفحه اصلی یا نمایش پیام
watch(
  () => currentNote.value,
  (note, prev) => {
    if (!note && prev !== undefined) {
      // یادداشت حذف شده یا وجود ندارد
      router.replace({ name: 'home' }) // یا هر نامی که برای لیست یادداشت‌ها داری
    }
  },
)

const handleSave = async () => {
  if (!noteContent.value.trim()) return

  isSaving.value = true
  storeNotes.error = null // ریست کردن خطای قبلی

  try {
    await storeNotes.updateNote(noteId, noteContent.value)
    // اگر اینجا خطایی رخ ندهد → ذخیره موفق بوده
    router.push('/')
  } catch (err) {
    console.error('Save failed:', err)
    // خطا توسط store مدیریت می‌شود (storeNotes.error)
  } finally {
    isSaving.value = false
  }
}
</script>
