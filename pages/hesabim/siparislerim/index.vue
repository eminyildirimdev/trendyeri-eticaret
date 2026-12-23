<script setup lang="ts">
const { list } = useOrders()
const { data: orders, status, error, refresh } = useAsyncData('orders', list)
</script>

<template>
  <div class="stack">
    <h1>Siparişlerim</h1>
    <ErrorState v-if="error" @retry="refresh()" />
    <BaseSpinner v-else-if="status !== 'success'" />
    <EmptyState v-else-if="!orders?.length" title="Henüz siparişiniz yok" action-label="Alışverişe Başla" action-to="/" />
    <OrderCard v-for="order in orders" v-else :key="order.id" :order="order" />
  </div>
</template>
