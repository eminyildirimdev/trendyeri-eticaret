<script setup lang="ts">
import type { Category } from '~/types'

const slug = String(useRoute().params.slug)
const category = await useResource<Category>(`/categories/${slug}`, 'Kategori bulunamadı')
const { state, refresh, setFilters, clearFilters } = await useProducts({ category: slug })

usePageSeo(() => category.value.name, () => `${category.value.name} modelleri ve fiyatları.`, () => category.value.image)
</script>

<template>
  <ProductListing :title="category.name" :breadcrumbs="[{ label: 'Ana Sayfa', to: '/' }, { label: category.name }]" :listing="state" @filter="setFilters" @clear="clearFilters" @retry="refresh()" />
</template>
