<script setup lang="ts">
import type { SelectOption, SortKey } from '~/types'

defineProps<{ value: SortKey }>()
defineEmits<{ change: [value: string] }>()

const options: SelectOption[] = [
  { value: 'recommended', label: 'Önerilen Sıralama' },
  { value: 'price-asc', label: 'En Düşük Fiyat' },
  { value: 'price-desc', label: 'En Yüksek Fiyat' },
  { value: 'newest', label: 'En Yeniler' },
  { value: 'rating', label: 'En Yüksek Puan' },
  { value: 'reviews', label: 'En Çok Değerlendirilen' },
]
</script>

<template>
  <BaseSelect :model-value="value" :options="options" aria-label="Sıralama" @update:model-value="$emit('change', $event)" />
</template>
