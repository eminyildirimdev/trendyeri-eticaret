<script setup lang="ts">
const id = String(useRoute().params.id)
const { find } = useOrders()
const { data: order, status, error, refresh } = useAsyncData(`order:${id}`, () => find(id))
</script>

<template>
  <div class="stack">
    <BreadcrumbNav :items="[{ label: 'Siparişlerim', to: '/hesabim/siparislerim' }, { label: id }]" />
    <ErrorState v-if="error" message="Sipariş yüklenemedi." @retry="refresh()" />
    <BaseSpinner v-else-if="status !== 'success'" />
    <EmptyState v-else-if="!order" title="Sipariş bulunamadı" />
    <template v-else>
      <OrderCard :order="order" />
      <div class="card">
        <CartLine v-for="item in order.items" :key="item.key" :item="item" compact readonly />
      </div>
      <div class="grid-2">
        <div class="card">
          <h2>Teslimat</h2>
          <p>{{ order.address.fullName }}</p>
          <p class="muted">{{ order.address.line }}, {{ order.address.district }}/{{ order.address.city }}</p>
          <p>{{ order.shipping.name }}</p>
        </div>
        <div class="card">
          <h2>Ödeme</h2>
          <p>Kart **** {{ order.cardLast4 }}</p>
          <p>Ürünler: {{ formatPrice(order.subtotal) }}</p>
          <p>Kargo: {{ formatPrice(order.shippingCost) }}</p>
          <p v-if="order.discount">İndirim: -{{ formatPrice(order.discount) }}</p>
          <p><b>Toplam: {{ formatPrice(order.total) }}</b></p>
        </div>
      </div>
    </template>
  </div>
</template>
