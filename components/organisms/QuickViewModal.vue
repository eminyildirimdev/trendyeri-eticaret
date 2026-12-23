<script setup lang="ts">
import type { Product } from '~/types'

defineProps<{ product: Product }>()
const ui = useUiStore()
</script>

<template>
  <ModalShell title="Hızlı Bakış" @close="ui.close()">
    <div class="grid-2">
      <ProductGallery :images="product.images" :alt="product.name" />
      <div class="stack">
        <ProductBuyBox :product="product" />
        <NuxtLink :to="`/urun/${product.id}`" class="link">Ürün detayına git</NuxtLink>
      </div>
    </div>
  </ModalShell>
</template>
