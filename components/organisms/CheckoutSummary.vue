<script setup lang="ts">
import type { Coupon } from '~/types'

defineProps<{ actionLabel: string, disabled?: boolean }>()
defineEmits<{ action: [] }>()
const cart = useCartStore()
const { state, update, shippingCost, campaignDiscount, couponDiscount, total } = useCheckout()

const api = useApi()
const { data: coupons, status, error, refresh } = useAsyncData('coupons', () => api<Coupon[]>('/coupons'), { server: false, lazy: true })
const options = computed(() => [
  { value: '', label: 'Kupon seçilmedi' },
  ...(coupons.value ?? []).filter((c) => cart.subtotal >= c.minSubtotal).map((c) => ({ value: c.id, label: `${c.code} (-${formatPrice(c.amount)})` })),
])
const selected = computed({
  get: () => (couponDiscount.value ? state.value.coupon?.id ?? '' : ''),
  set: (id: string) => update({ coupon: coupons.value?.find((c) => c.id === id) ?? null }),
})
</script>

<template>
  <aside class="card stack summary">
    <h2>Sipariş Özeti</h2>
    <dl>
      <div><dt>Ürünler ({{ cart.count }})</dt><dd>{{ formatPrice(cart.subtotal) }}</dd></div>
      <div><dt>Kargo</dt><dd>{{ shippingCost ? formatPrice(shippingCost) : 'Bedava' }}</dd></div>
      <div v-if="campaignDiscount" class="discount"><dt>2000 TL üzeri indirim</dt><dd>-{{ formatPrice(campaignDiscount) }}</dd></div>
      <div v-if="couponDiscount" class="discount"><dt>Kupon indirimi</dt><dd>-{{ formatPrice(couponDiscount) }}</dd></div>
    </dl>
    <BaseSpinner v-if="status === 'pending'" />
    <p v-else-if="error" class="muted">Kuponlar yüklenemedi. <button type="button" class="link" @click="refresh()">Tekrar dene</button></p>
    <BaseSelect v-else v-model="selected" :options="options" aria-label="Kupon" />
    <div class="row between"><b>Toplam</b><BasePrice :value="total" size="lg" /></div>
    <BaseButton block :disabled="disabled" @click="$emit('action')">{{ actionLabel }}</BaseButton>
  </aside>
</template>

<style scoped>
dl div { display: flex; justify-content: space-between; padding-block: 4px; }
.discount { color: #067a3a; }
@media (min-width: 1024px) { .summary { position: sticky; top: 170px; } }
</style>
