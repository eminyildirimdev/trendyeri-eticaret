<script setup lang="ts">
const catalog = useCatalogStore()
await useAsyncData('catalog', () => catalog.load())
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
  <AppPanels />
</template>
