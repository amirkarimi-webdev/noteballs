<template>
  <div class="stats">
    <table class="table is-fullwidth">
      <thead>
        <tr>
          <th>stats</th>
          <th>value</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Number of notes</td>
          <td>{{ storeNotes.totalNotesCount }}</td>
        </tr>
        <tr>
          <td>Number of character (of all noted)</td>
          <td>{{ storeNotes.totalCharacterCount }}</td>
        </tr>
      </tbody>
    </table>
    <input
      v-model="loveNoteBalls"
      class="input"
      type="text"
      placeholder="Do you like noteballs ??"
      v-autofocus
      maxlength="100"
    />
  </div>
</template>

<script setup>
/*
    import 
  */

import { useStoreNotes } from '@/stores/storeNotes'
import { vAutofocus } from '@/directives/vAutofocus'
import { useWatchCharacters } from '@/use/useWatchCharacters'
import { ref } from 'vue'

/*
    store
  */

const storeNotes = useStoreNotes()

/*
  love noteballs
*/
const loveNoteBalls = ref('')
useWatchCharacters(loveNoteBalls, 50)
</script>
