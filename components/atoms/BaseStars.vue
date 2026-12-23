<script setup lang="ts">
const props = defineProps<{ value: number }>()
const percent = computed(() => `${Math.min(Math.max(props.value, 0), 5) * 20}%`)
</script>

<template>
  <span class="stars" role="img" :aria-label="`5 üzerinden ${value}`">
    <span class="fill" :style="{ width: percent }">★★★★★</span>★★★★★
  </span>
</template>

<style scoped>
.stars { position: relative; display: inline-block; color: #d5d5d5; letter-spacing: 1px; white-space: nowrap; line-height: 1; }
.fill { position: absolute; left: 0; top: 0; overflow: hidden; color: #ffbc00; }
</style>
