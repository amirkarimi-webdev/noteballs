<template>
  <div class="card">
    <div class="card-content">
      <div class="content">
        {{ note.content }}
        <div class="has-text-right has-text-grey-light">
          <span>{{ charecterLength }} </span>
        </div>
      </div>
    </div>
    <footer class="card-footer">
      <RouterLink :to="`/editNote/${note.id}`" href="#" class="card-footer-item">Edit</RouterLink>
      <a @click.prevent="modal.deleteNote = true" href="#" class="card-footer-item">Delete</a>
    </footer>
  </div>

  <DeleteModalNote v-if="modal.deleteNote" v-model="modal.deleteNote" :noteId="note.id" />
</template>

<script setup>
/*
imports
*/

import { computed, reactive } from 'vue'
import { useStoreNotes } from '@/stores/storeNotes'
import DeleteModalNote from '@/components/Note/DeleteModalNote.vue'
/*
  stores
*/
const storeNotes = useStoreNotes()

/* 
   props
   */
const props = defineProps({
  note: {
    type: Object,
    required: true,
  },
})

/*
  charecter length
*/

const charecterLength = computed(() => {
  let length = props.note.content.length
  let description = length > 1 ? 'charecters' : 'charecter'
  return `${length} ${description}`
})

/*
  modal
*/

const modal = reactive({
  deleteNote: false,
})
</script>
