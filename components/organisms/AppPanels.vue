<script setup lang="ts">
// Uygulama genelindeki pencere ve çekmeceler tek yerden yönetilir.
const ui = useUiStore()
const route = useRoute()
watch(() => route.path, () => ui.close())
</script>

<template>
  <div>
    <MiniCartDrawer v-if="ui.panel === 'miniCart'" />
    <MobileMenu v-if="ui.panel === 'mobileMenu'" />
    <LoginModal v-if="ui.panel === 'login'" />
    <QuickViewModal v-if="ui.quickViewProduct" :product="ui.quickViewProduct" />
    <ToastStack />
  </div>
</template>
