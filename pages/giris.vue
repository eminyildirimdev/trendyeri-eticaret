<script setup lang="ts">
definePageMeta({ layout: 'auth', middleware: 'guest' })
useSeoMeta({ title: 'Giriş Yap | trendyeri', description: 'Hesabınıza giriş yapın.' })
const { redirectTarget } = useAuth()
</script>

<template>
  <div class="stack">
    <h1>Giriş Yap</h1>
    <LoginForm @success="navigateTo(redirectTarget)" />
  </div>
</template>
