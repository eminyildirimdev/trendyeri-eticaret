export default defineNuxtRouteMiddleware(async () => {
  if (import.meta.server) return
  await useAuthStore().ready
  if (useCartStore().isEmpty) return navigateTo('/sepet')
})
