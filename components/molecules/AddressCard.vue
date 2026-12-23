<script setup lang="ts">
import type { Address } from '~/types'

defineProps<{ address: Address }>()
defineEmits<{ edit: [], remove: [] }>()
</script>

<template>
  <article class="address">
    <div class="row between">
      <b>{{ address.title }}</b>
      <span class="row">
        <button type="button" class="link" @click.prevent="$emit('edit')">Düzenle</button>
        <button type="button" class="link" aria-label="Adresi sil" @click.prevent="$emit('remove')"><BaseIcon name="trash" :size="16" /></button>
      </span>
    </div>
    <p>{{ address.fullName }} · {{ address.phone }}</p>
    <p class="muted">{{ address.line }}, {{ address.district }}/{{ address.city }}</p>
  </article>
</template>
