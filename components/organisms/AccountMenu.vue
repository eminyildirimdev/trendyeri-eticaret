<script setup lang="ts">
const { user, logout } = useAuth()
const links = [
  { to: '/hesabim', label: 'Profilim' },
  { to: '/hesabim/siparislerim', label: 'Siparişlerim' },
  { to: '/hesabim/adreslerim', label: 'Adreslerim' },
  { to: '/hesabim/favorilerim', label: 'Favorilerim' },
  { to: '/hesabim/koleksiyonlarim', label: 'Koleksiyonlarım' },
  { to: '/hesabim/kuponlarim', label: 'Kuponlarım' },
  { to: '/hesabim/sorularim', label: 'Satıcı Sorularım' },
  { to: '/hesabim/degerlendirmelerim', label: 'Değerlendirmelerim' },
]
</script>

<template>
  <nav class="card menu" aria-label="Hesap">
    <b>{{ user?.fullName || user?.email }}</b>
    <ul>
      <li v-for="link in links" :key="link.to"><NuxtLink :to="link.to">{{ link.label }}</NuxtLink></li>
      <li><button type="button" @click="logout">Çıkış Yap</button></li>
    </ul>
  </nav>
</template>

<style scoped>
ul { display: flex; gap: 4px; overflow-x: auto; margin-top: 10px; }
a, button { display: block; white-space: nowrap; padding: 8px 10px; border: 0; background: none; border-radius: var(--radius); }
a:hover, button:hover, a.router-link-exact-active { color: var(--orange); background: var(--orange-soft); }
@media (min-width: 1024px) { ul { flex-direction: column; } }
</style>
