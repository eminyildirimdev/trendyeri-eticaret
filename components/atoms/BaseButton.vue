<script setup lang="ts">
withDefaults(defineProps<{
  variant?: 'primary' | 'outline' | 'ghost'
  type?: 'button' | 'submit'
  disabled?: boolean
  block?: boolean
}>(), { variant: 'primary', type: 'button', disabled: false, block: false })
</script>

<template>
  <button :type="type" :disabled="disabled" class="btn" :class="[variant, { block }]">
    <slot />
  </button>
</template>

<style scoped>
.btn { display: inline-flex; align-items: center; justify-content: center; gap: 6px; padding: 10px 20px; border-radius: var(--radius); border: 1px solid var(--orange); font-weight: 700; }
.btn:disabled { opacity: .5; cursor: not-allowed; }
.primary { background: var(--orange); color: #fff; }
.primary:hover:not(:disabled) { background: var(--orange-dark); }
.outline { background: #fff; color: var(--orange); }
.outline:hover:not(:disabled) { background: var(--orange-soft); }
.ghost { background: transparent; border-color: transparent; color: var(--text); }
.block { width: 100%; }
</style>
