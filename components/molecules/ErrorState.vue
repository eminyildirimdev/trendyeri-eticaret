<script setup lang="ts">
withDefaults(defineProps<{ message?: string }>(), { message: 'Veriler yüklenemedi.' })
defineEmits<{ retry: [] }>()
</script>

<template>
  <div class="state" role="alert">
    <h2>Bir sorun oluştu</h2>
    <p class="muted">{{ message }}</p>
    <BaseButton @click="$emit('retry')">Tekrar Dene</BaseButton>
  </div>
</template>

<style scoped>
.state { display: flex; flex-direction: column; align-items: center; gap: 10px; text-align: center; padding: 40px 16px; }
</style>
