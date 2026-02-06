import { defineStore } from 'pinia'
import { computed, ref } from 'vue'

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

  const updateNotes = (id: string, content: string) => {
    const index = notes.value.findIndex((note) => note.id === id)
    if (index !== -1) {
      notes.value[index]!.content = content
    }
  }

  /*
    getters -> computed()s
  */

  function getNoteContent(id: string) {
    return computed(() => {
      const note = notes.value.find((n) => n.id === id)
      return note?.content || ''
    })
  }

  const totalNotesCount = computed(() => {
    return notes.value.length
  })

  const totalCharacterCount = computed(() => {
    let count = 0
    notes.value.forEach((note) => count += note.content.length)
    return count
  })

  return {
    notes,
    addNote,
    deleteNote,
    getNoteContent,
    updateNotes,
    totalNotesCount,
    totalCharacterCount,
  }
})

/*
ref()s become state properties
computed()s become getters
function()s become actions
*/
