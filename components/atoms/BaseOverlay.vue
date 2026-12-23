<script setup lang="ts">
defineEmits<{ close: [] }>()
</script>

<template>
  <div class="overlay" @click="$emit('close')" />
</template>

<style scoped>
.overlay { position: fixed; inset: 0; background: rgba(0, 0, 0, .5); }
</style>
