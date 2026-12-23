/** Tek kaydı SSR ile çeker; kayıt yoksa 404 sayfasını gösterir. */
export async function useResource<T>(path: string, notFound: string): Promise<Ref<T>> {
  const api = useApi()
  const { data, error } = await useAsyncData(path, () => api<T>(path))
  if (error.value || !data.value) {
    const missing = error.value?.statusCode === 404
    throw createError({ statusCode: missing ? 404 : 503, message: missing ? notFound : 'Sunucuya ulaşılamadı', fatal: true })
  }
  return data as Ref<T>
}
