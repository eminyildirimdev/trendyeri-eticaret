export function useAuth() {
  const store = useAuthStore()
  const route = useRoute()
  const toast = useToast()

  const redirectTarget = computed(() => {
    const target = route.query.redirect
    // Yalnızca site içi yollara yönlendir
    return typeof target === 'string' && target.startsWith('/') && !target.startsWith('//') ? target : '/'
  })

  async function logout(): Promise<void> {
    await store.logout()
    toast.info('Çıkış yapıldı')
    await navigateTo('/')
  }

  return { user: computed(() => store.user), isLoggedIn: computed(() => store.isLoggedIn), redirectTarget, logout }
}
