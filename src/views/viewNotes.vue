<template>
  <div class="notes">
    <div class="card has-background-success p-4">
      <div class="field">
        <div class="control">
          <textarea
            v-model="newNote"
            ref="newNotesRef"
            class="textarea"
            placeholder="Add a new note"
          ></textarea>
        </div>
      </div>

      <div class="field is-grouped is-grouped-right">
        <div class="control">
          <button
            @click="addNote"
            :disabled="!newNote"
            class="button is-link has-background-primary-dark"
          >
            Add New Note
          </button>
        </div>
      </div>
    </div>
    <Note
      v-for="note in storeNotes.notes"
      :key="note.id"
      :note="note"
      @deleteClicked="deleteNote"
    />
  </div>
</template>

<script setup>
/*
    imports
  */
import { ref } from 'vue'
import { useStoreNotes } from '@/stores/storeNotes'
import Note from '@/components/Note/Note.vue'

/*
  stores
*/
const storeNotes = useStoreNotes()

/*
  notes
*/

const newNote = ref('')
const newNotesRef = ref(null)

const notes = ref([
  {
    id: 'id1',
    content:
      'Lorem ipsum dolor, sit amet consectetur adipisicing elit Sed mollitia perferendis suscipit modi, debitis voluptates! eosdolorem id officia. ',
  },
  {
    id: 'id2',
    content:
      'quia impedit est quasi voluptatem adipisci laboriosam voluptas doloremque, suscipit modi, debitis voluptates! Necessitatibus.',
  },
])

const addNote = () => {
  storeNotes.addNote(newNote.value)
  newNote.value = ''
  newNotesRef.value.focus()
}

/*
delete note 
*/
const deleteNote = (idToDelete) => {
  notes.value = notes.value.filter((note) => note.id !== idToDelete)
}
</script>
