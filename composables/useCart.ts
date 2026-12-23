import type { Product } from '~/types'

export function useCart() {
  const cart = useCartStore()
  const ui = useUiStore()
  const toast = useToast()

  /** Varyantlı üründe seçim yapılmadıysa eklemez ve false döner. */
  function addToCart(product: Product, variant: string | null = null): boolean {
    if (product.variant && !variant) {
      toast.error(`Lütfen ${product.variant.name.toLocaleLowerCase('tr')} seçin`)
      return false
    }
    cart.add(product, variant)
    toast.success('Ürün sepete eklendi')
    ui.open('miniCart')
    return true
  }

  return { cart, addToCart }
}
