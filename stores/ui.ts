import type { Product, Toast, ToastType } from '~/types'

export type Panel = 'miniCart' | 'mobileMenu' | 'filter' | 'login'

export const useUiStore = defineStore('ui', () => {
  const panel = ref<Panel | null>(null)
  const quickViewProduct = ref<Product | null>(null)
  const toasts = ref<Toast[]>([])
  let nextId = 1

  function open(name: Panel): void {
    quickViewProduct.value = null
    panel.value = name
  }

  function close(): void {
    panel.value = null
    quickViewProduct.value = null
  }

  function quickView(product: Product): void {
    panel.value = null
    quickViewProduct.value = product
  }

  function dismiss(id: number): void {
    toasts.value = toasts.value.filter((t) => t.id !== id)
  }

  function toast(type: ToastType, message: string): void {
    const id = nextId++
    toasts.value.push({ id, type, message })
    if (import.meta.client) setTimeout(() => dismiss(id), 3500)
  }

  return { panel, quickViewProduct, toasts, open, close, quickView, toast, dismiss }
})
