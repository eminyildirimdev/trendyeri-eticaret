<script setup lang="ts">
export type IconName = 'search' | 'user' | 'heart' | 'cart' | 'menu' | 'close' | 'star' | 'truck' | 'chevron-left' | 'chevron-right' | 'eye' | 'trash' | 'filter' | 'check'

const paths: Record<IconName, string> = {
  'search': 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-4-4',
  'user': 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-4 4-6 8-6s8 2 8 6',
  'heart': 'M12 20s-8-5-8-11a4.5 4.5 0 0 1 8-3 4.5 4.5 0 0 1 8 3c0 6-8 11-8 11z',
  'cart': 'M3 4h2l2.5 11h10L20 7H6M9 20h.01M17 20h.01',
  'menu': 'M4 6h16M4 12h16M4 18h16',
  'close': 'M6 6l12 12M18 6L6 18',
  'star': 'M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6-5.4-2.9-5.4 2.9 1.1-6-4.5-4.2 6.1-.8z',
  'truck': 'M3 6h11v10H3zM14 10h4l3 3v3h-7M7 19h.01M17 19h.01',
  'chevron-left': 'M15 5l-7 7 7 7',
  'chevron-right': 'M9 5l7 7-7 7',
  'eye': 'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
  'trash': 'M4 7h16M10 4h4M6 7l1 13h10l1-13',
  'filter': 'M4 5h16l-6 8v6l-4-2v-4z',
  'check': 'M5 12l5 5 9-10',
}

withDefaults(defineProps<{ name: IconName, size?: number, filled?: boolean }>(), { size: 20, filled: false })
</script>

<template>
  <svg :width="size" :height="size" viewBox="0 0 24 24" :fill="filled ? 'currentColor' : 'none'" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path :d="paths[name]" />
  </svg>
</template>
