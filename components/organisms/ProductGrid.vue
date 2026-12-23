<script setup lang="ts">
import type { Product } from '~/types'

defineProps<{ products: Product[], loading?: boolean }>()
</script>

<template>
  <div class="grid" :aria-busy="loading">
    <template v-if="loading">
      <div v-for="n in 8" :key="n" class="stack"><BaseSkeleton height="220px" /><BaseSkeleton /><BaseSkeleton /></div>
    </template>
    <template v-else>
      <ProductCard v-for="product in products" :key="product.id" :product="product" />
    </template>
  </div>
</template>

<style scoped>
.grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
@media (min-width: 768px) { .grid { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
@media (min-width: 1024px) { .grid { grid-template-columns: repeat(4, minmax(0, 1fr)); } }
</style>
