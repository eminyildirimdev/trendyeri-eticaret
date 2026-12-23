<script setup lang="ts">
// İç içe rota: alt sayfalar bu sayfanın içinde gösterilir ve korumayı devralır.
definePageMeta({ layout: 'account', middleware: 'auth' })
useSeoMeta({ title: 'Hesabım | trendyeri', robots: 'noindex' })
</script>

<template>
  <div>
    <NuxtPage />
  </div>
</template>
