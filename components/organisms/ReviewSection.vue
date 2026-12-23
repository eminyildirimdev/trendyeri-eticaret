<script setup lang="ts">
import type { Review } from '~/types'

const props = defineProps<{ productId: string, productName: string }>()
const auth = useAuthStore()
const ui = useUiStore()
const toast = useToast()
const reviewsApi = useReviews()

const reviews = ref<Review[]>([])
const loading = ref(true)
const failed = ref(false)
const sending = ref(false)
const rating = ref(5)
const { values, errors, validate } = useFormValidation({ comment: '' }, { comment: [required, minLength(10)] })

async function load(): Promise<void> {
  loading.value = true
  failed.value = false
  try {
    reviews.value = await reviewsApi.forProduct(props.productId)
  }
  catch {
    failed.value = true
  }
  finally {
    loading.value = false
  }
}
onMounted(load)

async function submit(): Promise<void> {
  if (!validate()) return
  sending.value = true
  try {
    await reviewsApi.save(props.productId, props.productName, rating.value, values.comment.trim())
    values.comment = ''
    toast.success('Yorumunuz kaydedildi')
    await load()
  }
  catch (error) {
    toast.error(errorMessage(error))
  }
  finally {
    sending.value = false
  }
}
</script>

<template>
  <section class="stack">
    <h2>Değerlendirmeler</h2>
    <form v-if="auth.isLoggedIn" class="card stack" novalidate @submit.prevent="submit">
      <div class="row" role="radiogroup" aria-label="Puan">
        <span>Puanınız:</span>
        <BaseChip v-for="n in 5" :key="n" :active="rating === n" @click="rating = n">{{ n }} ★</BaseChip>
      </div>
      <FormField v-model="values.comment" label="Yorumunuz" multiline :error="errors.comment" />
      <div><BaseButton type="submit" :disabled="sending">Gönder</BaseButton></div>
    </form>
    <p v-else>Yorum yazmak için <button type="button" class="link" @click="ui.open('login')">giriş yapın</button>.</p>

    <BaseSpinner v-if="loading" />
    <ErrorState v-else-if="failed" message="Yorumlar yüklenemedi." @retry="load" />
    <p v-else-if="!reviews.length" class="muted">Henüz yorum yok. İlk yorumu siz yazın.</p>
    <ReviewItem v-for="review in reviews" v-else :key="review.id" :review="review" />
  </section>
</template>
