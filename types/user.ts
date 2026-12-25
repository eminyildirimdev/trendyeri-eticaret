export interface User {
  uid: string
  email: string
  fullName: string
  phone: string
}

export interface Address {
  id: string
  userId: string
  title: string
  fullName: string
  phone: string
  city: string
  district: string
  line: string
}

export type AddressInput = Omit<Address, 'id' | 'userId'>

export interface ProductCollection {
  id: string
  userId: string
  name: string
  productIds: string[]
  createdAt: number
}

export interface Question {
  id: string
  userId: string
  productId: string
  productName: string
  storeName: string
  text: string
  createdAt: number
}
