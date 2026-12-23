const price = new Intl.NumberFormat('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
// Sunucu ve tarayıcı aynı çıktıyı versin diye saat dilimi sabit
const date = new Intl.DateTimeFormat('tr-TR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Istanbul' })

export const formatPrice = (value: number): string => `${price.format(value)} TL`
export const formatDate = (value: number): string => date.format(value)
