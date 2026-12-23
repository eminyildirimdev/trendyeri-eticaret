<script setup lang="ts">
withDefaults(defineProps<{ tone?: 'orange' | 'green' | 'gray' }>(), { tone: 'orange' })
</script>

<template>
  <span class="tag" :class="tone"><slot /></span>
</template>

<style scoped>
.tag { display: inline-flex; align-items: center; gap: 4px; padding: 2px 8px; border-radius: 4px; font-size: 12px; font-weight: 700; white-space: nowrap; }
.orange { background: var(--orange-soft); color: var(--orange-dark); }
.green { background: #e7f8ee; color: #067a3a; }
.gray { background: var(--bg); color: var(--muted); }
</style>
