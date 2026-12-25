<script setup lang="ts">
import type { Product } from '~/types'

const props = defineProps<{ product: Product }>()
const variant = ref<string | null>(null)
watch(() => props.product.id, () => { variant.value = null })
const { addToCart } = useCart()
const { isFavorite, toggleFavorite } = useFavorites()
const auth = useAuthStore()
const ui = useUiStore()
const asking = ref(false)

function openQuestion(): void {
  if (auth.isLoggedIn) asking.value = true
  else ui.open('login')
}
</script>

<template>
  <div class="stack">
    <h1><NuxtLink :to="`/marka/${product.brandSlug}`" class="brand">{{ product.brandName }}</NuxtLink> {{ product.name }}</h1>
    <RatingSummary :rating="product.rating" :count="product.reviewCount" />
    <ProductPrice :price="product.price" :old-price="product.oldPrice" size="lg" />
    <div class="row">
      <BaseTag v-if="product.freeShipping" tone="green"><BaseIcon name="truck" :size="13" /> Kargo Bedava</BaseTag>
      <BaseTag v-if="product.stock < 10">Son {{ product.stock }} ürün</BaseTag>
    </div>
    <p>Satıcı: <NuxtLink :to="`/magaza/${product.storeSlug}`" class="link">{{ product.storeName }}</NuxtLink> · <button type="button" class="link" @click="openQuestion">Satıcıya Sor</button></p>
    <VariantSelector v-if="product.variant" v-model="variant" :variant="product.variant" />
    <div class="actions">
      <BaseButton block @click="addToCart(product, variant)">Sepete Ekle</BaseButton>
      <BaseButton variant="outline" :aria-label="isFavorite(product.id) ? 'Favorilerden çıkar' : 'Favorilere ekle'" @click="toggleFavorite(product.id)">
        <BaseIcon name="heart" :filled="isFavorite(product.id)" />
      </BaseButton>
    </div>
    <QuestionModal v-if="asking" :product="product" @close="asking = false" />
  </div>
</template>

<style scoped>
.brand { color: var(--orange); }
.actions { display: flex; gap: 10px; }
</style>
