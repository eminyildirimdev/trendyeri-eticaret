<script setup lang="ts">
defineProps<{ actionLabel: string, disabled?: boolean }>()
defineEmits<{ action: [] }>()
const cart = useCartStore()
const { shippingCost, discount, total } = useCheckout()
</script>

<template>
  <aside class="card stack summary">
    <h2>Sipariş Özeti</h2>
    <dl>
      <div><dt>Ürünler ({{ cart.count }})</dt><dd>{{ formatPrice(cart.subtotal) }}</dd></div>
      <div><dt>Kargo</dt><dd>{{ shippingCost ? formatPrice(shippingCost) : 'Bedava' }}</dd></div>
      <div v-if="discount" class="discount"><dt>2000 TL üzeri indirim</dt><dd>-{{ formatPrice(discount) }}</dd></div>
    </dl>
    <div class="row between"><b>Toplam</b><BasePrice :value="total" size="lg" /></div>
    <BaseButton block :disabled="disabled" @click="$emit('action')">{{ actionLabel }}</BaseButton>
  </aside>
</template>

<style scoped>
dl div { display: flex; justify-content: space-between; padding-block: 4px; }
.discount { color: #067a3a; }
@media (min-width: 1024px) { .summary { position: sticky; top: 170px; } }
</style>
