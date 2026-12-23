<script setup lang="ts">
import type { SearchSuggestion } from '~/types'

defineProps<{ suggestions: SearchSuggestion[] }>()
const model = defineModel<string>({ required: true })
const emit = defineEmits<{ submit: [], pick: [to: string] }>()
const focused = ref(false)

function submit(): void {
  focused.value = false
  emit('submit')
}
function pick(to: string): void {
  focused.value = false
  emit('pick', to)
}
</script>

<template>
  <form class="search" role="search" @submit.prevent="submit" @focusin="focused = true" @focusout="focused = false">
    <BaseInput v-model="model" class="field" type="search" placeholder="Aradığınız ürün, kategori veya markayı yazınız" aria-label="Ara" autocomplete="off" />
    <button type="submit" class="go" aria-label="Ara"><BaseIcon name="search" /></button>
    <ul v-if="focused && suggestions.length" class="list">
      <li v-for="item in suggestions" :key="item.to">
        <!-- mousedown: odak kaybolup liste kapanmadan önce seçimi yakalar -->
        <button type="button" @mousedown.prevent="pick(item.to)" @click="pick(item.to)">
          <span>{{ item.label }}</span>
          <BaseTag tone="gray">{{ item.type === 'product' ? 'Ürün' : item.type === 'brand' ? 'Marka' : 'Kategori' }}</BaseTag>
        </button>
      </li>
    </ul>
  </form>
</template>

<style scoped>
.search { position: relative; display: flex; align-items: center; background: #f3f3f3; border-radius: var(--radius); }
.field { background: transparent; border-color: transparent; }
.go { background: none; border: 0; color: var(--orange); padding: 0 12px; }
.list { position: absolute; top: calc(100% + 4px); left: 0; right: 0; z-index: 30; background: #fff; border: 1px solid var(--border); border-radius: var(--radius); box-shadow: 0 8px 24px rgba(0,0,0,.12); }
.list button { display: flex; justify-content: space-between; gap: 8px; width: 100%; padding: 10px 14px; border: 0; background: none; text-align: left; }
.list button:hover { background: var(--orange-soft); }
</style>
