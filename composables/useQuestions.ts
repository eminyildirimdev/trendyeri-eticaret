import { addDoc, collection, deleteDoc, doc, getDocs, query, where } from 'firebase/firestore'
import type { Product, Question } from '~/types'

export function useQuestions() {
  const auth = useAuthStore()

  async function mine(): Promise<Question[]> {
    await auth.ready
    if (!auth.user) return []
    const snapshot = await getDocs(query(collection(useFirebase().db, 'questions'), where('userId', '==', auth.user.uid)))
    return snapshot.docs
      .map((d) => ({ ...(d.data() as Omit<Question, 'id'>), id: d.id }))
      .sort((a, b) => b.createdAt - a.createdAt)
  }

  async function ask(product: Product, text: string): Promise<void> {
    if (!auth.user) return
    const question: Omit<Question, 'id'> = {
      userId: auth.user.uid,
      productId: product.id,
      productName: `${product.brandName} ${product.name}`,
      storeName: product.storeName,
      text,
      createdAt: Date.now(),
    }
    await addDoc(collection(useFirebase().db, 'questions'), question)
  }

  const remove = (id: string) => deleteDoc(doc(useFirebase().db, 'questions', id))

  return { mine, ask, remove }
}
