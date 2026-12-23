export function usePageSeo(title: MaybeRefOrGetter<string>, description: MaybeRefOrGetter<string>, image?: MaybeRefOrGetter<string | undefined>) {
  const full = () => `${toValue(title)} | trendyeri`
  useSeoMeta({
    title: full,
    description: () => toValue(description),
    ogTitle: full,
    ogDescription: () => toValue(description),
    ogType: 'website',
    ogImage: () => toValue(image),
  })
}
