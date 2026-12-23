<script setup lang="ts">
withDefaults(defineProps<{ quantity: number, max?: number }>(), { max: 10 })
defineEmits<{ change: [quantity: number] }>()
</script>

<template>
  <div class="quantity">
    <button type="button" aria-label="Azalt" :disabled="quantity <= 1" @click="$emit('change', quantity - 1)">−</button>
    <output>{{ quantity }}</output>
    <button type="button" aria-label="Artır" :disabled="quantity >= max" @click="$emit('change', quantity + 1)">+</button>
  </div>
</template>

<style scoped>
.quantity { display: inline-flex; border: 1px solid var(--border); border-radius: var(--radius); overflow: hidden; }
button { width: 32px; height: 32px; border: 0; background: var(--bg); color: var(--orange); font-size: 18px; }
button:disabled { color: #bbb; cursor: not-allowed; }
output { width: 38px; text-align: center; line-height: 32px; }
</style>
