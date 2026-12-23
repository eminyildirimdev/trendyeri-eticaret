<script setup lang="ts">
defineProps<{ title: string }>()
</script>

<template>
  <article class="prose">
    <BreadcrumbNav :items="[{ label: 'Ana Sayfa', to: '/' }, { label: title }]" />
    <h1>{{ title }}</h1>
    <slot />
  </article>
</template>

<style scoped>
article { max-width: 760px; }
h1 { margin-block: 12px 16px; }
</style>
