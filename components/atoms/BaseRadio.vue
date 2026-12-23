<script setup lang="ts">
defineProps<{ name: string, value: string }>()
const model = defineModel<string>({ required: true })
</script>

<template>
  <label class="radio" :class="{ active: model === value }">
    <input v-model="model" type="radio" :name="name" :value="value">
    <span class="content"><slot /></span>
  </label>
</template>

<style scoped>
.radio { display: flex; gap: 10px; align-items: flex-start; border: 1px solid var(--border); border-radius: var(--radius); padding: 12px; cursor: pointer; }
.active { border-color: var(--orange); background: var(--orange-soft); }
input { accent-color: var(--orange); margin-top: 3px; }
.content { flex: 1; }
</style>
