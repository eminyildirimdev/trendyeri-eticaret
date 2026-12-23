<script setup lang="ts">
import type { Banner } from '~/types'

const props = defineProps<{ banners: Banner[] }>()
const index = ref(0)
const go = (step: number): void => { index.value = (index.value + step + props.banners.length) % props.banners.length }

let timer: ReturnType<typeof setInterval> | undefined
onMounted(() => { timer = setInterval(() => go(1), 5000) })
onUnmounted(() => clearInterval(timer))
</script>

<template>
  <section v-if="banners.length" class="hero" aria-label="Kampanyalar">
    <div class="slides" :style="{ transform: `translateX(-${index * 100}%)` }">
      <NuxtLink v-for="(banner, i) in banners" :key="banner.id" :to="banner.link" class="slide" :style="{ background: banner.color }" :tabindex="i === index ? 0 : -1">
        <span>
          <strong>{{ banner.title }}</strong>
          <span>{{ banner.subtitle }}</span>
          <em>Hemen Keşfet</em>
        </span>
        <BaseImage :src="banner.image" :alt="banner.title" eager />
      </NuxtLink>
    </div>
    <button type="button" class="arrow left" aria-label="Önceki" @click="go(-1)"><BaseIcon name="chevron-left" /></button>
    <button type="button" class="arrow right" aria-label="Sonraki" @click="go(1)"><BaseIcon name="chevron-right" /></button>
  </section>
</template>

<style scoped>
.hero { position: relative; overflow: hidden; border-radius: 10px; }
.slides { display: flex; transition: transform .4s; }
.slide { flex: 0 0 100%; display: flex; align-items: center; justify-content: space-between; gap: 12px; height: 180px; padding: 16px 48px; color: #fff; }
.slide > span { display: flex; flex-direction: column; gap: 8px; align-items: flex-start; }
strong { font-size: 22px; line-height: 1.15; }
em { font-style: normal; font-weight: 700; background: #fff; color: var(--text); padding: 6px 14px; border-radius: 20px; }
.slide :deep(.image) { width: auto; height: 130px; background: #fff; border-radius: 10px; }
.arrow { position: absolute; top: 50%; translate: 0 -50%; display: grid; place-items: center; width: 34px; height: 34px; border-radius: 50%; border: 0; background: #fff; }
.left { left: 8px; }
.right { right: 8px; }
@media (min-width: 768px) {
  .slide { height: 300px; padding: 32px 80px; }
  strong { font-size: 40px; }
  .slide :deep(.image) { height: 240px; }
}
</style>
