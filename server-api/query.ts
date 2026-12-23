import type { FacetItem, Product, ProductList, ProductQuery, SortKey } from '../types'

const normalize = (text: string): string => text.toLocaleLowerCase('tr').trim()
const list = (value: string | undefined): string[] => (value ? value.split(',').filter(Boolean) : [])

const sorters: Record<SortKey, (a: Product, b: Product) => number> = {
  'recommended': (a, b) => b.rating * b.reviewCount - a.rating * a.reviewCount,
  'price-asc': (a, b) => a.price - b.price,
  'price-desc': (a, b) => b.price - a.price,
  'newest': (a, b) => b.createdAt.localeCompare(a.createdAt),
  'rating': (a, b) => b.rating - a.rating,
  'reviews': (a, b) => b.reviewCount - a.reviewCount,
}

export function matchesText(product: Product, q: string): boolean {
  const haystack = normalize(`${product.name} ${product.brandName} ${product.categoryName}`)
  return normalize(q).split(/\s+/).every((word) => haystack.includes(word))
}

function countBy(products: Product[], pick: (p: Product) => [string, string][]): FacetItem[] {
  const map = new Map<string, FacetItem>()
  for (const product of products) {
    for (const [value, label] of pick(product)) {
      const item = map.get(value) ?? { value, label, count: 0 }
      item.count += 1
      map.set(value, item)
    }
  }
  return [...map.values()].sort((a, b) => a.label.localeCompare(b.label, 'tr', { numeric: true }))
}

export function queryProducts(all: Product[], query: ProductQuery): ProductList {
  const ids = list(query.ids)
  // Önce sayfanın kapsamı belirlenir; filtre seçenekleri bu kapsamdan hesaplanır.
  const scope = all.filter((p) =>
    (!query.q || matchesText(p, query.q))
    && (!query.store || p.storeSlug === query.store)
    && (!query.campaign || p.campaignSlugs.includes(query.campaign))
    && (ids.length === 0 || ids.includes(p.id)),
  )
  const categories = list(query.category)
  const brands = list(query.brand)
  const sizes = list(query.size)
  const filtered = scope.filter((p) =>
    (categories.length === 0 || categories.includes(p.categorySlug))
    && (brands.length === 0 || brands.includes(p.brandSlug))
    && (sizes.length === 0 || Boolean(p.variant?.options.some((o) => o.inStock && sizes.includes(o.value))))
    && (query.minPrice === undefined || p.price >= query.minPrice)
    && (query.maxPrice === undefined || p.price <= query.maxPrice)
    && (query.rating === undefined || p.rating >= query.rating)
    && (query.freeShipping !== '1' || p.freeShipping),
  )
  const sorted = [...filtered].sort(sorters[query.sort ?? 'recommended'] ?? sorters.recommended)
  const limit = Math.min(Math.max(Math.trunc(query.limit ?? 24), 1), 60)
  const totalPages = Math.max(Math.ceil(sorted.length / limit), 1)
  const page = Math.min(Math.max(Math.trunc(query.page ?? 1), 1), totalPages)
  const inCategory = categories.length ? scope.filter((p) => categories.includes(p.categorySlug)) : scope
  const prices = inCategory.map((p) => p.price)

  return {
    items: sorted.slice((page - 1) * limit, page * limit),
    total: sorted.length,
    page,
    limit,
    totalPages,
    facets: {
      brands: countBy(inCategory, (p) => [[p.brandSlug, p.brandName]]),
      categories: countBy(scope, (p) => [[p.categorySlug, p.categoryName]]),
      sizes: countBy(inCategory, (p) => (p.variant?.options ?? []).map((o) => [o.value, o.value])),
      minPrice: prices.length ? Math.floor(Math.min(...prices)) : 0,
      maxPrice: prices.length ? Math.ceil(Math.max(...prices)) : 0,
    },
  }
}
