<script setup lang="ts">
definePageMeta({ layout: 'auth', middleware: 'guest' })
useSeoMeta({ title: 'Şifre Sıfırlama | trendyeri', description: 'Şifrenizi sıfırlayın.' })

const auth = useAuthStore()
const toast = useToast()
const sent = ref(false)
const { values, errors, validate } = useFormValidation({ email: '' }, { email: [required, email] })

async function submit(): Promise<void> {
  if (!validate()) return
  try {
    await auth.resetPassword(values.email)
    sent.value = true
  }
  catch (error) {
    toast.error(errorMessage(error))
  }
}
</script>

<template>
  <form class="stack" novalidate @submit.prevent="submit">
    <h1>Şifremi Unuttum</h1>
    <p v-if="sent" role="status">Bu adres kayıtlıysa sıfırlama bağlantısı gönderildi.</p>
    <template v-else>
      <FormField v-model="values.email" label="E-posta" type="email" autocomplete="email" :error="errors.email" />
      <BaseButton type="submit" block>Bağlantı Gönder</BaseButton>
    </template>
    <NuxtLink to="/giris" class="link">Girişe dön</NuxtLink>
  </form>
</template>
