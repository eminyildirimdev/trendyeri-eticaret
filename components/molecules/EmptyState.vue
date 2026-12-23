<script setup lang="ts">
defineProps<{ title: string, text?: string, actionLabel?: string, actionTo?: string }>()
</script>

<template>
  <div class="state">
    <BaseIcon name="search" :size="40" />
    <h2>{{ title }}</h2>
    <p v-if="text" class="muted">{{ text }}</p>
    <NuxtLink v-if="actionTo" :to="actionTo" class="action">{{ actionLabel }}</NuxtLink>
    <slot />
  </div>
</template>

<style scoped>
.state { display: flex; flex-direction: column; align-items: center; gap: 10px; text-align: center; padding: 40px 16px; }
.action { padding: 10px 24px; border-radius: var(--radius); background: var(--orange); color: #fff; font-weight: 700; }
</style>
