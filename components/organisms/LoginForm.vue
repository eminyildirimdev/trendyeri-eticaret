<script setup lang="ts">
const emit = defineEmits<{ success: [] }>()
const auth = useAuthStore()
const toast = useToast()
const busy = ref(false)
const { values, errors, validate } = useFormValidation(
  { email: '', password: '' },
  { email: [required, email], password: [required] },
)

async function submit(): Promise<void> {
  if (!validate()) return
  busy.value = true
  try {
    await auth.login(values.email, values.password)
    toast.success('Giriş başarılı')
    emit('success')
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
    <FormField v-model="values.email" label="E-posta" type="email" autocomplete="email" :error="errors.email" />
    <FormField v-model="values.password" label="Şifre" type="password" autocomplete="current-password" :error="errors.password" />
    <NuxtLink to="/sifremi-unuttum" class="link">Şifremi unuttum</NuxtLink>
    <BaseButton type="submit" block :disabled="busy">Giriş Yap</BaseButton>
    <p>Hesabın yok mu? <NuxtLink to="/uyelik" class="link">Üye Ol</NuxtLink></p>
  </form>
</template>
