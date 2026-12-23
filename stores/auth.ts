import {
  createUserWithEmailAndPassword, onAuthStateChanged, sendPasswordResetEmail,
  signInWithEmailAndPassword, signOut, type User as FirebaseUser,
} from 'firebase/auth'
import { doc, getDoc, setDoc } from 'firebase/firestore'
import type { User } from '~/types'

export const useAuthStore = defineStore('auth', () => {
  const user = ref<User | null>(null)
  const isLoggedIn = computed(() => user.value !== null)

  let started = false
  let markReady: () => void = () => {}
  /** İlk oturum kontrolü ve kullanıcı verileri yüklenince çözülür. */
  const ready = new Promise<void>((resolve) => { markReady = resolve })

  async function readProfile(account: FirebaseUser): Promise<User> {
    const snapshot = await getDoc(doc(useFirebase().db, 'users', account.uid))
    const data = snapshot.data() as Partial<User> | undefined
    return { uid: account.uid, email: account.email ?? '', fullName: data?.fullName ?? '', phone: data?.phone ?? '' }
  }

  function init(): void {
    if (started) return
    started = true
    const cart = useCartStore()
    const favorites = useFavoritesStore()
    onAuthStateChanged(useFirebase().auth, async (account) => {
      try {
        if (account) {
          user.value = await readProfile(account).catch(() => ({ uid: account.uid, email: account.email ?? '', fullName: '', phone: '' }))
          await Promise.all([cart.sync(account.uid), favorites.load(account.uid)])
        }
        else if (user.value) {
          user.value = null
          cart.reset()
          favorites.reset()
        }
      }
      catch (error) {
        useUiStore().toast('error', errorMessage(error))
      }
      finally {
        markReady()
      }
    })
  }

  async function login(email: string, password: string): Promise<void> {
    await signInWithEmailAndPassword(useFirebase().auth, email, password)
  }

  async function register(email: string, password: string, fullName: string, phone: string): Promise<void> {
    const { auth, db } = useFirebase()
    const { user: account } = await createUserWithEmailAndPassword(auth, email, password)
    await setDoc(doc(db, 'users', account.uid), { email, fullName, phone })
    user.value = { uid: account.uid, email, fullName, phone }
  }

  async function updateProfile(fullName: string, phone: string): Promise<void> {
    if (!user.value) return
    await setDoc(doc(useFirebase().db, 'users', user.value.uid), { email: user.value.email, fullName, phone })
    user.value = { ...user.value, fullName, phone }
  }

  const logout = (): Promise<void> => signOut(useFirebase().auth)
  const resetPassword = (email: string): Promise<void> => sendPasswordResetEmail(useFirebase().auth, email)

  return { user, isLoggedIn, ready, init, login, register, updateProfile, logout, resetPassword }
})
