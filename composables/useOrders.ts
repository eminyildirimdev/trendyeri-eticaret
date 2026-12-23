import { addDoc, collection, doc, getDoc, getDocs, query, where } from 'firebase/firestore'
import type { Order } from '~/types'

export function useOrders() {
  const auth = useAuthStore()

  async function list(): Promise<Order[]> {
    await auth.ready
    if (!auth.user) return []
    const snapshot = await getDocs(query(collection(useFirebase().db, 'orders'), where('userId', '==', auth.user.uid)))
    return snapshot.docs
      .map((d) => ({ ...(d.data() as Omit<Order, 'id'>), id: d.id }))
      .sort((a, b) => b.createdAt - a.createdAt)
  }

  async function find(id: string): Promise<Order | null> {
    await auth.ready
    const snapshot = await getDoc(doc(useFirebase().db, 'orders', id))
    return snapshot.exists() ? { ...(snapshot.data() as Omit<Order, 'id'>), id: snapshot.id } : null
  }

  async function create(order: Omit<Order, 'id'>): Promise<string> {
    const reference = await addDoc(collection(useFirebase().db, 'orders'), order)
    return reference.id
  }

  return { list, find, create }
}
