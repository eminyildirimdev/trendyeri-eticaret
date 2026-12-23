import type { ProductList, ProductQuery, SortKey } from '~/types'

export type FilterKey = 'brand' | 'category' | 'size' | 'minPrice' | 'maxPrice' | 'rating' | 'freeShipping' | 'sort' | 'page'

const filterKeys: FilterKey[] = ['brand', 'category', 'size', 'minPrice', 'maxPrice', 'rating', 'freeShipping', 'sort', 'page']

/** Listeleme sayfalarının ortak mantığı: filtreler URL'de tutulur, veri SSR ile çekilir. */
export async function useProducts(scope: MaybeRefOrGetter<ProductQuery>) {
  const route = useRoute()
  const router = useRouter()
  const api = useApi()

  const filters = computed(() => {
    const result: Partial<Record<FilterKey, string>> = {}
    for (const key of filterKeys) {
      const value = route.query[key]
      if (typeof value === 'string' && value) result[key] = value
    }
    return result
  })
  const query = computed(() => ({ ...filters.value, ...toValue(scope) }))
  const sort = computed(() => (filters.value.sort ?? 'recommended') as SortKey)

  const { data, status, error, refresh } = await useAsyncData(
    `products:${route.path}`,
    () => api<ProductList>('/products', query.value),
    { watch: [query] },
  )

  /** Filtre değişince ilk sayfaya döner. */
  function setFilters(changes: Partial<Record<FilterKey, string | undefined>>): void {
    const next: Record<string, string> = {}
    const merged = { ...route.query, page: undefined, ...changes }
    for (const [key, value] of Object.entries(merged)) {
      if (typeof value === 'string' && value) next[key] = value
    }
    router.push({ query: next })
  }

  function clearFilters(): void {
    const q = route.query.q
    router.push({ query: typeof q === 'string' ? { q } : {} })
  }

  const state = reactive({ data, status, error, filters, sort })

  return { state, refresh, setFilters, clearFilters }
}

export type Listing = Awaited<ReturnType<typeof useProducts>>['state']
