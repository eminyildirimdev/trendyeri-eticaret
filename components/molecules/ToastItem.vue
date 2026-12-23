<script setup lang="ts">
import type { Toast } from '~/types'

defineProps<{ toast: Toast }>()
defineEmits<{ dismiss: [] }>()
</script>

<template>
  <div class="toast" :class="toast.type">
    <span>{{ toast.message }}</span>
    <button type="button" aria-label="Kapat" @click="$emit('dismiss')"><BaseIcon name="close" :size="14" /></button>
  </div>
</template>

<style scoped>
.toast { display: flex; align-items: center; gap: 12px; padding: 12px 16px; border-radius: var(--radius); color: #fff; box-shadow: 0 6px 20px rgba(0,0,0,.2); }
.success { background: #07913f; }
.error { background: var(--red); }
.info { background: #333; }
button { background: none; border: 0; color: inherit; }
</style>
