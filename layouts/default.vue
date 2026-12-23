<template>
  <div class="layout">
    <AppHeader />
    <main class="container page"><slot /></main>
    <AppFooter />
  </div>
</template>

<style scoped>
.layout { min-height: 100vh; display: flex; flex-direction: column; }
</style>
