<script setup lang="ts">
const reviews = useReviews()
const toast = useToast()
const { data, status, error, refresh } = useAsyncData('my-reviews', reviews.mine)

async function destroy(id: string): Promise<void> {
  try {
    await reviews.remove(id)
    toast.info('Yorum silindi')
    await refresh()
  }
  catch (failure) {
    toast.error(errorMessage(failure))
  }
}
</script>

<template>
  <div class="stack">
    <h1>Değerlendirmelerim</h1>
    <ErrorState v-if="error" @retry="refresh()" />
    <BaseSpinner v-else-if="status !== 'success'" />
    <EmptyState v-else-if="!data?.length" title="Henüz değerlendirme yazmadınız" />
    <div v-for="review in data" v-else :key="review.id" class="stack">
      <NuxtLink :to="`/urun/${review.productId}`" class="link">{{ review.productName }}</NuxtLink>
      <ReviewItem :review="review" removable @remove="destroy(review.id)" />
    </div>
  </div>
</template>
