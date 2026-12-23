<template>
  <div class="layout">
    <header><BaseLogo /></header>
    <main><div class="card box"><slot /></div></main>
  </div>
</template>

<style scoped>
.layout { min-height: 100vh; background: var(--bg); }
header { background: #fff; padding: 14px; text-align: center; border-bottom: 1px solid var(--border); }
main { display: flex; justify-content: center; padding: 32px 12px; }
.box { width: min(420px, 100%); padding: 24px; }
</style>
