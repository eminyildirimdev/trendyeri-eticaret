<script setup lang="ts">
usePageSeo('İletişim', 'Bize ulaşın.')

const toast = useToast()
const { values, errors, validate } = useFormValidation(
  { name: '', email: '', message: '' },
  { name: [required], email: [required, email], message: [required, minLength(10)] },
)

function submit(): void {
  if (!validate()) return
  toast.success('Mesajınız alındı (simülasyon)')
  Object.assign(values, { name: '', email: '', message: '' })
}
</script>

<template>
  <InfoArticle title="İletişim">
    <p>destek@trendyeri.example · 0850 000 00 00</p>
    <form class="card stack" novalidate @submit.prevent="submit">
      <FormField v-model="values.name" label="Ad Soyad" :error="errors.name" />
      <FormField v-model="values.email" label="E-posta" type="email" :error="errors.email" />
      <FormField v-model="values.message" label="Mesajınız" multiline :error="errors.message" />
      <div><BaseButton type="submit">Gönder</BaseButton></div>
    </form>
  </InfoArticle>
</template>
