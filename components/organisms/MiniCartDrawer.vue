<script setup lang="ts">
const ui = useUiStore()
const cart = useCartStore()
</script>

<template>
  <ModalShell :title="`Sepetim (${cart.count})`" side="right" @close="ui.close()">
    <EmptyState v-if="cart.isEmpty" title="Sepetin boş" />
    <CartLine v-for="item in cart.items" v-else :key="item.key" :item="item" compact @remove="cart.remove(item.key)" />
    <template v-if="!cart.isEmpty" #footer>
      <div class="stack">
        <div class="row between"><b>Ara Toplam</b><BasePrice :value="cart.subtotal" /></div>
        <BaseButton block @click="navigateTo('/sepet')">Sepete Git</BaseButton>
      </div>
    </template>
  </ModalShell>
</template>
