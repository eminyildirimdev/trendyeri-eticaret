<script setup lang="ts">
import type { Coupon } from '~/types'

const api = useApi()
const { data, status, error, refresh } = useAsyncData('coupons', () => api<Coupon[]>('/coupons'))
</script>

<template>
  <div class="stack">
    <h1>Kuponlarım</h1>
    <ErrorState v-if="error" @retry="refresh()" />
    <BaseSpinner v-else-if="status !== 'success'" />
    <EmptyState v-else-if="!data?.length" title="Kuponunuz yok" />
    <div v-for="coupon in data" v-else :key="coupon.id" class="card row between">
      <div>
        <h2>{{ formatPrice(coupon.amount) }} indirim</h2>
        <p>{{ coupon.title }} · {{ formatPrice(coupon.minSubtotal) }} ve üzeri alışverişte</p>
        <BaseTag>{{ coupon.code }}</BaseTag>
      </div>
      <NuxtLink to="/sepet" class="link">Sepette kullan →</NuxtLink>
    </div>
  </div>
</template>
