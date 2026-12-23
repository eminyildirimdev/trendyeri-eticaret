import { addDoc, collection, deleteDoc, doc, getDocs, query, updateDoc, where } from 'firebase/firestore'
import type { Address, AddressInput } from '~/types'

export function useAddresses() {
  const auth = useAuthStore()
  const addresses = useState<Address[]>('addresses', () => [])
  const loading = ref(true)
  const failure = ref('')

  async function load(): Promise<void> {
    loading.value = true
    failure.value = ''
    try {
      await auth.ready
      if (!auth.user) return
      const snapshot = await getDocs(query(collection(useFirebase().db, 'addresses'), where('userId', '==', auth.user.uid)))
      addresses.value = snapshot.docs.map((d) => ({ ...(d.data() as Omit<Address, 'id'>), id: d.id }))
    }
    catch (error) {
      failure.value = errorMessage(error)
    }
    finally {
      loading.value = false
    }
  }

  async function save(input: AddressInput, id?: string): Promise<void> {
    if (!auth.user) return
    const { db } = useFirebase()
    const data = { ...input, userId: auth.user.uid }
    if (id) await updateDoc(doc(db, 'addresses', id), data)
    else await addDoc(collection(db, 'addresses'), data)
    await load()
  }

  async function remove(id: string): Promise<void> {
    await deleteDoc(doc(useFirebase().db, 'addresses', id))
    await load()
  }

  return { addresses, loading, failure, load, save, remove }
}
