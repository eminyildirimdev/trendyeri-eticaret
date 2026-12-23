<script setup lang="ts">
import type { FilterKey, Listing } from '~/composables/useProducts'
import type { BreadcrumbItem } from '~/types'

defineProps<{ title: string, breadcrumbs: BreadcrumbItem[], listing: Listing, showCategories?: boolean }>()
const emit = defineEmits<{ filter: [changes: Partial<Record<FilterKey, string | undefined>>], clear: [], retry: [] }>()
const ui = useUiStore()

function changePage(page: number): void {
  emit('filter', { page: String(page) })
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
</script>

<template>
  <div class="listing">
    <BreadcrumbNav :items="breadcrumbs" />
    <div class="row between">
      <h1>{{ title }} <small v-if="listing.data" class="muted">({{ listing.data.total }} ürün)</small></h1>
      <div class="row">
        <BaseButton class="filter-button" variant="outline" @click="ui.open('filter')"><BaseIcon name="filter" :size="16" /> Filtrele</BaseButton>
        <SortSelect :value="listing.sort" @change="emit('filter', { sort: $event })" />
      </div>
    </div>

    <ErrorState v-if="listing.error" @retry="emit('retry')" />
    <div v-else class="columns">
      <aside v-if="listing.data">
        <FilterSidebar :facets="listing.data.facets" :filters="listing.filters" :show-categories="showCategories" @filter="emit('filter', $event)" @clear="emit('clear')" />
      </aside>
      <section class="stack">
        <ProductGrid v-if="listing.status === 'pending' && !listing.data" :products="[]" loading />
        <EmptyState v-else-if="!listing.data?.items.length" title="Ürün bulunamadı" text="Filtreleri değiştirip tekrar deneyin.">
          <BaseButton @click="emit('clear')">Filtreleri Temizle</BaseButton>
        </EmptyState>
        <template v-else>
          <ProductGrid :products="listing.data.items" />
          <PaginationNav :page="listing.data.page" :total-pages="listing.data.totalPages" @change="changePage" />
        </template>
      </section>
    </div>

    <ModalShell v-if="ui.panel === 'filter' && listing.data" title="Filtrele" side="right" @close="ui.close()">
      <FilterSidebar :facets="listing.data.facets" :filters="listing.filters" :show-categories="showCategories" @filter="emit('filter', $event)" @clear="emit('clear')" />
      <template #footer><BaseButton block @click="ui.close()">{{ listing.data.total }} ürünü göster</BaseButton></template>
    </ModalShell>
  </div>
</template>

<style scoped>
.listing { display: flex; flex-direction: column; gap: 16px; }
.columns { display: grid; gap: 20px; align-items: start; }
aside { display: none; }
small { font-size: 14px; font-weight: 400; }
@media (min-width: 1024px) {
  .columns { grid-template-columns: 240px minmax(0, 1fr); }
  .columns > section { grid-column: 2; }
  aside { display: block; }
  .filter-button { display: none; }
}
</style>
