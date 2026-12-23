import { doc, getDoc, setDoc } from 'firebase/firestore'
import type { CartItem, Product } from '~/types'

const STORAGE_KEY = 'trendyeri-cart'
const MAX_QUANTITY = 10

export const useCartStore = defineStore('cart', () => {
  const items = ref<CartItem[]>([])
  let userId: string | null = null

  const count = computed(() => items.value.reduce((sum, i) => sum + i.quantity, 0))
  const subtotal = computed(() => items.value.reduce((sum, i) => sum + i.price * i.quantity, 0))
  const isEmpty = computed(() => items.value.length === 0)
  const hasFreeShipping = computed(() => items.value.some((i) => i.freeShipping))

  /** Misafir sepeti tarayıcıda, üye sepeti Firestore'da tutulur. */
  function persist(): void {
    if (userId) {
      setDoc(doc(useFirebase().db, 'carts', userId), { items: items.value })
        .catch((error: unknown) => useUiStore().toast('error', errorMessage(error)))
    }
    else {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items.value))
    }
  }

  function restore(): void {
    try {
      items.value = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]') as CartItem[]
    }
    catch {
      items.value = []
    }
  }

  /** Girişte misafir sepetini üye sepetiyle birleştirir. */
  async function sync(uid: string): Promise<void> {
    const snapshot = await getDoc(doc(useFirebase().db, 'carts', uid))
    const merged = [...((snapshot.data()?.items ?? []) as CartItem[])]
    const guest = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]') as CartItem[]
    for (const item of guest) {
      const existing = merged.find((i) => i.key === item.key)
      if (existing) existing.quantity = Math.min(existing.quantity + item.quantity, MAX_QUANTITY)
      else merged.push(item)
    }
    userId = uid
    items.value = merged
    localStorage.removeItem(STORAGE_KEY)
    if (guest.length) persist()
  }

  function add(product: Product, variant: string | null, quantity = 1): void {
    const key = `${product.id}:${variant ?? ''}`
    const existing = items.value.find((i) => i.key === key)
    if (existing) {
      existing.quantity = Math.min(existing.quantity + quantity, MAX_QUANTITY)
    }
    else {
      items.value.push({
        key,
        productId: product.id,
        name: product.name,
        brandName: product.brandName,
        image: product.images[0] ?? '',
        price: product.price,
        variant,
        quantity,
        freeShipping: product.freeShipping,
      })
    }
    persist()
  }

  function setQuantity(key: string, quantity: number): void {
    const item = items.value.find((i) => i.key === key)
    if (!item) return
    item.quantity = Math.min(Math.max(quantity, 1), MAX_QUANTITY)
    persist()
  }

  function remove(key: string): void {
    items.value = items.value.filter((i) => i.key !== key)
    persist()
  }

  function clear(): void {
    items.value = []
    persist()
  }

  /** Çıkışta yalnızca ekrandaki sepet boşaltılır, hesaptaki sepet korunur. */
  function reset(): void {
    userId = null
    items.value = []
  }

  return { items, count, subtotal, isEmpty, hasFreeShipping, restore, sync, add, setQuantity, remove, clear, reset }
})
