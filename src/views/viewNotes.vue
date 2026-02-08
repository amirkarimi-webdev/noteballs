<template>
  <div class="notes">
    <AddEditNote v-model="newNote" placeholder="Add a new note" ref="addEditNoteRef">
      <template #buttons>
        <button
          @click="addNote"
          :disabled="!newNote"
          class="button is-link has-background-primary-dark"
        >
          Add New Note
        </button>
      </template>
    </AddEditNote>

    <Note v-for="note in storeNotes.notes" :key="note.id" :note="note" />
  </div>
</template>

<script setup>
/*
    imports
  */
import { ref, watch } from 'vue'
import { useStoreNotes } from '@/stores/storeNotes'
import Note from '@/components/Note/Note.vue'
import AddEditNote from '@/components/Note/AddEditNote.vue'

/*
  stores
*/
const storeNotes = useStoreNotes()

/*
  notes
*/

const newNote = ref('')
const addEditNoteRef = ref(null)

const addNote = () => {
  storeNotes.addNote(newNote.value)
  newNote.value = ''
  addEditNoteRef.value.focusTextarea()
}

/*
  watch characters
*/

watch(newNote, (newValue) => {
  if (newValue.length === 100) {
    alert('only 100 characters allowed !!')
  }
})
</script>
