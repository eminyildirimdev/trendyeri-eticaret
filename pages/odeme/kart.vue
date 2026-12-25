<script setup lang="ts">
definePageMeta({ layout: 'checkout', middleware: ['auth', 'cart-not-empty'] })
useSeoMeta({ title: 'Ödeme | trendyeri', robots: 'noindex' })

const auth = useAuthStore()
const cart = useCartStore()
const toast = useToast()
const orders = useOrders()
const { addresses, loading, failure, load } = useAddresses()
const { state, reset, shippingCost, discount, total } = useCheckout()
const busy = ref(false)

const { values, errors, validate } = useFormValidation(
  { holder: '', number: '', expiry: '', cvv: '' },
  { holder: [required, minLength(5)], number: [required, cardNumber], expiry: [required, expiry], cvv: [required, cvv] },
)

onMounted(async () => {
  if (!state.value.addressId || !state.value.shipping) await navigateTo('/odeme/adres')
  else await load()
})

async function pay(): Promise<void> {
  if (!validate()) return
  const address = addresses.value.find((a) => a.id === state.value.addressId)
  const shipping = state.value.shipping
  if (!auth.user || !address || !shipping) {
    toast.error('Adres veya kargo seçimi eksik')
    return
  }
  busy.value = true
  try {
    // Ödeme simüle edilir; kart bilgisinin yalnızca son 4 hanesi saklanır
    const id = await orders.create({
      userId: auth.user.uid,
      createdAt: Date.now(),
      status: 'preparing',
      items: cart.items.map((item) => ({ ...item })),
      address: { ...address },
      shipping: { ...shipping },
      subtotal: cart.subtotal,
      shippingCost: shippingCost.value,
      discount: discount.value,
      total: total.value,
      cardLast4: values.number.replace(/\s/g, '').slice(-4),
    })
    await navigateTo(`/siparis-onay/${id}`)
    cart.clear()
    reset()
  }
  catch (error) {
    toast.error(errorMessage(error))
  }
  finally {
    busy.value = false
  }
}
</script>

<template>
  <div class="split">
    <form class="card stack" novalidate @submit.prevent="pay">
      <h1>Kart Bilgileri</h1>
      <BaseSpinner v-if="loading" />
      <ErrorState v-else-if="failure" :message="failure" @retry="load()" />
      <p class="muted">Gerçek ödeme alınmaz. Deneme için 4111 1111 1111 1111 kullanabilirsiniz.</p>
      <FormField v-model="values.holder" label="Kart Üzerindeki İsim" autocomplete="cc-name" :error="errors.holder" />
      <FormField v-model="values.number" label="Kart Numarası" autocomplete="cc-number" :error="errors.number" />
      <div class="grid-2">
        <FormField v-model="values.expiry" label="Son Kullanma (AA/YY)" autocomplete="cc-exp" :error="errors.expiry" />
        <FormField v-model="values.cvv" label="CVV" type="password" autocomplete="cc-csc" :error="errors.cvv" />
      </div>
      <NuxtLink to="/odeme/kargo" class="link">← Kargoya dön</NuxtLink>
    </form>
    <CheckoutSummary :action-label="busy ? 'İşleniyor…' : 'Siparişi Tamamla'" :disabled="busy || loading || Boolean(failure)" @action="pay" />
  </div>
</template>
