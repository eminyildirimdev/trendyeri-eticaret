<script setup lang="ts">
const props = defineProps<{ images: string[], alt: string }>()
const active = ref(0)
watch(() => props.images, () => { active.value = 0 })
</script>

<template>
  <div class="gallery">
    <div class="thumbs">
      <button v-for="(image, index) in images" :key="image" type="button" :class="{ active: index === active }" :aria-label="`Görsel ${index + 1}`" @click="active = index" @mouseenter="active = index">
        <BaseImage :src="image" :alt="alt" />
      </button>
    </div>
    <div class="main"><BaseImage :src="images[active] ?? ''" :alt="alt" eager /></div>
  </div>
</template>

<style scoped>
.gallery { display: flex; flex-direction: column-reverse; gap: 10px; }
.thumbs { display: flex; gap: 8px; }
.thumbs button { width: 64px; border: 1px solid var(--border); border-radius: var(--radius); background: #fff; padding: 2px; }
.thumbs button.active { border-color: var(--orange); }
.main { flex: 1; border: 1px solid var(--border); border-radius: 10px; }
@media (min-width: 768px) { .gallery { flex-direction: row; align-items: flex-start; } .thumbs { flex-direction: column; } }
</style>
