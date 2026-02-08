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
    <input class="input" type="text" placeholder="Do you like noteballs ??" v-autofocus />
  </div>
</template>

<script setup>
/*
    import 
  */

import { useStoreNotes } from '@/stores/storeNotes'
import { vAutofocus } from '@/directives/vAutofocus'

/*
    store
  */

const storeNotes = useStoreNotes()
</script>
