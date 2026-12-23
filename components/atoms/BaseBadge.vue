<script setup lang="ts">
defineProps<{ count: number }>()
</script>

<template>
  <span v-if="count > 0" class="badge">{{ count > 99 ? '99+' : count }}</span>
</template>

<style scoped>
.badge { display: inline-block; min-width: 18px; padding: 0 5px; border-radius: 9px; background: var(--orange); color: #fff; font-size: 11px; font-weight: 700; text-align: center; line-height: 18px; }
</style>
