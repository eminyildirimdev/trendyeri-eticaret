export interface Category {
  id: string
  slug: string
  name: string
  image: string
  productCount: number
}

export interface Brand {
  id: string
  slug: string
  name: string
}

export interface Store {
  id: string
  slug: string
  name: string
  rating: number
  city: string
}

export interface VariantOption {
  value: string
  inStock: boolean
}

export interface Variant {
  name: string
  options: VariantOption[]
}

export interface Product {
  id: string
  name: string
  brandSlug: string
  brandName: string
  categorySlug: string
  categoryName: string
  storeSlug: string
  storeName: string
  price: number
  oldPrice: number | null
  rating: number
  reviewCount: number
  freeShipping: boolean
  stock: number
  images: string[]
  description: string
  variant: Variant | null
  createdAt: string
  campaignSlugs: string[]
}

export interface Campaign {
  id: string
  slug: string
  title: string
  subtitle: string
  discount: number
  color: string
  image: string
}

export interface Banner {
  id: string
  title: string
  subtitle: string
  color: string
  image: string
  link: string
}

export interface ShippingOption {
  id: string
  name: string
  description: string
  price: number
}

export interface Coupon {
  id: string
  code: string
  title: string
  amount: number
  minSubtotal: number
}
