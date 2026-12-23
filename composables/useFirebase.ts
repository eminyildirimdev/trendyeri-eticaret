/** Yalnızca tarayıcıda çağrılmalıdır (firebase.client eklentisi). */
export function useFirebase() {
  return useNuxtApp().$firebase
}
