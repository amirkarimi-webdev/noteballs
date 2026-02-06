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
        <button @click="$router.back()" class="button is-link is-light mr-2">Cancel</button>
        <button @click="handelSaveClicked" class="button is-link has-background-link-dark" :disabled="!noteContent">
          Save Note
        </button>
      </template>
    </AddEditNote>
  </div>
</template>

<script setup>
/*
    imports
*/
import AddEditNote from '@/components/Note/AddEditNote.vue'
import { useStoreNotes } from '@/stores/storeNotes'
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'

/*
    stores
*/
const storeNotes = useStoreNotes()

/*
    router
*/

const route = useRoute()
const router = useRouter()
const noteId = route.params.id

/*
    note
*/
const noteContent = ref('')

noteContent.value = storeNotes.getNoteContent(noteId).value


/*
    save handler 
*/

const handelSaveClicked = ()=>{
    storeNotes.updateNotes(noteId , noteContent.value)
    router.push('/')
} 


</script>
