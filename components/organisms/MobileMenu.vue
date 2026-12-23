<script setup lang="ts">
const ui = useUiStore()
const catalog = useCatalogStore()
const { isLoggedIn, logout } = useAuth()

function signOut(): void {
  ui.close()
  logout()
}
</script>

<template>
  <ModalShell title="Menü" side="left" @close="ui.close()">
    <ul class="menu">
      <li><NuxtLink to="/">Ana Sayfa</NuxtLink></li>
      <li v-for="category in catalog.categories" :key="category.id"><NuxtLink :to="`/kategori/${category.slug}`">{{ category.name }}</NuxtLink></li>
      <li><NuxtLink to="/kampanyalar">Fırsatlar</NuxtLink></li>
      <li><NuxtLink :to="isLoggedIn ? '/hesabim' : '/giris'">{{ isLoggedIn ? 'Hesabım' : 'Giriş Yap' }}</NuxtLink></li>
      <li><NuxtLink to="/sss">Yardım</NuxtLink></li>
      <li v-if="isLoggedIn"><button type="button" class="link" @click="signOut">Çıkış Yap</button></li>
    </ul>
  </ModalShell>
</template>

<style scoped>
.menu li { border-bottom: 1px solid var(--border); }
.menu a, .menu button { display: block; padding: 12px 0; font-weight: 600; }
</style>
