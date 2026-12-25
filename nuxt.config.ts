const staticPages = ['/hakkimizda', '/sss', '/iletisim', '/gizlilik', '/iade-kosullari', '/kullanim-kosullari']
const serverPages = ['/', '/ara', '/kategori/**', '/urun/**', '/marka/**', '/magaza/**', '/kampanyalar', '/kampanyalar/**']
const clientPages = ['/sepet', '/odeme/**', '/siparis-onay/**', '/hesabim', '/hesabim/**', '/giris', '/uyelik', '/sifremi-unuttum', '/canli-destek']

const rules = <T>(paths: string[], rule: T) => Object.fromEntries(paths.map((path) => [path, rule]))

export default defineNuxtConfig({
  compatibilityDate: '2026-12-01',
  devtools: { enabled: false },
  modules: ['@pinia/nuxt'],
  css: ['~/assets/css/main.css'],
  components: [{ path: '~/components', pathPrefix: false }],
  imports: { dirs: ['stores'] },
  typescript: { strict: true },
  runtimeConfig: {
    public: {
      // .env ile ezilir (bkz. .env.example). Varsayılanlar yerel emülatör içindir, gizli değildir.
      apiBase: 'http://localhost:3001/api',
      firebaseApiKey: 'demo-api-key',
      firebaseAuthDomain: 'demo-trendyeri.firebaseapp.com',
      firebaseProjectId: 'demo-trendyeri',
      firebaseAppId: 'demo-app-id',
      firebaseUseEmulator: true,
    },
  },
  app: {
    head: {
      htmlAttrs: { lang: 'tr' },
      viewport: 'width=device-width, initial-scale=1',
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    },
    pageTransition: { name: 'page', mode: 'out-in' },
  },
  routeRules: {
    ...rules(serverPages, { ssr: true }),
    ...rules(staticPages, { prerender: true }),
    ...rules(clientPages, { ssr: false }),
  },
  nitro: { prerender: { crawlLinks: false, routes: ['/', ...staticPages] } },
})
