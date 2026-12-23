<script setup lang="ts">
import type { SearchSuggestion } from '~/types'

const route = useRoute()
const ui = useUiStore()
const cart = useCartStore()
const favorites = useFavoritesStore()
const { user, isLoggedIn, logout } = useAuth()
const api = useApi()

const term = ref(typeof route.query.q === 'string' ? route.query.q : '')
watch(() => route.query.q, (q) => { term.value = typeof q === 'string' ? q : '' })

const suggestions = ref<SearchSuggestion[]>([])
const debounced = useDebounce(term, 250)
watch(debounced, async (q) => {
  if (q.trim().length < 2) {
    suggestions.value = []
    return
  }
  suggestions.value = await api<SearchSuggestion[]>('/search/suggestions', { q }).catch(() => [])
})

function search(): void {
  const q = term.value.trim()
  if (q) navigateTo({ path: '/ara', query: { q } })
}
</script>

<template>
  <header class="header">
    <div class="promo">
      <div class="container">
        <NuxtLink to="/hakkimizda">Hakkımızda</NuxtLink>
        <NuxtLink to="/sss">Yardım & Destek</NuxtLink>
        <NuxtLink to="/iletisim">İletişim</NuxtLink>
      </div>
    </div>
    <div class="container main">
      <button type="button" class="menu" aria-label="Menüyü aç" @click="ui.open('mobileMenu')"><BaseIcon name="menu" :size="24" /></button>
      <BaseLogo />
      <SearchBar v-model="term" class="search" :suggestions="suggestions" @submit="search" @pick="navigateTo($event)" />
      <nav class="actions" aria-label="Kullanıcı">
        <div class="account">
          <NuxtLink :to="isLoggedIn ? '/hesabim' : '/giris'" class="action">
            <BaseIcon name="user" /><span>{{ isLoggedIn ? (user?.fullName.split(' ')[0] || 'Hesabım') : 'Giriş Yap' }}</span>
          </NuxtLink>
          <div v-if="isLoggedIn" class="dropdown">
            <NuxtLink to="/hesabim">Profilim</NuxtLink>
            <NuxtLink to="/hesabim/siparislerim">Siparişlerim</NuxtLink>
            <NuxtLink to="/hesabim/adreslerim">Adreslerim</NuxtLink>
            <NuxtLink to="/hesabim/degerlendirmelerim">Değerlendirmelerim</NuxtLink>
            <button type="button" @click="logout">Çıkış Yap</button>
          </div>
        </div>
        <NuxtLink to="/hesabim/favorilerim" class="action">
          <BaseIcon name="heart" /><span>Favorilerim</span><BaseBadge :count="favorites.count" />
        </NuxtLink>
        <button type="button" class="action" @click="ui.open('miniCart')">
          <BaseIcon name="cart" /><span>Sepetim</span><BaseBadge :count="cart.count" />
        </button>
      </nav>
    </div>
    <CategoryNav />
  </header>
</template>

<style scoped>
.header { position: sticky; top: 0; z-index: 40; background: var(--header); box-shadow: 0 1px 3px rgba(0,0,0,.06); }
.promo { display: none; background: var(--bg); font-size: 12px; }
.promo .container { display: flex; justify-content: flex-end; gap: 16px; padding-block: 4px; }
.main { display: grid; grid-template-columns: auto 1fr auto; grid-template-areas: 'menu logo actions' 'search search search'; align-items: center; gap: 8px 12px; padding-block: 10px; }
.menu { grid-area: menu; background: none; border: 0; }
.main > :deep(.logo) { grid-area: logo; }
.search { grid-area: search; }
.actions { grid-area: actions; display: flex; gap: 14px; }
.action { display: flex; align-items: center; gap: 6px; background: none; border: 0; font-weight: 600; }
.action span:not(.badge) { display: none; }
.action:hover { color: var(--orange); }
.account { position: relative; display: flex; }
.dropdown { display: none; position: absolute; top: 100%; right: 0; min-width: 190px; padding: 8px 0; background: #fff; border: 1px solid var(--border); border-radius: var(--radius); box-shadow: 0 8px 24px rgba(0,0,0,.12); z-index: 41; }
.dropdown > * { display: block; width: 100%; padding: 8px 16px; text-align: left; border: 0; background: none; }
.dropdown > *:hover { color: var(--orange); background: var(--orange-soft); }
.account:hover .dropdown, .account:focus-within .dropdown { display: block; }
@media (min-width: 768px) {
  .action span:not(.badge) { display: inline; }
}
@media (min-width: 1024px) {
  .promo { display: block; }
  .menu { display: none; }
  .main { grid-template-columns: auto 1fr auto; grid-template-areas: 'logo search actions'; gap: 32px; }
}
</style>
