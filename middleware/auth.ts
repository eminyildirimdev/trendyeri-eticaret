export default defineNuxtRouteMiddleware(async (to) => {
  if (import.meta.server) return
  const auth = useAuthStore()
  await auth.ready
  if (!auth.isLoggedIn) return navigateTo({ path: '/giris', query: { redirect: to.fullPath } })
})
