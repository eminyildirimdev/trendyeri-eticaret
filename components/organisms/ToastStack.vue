<script setup lang="ts">
const ui = useUiStore()
</script>

<template>
  <div class="toasts" aria-live="polite">
    <ToastItem v-for="toast in ui.toasts" :key="toast.id" :toast="toast" @dismiss="ui.dismiss(toast.id)" />
  </div>
</template>

<style scoped>
.toasts { position: fixed; bottom: 16px; left: 50%; translate: -50%; z-index: 60; display: flex; flex-direction: column; gap: 8px; width: max-content; max-width: 92vw; }
</style>
