import type { Product } from './catalog'

export interface ApiResponse<T> {
  success: true
  data: T
}

export interface ApiError {
  success: false
  error: { code: string, message: string }
}

export interface FacetItem {
  value: string
  label: string
  count: number
}

export interface ProductFacets {
  brands: FacetItem[]
  categories: FacetItem[]
  sizes: FacetItem[]
  minPrice: number
  maxPrice: number
}

export interface ProductList {
  items: Product[]
  total: number
  page: number
  limit: number
  totalPages: number
  facets: ProductFacets
}

export type SortKey = 'recommended' | 'price-asc' | 'price-desc' | 'newest' | 'rating' | 'reviews'

export interface ProductQuery {
  q?: string
  category?: string
  brand?: string
  store?: string
  campaign?: string
  ids?: string
  size?: string
  minPrice?: number
  maxPrice?: number
  rating?: number
  freeShipping?: '1'
  sort?: SortKey
  page?: number
  limit?: number
}

export interface SearchSuggestion {
  type: 'product' | 'category' | 'brand'
  label: string
  to: string
}
