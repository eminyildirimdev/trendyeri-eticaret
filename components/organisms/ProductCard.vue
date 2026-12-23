<script setup lang="ts">
import type { Product } from '~/types'

const props = defineProps<{ product: Product }>()
const ui = useUiStore()
const { addToCart } = useCart()
const { isFavorite, toggleFavorite } = useFavorites()

/** Varyantlı üründe seçim gerektiği için hızlı bakış açılır. */
function buy(): void {
  if (props.product.variant) ui.quickView(props.product)
  else addToCart(props.product)
}
</script>

<template>
  <article class="product">
    <button type="button" class="favorite" :class="{ on: isFavorite(product.id) }" :aria-label="isFavorite(product.id) ? 'Favorilerden çıkar' : 'Favorilere ekle'" @click="toggleFavorite(product.id)">
      <BaseIcon name="heart" :filled="isFavorite(product.id)" :size="18" />
    </button>
    <div class="media">
      <NuxtLink :to="`/urun/${product.id}`"><BaseImage :src="product.images[0] ?? ''" :alt="`${product.brandName} ${product.name}`" /></NuxtLink>
      <button type="button" class="quick" @click="ui.quickView(product)"><BaseIcon name="eye" :size="16" /> Hızlı Bakış</button>
    </div>
    <NuxtLink :to="`/urun/${product.id}`" class="name"><b>{{ product.brandName }}</b> {{ product.name }}</NuxtLink>
    <RatingSummary :rating="product.rating" :count="product.reviewCount" />
    <BaseTag v-if="product.freeShipping" tone="green"><BaseIcon name="truck" :size="13" /> Kargo Bedava</BaseTag>
    <ProductPrice :price="product.price" :old-price="product.oldPrice" />
    <BaseButton variant="outline" block @click="buy">Sepete Ekle</BaseButton>
  </article>
</template>

<style scoped>
.product { position: relative; display: flex; flex-direction: column; gap: 6px; align-items: flex-start; border: 1px solid var(--border); border-radius: 8px; padding: 8px; background: #fff; transition: box-shadow .15s; }
.product:hover { box-shadow: 0 4px 16px rgba(0,0,0,.1); }
.favorite { position: absolute; top: 14px; right: 14px; z-index: 2; display: grid; place-items: center; width: 34px; height: 34px; border-radius: 50%; border: 1px solid var(--border); background: #fff; }
.favorite.on { color: var(--orange); }
.media { position: relative; width: 100%; }
.quick { position: absolute; bottom: 6px; left: 50%; translate: -50%; display: none; align-items: center; gap: 6px; white-space: nowrap; padding: 6px 12px; border: 0; border-radius: 16px; background: rgba(255,255,255,.95); box-shadow: 0 2px 8px rgba(0,0,0,.18); font-weight: 600; }
.name { height: 40px; overflow: hidden; }
.product :deep(.btn.block) { margin-top: auto; padding-block: 8px; }
@media (hover: hover) { .media:hover .quick, .quick:focus-visible { display: flex; } }
</style>
