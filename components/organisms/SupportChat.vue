<script setup lang="ts">
import type { ChatMessage } from '~/types'

const topics = ['Kargom nerede?', 'İade nasıl yapılır?', 'Kupon nasıl kullanılır?']
const messages = ref<ChatMessage[]>([{ id: 0, from: 'bot', text: 'Merhaba, ben otomatik destek yardımcısıyım. Size nasıl yardımcı olabilirim?' }])
const draft = ref('')

function send(text: string): void {
  const clean = text.trim()
  if (!clean) return
  const id = messages.value.length
  messages.value.push({ id, from: 'user', text: clean }, { id: id + 1, from: 'bot', text: supportReply(clean) })
  draft.value = ''
}
</script>

<template>
  <section class="card stack" aria-label="Canlı destek">
    <ul class="stack" aria-live="polite">
      <li v-for="message in messages" :key="message.id" class="bubble" :class="message.from">{{ message.text }}</li>
    </ul>
    <div class="row">
      <BaseButton v-for="topic in topics" :key="topic" variant="outline" @click="send(topic)">{{ topic }}</BaseButton>
    </div>
    <form class="compose" @submit.prevent="send(draft)">
      <BaseInput v-model="draft" aria-label="Mesajınız" placeholder="Mesajınızı yazın" />
      <BaseButton type="submit" :disabled="!draft.trim()">Gönder</BaseButton>
    </form>
  </section>
</template>

<style scoped>
.bubble { max-width: 80%; padding: 8px 12px; border-radius: 12px; }
.bot { align-self: flex-start; background: var(--bg); }
.user { align-self: flex-end; background: var(--orange-soft); }
.compose { display: flex; gap: 8px; }
.compose > :first-child { flex: 1; }
</style>
