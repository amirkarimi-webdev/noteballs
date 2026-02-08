<template>
  <div class="modal is-active p-2">
    <div class="modal-background"></div>
    <div class="modal-card" ref="modalCardRef">
      <header class="modal-card-head">
        <p class="modal-card-title">Delete Note</p>
        <button class="delete" aria-label="close" @click="closeModal"></button>
      </header>
      <section class="modal-card-body">are you sure to delete note !!</section>
      <footer class="modal-card-foot is-justify-content-end">
        <div class="buttons">
          <button class="button" @click="closeModal">Cancel</button>
          <button class="button is-danger" @click="storeNotes.deleteNote(noteId)">Delete</button>
        </div>
      </footer>
    </div>
  </div>
</template>

<script setup>
/*
    imports 
*/
import { onMounted, onUnmounted, ref } from 'vue'
import { onClickOutside } from '@vueuse/core'
import { useStoreNotes } from '@/stores/storeNotes'

/*
    store
*/
const storeNotes = useStoreNotes()

/*
    props
*/

const props = defineProps({
  modelValue: {
    type: Boolean,
    default: false,
  },
  noteId: {
    type: String,
    required: true,
  },
})

/*
    emits
*/
const emit = defineEmits(['update:modelValue'])

/*
    close modal
*/

const closeModal = () => {
  emit('update:modelValue', false)
}

/*
    close modal from outside
 */

const modalCardRef = ref(null)
onClickOutside(modalCardRef, closeModal)

/*
    close modal from keyboard
 */

const handleKeyboard = (e) => {
  if (e.key === 'Escape') closeModal()
}
onMounted(() => {
  document.addEventListener('keyup', handleKeyboard)
})
onUnmounted(() => {
  document.removeEventListener('keyup', handleKeyboard)
})
</script>
