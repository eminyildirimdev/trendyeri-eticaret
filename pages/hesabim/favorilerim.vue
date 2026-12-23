<script setup lang="ts">
import type { ProductList } from '~/types'

const api = useApi()
const favorites = useFavoritesStore()
const auth = useAuthStore()

const { data, status, error, refresh } = useAsyncData('favorite-products', async () => {
  await auth.ready
  if (!favorites.ids.length) return []
  return (await api<ProductList>('/products', { ids: favorites.ids.join(','), limit: 60 })).items
})
// Kalp tıklanınca ürün yeniden istek atmadan listeden düşer
const products = computed(() => (data.value ?? []).filter((p) => favorites.has(p.id)))
</script>

<template>
  <div class="stack">
    <h1>Favorilerim ({{ favorites.count }})</h1>
    <ErrorState v-if="error" @retry="refresh()" />
    <ProductGrid v-else-if="status !== 'success'" :products="[]" loading />
    <EmptyState v-else-if="!products.length" title="Favori ürününüz yok" action-label="Ürünleri Keşfet" action-to="/" />
    <ProductGrid v-else :products="products" />
  </div>
</template>
