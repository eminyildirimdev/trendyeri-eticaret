<script setup lang="ts">
definePageMeta({ middleware: 'auth' })
useSeoMeta({ title: 'Sipariş Onayı | trendyeri', robots: 'noindex' })
const id = String(useRoute().params.id)
</script>

<template>
  <div class="card done">
    <span class="icon"><BaseIcon name="check" :size="40" /></span>
    <h1>Siparişiniz alındı!</h1>
    <p>Sipariş numaranız: <b>{{ id }}</b></p>
    <div class="row">
      <NuxtLink :to="`/hesabim/siparislerim/${id}`" class="link">Sipariş Detayı</NuxtLink>
      <NuxtLink to="/" class="link">Alışverişe Devam Et</NuxtLink>
    </div>
  </div>
</template>

<style scoped>
.done { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 40px 16px; text-align: center; }
.icon { display: grid; place-items: center; width: 72px; height: 72px; border-radius: 50%; background: var(--green); color: #fff; }
</style>
