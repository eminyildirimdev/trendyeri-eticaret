<script setup lang="ts">
import type { Store } from '~/types'

const slug = String(useRoute().params.slug)
const store = await useResource<Store>(`/stores/${slug}`, 'Mağaza bulunamadı')
const { state, refresh, setFilters, clearFilters } = await useProducts({ store: slug })

usePageSeo(() => `${store.value.name} Mağazası`, () => `${store.value.name} satıcısının ürünleri.`)
</script>

<template>
  <div class="stack">
    <div class="card row between">
      <div>
        <h2>{{ store.name }}</h2>
        <p class="muted">{{ store.city }}</p>
      </div>
      <BaseTag tone="green">Satıcı Puanı {{ store.rating }}</BaseTag>
    </div>
    <ProductListing :title="`${store.name} Ürünleri`" :breadcrumbs="[{ label: 'Ana Sayfa', to: '/' }, { label: store.name }]" :listing="state" show-categories @filter="setFilters" @clear="clearFilters" @retry="refresh()" />
  </div>
</template>
