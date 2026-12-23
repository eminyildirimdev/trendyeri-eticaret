<script setup lang="ts">
import type { ShippingOption } from '~/types'

definePageMeta({ layout: 'checkout', middleware: ['auth', 'cart-not-empty'] })
useSeoMeta({ title: 'Kargo Seçimi | trendyeri', robots: 'noindex' })

const api = useApi()
const cart = useCartStore()
const { state, update } = useCheckout()
const { data: options, status, error, refresh } = await useAsyncData('shipping', () => api<ShippingOption[]>('/shipping-options'))
const selected = ref(state.value.shipping?.id ?? options.value?.[0]?.id ?? '')

// Seçim özet kutusundaki toplama hemen yansır
watch([selected, options], () => {
  const option = options.value?.find((o) => o.id === selected.value)
  if (option) update({ shipping: option })
}, { immediate: true })

onMounted(() => {
  if (!state.value.addressId) navigateTo('/odeme/adres')
})
</script>

<template>
  <div class="split">
    <section class="stack">
      <h1>Kargo Seçimi</h1>
      <ErrorState v-if="error" @retry="refresh()" />
      <BaseSpinner v-else-if="status === 'pending'" />
      <EmptyState v-else-if="!options?.length" title="Kargo seçeneği bulunamadı" />
      <template v-else>
        <BaseRadio v-for="option in options" :key="option.id" v-model="selected" name="shipping" :value="option.id">
          <span class="row between">
            <span><b>{{ option.name }}</b><br><span class="muted">{{ option.description }}</span></span>
            <b>{{ cart.hasFreeShipping ? 'Bedava' : formatPrice(option.price) }}</b>
          </span>
        </BaseRadio>
      </template>
      <NuxtLink to="/odeme/adres" class="link">← Adrese dön</NuxtLink>
    </section>
    <CheckoutSummary action-label="Ödemeye Geç" :disabled="!state.shipping" @action="navigateTo('/odeme/kart')" />
  </div>
</template>
