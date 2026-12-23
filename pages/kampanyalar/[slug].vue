<script setup lang="ts">
import type { Campaign } from '~/types'

const slug = String(useRoute().params.slug)
const campaign = await useResource<Campaign>(`/campaigns/${slug}`, 'Kampanya bulunamadı')
const { state, refresh, setFilters, clearFilters } = await useProducts({ campaign: slug })

usePageSeo(() => campaign.value.title, () => `${campaign.value.subtitle}: %${campaign.value.discount}’e varan indirim.`, () => campaign.value.image)
</script>

<template>
  <div class="stack">
    <div class="banner" :style="{ background: campaign.color }">
      <h2>{{ campaign.title }}</h2>
      <p>{{ campaign.subtitle }} · %{{ campaign.discount }}’e varan indirim</p>
    </div>
    <ProductListing :title="campaign.title" :breadcrumbs="[{ label: 'Ana Sayfa', to: '/' }, { label: 'Kampanyalar', to: '/kampanyalar' }, { label: campaign.title }]" :listing="state" show-categories @filter="setFilters" @clear="clearFilters" @retry="refresh()" />
  </div>
</template>

<style scoped>
.banner { padding: 24px; border-radius: 10px; color: #fff; }
.banner h2 { font-size: 28px; }
</style>
