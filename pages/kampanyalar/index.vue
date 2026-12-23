<script setup lang="ts">
import type { Campaign } from '~/types'

const api = useApi()
const { data, status, error, refresh } = await useAsyncData('campaigns', () => api<Campaign[]>('/campaigns'))

usePageSeo('Kampanyalar', 'Güncel indirim ve kampanyalar.')
</script>

<template>
  <div class="stack">
    <h1>Kampanyalar</h1>
    <ErrorState v-if="error" @retry="refresh()" />
    <BaseSpinner v-else-if="status === 'pending'" />
    <EmptyState v-else-if="!data?.length" title="Şu an kampanya yok" />
    <ul v-else class="list">
      <li v-for="campaign in data" :key="campaign.id">
        <NuxtLink :to="`/kampanyalar/${campaign.slug}`" :style="{ background: campaign.color }">
          <span>
            <b>{{ campaign.title }}</b>
            <span>{{ campaign.subtitle }} · %{{ campaign.discount }}’e varan</span>
          </span>
          <span class="image"><BaseImage :src="campaign.image" :alt="campaign.title" /></span>
        </NuxtLink>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.list { display: grid; gap: 14px; }
a { display: flex; justify-content: space-between; align-items: center; gap: 12px; padding: 20px; border-radius: 10px; color: #fff; }
a > span:first-child { display: flex; flex-direction: column; gap: 6px; }
b { font-size: 22px; }
.image { width: 110px; flex: none; background: #fff; border-radius: 8px; }
@media (min-width: 768px) { .list { grid-template-columns: 1fr 1fr; } }
</style>
