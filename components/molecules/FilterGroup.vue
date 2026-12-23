<script setup lang="ts">
import type { FacetItem } from '~/types'

const props = defineProps<{ title: string, items: FacetItem[], selected: string[] }>()
const emit = defineEmits<{ change: [selected: string[]] }>()

function toggle(value: string, checked: boolean): void {
  emit('change', checked ? [...props.selected, value] : props.selected.filter((v) => v !== value))
}
</script>

<template>
  <fieldset v-if="items.length" class="group">
    <legend>{{ title }}</legend>
    <div class="options">
      <BaseCheckbox v-for="item in items" :key="item.value" :label="`${item.label} (${item.count})`" :checked="selected.includes(item.value)" @change="toggle(item.value, $event)" />
    </div>
  </fieldset>
</template>

<style scoped>
.group { border: 0; border-bottom: 1px solid var(--border); padding-bottom: 12px; }
legend { font-weight: 700; padding-bottom: 6px; }
.options { max-height: 190px; overflow-y: auto; }
</style>
