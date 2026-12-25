import type { Coupon, ShippingOption } from '~/types'

const STORAGE_KEY = 'trendyeri-checkout'

interface CheckoutState {
  addressId: string
  shipping: ShippingOption | null
  coupon?: Coupon | null
}

/** Ödeme adımları arasındaki seçimler; sayfa yenilense de korunur. */
export function useCheckout() {
  const cart = useCartStore()
  const state = useState<CheckoutState>('checkout', () => {
    if (import.meta.client) {
      const saved = sessionStorage.getItem(STORAGE_KEY)
      if (saved) return JSON.parse(saved) as CheckoutState
    }
    return { addressId: '', shipping: null }
  })

  function update(changes: Partial<CheckoutState>): void {
    state.value = { ...state.value, ...changes }
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state.value))
  }

  const shippingCost = computed(() => (cart.hasFreeShipping ? 0 : state.value.shipping?.price ?? 0))
  const campaignDiscount = computed(() => (cart.subtotal >= 2000 ? 100 : 0))
  // Sepet tutarı alt sınırın altına düşerse kupon uygulanmaz
  const couponDiscount = computed(() => {
    const coupon = state.value.coupon
    return coupon && cart.subtotal >= coupon.minSubtotal ? coupon.amount : 0
  })
  const discount = computed(() => Math.min(campaignDiscount.value + couponDiscount.value, cart.subtotal))
  const total = computed(() => cart.subtotal + shippingCost.value - discount.value)

  function reset(): void {
    state.value = { addressId: '', shipping: null }
    sessionStorage.removeItem(STORAGE_KEY)
  }

  return { state, update, reset, shippingCost, campaignDiscount, couponDiscount, discount, total }
}
