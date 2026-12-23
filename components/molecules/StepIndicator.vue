<script setup lang="ts">
defineProps<{ steps: string[], current: number }>()
</script>

<template>
  <ol class="steps">
    <li v-for="(step, index) in steps" :key="step" :class="{ active: index === current, done: index < current }" :aria-current="index === current ? 'step' : undefined">
      <span class="dot"><BaseIcon v-if="index < current" name="check" :size="14" /><template v-else>{{ index + 1 }}</template></span>
      {{ step }}
    </li>
  </ol>
</template>

<style scoped>
.steps { display: flex; justify-content: center; gap: 24px; list-style: none; flex-wrap: wrap; }
li { display: flex; align-items: center; gap: 8px; color: var(--muted); }
.dot { display: grid; place-items: center; width: 24px; height: 24px; border-radius: 50%; border: 1px solid var(--border); font-size: 12px; }
.active { color: var(--orange); font-weight: 700; }
.active .dot, .done .dot { background: var(--orange); border-color: var(--orange); color: #fff; }
</style>
