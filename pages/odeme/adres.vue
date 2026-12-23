<script setup lang="ts">
import type { Address } from '~/types'

definePageMeta({ layout: 'checkout', middleware: ['auth', 'cart-not-empty'] })
useSeoMeta({ title: 'Teslimat Adresi | trendyeri', robots: 'noindex' })

const { addresses, loading, failure, load, remove } = useAddresses()
const { state, update } = useCheckout()
const toast = useToast()
const editing = ref<Address | null>(null)
const modalOpen = ref(false)
const selected = ref(state.value.addressId)

function openModal(address: Address | null): void {
  editing.value = address
  modalOpen.value = true
}
async function destroy(id: string): Promise<void> {
  try {
    await remove(id)
  }
  catch (error) {
    toast.error(errorMessage(error))
  }
}
// Seçili adres silindiyse ilk adrese geçilir
watch(addresses, (list) => {
  if (!list.some((a) => a.id === selected.value)) selected.value = list[0]?.id ?? ''
})
onMounted(load)

function next(): void {
  update({ addressId: selected.value })
  navigateTo('/odeme/kargo')
}
</script>

<template>
  <div class="split">
    <section class="stack">
      <div class="row between">
        <h1>Teslimat Adresi</h1>
        <BaseButton variant="outline" @click="openModal(null)">+ Yeni Adres</BaseButton>
      </div>
      <BaseSpinner v-if="loading" />
      <ErrorState v-else-if="failure" :message="failure" @retry="load" />
      <EmptyState v-else-if="!addresses.length" title="Kayıtlı adresiniz yok" text="Devam etmek için adres ekleyin." />
      <template v-else>
        <BaseRadio v-for="address in addresses" :key="address.id" v-model="selected" name="address" :value="address.id">
          <AddressCard :address="address" @edit="openModal(address)" @remove="destroy(address.id)" />
        </BaseRadio>
      </template>
    </section>
    <CheckoutSummary action-label="Kargo Seçimine Geç" :disabled="!selected" @action="next" />
    <AddressModal v-if="modalOpen" :address="editing" @close="modalOpen = false" />
  </div>
</template>
