<script setup lang="ts">
const route = useRoute()
const steps = ['Adres', 'Kargo', 'Ödeme']
const current = computed(() => {
  const paths = ['/odeme/adres', '/odeme/kargo', '/odeme/kart']
  const index = paths.indexOf(route.path)
  return index === -1 ? steps.length : index
})
</script>

<template>
  <div>
    <header>
      <div class="container row between">
        <BaseLogo />
        <span class="muted">🔒 Güvenli Ödeme (simülasyon)</span>
      </div>
    </header>
    <main class="container page">
      <StepIndicator :steps="steps" :current="current" />
      <slot />
    </main>
  </div>
</template>

<style scoped>
header { border-bottom: 1px solid var(--border); padding-block: 14px; }
</style>
