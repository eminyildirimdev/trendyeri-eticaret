# Kaldırılanlar

## 2026-12-25 — Yükleme göstergesi, kupon, koleksiyon, satıcı sorusu, canlı destek

Neden: yeni özellikler eklenirken aşağıdaki satırlar değiştirildi. Yalnız eski halleri saklanır.

### README.md

```
| `/hesabim`, `…/siparislerim`, `…/siparislerim/:id`, `…/adreslerim`, `…/favorilerim`, `…/degerlendirmelerim` | hesabim/* | CSR | Kullanıcıya özel |
Pencereler: mini sepet, mobil menü, mobil filtre paneli, adres ekle/düzenle, giriş, hızlı bakış, bildirim (toast).
`/api` altında: `health`, `products` (filtre: `q, category, brand, store, campaign, ids, size, minPrice, maxPrice, rating, freeShipping`; `sort`; `page, limit`), `products/:id`, `products/:id/similar`, `recommendations`, `categories`, `categories/:slug`, `brands`, `brands/:slug`, `stores`, `stores/:slug`, `campaigns`, `campaigns/:slug`, `banners`, `shipping-options`, `search/suggestions` (`q`).
`users`, `carts`, `favorites`, `addresses`, `orders`, `reviews`. Kullanıcı yalnızca kendi verisine erişir; yorumlar herkese açık okunur.
- Trendyol'daki bazı alanlar yapılmadı: kuponlarım, satıcıya soru, canlı destek, koleksiyonlar, satıcı paneli.
```

### components/organisms/CheckoutSummary.vue

```
const { shippingCost, discount, total } = useCheckout()
      <div v-if="discount" class="discount"><dt>2000 TL üzeri indirim</dt><dd>-{{ formatPrice(discount) }}</dd></div>
```

### components/organisms/ProductBuyBox.vue

```
    <p>Satıcı: <NuxtLink :to="`/magaza/${product.storeSlug}`" class="link">{{ product.storeName }}</NuxtLink></p>
```

### composables/useCheckout.ts

```
import type { ShippingOption } from '~/types'
  const discount = computed(() => (cart.subtotal >= 2000 ? 100 : 0))
  return { state, update, reset, shippingCost, discount, total }
```

### nuxt.config.ts

```
const clientPages = ['/sepet', '/odeme/**', '/siparis-onay/**', '/hesabim', '/hesabim/**', '/giris', '/uyelik', '/sifremi-unuttum']
```

### pages/odeme/kart.vue

```
const { addresses, load } = useAddresses()
    <CheckoutSummary :action-label="busy ? 'İşleniyor…' : 'Siparişi Tamamla'" :disabled="busy" @action="pay" />
```

### server-api/db.ts

```
import type { Banner, Brand, Campaign, Category, Product, ShippingOption, Store } from '../types'
```
