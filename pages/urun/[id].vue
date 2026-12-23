<script setup lang="ts">
import type { Product } from '~/types'

const id = String(useRoute().params.id)
const api = useApi()
const product = await useResource<Product>(`/products/${id}`, 'Ürün bulunamadı')
const { data: similar } = await useAsyncData(`similar:${id}`, () => api<Product[]>(`/products/${id}/similar`), { default: () => [] })

usePageSeo(() => `${product.value.brandName} ${product.value.name}`, () => product.value.description, () => product.value.images[0])
</script>

<template>
  <div class="stack detail">
    <BreadcrumbNav :items="[{ label: 'Ana Sayfa', to: '/' }, { label: product.categoryName, to: `/kategori/${product.categorySlug}` }, { label: product.name }]" />
    <div class="top">
      <ProductGallery :images="product.images" :alt="`${product.brandName} ${product.name}`" />
      <ProductBuyBox :product="product" />
    </div>
    <section class="card stack">
      <h2>Ürün Açıklaması</h2>
      <p>{{ product.description }}</p>
    </section>
    <ProductRail title="Benzer Ürünler" :products="similar" />
    <ReviewSection :product-id="product.id" :product-name="`${product.brandName} ${product.name}`" />
  </div>
</template>

<style scoped>
.detail { gap: 24px; }
.top { display: grid; gap: 24px; align-items: start; grid-template-columns: minmax(0, 1fr); }
@media (min-width: 768px) { .top { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); } }
</style>
