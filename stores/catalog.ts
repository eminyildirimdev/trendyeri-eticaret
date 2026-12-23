import type { Brand, Category } from '~/types'

export const useCatalogStore = defineStore('catalog', () => {
  const categories = ref<Category[]>([])
  const brands = ref<Brand[]>([])

  async function load(): Promise<boolean> {
    if (categories.value.length) return true
    const api = useApi()
    const [categoryList, brandList] = await Promise.all([api<Category[]>('/categories'), api<Brand[]>('/brands')])
    categories.value = categoryList
    brands.value = brandList
    return true
  }

  return { categories, brands, load }
})
