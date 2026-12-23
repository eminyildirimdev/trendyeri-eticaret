<script setup lang="ts">
withDefaults(defineProps<{ title: string, side?: 'center' | 'left' | 'right' }>(), { side: 'center' })
const emit = defineEmits<{ close: [] }>()

function onKey(event: KeyboardEvent): void {
  if (event.key === 'Escape') emit('close')
}
// Açıkken arka plan kaydırılmaz
onMounted(() => { window.addEventListener('keydown', onKey); document.body.style.overflow = 'hidden' })
onUnmounted(() => { window.removeEventListener('keydown', onKey); document.body.style.overflow = '' })
</script>

<template>
  <div class="shell" :class="side">
    <BaseOverlay @close="$emit('close')" />
    <section class="panel" role="dialog" aria-modal="true" :aria-label="title">
      <header>
        <h2>{{ title }}</h2>
        <button type="button" aria-label="Kapat" @click="$emit('close')"><BaseIcon name="close" /></button>
      </header>
      <div class="body"><slot /></div>
      <footer v-if="$slots.footer"><slot name="footer" /></footer>
    </section>
  </div>
</template>

<style scoped>
.shell { position: fixed; inset: 0; z-index: 50; display: flex; }
.center { align-items: center; justify-content: center; padding: 16px; }
.right { justify-content: flex-end; }
.panel { position: relative; display: flex; flex-direction: column; background: #fff; }
.center .panel { width: min(560px, 100%); max-height: 90vh; border-radius: 10px; }
.left .panel, .right .panel { width: min(380px, 90vw); height: 100%; }
header { display: flex; justify-content: space-between; align-items: center; padding: 14px 16px; border-bottom: 1px solid var(--border); }
header button { background: none; border: 0; }
.body { flex: 1; overflow-y: auto; padding: 16px; }
footer { padding: 16px; border-top: 1px solid var(--border); }
</style>
