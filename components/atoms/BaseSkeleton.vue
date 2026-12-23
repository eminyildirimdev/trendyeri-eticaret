<script setup lang="ts">
withDefaults(defineProps<{ height?: string }>(), { height: '16px' })
</script>

<template>
  <div class="skeleton" :style="{ height }" aria-hidden="true" />
</template>

<style scoped>
.skeleton { width: 100%; border-radius: var(--radius); background: linear-gradient(90deg, #eee 25%, #f7f7f7 37%, #eee 63%); background-size: 400% 100%; animation: shine 1.2s infinite; }
@keyframes shine { from { background-position: 100% 0; } to { background-position: 0 0; } }
</style>
