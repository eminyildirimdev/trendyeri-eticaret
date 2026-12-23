<script setup lang="ts">
const ui = useUiStore()
</script>

<template>
  <ModalShell title="Giriş Yap" @close="ui.close()">
    <LoginForm @success="ui.close()" />
  </ModalShell>
</template>
