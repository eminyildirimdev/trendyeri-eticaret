<script setup lang="ts">
import type { Product } from '~/types'

const props = defineProps<{ product: Product }>()
const emit = defineEmits<{ close: [] }>()
const { ask } = useQuestions()
const toast = useToast()
const busy = ref(false)

const { values, errors, validate } = useFormValidation({ text: '' }, { text: [required, minLength(10)] })

async function submit(): Promise<void> {
  if (!validate()) return
  busy.value = true
  try {
    await ask(props.product, values.text.trim())
    toast.success('Sorunuz satıcıya iletildi')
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
  <ModalShell title="Satıcıya Sor" @close="emit('close')">
    <form class="stack" novalidate @submit.prevent="submit">
      <p class="muted">{{ product.storeName }} · {{ product.name }}</p>
      <FormField v-model="values.text" label="Sorunuz" multiline :error="errors.text" />
      <BaseButton type="submit" block :disabled="busy">Gönder</BaseButton>
    </form>
  </ModalShell>
</template>
