<script setup lang="ts">
import type { Variant } from '~/types'

defineProps<{ variant: Variant }>()
const model = defineModel<string | null>({ required: true })
</script>

<template>
  <div>
    <p><b>{{ variant.name }}:</b> {{ model ?? 'Seçiniz' }}</p>
    <div class="options">
      <BaseChip v-for="option in variant.options" :key="option.value" :active="model === option.value" :disabled="!option.inStock" @click="model = option.value">
        {{ option.value }}
      </BaseChip>
    </div>
  </div>
</template>

<style scoped>
.options { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 8px; }
</style>
