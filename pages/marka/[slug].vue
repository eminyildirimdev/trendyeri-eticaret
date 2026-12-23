<script setup lang="ts">
import type { Brand } from '~/types'

const slug = String(useRoute().params.slug)
const brand = await useResource<Brand>(`/brands/${slug}`, 'Marka bulunamadı')
const { state, refresh, setFilters, clearFilters } = await useProducts({ brand: slug })

usePageSeo(() => `${brand.value.name} Ürünleri`, () => `${brand.value.name} markasının tüm ürünleri.`)
</script>

<template>
  <ProductListing :title="brand.name" :breadcrumbs="[{ label: 'Ana Sayfa', to: '/' }, { label: brand.name }]" :listing="state" show-categories @filter="setFilters" @clear="clearFilters" @retry="refresh()" />
</template>
