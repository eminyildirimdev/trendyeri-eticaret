import { readFileSync } from 'node:fs'
import type { Banner, Brand, Campaign, Category, Coupon, Product, ShippingOption, Store } from '../types'

const load = <T>(name: string): T => JSON.parse(readFileSync(new URL(`./data/${name}.json`, import.meta.url), 'utf8')) as T

export const db = {
  products: load<Product[]>('products'),
  categories: load<Category[]>('categories'),
  brands: load<Brand[]>('brands'),
  stores: load<Store[]>('stores'),
  campaigns: load<Campaign[]>('campaigns'),
  banners: load<Banner[]>('banners'),
  shipping: load<ShippingOption[]>('shipping'),
  coupons: load<Coupon[]>('coupons'),
}
