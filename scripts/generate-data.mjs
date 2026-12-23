// Örnek katalog verisini üretir ve ürün fotoğraflarını indirir.
// Kaynak: https://dummyjson.com (geliştirme/demo amaçlı sahte veri servisi). Hedef siteden hiçbir şey çekilmez.
import { mkdir, writeFile, access } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'

const root = new URL('../', import.meta.url)
const dataDir = new URL('server-api/data/', root)
const imageDir = new URL('public/img/products/', root)

const categories = [
  ['kadin-giyim', 'Kadın Giyim', ['womens-dresses', 'tops']],
  ['erkek-giyim', 'Erkek Giyim', ['mens-shirts']],
  ['ayakkabi', 'Ayakkabı', ['mens-shoes', 'womens-shoes']],
  ['canta', 'Çanta', ['womens-bags']],
  ['saat-aksesuar', 'Saat & Aksesuar', ['mens-watches', 'womens-watches', 'sunglasses', 'womens-jewellery']],
  ['kozmetik', 'Kozmetik', ['beauty', 'fragrances', 'skin-care']],
  ['telefon', 'Cep Telefonu', ['smartphones']],
  ['bilgisayar-tablet', 'Bilgisayar & Tablet', ['laptops', 'tablets']],
  ['elektronik', 'Elektronik Aksesuar', ['mobile-accessories']],
  ['ev-yasam', 'Ev & Yaşam', ['home-decoration', 'furniture']],
  ['mutfak', 'Mutfak', ['kitchen-accessories']],
  ['spor-outdoor', 'Spor & Outdoor', ['sports-accessories']],
]

const titles = {
  1: 'Uzatıcı Etkili Maskara', 2: 'Aynalı Far Paleti', 3: 'Toz Pudra', 4: 'Kırmızı Ruj', 5: 'Kırmızı Oje',
  6: 'CK One Unisex Parfüm', 7: 'Coco Noir Kadın Parfüm', 8: "J'adore Kadın Parfüm", 9: 'Dolce Shine Kadın Parfüm', 10: 'Bloom Kadın Parfüm',
  11: 'Çift Kişilik Karyola', 12: 'Üçlü Koltuk', 13: 'Kiraz Ağacı Komodin', 14: 'Toplantı Sandalyesi', 15: 'Aynalı Ahşap Lavabo Dolabı',
  43: 'Dekoratif Salıncak', 44: 'Soy Ağacı Fotoğraf Çerçevesi', 45: 'Dekoratif Yapay Bitki', 46: 'Seramik Saksı', 47: 'Masa Lambası',
  48: 'Bambu Spatula', 49: 'Siyah Alüminyum Bardak', 50: 'Siyah Çırpıcı', 51: 'Kutulu Blender', 52: 'Karbon Çelik Wok Tava',
  53: 'Kesme Tahtası', 54: 'Narenciye Sıkacağı', 55: 'Yumurta Dilimleyici', 56: 'Elektrikli Ocak', 57: 'İnce Telli Süzgeç',
  58: 'Yemek Çatalı', 59: 'Su Bardağı', 60: 'Siyah Rende', 61: 'El Blenderi', 62: 'Buz Kalıbı', 63: 'Mutfak Eleği', 64: 'Şef Bıçağı',
  65: 'Beslenme Kabı', 66: 'Mikrodalga Fırın', 67: 'Kupa Askılığı', 68: 'Yapışmaz Tava', 69: 'Porselen Tabak', 70: 'Kırmızı Maşa',
  71: 'Cam Kapaklı Çelik Tencere', 72: 'Delikli Spatula', 73: 'Baharatlık Seti', 74: 'Yemek Kaşığı', 75: 'Servis Tepsisi',
  76: 'Ahşap Merdane', 77: 'Sarı Soyacak',
  78: 'MacBook Pro 14 inç Uzay Grisi', 79: 'Zenbook Pro Çift Ekranlı Laptop', 80: 'Matebook X Pro Laptop', 81: 'Yoga 920 Laptop', 82: 'XPS 13 9300 Laptop',
  83: 'Mavi Siyah Kareli Gömlek', 84: 'Baskılı Erkek Tişört', 85: 'Ekose Erkek Gömlek', 86: 'Kısa Kollu Erkek Gömlek', 87: 'Kareli Erkek Gömlek',
  88: 'Air Jordan 1 Kırmızı Siyah Sneaker', 89: 'Beyzbol Kramponu', 90: 'Future Rider Spor Ayakkabı', 91: 'Kırık Beyaz Kırmızı Sneaker', 92: 'Kırık Beyaz Spor Ayakkabı',
  93: 'Kahverengi Deri Kordonlu Saat', 94: 'Master Collection Erkek Saat', 95: 'Cellini Date Siyah Kadranlı Saat', 96: 'Cellini Moonphase Erkek Saat', 97: 'Datejust Erkek Saat', 98: 'Submariner Erkek Saat',
  99: 'Echo Plus Akıllı Hoparlör', 100: 'AirPods Kablosuz Kulaklık', 101: 'AirPods Max Gümüş Kulaklık', 102: 'AirPower Kablosuz Şarj Cihazı', 103: 'HomePod Mini Akıllı Hoparlör',
  104: 'iPhone Şarj Cihazı', 105: 'MagSafe Taşınabilir Batarya', 106: 'Watch Series 4 Akıllı Saat', 107: 'Beats Flex Kablosuz Kulaklık', 108: 'iPhone 12 MagSafe Silikon Kılıf',
  109: 'Monopod Tripod', 110: 'Halka Işıklı Telefon Tutucu', 111: 'Selfie Çubuğu', 112: 'Stüdyo Kamera Ayağı',
  118: 'Sıvı El Sabunu', 119: 'Shea Yağlı Duş Jeli', 120: 'Erkek Yüz ve Vücut Losyonu',
  121: 'iPhone 5s', 122: 'iPhone 6', 123: 'iPhone 13 Pro', 124: 'iPhone X', 125: 'A57 Akıllı Telefon', 126: 'F19 Pro Plus Akıllı Telefon', 127: 'K1 Akıllı Telefon', 128: 'C35 Akıllı Telefon', 129: 'X Akıllı Telefon', 130: 'XT Akıllı Telefon',
  131: 'Galaxy S7', 132: 'Galaxy S8', 133: 'Galaxy S10', 134: 'S1 Akıllı Telefon', 135: 'V9 Akıllı Telefon', 136: 'X21 Akıllı Telefon',
  137: 'Amerikan Futbolu Topu', 138: 'Beyzbol Topu', 139: 'Beyzbol Eldiveni', 140: 'Basketbol Topu', 141: 'Basketbol Potası', 142: 'Kriket Topu', 143: 'Kriket Sopası',
  144: 'Kriket Kaskı', 145: 'Kriket Kalesi', 146: 'Badminton Topu', 147: 'Futbol Topu', 148: 'Golf Topu', 149: 'Demir Golf Sopası', 150: 'Metal Beyzbol Sopası',
  151: 'Tenis Topu', 152: 'Tenis Raketi', 153: 'Voleybol Topu',
  154: 'Siyah Güneş Gözlüğü', 155: 'Klasik Güneş Gözlüğü', 156: 'Yeşil Siyah Gözlük', 157: 'Parti Gözlüğü', 158: 'Güneş Gözlüğü',
  159: 'iPad Mini 2021', 160: 'Galaxy Tab S8 Plus', 161: 'Galaxy Tab Beyaz',
  162: 'Mavi Elbise', 163: 'Yazlık Kız Elbisesi', 164: 'Gri Elbise', 165: 'Kısa Elbise', 166: 'Ekose Elbise',
  172: 'Mavi Kadın El Çantası', 173: 'Deri Kadın Çantası', 174: 'Kadın Omuz Çantası', 175: 'Beyaz Suni Deri Sırt Çantası', 176: 'Siyah Kadın El Çantası',
  177: 'Siyah Abiye Elbise', 178: 'Deri Korseli Etek Takım', 179: 'Korseli Siyah Etek Takım', 180: 'Puantiyeli Elbise', 181: 'Kırmızı Siyah Takım',
  182: 'Yeşil Kristal Küpe', 183: 'Yeşil Oval Küpe', 184: 'Tropik Desenli Küpe',
  185: 'Siyah Kahverengi Terlik', 186: 'Topuklu Ayakkabı', 187: 'Altın Rengi Kadın Ayakkabı', 188: 'Günlük Kadın Ayakkabı', 189: 'Kırmızı Kadın Ayakkabı',
  190: 'Ingenieur Otomatik Çelik Saat', 191: 'Cellini Moonphase Kadın Saat', 192: 'Datejust Kadın Saat', 193: 'Altın Rengi Kadın Saat', 194: 'Kadın Kol Saati',
}

const fallbackBrands = {
  'kadin-giyim': ['Modaline', 'Lavin Studio'], 'erkek-giyim': ['Modaline', 'Kuzey Erkek'], 'ayakkabi': ['Adımly'], 'canta': ['Lavin Studio'],
  'saat-aksesuar': ['Zamansız'], 'kozmetik': ['Işıltı'], 'telefon': ['Vivo'], 'bilgisayar-tablet': ['Teknova'], 'elektronik': ['Teknova'],
  'ev-yasam': ['Yuvam'], 'mutfak': ['Mutfakça', 'Yuvam'], 'spor-outdoor': ['Sporium'],
}

const stores = [
  ['moda-deposu', 'Moda Deposu', 9.2, 'İstanbul'], ['teknoloji-pazari', 'Teknoloji Pazarı', 9.6, 'Ankara'],
  ['ev-dunyasi', 'Ev Dünyası', 8.9, 'İzmir'], ['guzellik-kosesi', 'Güzellik Köşesi', 9.4, 'Bursa'],
  ['spor-noktasi', 'Spor Noktası', 9.0, 'Antalya'], ['saatci-usta', 'Saatçi Usta', 9.7, 'Konya'],
]
const storeByCategory = {
  'kadin-giyim': 0, 'erkek-giyim': 0, 'ayakkabi': 0, 'canta': 0, 'saat-aksesuar': 5, 'kozmetik': 3, 'telefon': 1,
  'bilgisayar-tablet': 1, 'elektronik': 1, 'ev-yasam': 2, 'mutfak': 2, 'spor-outdoor': 4,
}

const campaigns = [
  ['sezon-indirimi', 'Sezon İndirimi', 'Giyimde büyük fırsat', 40, '#f27a1a', ['kadin-giyim', 'erkek-giyim']],
  ['teknoloji-gunleri', 'Teknoloji Günleri', 'Telefon ve bilgisayarda indirim', 20, '#2d3e8f', ['telefon', 'bilgisayar-tablet', 'elektronik']],
  ['evini-yenile', 'Evini Yenile', 'Ev ve mutfak ürünleri', 30, '#0f8a6d', ['ev-yasam', 'mutfak']],
  ['guzellik-haftasi', 'Güzellik Haftası', 'Kozmetikte sepette indirim', 25, '#c2185b', ['kozmetik']],
  ['adim-adim', 'Adım Adım Fırsat', 'Ayakkabı ve çantada', 35, '#6d4c41', ['ayakkabi', 'canta']],
  ['spor-zamani', 'Spor Zamanı', 'Sahaya hazır ol', 15, '#1565c0', ['spor-outdoor']],
]

const slugify = (text) => text.toLocaleLowerCase('tr').replace(/ç/g, 'c').replace(/ğ/g, 'g').replace(/ı/g, 'i').replace(/ö/g, 'o').replace(/ş/g, 's').replace(/ü/g, 'u').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
// Her çalıştırmada aynı veriyi üretmek için sabit sözde rastgele sayı
const rand = (seed) => { const x = Math.sin(seed * 9301 + 49297) * 233280; return x - Math.floor(x) }
const exists = (url) => access(url).then(() => true, () => false)

const source = await (await fetch('https://dummyjson.com/products?limit=0&select=category,price,images,brand')).json()
await mkdir(dataDir, { recursive: true })
await mkdir(imageDir, { recursive: true })

const products = []
const brandMap = new Map()
for (const item of source.products) {
  const category = categories.find(([, , keys]) => keys.includes(item.category))
  if (!category || !titles[item.id]) continue
  const [categorySlug, categoryName] = category
  const options = fallbackBrands[categorySlug]
  const brandName = item.brand && !['Fashion Trends', 'Fashion Co.', 'Fashion Timepieces', 'Fashion Gold', 'Fashionista', 'Fashion Shades', 'Fashion Fun'].includes(item.brand)
    ? item.brand
    : options[item.id % options.length]
  const brandSlug = slugify(brandName)
  brandMap.set(brandSlug, brandName)

  const images = []
  for (const [index, url] of item.images.slice(0, 3).entries()) {
    const file = `${item.id}-${index + 1}.webp`
    const target = new URL(file, imageDir)
    if (!(await exists(target))) {
      const response = await fetch(url)
      if (!response.ok) throw new Error(`Görsel indirilemedi: ${url} (${response.status})`)
      await writeFile(target, Buffer.from(await response.arrayBuffer()))
    }
    images.push(`/img/products/${file}`)
  }

  const price = Math.round(item.price * 32) - 0.01
  const discounted = rand(item.id) > 0.45
  const store = stores[storeByCategory[categorySlug]]
  const sizes = categorySlug === 'ayakkabi' ? ['37', '38', '39', '40', '41', '42', '43']
    : ['kadin-giyim', 'erkek-giyim'].includes(categorySlug) ? ['S', 'M', 'L', 'XL']
      : ['telefon', 'bilgisayar-tablet'].includes(categorySlug) ? ['128 GB', '256 GB', '512 GB'] : null

  products.push({
    id: String(item.id),
    name: titles[item.id],
    brandSlug,
    brandName,
    categorySlug,
    categoryName,
    storeSlug: store[0],
    storeName: store[1],
    price,
    oldPrice: discounted ? Math.round(price * (1.15 + rand(item.id + 1) * 0.35)) - 0.01 : null,
    rating: Math.round((3.4 + rand(item.id + 2) * 1.6) * 10) / 10,
    reviewCount: Math.floor(rand(item.id + 3) * 2400) + 5,
    freeShipping: price >= 300,
    stock: Math.floor(rand(item.id + 4) * 40) + 3,
    images,
    description: `${brandName} ${titles[item.id]}, ${categoryName} kategorisinde günlük kullanım için tasarlanmıştır. Orijinal ambalajında gönderilir ve 15 gün içinde ücretsiz iade edilebilir.`,
    variant: sizes && { name: categorySlug.includes('giyim') ? 'Beden' : categorySlug === 'ayakkabi' ? 'Numara' : 'Kapasite', options: sizes.map((value, i) => ({ value, inStock: rand(item.id * 7 + i) > 0.15 })) },
    createdAt: new Date(Date.UTC(2026, 0, 1) + Math.floor(rand(item.id + 5) * 340) * 86400000).toISOString(),
    campaignSlugs: campaigns.filter((c) => c[5].includes(categorySlug) && discounted).map((c) => c[0]),
  })
}

const save = (name, value) => writeFile(new URL(name, dataDir), JSON.stringify(value, null, 2) + '\n')
const firstImage = (slug) => products.find((p) => p.categorySlug === slug).images[0]

await save('products.json', products)
await save('categories.json', categories.map(([slug, name], i) => ({ id: String(i + 1), slug, name, image: firstImage(slug), productCount: products.filter((p) => p.categorySlug === slug).length })))
await save('brands.json', [...brandMap].sort((a, b) => a[1].localeCompare(b[1], 'tr')).map(([slug, name], i) => ({ id: String(i + 1), slug, name })))
await save('stores.json', stores.map(([slug, name, rating, city], i) => ({ id: String(i + 1), slug, name, rating, city })))
await save('campaigns.json', campaigns.map(([slug, title, subtitle, discount, color, cats], i) => ({ id: String(i + 1), slug, title, subtitle, discount, color, image: firstImage(cats[0]) })))
await save('banners.json', campaigns.slice(0, 4).map(([slug, title, subtitle, , color, cats], i) => ({ id: String(i + 1), title, subtitle, color, image: firstImage(cats[0]), link: `/kampanyalar/${slug}` })))
await save('shipping.json', [
  { id: 'standard', name: 'Standart Teslimat', description: '2-4 iş günü içinde kapında', price: 49.99 },
  { id: 'fast', name: 'Hızlı Teslimat', description: 'Yarın kapında', price: 79.99 },
  { id: 'point', name: 'Teslimat Noktası', description: 'Seçtiğin noktadan teslim al', price: 29.99 },
])
console.log(`${products.length} ürün, ${categories.length} kategori, ${brandMap.size} marka → ${fileURLToPath(dataDir)}`)
