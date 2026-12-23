<script setup lang="ts">
defineProps<{ rating: number, count: number }>()
</script>

<template>
  <div class="rating">
    <b>{{ rating.toFixed(1) }}</b>
    <BaseStars :value="rating" />
    <span class="muted">({{ count }})</span>
  </div>
</template>

<style scoped>
.rating { display: flex; align-items: center; gap: 5px; font-size: 12px; }
</style>
