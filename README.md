# trendyeri — Trendyol ön yüz klonu

Web Programlama dönem projesi. Eğitim amaçlıdır; yayımlanmaz, gerçek satış/ödeme/kargo yapılmaz.

## Hedef site ve seçim gerekçesi

**Trendyol (trendyol.com).** Türkiye'de yaygın bir pazaryeridir; kategori, marka, satıcı (mağaza), kampanya, filtreli listeleme, varyantlı ürün detayı, çok adımlı ödeme ve hesap alanı gibi gereksinimdeki bütün akışları içerir.

Telif kuralı gereği Trendyol'un logosu, ürün fotoğrafları ve metinleri kullanılmadı; yalnızca yerleşim, renk ve davranış örnek alındı. Ürün fotoğrafları geliştirme/demo amaçlı sahte veri servisi [DummyJSON](https://dummyjson.com)'dan bir kez indirildi (`scripts/generate-data.mjs`). Fiyat, puan, stok ve satıcılar üretilmiş örnek veridir.

## Kurulum ve çalıştırma

Gerekenler: **Node.js 20.12+**, Firebase emülatörü için **Java 21+**. İlk çalıştırmada `firebase-tools` indirileceği için internet gerekir.

```bash
npm install
npm run start:all     # API + Firebase emülatörü + test verisi + Nuxt
```

- Site: http://localhost:3000
- API: http://localhost:3001/api/health
- Emülatör arayüzü: http://localhost:4000
- Test kullanıcısı: `scripts/seed-firebase.mjs` dosyasının başındaki `EMAIL` / `PASSWORD`

Emülatör kapatılınca kullanıcı verisi silinir; `start:all` test verisini yeniden yükler.

| Komut | İş |
|---|---|
| `npm run api` | Yalnızca Express API |
| `npm run emulators` | Yalnızca Firebase emülatörü |
| `npm run seed` | Test kullanıcısı, adres, sipariş, favori, yorum |
| `npm run dev` | Yalnızca Nuxt |
| `npm run build` / `npm run generate` | Üretim derlemesi / statik HTML (`generate` API'yi kendisi açar) |
| `npm run typecheck` | Strict TypeScript denetimi |
| `npm run check` | Sayısal gereksinimler, katman yönü, `any` denetimi |

### Gerçek Firebase projesi ile

1. Firebase konsolunda proje açın, Authentication (e-posta/şifre) ve Firestore'u etkinleştirin.
2. `.env.example` dosyasını `.env` olarak kopyalayın, `NUXT_PUBLIC_FIREBASE_USE_EMULATOR=false` yapıp web uygulaması değerlerini girin.
3. `firebase/firestore.rules` içeriğini konsolda Rules bölümüne yapıştırın.
4. `npm run seed` ile test verisini yükleyin.

## Klasör yapısı

```
components/atoms|molecules|organisms   Atomic Design bileşenleri
layouts/        default, auth, checkout, account (template katmanı)
pages/          dosya tabanlı rotalar
stores/         auth, cart, favorites, catalog, ui
composables/    mantık (veri, form, sepet, adres, sipariş, yorum…)
middleware/     auth, guest, cart-not-empty
plugins/        firebase.client, session.client
server-api/     Express + data/*.json
types/          merkezi TypeScript tipleri
firebase/       güvenlik kuralları
scripts/        veri üretimi, seed, denetim
```

## Sayfalar ve render modları

| Sayfa | Dosya | Mod | Gerekçe |
|---|---|---|---|
| `/` | index | SSR (+ generate'te ön üretim) | SEO, sık değişen içerik |
| `/ara` | ara | SSR | Sorguya göre sonuç, SEO |
| `/kategori/:slug` | kategori/[slug] | SSR | SEO |
| `/urun/:id` | urun/[id] | SSR | SEO, paylaşım etiketleri |
| `/marka/:slug` | marka/[slug] | SSR | SEO |
| `/magaza/:slug` | magaza/[slug] | SSR | SEO |
| `/kampanyalar` | kampanyalar/index | SSR | Sık değişir |
| `/kampanyalar/:slug` | kampanyalar/[slug] | SSR | Sık değişir |
| `/hakkimizda` | hakkimizda | SSG | Nadiren değişir |
| `/sss` | sss | SSG | Nadiren değişir |
| `/iletisim` | iletisim | SSG | Nadiren değişir |
| `/gizlilik` | gizlilik | SSG | Nadiren değişir |
| `/iade-kosullari` | iade-kosullari | SSG | Nadiren değişir |
| `/kullanim-kosullari` | kullanim-kosullari | SSG | Nadiren değişir |
| `/sepet` | sepet | CSR | Kullanıcıya özel |
| `/odeme/adres`, `/odeme/kargo`, `/odeme/kart` | odeme/* | CSR | Giriş ve sepet gerekir |
| `/siparis-onay/:id` | siparis-onay/[id] | CSR | Kullanıcıya özel |
| `/giris`, `/uyelik`, `/sifremi-unuttum` | giris, uyelik, sifremi-unuttum | CSR | Oturum durumu tarayıcıda; SEO önceliği yok |
| `/canli-destek` | canli-destek | CSR | Yalnızca tarayıcıda çalışan sohbet |
| `/hesabim` (üst rota) | hesabim | CSR | İç içe rota |
| `/hesabim`, `…/siparislerim`, `…/siparislerim/:id`, `…/adreslerim`, `…/favorilerim`, `…/degerlendirmelerim`, `…/koleksiyonlarim`, `…/kuponlarim`, `…/sorularim` | hesabim/* | CSR | Kullanıcıya özel |
| diğer adresler | [...slug] → error.vue | SSR | 404 ve genel hata |

Pencereler: mini sepet, mobil menü, mobil filtre paneli, adres ekle/düzenle, giriş, hızlı bakış, satıcıya sor, bildirim (toast).

## Express uçları

`/api` altında: `health`, `products` (filtre: `q, category, brand, store, campaign, ids, size, minPrice, maxPrice, rating, freeShipping`; `sort`; `page, limit`), `products/:id`, `products/:id/similar`, `recommendations`, `categories`, `categories/:slug`, `brands`, `brands/:slug`, `stores`, `stores/:slug`, `campaigns`, `campaigns/:slug`, `banners`, `shipping-options`, `coupons`, `search/suggestions` (`q`).

Yanıt biçimi: `{ success: true, data }` veya `{ success: false, error: { code, message } }`.

## Firestore koleksiyonları

`users`, `carts`, `favorites`, `addresses`, `orders`, `reviews`, `collections`, `questions`. Kullanıcı yalnızca kendi verisine erişir; yorumlar herkese açık okunur.

## Bilinen eksikler

- Gerçek bir Firebase projesine bağlanıp denenmedi; testler yerel emülatörle yapıldı.
- Google ile giriş yok (isteğe bağlıydı).
- Satıcı paneli yapılmadı; satıcı soruları bu yüzden yanıtsız kalır.
- Canlı destek gerçek bir temsilciye bağlanmaz, hazır yanıt veren bir benzetimdir.
- Kuponlar herkese aynıdır ve kullanınca tükenmez.
- Sipariş durumu sunucu olmadığı için değişmez; yeni siparişler "Hazırlanıyor" kalır.
- Toplam ve indirim istemcide hesaplanır (ödeme simülasyonu).
- Ürünlerde renk varyantı yok; yalnızca beden, numara, kapasite.
- Ürünlerin JSON puanı ile kullanıcı yorumları birbirinden bağımsızdır.
- Birim testi yazılmadı.
