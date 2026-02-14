<template>
  <div class="stats pa-4">
    <v-card flat class="mx-auto" max-width="500">
      <v-card-title class="text-h5 text-center">Your Notes Status : </v-card-title>

      <v-card-text>
        <v-list two-line>
          <v-list-item>
            <v-list-item-title
              >Number of notes : {{ isLoggedIn ? storeNotes.totalNotesCount : 0 }}
            </v-list-item-title>
          </v-list-item>

          <v-list-item>
            <v-list-item-title
              >Total number of characters : {{ isLoggedIn ? storeNotes.totalCharacterCount : 0 }}
            </v-list-item-title>
          </v-list-item>
        </v-list>

        <p v-if="!isLoggedIn" class="text-center mt-6 grey--text">To view status, please log in.</p>
      </v-card-text>
    </v-card>

    <div class="mt-8">
      <input
        v-model="loveNoteBalls"
        class="input"
        type="text"
        placeholder="Do you like noteballs??"
        v-autofocus
        maxlength="100"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useStoreNotes } from '@/stores/storeNotes'
import { useStoreAuth } from '@/stores/storeAuth'
import { vAutofocus } from '@/directives/vAutofocus'
import { useWatchCharacters } from '@/use/useWatchCharacters'

const storeNotes = useStoreNotes()
const storeAuth = useStoreAuth()

const loveNoteBalls = ref('')
useWatchCharacters(loveNoteBalls, 50)

const isLoggedIn = computed(() => !!storeAuth.user)

watch(
  () => storeAuth.user,
  (currentUser) => {
    if (!currentUser) {
      storeNotes.notes = []
    } else {
      storeNotes.fetchNotes()
    }
  },
  { immediate: true },
)
</script>

<style scoped>
.stats {
  max-width: 600px;
  margin: 0 auto;
}
</style>
