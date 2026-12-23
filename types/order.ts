import type { Address } from './user'
import type { ShippingOption } from './catalog'

export interface CartItem {
  key: string
  productId: string
  name: string
  brandName: string
  image: string
  price: number
  variant: string | null
  quantity: number
  freeShipping: boolean
}

export type OrderStatus = 'preparing' | 'shipped' | 'delivered'

export interface Order {
  id: string
  userId: string
  createdAt: number
  status: OrderStatus
  items: CartItem[]
  address: Address
  shipping: ShippingOption
  subtotal: number
  shippingCost: number
  discount: number
  total: number
  cardLast4: string
}

export interface Review {
  id: string
  productId: string
  productName: string
  userId: string
  userName: string
  rating: number
  comment: string
  createdAt: number
}
