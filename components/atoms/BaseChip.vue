<script setup lang="ts">
defineProps<{ active?: boolean, disabled?: boolean }>()
</script>

<template>
  <button type="button" class="chip" :class="{ active }" :disabled="disabled" :aria-pressed="active">
    <slot />
  </button>
</template>

<style scoped>
.chip { min-width: 44px; padding: 8px 12px; border: 1px solid var(--border); border-radius: var(--radius); background: #fff; }
.active { border-color: var(--orange); color: var(--orange); font-weight: 700; }
.chip:disabled { color: #bbb; text-decoration: line-through; cursor: not-allowed; }
</style>
