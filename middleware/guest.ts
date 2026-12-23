export default defineNuxtRouteMiddleware(async () => {
  if (import.meta.server) return
  const auth = useAuthStore()
  await auth.ready
  if (auth.isLoggedIn) return navigateTo('/hesabim')
})
