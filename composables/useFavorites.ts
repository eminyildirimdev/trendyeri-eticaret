export function useFavorites() {
  const favorites = useFavoritesStore()
  const auth = useAuthStore()
  const ui = useUiStore()
  const toast = useToast()

  async function toggleFavorite(productId: string): Promise<void> {
    if (!auth.isLoggedIn) {
      ui.open('login')
      return
    }
    try {
      await favorites.toggle(productId)
      toast.success(favorites.has(productId) ? 'Favorilere eklendi' : 'Favorilerden çıkarıldı')
    }
    catch (error) {
      toast.error(errorMessage(error))
    }
  }

  return { isFavorite: favorites.has, toggleFavorite }
}
