// Firebase hazır olduktan sonra misafir sepetini ve oturumu yükler.
export default defineNuxtPlugin({
  name: 'session',
  dependsOn: ['firebase'],
  setup(nuxtApp) {
    const start = () => {
      useCartStore().restore()
      useAuthStore().init()
    }
    // Sunucuda üretilmiş sayfada kullanıcı verisi hidrasyondan sonra yüklenir; aksi halde HTML uyuşmaz.
    if (nuxtApp.payload.serverRendered) nuxtApp.hook('app:suspense:resolve', () => { start() })
    // İstemci sayfalarında middleware oturumu beklediği için hemen başlatılır
    else start()
  },
})
