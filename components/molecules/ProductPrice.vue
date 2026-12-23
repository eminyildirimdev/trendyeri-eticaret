<script setup lang="ts">
const props = withDefaults(defineProps<{ price: number, oldPrice?: number | null, size?: 'sm' | 'md' | 'lg' }>(), { oldPrice: null, size: 'md' })
const percent = computed(() => (props.oldPrice ? Math.round((1 - props.price / props.oldPrice) * 100) : 0))
</script>

<template>
  <div class="prices">
    <BaseTag v-if="percent > 0">%{{ percent }}</BaseTag>
    <BasePrice v-if="oldPrice" :value="oldPrice" old size="sm" />
    <BasePrice :value="price" :size="size" />
  </div>
</template>

<style scoped>
.prices { display: flex; align-items: center; flex-wrap: wrap; gap: 6px; }
</style>
