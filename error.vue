<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()
const notFound = computed(() => props.error.statusCode === 404)
useSeoMeta({ title: () => `${notFound.value ? 'Sayfa bulunamadı' : 'Hata'} | trendyeri` })
</script>

<template>
  <main class="wrapper">
    <BaseLogo />
    <p class="code">{{ error.statusCode }}</p>
    <h1>{{ notFound ? 'Aradığınız sayfa bulunamadı' : 'Bir şeyler ters gitti' }}</h1>
    <p class="muted">{{ notFound ? 'Adres yanlış olabilir veya sayfa kaldırılmış olabilir.' : 'Lütfen biraz sonra tekrar deneyin.' }}</p>
    <BaseButton @click="clearError({ redirect: '/' })">Ana Sayfaya Dön</BaseButton>
  </main>
</template>

<style scoped>
.wrapper { min-height: 100vh; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 12px; text-align: center; padding: 16px; }
.code { font-size: 80px; font-weight: 800; color: var(--orange); line-height: 1; }
</style>
