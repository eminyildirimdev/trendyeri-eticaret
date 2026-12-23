<script setup lang="ts">
const route = useRoute()
const q = computed(() => (typeof route.query.q === 'string' ? route.query.q : ''))
const { state, refresh, setFilters, clearFilters } = await useProducts(() => ({ q: q.value }))
const title = computed(() => (q.value ? `“${q.value}” arama sonuçları` : 'Tüm Ürünler'))

usePageSeo(title, () => `${q.value} için ürünleri inceleyin, filtreleyin ve karşılaştırın.`)
</script>

<template>
  <ProductListing :title="title" :breadcrumbs="[{ label: 'Ana Sayfa', to: '/' }, { label: 'Arama' }]" :listing="state" show-categories @filter="setFilters" @clear="clearFilters" @retry="refresh()" />
</template>
