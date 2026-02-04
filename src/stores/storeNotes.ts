import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useStoreNotes = defineStore('useNotes', () => {
  /*
        stats
    */
  const notes = ref([
    {
      id: 'id1',
      content:
        'Lorem ipsum dolor, sit amet consectetur adipisicing elit Sed mollitia perferendis suscipit modi, debitis voluptates! eosdolorem id officia... ',
    },
    {
      id: 'id2',
      content:
        'quia impedit est quasi voluptatem adipisci laboriosam voluptas doloremque, suscipit modi, debitis voluptates! Necessitatibus.',
    },
  ])

  /*
    actions -> function()s
  */

  const addNote = (addNewNotes: string) => {
    const id = Date.now().toString()

    const note = {
      id,
      content: addNewNotes,
    }

    notes.value.unshift(note)
  }

  const deleteNote = (idToDelete: string) => {
    notes.value = notes.value.filter((note) => note.id !== idToDelete)
  }

  return { notes, addNote, deleteNote }
})

/*
ref()s become state properties
computed()s become getters
function()s become actions
*/
