<script setup lang="ts">
defineProps<{ invalid?: boolean }>()
const model = defineModel<string>({ required: true })
</script>

<template>
  <input v-model="model" class="input" :class="{ invalid }">
</template>

<style scoped>
.input { width: 100%; padding: 10px 12px; border: 1px solid var(--border); border-radius: var(--radius); background: #fff; }
.input:focus { border-color: var(--orange); outline: none; }
.invalid { border-color: var(--red); }
</style>
