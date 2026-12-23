<script setup lang="ts">
withDefaults(defineProps<{
  label: string
  error?: string
  type?: string
  autocomplete?: string
  multiline?: boolean
}>(), { error: undefined, type: 'text', autocomplete: undefined, multiline: false })
const model = defineModel<string>({ required: true })
const id = useId()
</script>

<template>
  <div class="field">
    <label :for="id">{{ label }}</label>
    <BaseTextarea v-if="multiline" :id="id" v-model="model" :invalid="Boolean(error)" />
    <BaseInput v-else :id="id" v-model="model" :type="type" :autocomplete="autocomplete" :invalid="Boolean(error)" />
    <p v-if="error" class="error" role="alert">{{ error }}</p>
  </div>
</template>

<style scoped>
.field { display: flex; flex-direction: column; gap: 4px; }
label { font-weight: 600; }
.error { color: var(--red); font-size: 12px; }
</style>
