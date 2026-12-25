// Test kullanıcısı, adres, örnek sipariş ve yorum oluşturur. Tekrar çalıştırmak zararsızdır.
import { readFileSync } from 'node:fs'
import { initializeApp } from 'firebase/app'
import { connectAuthEmulator, createUserWithEmailAndPassword, getAuth, signInWithEmailAndPassword } from 'firebase/auth'
import { connectFirestoreEmulator, doc, getDoc, getFirestore, setDoc, terminate } from 'firebase/firestore'

try { process.loadEnvFile('.env') }
catch { /* .env yoksa emülatör varsayılanları kullanılır */ }

const env = process.env
const emulator = env.NUXT_PUBLIC_FIREBASE_USE_EMULATOR !== 'false'
const EMAIL = 'test@trendyeri.example'
const PASSWORD = 'Test1234!'

const app = initializeApp({
  apiKey: env.NUXT_PUBLIC_FIREBASE_API_KEY ?? 'demo-api-key',
  authDomain: env.NUXT_PUBLIC_FIREBASE_AUTH_DOMAIN ?? 'demo-trendyeri.firebaseapp.com',
  projectId: env.NUXT_PUBLIC_FIREBASE_PROJECT_ID ?? 'demo-trendyeri',
})
const auth = getAuth(app)
const db = getFirestore(app)

if (emulator) {
  // Emülatörlerin açılmasını bekle (ilk seferde indirme sürebilir)
  const up = (port) => fetch(`http://127.0.0.1:${port}`).then(() => true, () => false)
  let ready = false
  for (let i = 0; i < 300 && !ready; i++) {
    ready = (await up(9099)) && (await up(8080))
    if (!ready) await new Promise((r) => setTimeout(r, 1000))
  }
  if (!ready) throw new Error('Firebase emülatörü bulunamadı. Önce: npm run emulators')
  connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true })
  connectFirestoreEmulator(db, '127.0.0.1', 8080)
}

const { user } = await createUserWithEmailAndPassword(auth, EMAIL, PASSWORD)
  .catch(() => signInWithEmailAndPassword(auth, EMAIL, PASSWORD))
const uid = user.uid

const products = JSON.parse(readFileSync('server-api/data/products.json', 'utf8'))
const item = (p) => ({ key: `${p.id}:`, productId: p.id, name: p.name, brandName: p.brandName, image: p.images[0], price: p.price, variant: null, quantity: 1, freeShipping: p.freeShipping })
const address = { id: `sample-${uid}`, userId: uid, title: 'Ev', fullName: 'Test Kullanıcı', phone: '5550000000', city: 'İstanbul', district: 'Kadıköy', line: 'Örnek Mahallesi, Deneme Sokak No: 1' }
const items = [item(products[0]), item(products[5])]
const subtotal = items.reduce((sum, i) => sum + i.price, 0)

await setDoc(doc(db, 'users', uid), { email: EMAIL, fullName: 'Test Kullanıcı', phone: '5550000000' })
const { id, ...addressData } = address
await setDoc(doc(db, 'addresses', id), addressData)
// Siparişler güvenlik kuralı gereği güncellenemez, yoksa oluşturulur
const orderRef = doc(db, 'orders', `sample-${uid}`)
const exists = await getDoc(orderRef).then((s) => s.exists(), () => false)
if (!exists) {
  await setDoc(orderRef, {
    userId: uid, createdAt: Date.now() - 6 * 86400000, status: 'delivered', items, address,
    shipping: { id: 'standard', name: 'Standart Teslimat', description: '2-4 iş günü içinde kapında', price: 49.99 },
    subtotal, shippingCost: 0, discount: 0, total: subtotal, cardLast4: '1111',
  })
}
await setDoc(doc(db, 'favorites', uid), { productIds: [products[1].id, products[2].id] })
await setDoc(doc(db, 'reviews', `${products[0].id}_${uid}`), {
  productId: products[0].id, productName: `${products[0].brandName} ${products[0].name}`, userId: uid,
  userName: 'Test Kullanıcı', rating: 5, comment: 'Kargo hızlıydı, ürün beklediğim gibi.', createdAt: Date.now() - 3 * 86400000,
})

await setDoc(doc(db, 'collections', `sample-${uid}`), {
  userId: uid, name: 'Beğendiklerim', productIds: [products[1].id], createdAt: Date.now() - 2 * 86400000,
})
// Sorular güncellenemez, yoksa oluşturulur
const questionRef = doc(db, 'questions', `sample-${uid}`)
if (!(await getDoc(questionRef).then((s) => s.exists(), () => false))) {
  await setDoc(questionRef, {
    userId: uid, productId: products[0].id, productName: `${products[0].brandName} ${products[0].name}`,
    storeName: products[0].storeName, text: 'Ürün ne zaman kargoya verilir?', createdAt: Date.now() - 86400000,
  })
}

console.log(`Hazır. Test kullanıcısı: ${EMAIL} / ${PASSWORD}`)
await terminate(db)
process.exit(0)
