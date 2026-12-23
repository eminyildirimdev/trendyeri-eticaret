<script setup lang="ts">
withDefaults(defineProps<{ src: string, alt: string, eager?: boolean }>(), { eager: false })
</script>

<template>
  <img class="image" :src="src" :alt="alt" :loading="eager ? 'eager' : 'lazy'" width="600" height="600">
</template>

<style scoped>
.image { width: 100%; height: auto; aspect-ratio: 1; object-fit: contain; }
</style>
