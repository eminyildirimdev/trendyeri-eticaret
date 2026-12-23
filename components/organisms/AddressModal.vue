<script setup lang="ts">
import type { Address } from '~/types'

const props = defineProps<{ address: Address | null }>()
const emit = defineEmits<{ close: [] }>()
const { save } = useAddresses()
const toast = useToast()
const busy = ref(false)

const { values, errors, validate } = useFormValidation(
  {
    title: props.address?.title ?? '',
    fullName: props.address?.fullName ?? '',
    phone: props.address?.phone ?? '',
    city: props.address?.city ?? '',
    district: props.address?.district ?? '',
    line: props.address?.line ?? '',
  },
  { title: [required], fullName: [required, minLength(5)], phone: [required, phone], city: [required], district: [required], line: [required, minLength(10)] },
)

async function submit(): Promise<void> {
  if (!validate()) return
  busy.value = true
  try {
    await save({ ...values }, props.address?.id)
    toast.success('Adres kaydedildi')
    emit('close')
  }
  catch (error) {
    toast.error(errorMessage(error))
  }
  finally {
    busy.value = false
  }
}
</script>

<template>
  <ModalShell :title="address ? 'Adresi Düzenle' : 'Yeni Adres'" @close="emit('close')">
    <form class="stack" novalidate @submit.prevent="submit">
      <FormField v-model="values.title" label="Adres Başlığı" :error="errors.title" />
      <div class="grid-2">
        <FormField v-model="values.fullName" label="Ad Soyad" autocomplete="name" :error="errors.fullName" />
        <FormField v-model="values.phone" label="Telefon" type="tel" autocomplete="tel" :error="errors.phone" />
        <FormField v-model="values.city" label="İl" :error="errors.city" />
        <FormField v-model="values.district" label="İlçe" :error="errors.district" />
      </div>
      <FormField v-model="values.line" label="Açık Adres" multiline :error="errors.line" />
      <BaseButton type="submit" block :disabled="busy">Kaydet</BaseButton>
    </form>
  </ModalShell>
</template>
