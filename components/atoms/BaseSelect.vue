<script setup lang="ts">
import type { SelectOption } from '~/types'

defineProps<{ options: SelectOption[] }>()
const model = defineModel<string>({ required: true })
</script>

<template>
  <select v-model="model" class="select">
    <option v-for="option in options" :key="option.value" :value="option.value">{{ option.label }}</option>
  </select>
</template>

<style scoped>
.select { padding: 9px 12px; border: 1px solid var(--border); border-radius: var(--radius); background: #fff; }
</style>
