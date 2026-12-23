<script setup lang="ts">
const props = defineProps<{ page: number, totalPages: number }>()
defineEmits<{ change: [page: number] }>()
const pages = computed(() => Array.from({ length: props.totalPages }, (_, i) => i + 1)
  .filter((n) => n === 1 || n === props.totalPages || Math.abs(n - props.page) <= 2))
</script>

<template>
  <nav v-if="totalPages > 1" class="pagination" aria-label="Sayfalama">
    <BaseChip :disabled="page <= 1" aria-label="Önceki" @click="$emit('change', page - 1)"><BaseIcon name="chevron-left" :size="14" /></BaseChip>
    <BaseChip v-for="n in pages" :key="n" :active="n === page" @click="$emit('change', n)">{{ n }}</BaseChip>
    <BaseChip :disabled="page >= totalPages" aria-label="Sonraki" @click="$emit('change', page + 1)"><BaseIcon name="chevron-right" :size="14" /></BaseChip>
  </nav>
</template>

<style scoped>
.pagination { display: flex; flex-wrap: wrap; justify-content: center; gap: 6px; }
</style>
