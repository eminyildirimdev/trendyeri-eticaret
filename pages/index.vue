<script setup lang="ts">
import type { Banner, Campaign, Product, ProductList } from '~/types'

const api = useApi()
const catalog = useCatalogStore()
const { data, status, error, refresh } = await useAsyncData('home', async () => {
  const [banners, recommended, newest, campaigns] = await Promise.all([
    api<Banner[]>('/banners'),
    api<Product[]>('/recommendations'),
    api<ProductList>('/products', { sort: 'newest', limit: 8 }),
    api<Campaign[]>('/campaigns'),
  ])
  return { banners, recommended, newest: newest.items, campaigns }
})

usePageSeo('Online Alışveriş', 'Giyimden elektroniğe binlerce fırsat trendyeri’nde.')
</script>

<template>
  <div class="stack home">
    <ErrorState v-if="error" @retry="refresh()" />
    <ProductGrid v-else-if="status === 'pending'" :products="[]" loading />
    <template v-else-if="data">
      <HeroCarousel :banners="data.banners" />

      <ul class="categories">
        <li v-for="category in catalog.categories" :key="category.id">
          <NuxtLink :to="`/kategori/${category.slug}`">
            <span><BaseImage :src="category.image" :alt="category.name" /></span>
            {{ category.name }}
          </NuxtLink>
        </li>
      </ul>

      <ProductRail title="Sana Özel Fırsatlar" :products="data.recommended" />

      <ul class="campaigns">
        <li v-for="campaign in data.campaigns.slice(0, 3)" :key="campaign.id">
          <NuxtLink :to="`/kampanyalar/${campaign.slug}`" :style="{ background: campaign.color }">
            <b>{{ campaign.title }}</b>
            <span>%{{ campaign.discount }}’e varan indirim</span>
          </NuxtLink>
        </li>
      </ul>

      <h2>Yeni Gelenler</h2>
      <ProductGrid :products="data.newest" />
    </template>
  </div>
</template>

<style scoped>
.home { gap: 28px; }
.categories { display: grid; grid-auto-flow: column; grid-auto-columns: 86px; gap: 12px; overflow-x: auto; text-align: center; font-size: 12px; font-weight: 600; }
.categories span { display: block; border: 2px solid var(--orange); border-radius: 50%; overflow: hidden; padding: 6px; margin-bottom: 4px; }
.campaigns { display: grid; gap: 12px; }
.campaigns a { display: flex; flex-direction: column; justify-content: center; min-height: 110px; padding: 20px; border-radius: 10px; color: #fff; }
.campaigns b { font-size: 22px; }
@media (min-width: 768px) { .campaigns { grid-template-columns: repeat(3, 1fr); } }
@media (min-width: 1024px) { .categories { grid-auto-columns: minmax(0, 1fr); } }
</style>
