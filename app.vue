<script setup lang="ts">
const catalog = useCatalogStore()
await useAsyncData('catalog', () => catalog.load())
</script>

<template>
  <NuxtLoadingIndicator color="#f27a1a" />
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
  <AppPanels />
</template>
