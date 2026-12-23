<script setup lang="ts">
defineProps<{ invalid?: boolean }>()
const model = defineModel<string>({ required: true })
</script>

<template>
  <textarea v-model="model" class="area" :class="{ invalid }" rows="4" />
</template>

<style scoped>
.area { width: 100%; padding: 10px 12px; border: 1px solid var(--border); border-radius: var(--radius); resize: vertical; }
.area:focus { border-color: var(--orange); outline: none; }
.invalid { border-color: var(--red); }
</style>
