# Kısa Rapor

## Proje
Trendyol ön yüzünün Nuxt 3 ile eğitim amaçlı benzeri (**trendyeri**). Katalog verisi Express + JSON'dan, kullanıcı verisi Firebase Auth/Firestore'dan gelir.

## Karşılaşılan zorluklar
1. **Oturum ve eklenti sırası.** İstemci sayfalarında `auth` middleware'i oturumu beklerken, oturumu başlatan kod Firebase nesnesi sağlanmadan çalışıyordu; giriş sayfası boş kaldı. Başlatma, `firebase` eklentisine `dependsOn` ile bağlı ayrı bir eklentiye taşındı.
2. **Hidrasyon.** Sepet ve oturum bilgisi yalnızca tarayıcıda bulunduğu için SSR sayfalarında `app:suspense:resolve` sonrasında yükleniyor.
3. **Hata sayfası.** Sunucu, hata iletisini gizlediği için 404 sayfasında sunucu ve istemci metni farklı çıktı. Metin artık durum koduna göre üretiliyor.
4. **Statik üretim.** `nuxt generate` sırasında API'nin açık olması gerekiyor; `scripts/with-api.mjs` API'yi kendisi başlatıyor.
5. **Telif.** Hedef sitenin görselleri kullanılamadığı için örnek fotoğraflar DummyJSON'dan alındı, adlar Türkçeleştirildi.

## Yapay zekanın katkısı
Kod, veri üreticisi ve belgeler Claude Code (yapay zeka kodlama ajanı) ile üretildi. Tip denetimi, mimari denetim betiği, derleme ve tarayıcıda uçtan uca akışlar (giriş → ürün → sepet → adres → kargo → ödeme → sipariş) ile doğrulandı.

## Yetersiz kaldığı noktalar
- İlk yazımdaki eklenti sırası hatası ancak tarayıcıda çalıştırınca ortaya çıktı; tip denetimi ve derleme yakalamadı.
- Marka adı ürün adında tekrar etti ("Vivo Vivo X21"); görsel kontrolde fark edildi.
- Gerçek Firebase projesi kurulumu, demo videosu ve sözlü savunma öğrenciye aittir.
