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
        <button @click="$router.back()" class="button is-link is-light">Cancel</button>
        <button class="button is-link has-background-link-dark" :disabled="!noteContent">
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
import { ref } from 'vue'

/*
    note
*/

const noteContent = ref('')
</script>
