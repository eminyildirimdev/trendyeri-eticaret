<script setup lang="ts">
defineProps<{ label: string, checked: boolean }>()
defineEmits<{ change: [checked: boolean] }>()
</script>

<template>
  <label class="check">
    <input type="checkbox" :checked="checked" @change="$emit('change', ($event.target as HTMLInputElement).checked)">
    <span>{{ label }}</span>
  </label>
</template>

<style scoped>
.check { display: flex; align-items: center; gap: 8px; cursor: pointer; padding-block: 3px; }
input { accent-color: var(--orange); width: 16px; height: 16px; }
</style>
