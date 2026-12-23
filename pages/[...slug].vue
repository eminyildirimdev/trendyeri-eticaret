<script setup lang="ts">
// Eşleşmeyen tüm adresler 404 olarak error.vue'ya düşer
throw createError({ statusCode: 404, message: 'Sayfa bulunamadı', fatal: true })
</script>

<template>
  <div />
</template>
