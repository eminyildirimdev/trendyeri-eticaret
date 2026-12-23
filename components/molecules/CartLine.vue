<script setup lang="ts">
import type { CartItem } from '~/types'

defineProps<{ item: CartItem, compact?: boolean, readonly?: boolean }>()
defineEmits<{ quantity: [value: number], remove: [] }>()
</script>

<template>
  <article class="line">
    <NuxtLink :to="`/urun/${item.productId}`" class="thumb"><BaseImage :src="item.image" :alt="item.name" /></NuxtLink>
    <div class="info">
      <NuxtLink :to="`/urun/${item.productId}`"><b>{{ item.brandName }}</b> {{ item.name }}</NuxtLink>
      <p v-if="item.variant" class="muted">{{ item.variant }}</p>
      <BaseTag v-if="item.freeShipping" tone="green">Kargo Bedava</BaseTag>
      <div class="actions">
        <QuantitySelector v-if="!compact" :quantity="item.quantity" @change="$emit('quantity', $event)" />
        <span v-else class="muted">Adet: {{ item.quantity }}</span>
        <BasePrice :value="item.price * item.quantity" />
        <button v-if="!readonly" type="button" class="remove" aria-label="Ürünü sil" @click="$emit('remove')"><BaseIcon name="trash" /></button>
      </div>
    </div>
  </article>
</template>

<style scoped>
.line { display: flex; gap: 12px; padding-block: 12px; border-bottom: 1px solid var(--border); }
.thumb { flex: 0 0 80px; }
.info { flex: 1; display: flex; flex-direction: column; gap: 4px; align-items: flex-start; }
.actions { display: flex; align-items: center; gap: 12px; width: 100%; flex-wrap: wrap; }
.remove { margin-left: auto; background: none; border: 0; color: var(--muted); }
</style>
