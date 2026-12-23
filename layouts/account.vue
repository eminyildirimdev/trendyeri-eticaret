<template>
  <div class="layout">
    <AppHeader />
    <main class="container page columns">
      <aside><AccountMenu /></aside>
      <section><slot /></section>
    </main>
    <AppFooter />
  </div>
</template>

<style scoped>
.layout { min-height: 100vh; display: flex; flex-direction: column; }
.columns { display: grid; gap: 20px; align-content: start; align-items: start; grid-template-columns: minmax(0, 1fr); }
.columns > * { margin: 0; }
@media (min-width: 1024px) { .columns { grid-template-columns: 240px minmax(0, 1fr); } }
</style>
