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
  </div>
</template>

<script setup>
/*
    import 
  */

import { useStoreNotes } from '@/stores/storeNotes'

/*
    store
  */

const storeNotes = useStoreNotes()
</script>
