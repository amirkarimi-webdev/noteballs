<template>
  <div class="notes pa-4">
    <!-- فرم اضافه کردن یادداشت همیشه نمایش داده می‌شود -->
    <AddEditNote v-model="newNote" placeholder="Add a new note" ref="addEditNoteRef">
      <template #buttons>
        <v-btn
          color="light-blue-accent-4"
          :disabled="!newNote.trim() || storeNotes.loading"
          :loading="storeNotes.loading"
          @click="addNote"
        >
          Add New Note
        </v-btn>
      </template>
    </AddEditNote>

    <!-- ۱. حالت لودینگ اولیه -->
    <div v-if="storeNotes.loading" class="mt-6">
      <v-card v-for="i in 5" :key="`skeleton-${i}`" class="mb-5" elevation="1">
        <v-skeleton-loader type="paragraph,text" boilerplate />
        <v-card-actions class="justify-space-between">
          <v-skeleton-loader type="button" width="100" boilerplate />
          <v-skeleton-loader type="button" width="100" boilerplate />
        </v-card-actions>
      </v-card>
    </div>

    <!-- ۲. وقتی لود تمام شده و یادداشت داریم -->
    <div v-else-if="storeNotes.notes.length > 0" class="mt-6">
      <Note v-for="note in storeNotes.notes" :key="note.id" :note="note" />
    </div>

    <!-- ۳. وقتی لود تمام شده و هیچ یادداشتی نیست -->
    <v-card v-else flat class="text-center pa-8 mt-8 mx-auto" max-width="500">
      <v-card-text class="grey--text text--darken-2">
        <v-icon size="80" color="grey lighten-1" class="mb-6">mdi-note-multiple-outline</v-icon>

        <div class="text-h5 mb-3">هنوز یادداشتی ندارید</div>

        <div class="text-body-1">می‌توانید از کادر بالا یادداشت جدید اضافه کنید</div>
      </v-card-text>
    </v-card>
  </div>
</template>

<script setup>
/*
    imports
  */
import { ref } from 'vue'
import { useStoreNotes } from '@/stores/storeNotes'
import Note from '@/components/Note/Note.vue'
import AddEditNote from '@/components/Note/AddEditNote.vue'
import { useWatchCharacters } from '@/use/useWatchCharacters'

/*
  stores
*/
const storeNotes = useStoreNotes()

/*
  notes
*/

const newNote = ref('')
const addEditNoteRef = ref(null)

const addNote = async () => {
  await storeNotes.addNote(newNote.value)
  newNote.value = ''
  addEditNoteRef.value.focusTextarea()
}

/*
  watch characters
*/

useWatchCharacters(newNote)
</script>
