<script setup lang="ts">
import type { Review } from '~/types'

defineProps<{ review: Review, removable?: boolean }>()
defineEmits<{ remove: [] }>()
</script>

<template>
  <article class="card review">
    <div class="row between">
      <BaseStars :value="review.rating" />
      <span class="muted">{{ formatDate(review.createdAt) }}</span>
    </div>
    <p>{{ review.comment }}</p>
    <div class="row between">
      <span class="muted">{{ review.userName }}</span>
      <button v-if="removable" type="button" class="link" @click="$emit('remove')">Sil</button>
    </div>
  </article>
</template>

<style scoped>
.review { display: flex; flex-direction: column; gap: 8px; }
</style>
