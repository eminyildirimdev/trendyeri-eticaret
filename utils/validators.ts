import type { Rule } from '~/types'

export const required: Rule = (v) => v.trim().length > 0 || 'Bu alan zorunludur'
export const email: Rule = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) || 'Geçerli bir e-posta girin'
export const phone: Rule = (v) => /^0?5\d{9}$/.test(v.replace(/\s/g, '')) || 'Telefonu 5XX XXX XX XX biçiminde girin'
export const password: Rule = (v) => /^(?=.*[A-Za-z])(?=.*\d).{8,}$/.test(v) || 'En az 8 karakter, bir harf ve bir rakam'
export const minLength = (n: number): Rule => (v) => v.trim().length >= n || `En az ${n} karakter girin`
export const cardNumber: Rule = (v) => /^\d{16}$/.test(v.replace(/\s/g, '')) || 'Kart numarası 16 hane olmalı'
export const cvv: Rule = (v) => /^\d{3}$/.test(v) || 'CVV 3 hane olmalı'
export const expiry: Rule = (v) => {
  const match = /^(0[1-9]|1[0-2])\/(\d{2})$/.exec(v)
  if (!match) return 'AA/YY biçiminde girin'
  const end = new Date(2000 + Number(match[2]), Number(match[1]))
  return end > new Date() || 'Kartın süresi dolmuş'
}
