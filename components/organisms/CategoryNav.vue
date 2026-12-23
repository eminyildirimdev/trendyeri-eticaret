<script setup lang="ts">
const catalog = useCatalogStore()
</script>

<template>
  <nav class="nav" aria-label="Kategoriler">
    <ul class="container">
      <li v-for="category in catalog.categories.slice(0, 10)" :key="category.id">
        <NuxtLink :to="`/kategori/${category.slug}`">{{ category.name }}</NuxtLink>
      </li>
      <li><NuxtLink to="/kampanyalar" class="hot">Fırsatlar</NuxtLink></li>
    </ul>
  </nav>
</template>

<style scoped>
.nav { border-bottom: 1px solid var(--border); display: none; }
ul { display: flex; justify-content: space-between; gap: 12px; }
a { display: block; padding: 10px 0; font-weight: 600; white-space: nowrap; border-bottom: 2px solid transparent; }
a:hover, a.router-link-active { color: var(--orange); border-color: var(--orange); }
.hot { color: var(--orange); }
@media (min-width: 1024px) { .nav { display: block; } }
</style>
