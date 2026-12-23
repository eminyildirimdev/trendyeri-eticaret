<script setup lang="ts">
withDefaults(defineProps<{ value: number, old?: boolean, size?: 'sm' | 'md' | 'lg' }>(), { old: false, size: 'md' })
</script>

<template>
  <span class="price" :class="[size, { old }]">{{ formatPrice(value) }}</span>
</template>

<style scoped>
.price { color: var(--orange); font-weight: 700; white-space: nowrap; }
.old { color: var(--muted); font-weight: 400; text-decoration: line-through; }
.sm { font-size: 13px; }
.md { font-size: 16px; }
.lg { font-size: 28px; }
</style>
