<script setup lang="ts">
const questions = useQuestions()
const toast = useToast()
const { data, status, error, refresh } = useAsyncData('my-questions', questions.mine)

async function destroy(id: string): Promise<void> {
  try {
    await questions.remove(id)
    toast.info('Soru silindi')
    await refresh()
  }
  catch (failure) {
    toast.error(errorMessage(failure))
  }
}
</script>

<template>
  <div class="stack">
    <h1>Satıcı Sorularım</h1>
    <ErrorState v-if="error" @retry="refresh()" />
    <BaseSpinner v-else-if="status !== 'success'" />
    <EmptyState v-else-if="!data?.length" title="Henüz soru sormadınız" text="Ürün sayfasındaki “Satıcıya Sor” düğmesini kullanabilirsiniz." />
    <article v-for="question in data" v-else :key="question.id" class="card stack">
      <NuxtLink :to="`/urun/${question.productId}`" class="link">{{ question.productName }}</NuxtLink>
      <p>{{ question.text }}</p>
      <div class="row between">
        <span class="muted">{{ question.storeName }} · {{ formatDate(question.createdAt) }}</span>
        <BaseTag>Yanıt bekliyor</BaseTag>
        <button type="button" class="link" @click="destroy(question.id)">Sil</button>
      </div>
    </article>
  </div>
</template>
