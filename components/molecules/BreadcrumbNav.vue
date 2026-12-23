<script setup lang="ts">
import type { BreadcrumbItem } from '~/types'

defineProps<{ items: BreadcrumbItem[] }>()
</script>

<template>
  <nav aria-label="Sayfa yolu">
    <ol>
      <li v-for="(item, index) in items" :key="index">
        <NuxtLink v-if="item.to" :to="item.to">{{ item.label }}</NuxtLink>
        <span v-else aria-current="page">{{ item.label }}</span>
        <BaseIcon v-if="index < items.length - 1" name="chevron-right" :size="12" />
      </li>
    </ol>
  </nav>
</template>

<style scoped>
ol { display: flex; flex-wrap: wrap; gap: 6px; list-style: none; font-size: 12px; color: var(--muted); }
li { display: flex; align-items: center; gap: 6px; }
</style>
