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
