import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useStoreNotes = defineStore('useNotes', () => {
  const count = ref(0)

  return { count }
})

/*
ref()s become state properties
computed()s become getters
function()s become actions
*/
