import { collection, deleteDoc, doc, getDocs, query, setDoc, where } from 'firebase/firestore'
import type { Review } from '~/types'

export function useReviews() {
  const auth = useAuthStore()

  async function fetchWhere(field: 'productId' | 'userId', value: string): Promise<Review[]> {
    const snapshot = await getDocs(query(collection(useFirebase().db, 'reviews'), where(field, '==', value)))
    return snapshot.docs
      .map((d) => ({ ...(d.data() as Omit<Review, 'id'>), id: d.id }))
      .sort((a, b) => b.createdAt - a.createdAt)
  }

  const forProduct = (productId: string) => fetchWhere('productId', productId)

  async function mine(): Promise<Review[]> {
    await auth.ready
    return auth.user ? fetchWhere('userId', auth.user.uid) : []
  }

  /** Her kullanıcı ürün başına tek yorum yapar; tekrar gönderirse güncellenir. */
  async function save(productId: string, productName: string, rating: number, comment: string): Promise<void> {
    if (!auth.user) return
    const review: Omit<Review, 'id'> = {
      productId,
      productName,
      userId: auth.user.uid,
      userName: auth.user.fullName || 'Kullanıcı',
      rating,
      comment,
      createdAt: Date.now(),
    }
    await setDoc(doc(useFirebase().db, 'reviews', `${productId}_${auth.user.uid}`), review)
  }

  const remove = (id: string) => deleteDoc(doc(useFirebase().db, 'reviews', id))

  return { forProduct, mine, save, remove }
}
