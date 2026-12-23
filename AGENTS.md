# Yapay zeka ajanı kuralları

## Teknoloji yığını
Nuxt 3, Vue 3 (`<script setup lang="ts">`), TypeScript strict, Pinia (setup store), Express 5 + yerel JSON, Firebase Auth + Firestore.

## Atomic Design
- `components/atoms`: tek sorumlu; başka bileşene, store'a, API'ye bağımlı değil.
- `components/molecules`: atomları birleştirir; yalnızca prop/emit; store ve API yok; organism içe aktaramaz.
- `components/organisms`: bağımsız bölüm; composable ve store kullanabilir.
- `layouts`: yalnızca yerleşim ve slot.
- `pages`: veriyi çeker (`useAsyncData`) ve organism'leri birleştirir.

## İsimlendirme
- Bileşenler PascalCase; temel atomlar `Base` önekli.
- Composable `useX`, store `useXStore`, rota adresleri Türkçe ve kebab-case.
- Kod İngilizce; arayüz metinleri ve yorumlar Türkçe.

## TypeScript
- `any` yasak. Ortak tipler `types/` içinde; API yanıtı `ApiResponse<T>`.
- Prop ve emit'ler tipli tanımlanır.

## Yapılmaması gerekenler
- Options API kullanma.
- Hedef sitenin logosunu, görsellerini, metinlerini kopyalama; sitesine otomatik istek atma.
- Gizli anahtarı repoya veya ajana verme; `.env` commit edilmez.
- `json-server` gibi hazır API aracı kullanma.
- Sunucu çıktısını istemci durumuna bağlama (hidrasyon uyuşmazlığı).
- Kullanılmamış paket veya var olmayan API ekleme.

## Doğrulama (commit öncesi)
```bash
npm run typecheck
npm run check
npm run build
npm run generate
```
Arayüz değişikliğinde tarayıcıda akışı dene ve konsolu kontrol et.
