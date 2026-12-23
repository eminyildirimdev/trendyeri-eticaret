<script setup lang="ts">
definePageMeta({ layout: 'auth', middleware: 'guest' })
useSeoMeta({ title: 'Üye Ol | trendyeri', description: 'Ücretsiz üyelik oluşturun.' })

const auth = useAuthStore()
const toast = useToast()
const busy = ref(false)
const accepted = ref(false)
const { values, errors, validate } = useFormValidation(
  { fullName: '', email: '', phone: '', password: '', repeat: '' },
  {
    fullName: [required, minLength(5)],
    email: [required, email],
    phone: [required, phone],
    password: [required, password],
    repeat: [required, (v: string): true | string => v === values.password || 'Şifreler eşleşmiyor'],
  },
)

async function submit(): Promise<void> {
  if (!validate()) return
  if (!accepted.value) {
    toast.error('Kullanım koşullarını kabul etmelisiniz')
    return
  }
  busy.value = true
  try {
    await auth.register(values.email, values.password, values.fullName, values.phone)
    toast.success('Üyeliğiniz oluşturuldu')
    await navigateTo('/')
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
  <form class="stack" novalidate @submit.prevent="submit">
    <h1>Üye Ol</h1>
    <FormField v-model="values.fullName" label="Ad Soyad" autocomplete="name" :error="errors.fullName" />
    <FormField v-model="values.email" label="E-posta" type="email" autocomplete="email" :error="errors.email" />
    <FormField v-model="values.phone" label="Telefon" type="tel" autocomplete="tel" :error="errors.phone" />
    <FormField v-model="values.password" label="Şifre" type="password" autocomplete="new-password" :error="errors.password" />
    <FormField v-model="values.repeat" label="Şifre (tekrar)" type="password" autocomplete="new-password" :error="errors.repeat" />
    <BaseCheckbox label="Kullanım koşullarını kabul ediyorum" :checked="accepted" @change="accepted = $event" />
    <BaseButton type="submit" block :disabled="busy">Üye Ol</BaseButton>
    <p>Zaten üye misin? <NuxtLink to="/giris" class="link">Giriş Yap</NuxtLink></p>
  </form>
</template>
