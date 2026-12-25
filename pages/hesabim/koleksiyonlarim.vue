<script setup lang="ts">
import type { ProductList } from '~/types'

const api = useApi()
const favorites = useFavoritesStore()
const collections = useCollections()
const toast = useToast()
const busy = ref(false)

const { data, status, error, refresh } = useAsyncData('my-collections', async () => {
  const list = await collections.mine()
  // Koleksiyonlardaki ve favorilerdeki ürünler tek istekte çekilir
  const ids = [...new Set([...favorites.ids, ...list.flatMap((c) => c.productIds)])]
  const products = ids.length ? (await api<ProductList>('/products', { ids: ids.join(','), limit: 60 })).items : []
  return { list, products }
})
const choices = computed(() => (data.value?.products ?? []).filter((p) => favorites.has(p.id)))

const { values, errors, validate } = useFormValidation({ name: '' }, { name: [required, minLength(3)] })

async function run(action: () => Promise<unknown>, message: string): Promise<void> {
  busy.value = true
  try {
    await action()
    toast.success(message)
    await refresh()
  }
  catch (failure) {
    toast.error(errorMessage(failure))
  }
  finally {
    busy.value = false
  }
}

async function create(): Promise<void> {
  if (!validate()) return
  await run(() => collections.create(values.name.trim()), 'Koleksiyon oluşturuldu')
  values.name = ''
}
</script>

<template>
  <div class="stack">
    <h1>Koleksiyonlarım</h1>
    <form class="card stack" novalidate @submit.prevent="create">
      <FormField v-model="values.name" label="Yeni koleksiyon adı" :error="errors.name" />
      <BaseButton type="submit" :disabled="busy">Oluştur</BaseButton>
    </form>
    <ErrorState v-if="error" @retry="refresh()" />
    <BaseSpinner v-else-if="!data" />
    <EmptyState v-else-if="!data.list.length" title="Henüz koleksiyonunuz yok" />
    <CollectionCard
      v-for="item in data?.list ?? []"
      :key="item.id"
      :collection="item"
      :products="data?.products ?? []"
      :choices="choices"
      :busy="busy"
      @change="(ids) => run(() => collections.setProducts(item.id, ids), 'Koleksiyon güncellendi')"
      @remove="run(() => collections.remove(item.id), 'Koleksiyon silindi')"
    />
  </div>
</template>
