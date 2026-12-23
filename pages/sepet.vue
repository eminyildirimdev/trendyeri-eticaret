<script setup lang="ts">
const cart = useCartStore()
const auth = useAuthStore()
const loading = ref(true)
onMounted(async () => {
  await auth.ready
  loading.value = false
})
useSeoMeta({ title: 'Sepetim | trendyeri', robots: 'noindex' })
</script>

<template>
  <div>
    <h1>Sepetim ({{ cart.count }} ürün)</h1>
    <BaseSpinner v-if="loading" />
    <EmptyState v-else-if="cart.isEmpty" title="Sepetinde ürün yok" action-label="Alışverişe Başla" action-to="/" />
    <div v-else class="split">
      <section class="card">
        <CartLine v-for="item in cart.items" :key="item.key" :item="item" @quantity="cart.setQuantity(item.key, $event)" @remove="cart.remove(item.key)" />
      </section>
      <CheckoutSummary action-label="Sepeti Onayla" @action="navigateTo('/odeme/adres')" />
    </div>
  </div>
</template>
