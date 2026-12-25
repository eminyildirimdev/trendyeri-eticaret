<script setup lang="ts">
const catalog = useCatalogStore()
const info = [
  { to: '/hakkimizda', label: 'Hakkımızda' }, { to: '/iletisim', label: 'İletişim' }, { to: '/sss', label: 'Sıkça Sorulan Sorular' },
  { to: '/canli-destek', label: 'Canlı Destek' },
]
const legal = [
  { to: '/iade-kosullari', label: 'İade ve Değişim' }, { to: '/kullanim-kosullari', label: 'Kullanım Koşulları' }, { to: '/gizlilik', label: 'Gizlilik Politikası' },
]
</script>

<template>
  <footer class="footer">
    <div class="container columns">
      <div>
        <h3>trendyeri</h3>
        <ul><li v-for="link in info" :key="link.to"><NuxtLink :to="link.to">{{ link.label }}</NuxtLink></li></ul>
      </div>
      <div>
        <h3>Kategoriler</h3>
        <ul><li v-for="c in catalog.categories.slice(0, 6)" :key="c.id"><NuxtLink :to="`/kategori/${c.slug}`">{{ c.name }}</NuxtLink></li></ul>
      </div>
      <div>
        <h3>Markalar</h3>
        <ul><li v-for="b in catalog.brands.slice(0, 6)" :key="b.id"><NuxtLink :to="`/marka/${b.slug}`">{{ b.name }}</NuxtLink></li></ul>
      </div>
      <div>
        <h3>Yardım</h3>
        <ul><li v-for="link in legal" :key="link.to"><NuxtLink :to="link.to">{{ link.label }}</NuxtLink></li></ul>
      </div>
    </div>
    <p class="container muted note">Bu site bir ders projesidir; gerçek satış, ödeme ve kargo yapılmaz.</p>
  </footer>
</template>

<style scoped>
.footer { border-top: 1px solid var(--border); background: var(--bg); padding-block: 32px; margin-top: auto; }
.columns { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; }
h3 { font-size: 15px; margin-bottom: 10px; }
li { padding-block: 3px; color: var(--muted); }
li a:hover { color: var(--orange); }
.note { margin-top: 24px; font-size: 12px; }
@media (min-width: 768px) { .columns { grid-template-columns: repeat(4, 1fr); } }
</style>
