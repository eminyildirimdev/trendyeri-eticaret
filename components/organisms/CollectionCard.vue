<script setup lang="ts">
import type { Product, ProductCollection } from '~/types'

const props = defineProps<{ collection: ProductCollection, products: Product[], choices: Product[], busy?: boolean }>()
const emit = defineEmits<{ change: [productIds: string[]], remove: [] }>()

const selected = ref('')
const items = computed(() => props.products.filter((p) => props.collection.productIds.includes(p.id)))
const options = computed(() => [
  { value: '', label: 'Favorilerinden ürün seç' },
  ...props.choices.filter((p) => !props.collection.productIds.includes(p.id)).map((p) => ({ value: p.id, label: `${p.brandName} ${p.name}` })),
])

function add(): void {
  emit('change', [...props.collection.productIds, selected.value])
  selected.value = ''
}
</script>

<template>
  <section class="card stack">
    <div class="row between">
      <h2>{{ collection.name }} ({{ items.length }})</h2>
      <button type="button" class="link" :disabled="busy" @click="emit('remove')">Koleksiyonu Sil</button>
    </div>
    <p v-if="!items.length" class="muted">Bu koleksiyonda henüz ürün yok.</p>
    <ul v-else class="row">
      <li v-for="product in items" :key="product.id" class="item">
        <NuxtLink :to="`/urun/${product.id}`">
          <BaseImage :src="product.images[0] ?? ''" :alt="product.name" />
          <span>{{ product.name }}</span>
        </NuxtLink>
        <button type="button" class="link" :disabled="busy" @click="emit('change', collection.productIds.filter((id) => id !== product.id))">Çıkar</button>
      </li>
    </ul>
    <div class="row">
      <BaseSelect v-model="selected" :options="options" aria-label="Eklenecek ürün" />
      <BaseButton variant="outline" :disabled="!selected || busy" @click="add">Ekle</BaseButton>
    </div>
  </section>
</template>

<style scoped>
.item { width: 110px; font-size: 12px; }
.item span { display: block; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
select { max-width: 100%; }
</style>
