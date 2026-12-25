import { addDoc, collection, deleteDoc, doc, getDocs, query, updateDoc, where } from 'firebase/firestore'
import type { ProductCollection } from '~/types'

export function useCollections() {
  const auth = useAuthStore()

  async function mine(): Promise<ProductCollection[]> {
    await auth.ready
    if (!auth.user) return []
    const snapshot = await getDocs(query(collection(useFirebase().db, 'collections'), where('userId', '==', auth.user.uid)))
    return snapshot.docs
      .map((d) => ({ ...(d.data() as Omit<ProductCollection, 'id'>), id: d.id }))
      .sort((a, b) => b.createdAt - a.createdAt)
  }

  async function create(name: string): Promise<void> {
    if (!auth.user) return
    await addDoc(collection(useFirebase().db, 'collections'), { userId: auth.user.uid, name, productIds: [], createdAt: Date.now() })
  }

  const setProducts = (id: string, productIds: string[]) => updateDoc(doc(useFirebase().db, 'collections', id), { productIds })
  const remove = (id: string) => deleteDoc(doc(useFirebase().db, 'collections', id))

  return { mine, create, setProducts, remove }
}
