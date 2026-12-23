<script setup lang="ts">
import type { ProductFacets } from '~/types'
import type { FilterKey } from '~/composables/useProducts'

const props = defineProps<{ facets: ProductFacets, filters: Partial<Record<FilterKey, string>>, showCategories?: boolean }>()
const emit = defineEmits<{ filter: [changes: Partial<Record<FilterKey, string | undefined>>], clear: [] }>()

const selected = (key: FilterKey): string[] => props.filters[key]?.split(',') ?? []
const set = (key: FilterKey, values: string[]): void => emit('filter', { [key]: values.join(',') || undefined })
</script>

<template>
  <div class="stack">
    <FilterGroup v-if="showCategories" title="Kategori" :items="facets.categories" :selected="selected('category')" @change="set('category', $event)" />
    <FilterGroup title="Marka" :items="facets.brands" :selected="selected('brand')" @change="set('brand', $event)" />
    <FilterGroup title="Beden / Numara / Kapasite" :items="facets.sizes" :selected="selected('size')" @change="set('size', $event)" />
    <PriceRange :min="filters.minPrice ?? ''" :max="filters.maxPrice ?? ''" @apply="(min, max) => emit('filter', { minPrice: min || undefined, maxPrice: max || undefined })" />
    <div>
      <BaseCheckbox label="4 yıldız ve üzeri" :checked="filters.rating === '4'" @change="emit('filter', { rating: $event ? '4' : undefined })" />
      <BaseCheckbox label="Kargo bedava" :checked="filters.freeShipping === '1'" @change="emit('filter', { freeShipping: $event ? '1' : undefined })" />
    </div>
    <BaseButton variant="outline" block @click="emit('clear')">Filtreleri Temizle</BaseButton>
  </div>
</template>
