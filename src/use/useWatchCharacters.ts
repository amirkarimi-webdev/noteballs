import { watch } from 'vue'
import type { Ref } from 'vue'

export function useWatchCharacters(valueToWatch: Ref<string>) {
  watch(valueToWatch, (newValue) => {
    if (newValue?.length === 100) {
      alert('only 100 characters allowed !!')
    }
  })
}
