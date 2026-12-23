<script setup lang="ts">
const auth = useAuthStore()
const toast = useToast()
const { values, errors, validate } = useFormValidation(
  { fullName: auth.user?.fullName ?? '', phone: auth.user?.phone ?? '' },
  { fullName: [required, minLength(5)], phone: [required, phone] },
)

async function submit(): Promise<void> {
  if (!validate()) return
  try {
    await auth.updateProfile(values.fullName, values.phone)
    toast.success('Profil güncellendi')
  }
  catch (error) {
    toast.error(errorMessage(error))
  }
}
</script>

<template>
  <form class="card stack" novalidate @submit.prevent="submit">
    <h1>Profilim</h1>
    <p class="muted">{{ auth.user?.email }}</p>
    <FormField v-model="values.fullName" label="Ad Soyad" :error="errors.fullName" />
    <FormField v-model="values.phone" label="Telefon" type="tel" :error="errors.phone" />
    <div><BaseButton type="submit">Güncelle</BaseButton></div>
  </form>
</template>
