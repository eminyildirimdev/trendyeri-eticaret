<script setup lang="ts">
import type { Address } from '~/types'

const { addresses, loading, failure, load, remove } = useAddresses()
const toast = useToast()
const editing = ref<Address | null>(null)
const modalOpen = ref(false)

function openModal(address: Address | null): void {
  editing.value = address
  modalOpen.value = true
}
async function destroy(id: string): Promise<void> {
  try {
    await remove(id)
    toast.info('Adres silindi')
  }
  catch (error) {
    toast.error(errorMessage(error))
  }
}
onMounted(load)
</script>

<template>
  <div class="stack">
    <div class="row between">
      <h1>Adreslerim</h1>
      <BaseButton @click="openModal(null)">+ Yeni Adres</BaseButton>
    </div>
    <BaseSpinner v-if="loading" />
    <ErrorState v-else-if="failure" :message="failure" @retry="load" />
    <EmptyState v-else-if="!addresses.length" title="Kayıtlı adresiniz yok" />
    <div v-else class="grid-2">
      <AddressCard v-for="address in addresses" :key="address.id" class="card" :address="address" @edit="openModal(address)" @remove="destroy(address.id)" />
    </div>
    <AddressModal v-if="modalOpen" :address="editing" @close="modalOpen = false" />
  </div>
</template>
