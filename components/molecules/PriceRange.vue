<script setup lang="ts">
const props = defineProps<{ min: string, max: string }>()
const emit = defineEmits<{ apply: [min: string, max: string] }>()
const low = ref(props.min)
const high = ref(props.max)
watch(() => [props.min, props.max], () => { low.value = props.min; high.value = props.max })
</script>

<template>
  <form class="range" @submit.prevent="emit('apply', low, high)">
    <b>Fiyat</b>
    <div>
      <BaseInput v-model="low" inputmode="numeric" placeholder="En az" aria-label="En az fiyat" />
      <BaseInput v-model="high" inputmode="numeric" placeholder="En çok" aria-label="En çok fiyat" />
      <BaseButton type="submit" variant="outline" aria-label="Fiyat filtresini uygula"><BaseIcon name="search" :size="14" /></BaseButton>
    </div>
  </form>
</template>

<style scoped>
.range { border-bottom: 1px solid var(--border); padding-bottom: 12px; }
.range div { display: grid; grid-template-columns: 1fr 1fr auto; gap: 6px; margin-top: 6px; }
.range :deep(.btn) { padding-inline: 10px; }
</style>
