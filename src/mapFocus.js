import { ref } from 'vue'

// Lets other sections ask the world map to open a country (see Cases.vue -> CBDCMap.vue).
export const focusRequest = ref({ id: null, n: 0 })

export const focusCountry = (id) => {
  // A new object every time, so clicking the same country twice still triggers the watcher.
  focusRequest.value = { id, n: focusRequest.value.n + 1 }
}
