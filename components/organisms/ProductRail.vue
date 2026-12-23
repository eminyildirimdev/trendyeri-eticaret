<script setup lang="ts">
import type { Product } from '~/types'

defineProps<{ title: string, products: Product[] }>()
const track = ref<HTMLElement | null>(null)
const scroll = (direction: number): void => track.value?.scrollBy({ left: direction * track.value.clientWidth, behavior: 'smooth' })
</script>

<template>
  <section v-if="products.length" class="stack">
    <div class="row between">
      <h2>{{ title }}</h2>
      <span class="row">
        <BaseChip aria-label="Geri" @click="scroll(-1)"><BaseIcon name="chevron-left" :size="14" /></BaseChip>
        <BaseChip aria-label="İleri" @click="scroll(1)"><BaseIcon name="chevron-right" :size="14" /></BaseChip>
      </span>
    </div>
    <div ref="track" class="track">
      <ProductCard v-for="product in products" :key="product.id" :product="product" />
    </div>
  </section>
</template>

<style scoped>
.track { display: grid; grid-auto-flow: column; grid-auto-columns: calc((100% - 10px) / 2); gap: 10px; overflow-x: auto; scroll-snap-type: x mandatory; padding-bottom: 6px; }
.track > * { scroll-snap-align: start; }
@media (min-width: 768px) { .track { grid-auto-columns: calc((100% - 20px) / 3); } }
@media (min-width: 1024px) { .track { grid-auto-columns: calc((100% - 40px) / 5); } }
</style>
