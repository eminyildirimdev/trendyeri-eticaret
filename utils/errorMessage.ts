const messages: Record<string, string> = {
  'auth/invalid-credential': 'E-posta veya şifre hatalı',
  'auth/user-not-found': 'Bu e-posta ile kayıtlı kullanıcı yok',
  'auth/wrong-password': 'E-posta veya şifre hatalı',
  'auth/email-already-in-use': 'Bu e-posta zaten kayıtlı',
  'auth/too-many-requests': 'Çok fazla deneme yapıldı, biraz bekleyin',
  'auth/network-request-failed': 'Firebase’e ulaşılamadı. Emülatör çalışıyor mu? (npm run emulators)',
  'permission-denied': 'Bu işlem için yetkiniz yok',
  'unavailable': 'Veritabanına ulaşılamadı. Emülatör çalışıyor mu?',
}

export function errorMessage(error: unknown): string {
  const code = typeof error === 'object' && error !== null && 'code' in error ? String(error.code) : ''
  return messages[code] ?? 'Bir şeyler ters gitti, lütfen tekrar deneyin'
}
