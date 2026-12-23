import { doc, getDoc, setDoc } from 'firebase/firestore'

export const useFavoritesStore = defineStore('favorites', () => {
  const ids = ref<string[]>([])
  let userId: string | null = null

  const count = computed(() => ids.value.length)
  const has = (productId: string): boolean => ids.value.includes(productId)

  async function load(uid: string): Promise<void> {
    userId = uid
    const snapshot = await getDoc(doc(useFirebase().db, 'favorites', uid))
    ids.value = (snapshot.data()?.productIds ?? []) as string[]
  }

  async function toggle(productId: string): Promise<void> {
    if (!userId) return
    ids.value = has(productId) ? ids.value.filter((id) => id !== productId) : [...ids.value, productId]
    await setDoc(doc(useFirebase().db, 'favorites', userId), { productIds: ids.value })
  }

  function reset(): void {
    userId = null
    ids.value = []
  }

  return { ids, count, has, load, toggle, reset }
})
