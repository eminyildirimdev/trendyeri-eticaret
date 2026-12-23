<script setup lang="ts">
import type { Order, OrderStatus } from '~/types'

defineProps<{ order: Order }>()

const labels: Record<OrderStatus, string> = { preparing: 'Hazırlanıyor', shipped: 'Kargoda', delivered: 'Teslim Edildi' }
</script>

<template>
  <article class="card order">
    <div class="row between">
      <span><b>{{ formatDate(order.createdAt) }}</b> · {{ order.items.length }} ürün</span>
      <BaseTag :tone="order.status === 'delivered' ? 'green' : 'orange'">{{ labels[order.status] }}</BaseTag>
    </div>
    <div class="row">
      <span v-for="item in order.items.slice(0, 4)" :key="item.key" class="thumb"><BaseImage :src="item.image" :alt="item.name" /></span>
    </div>
    <div class="row between">
      <BasePrice :value="order.total" />
      <NuxtLink :to="`/hesabim/siparislerim/${order.id}`" class="link">Sipariş Detayı</NuxtLink>
    </div>
  </article>
</template>

<style scoped>
.order { display: flex; flex-direction: column; gap: 12px; }
.thumb { width: 64px; }
</style>
