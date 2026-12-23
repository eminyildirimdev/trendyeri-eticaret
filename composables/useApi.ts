import type { ApiResponse } from '~/types'

/** Express yanıt zarfını açıp yalnızca veriyi döndüren istemci. */
export function useApi() {
  const baseURL = useRuntimeConfig().public.apiBase
  return async <T>(path: string, query?: object): Promise<T> => {
    const response = await $fetch<ApiResponse<T>>(path, { baseURL, query: query as Record<string, string> })
    return response.data
  }
}
