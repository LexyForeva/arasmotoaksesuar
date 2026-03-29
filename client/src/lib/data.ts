/*
 * ARAS MOTO AKSESUAR - Ürün ve Kategori Verileri
 * Satın Al butonları Shopier/Trendyol gibi dış platformlara yönlendirir
 */

export interface Product {
  id: number;
  name: string;
  price: string;
  oldPrice?: string;
  image: string;
  category: string;
  badge?: 'yeni' | 'popüler' | 'indirim' | 'fırsat';
  shopierUrl?: string;
  trendyolUrl?: string;
  description?: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  image: string;
  count: number;
  subcategories?: string[];
}

// Unsplash görselleri - ürün kategorilerine göre
const UNSPLASH = {
  tankPad: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80',
  sticker: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=400&q=80',
  metal: 'https://images.unsplash.com/photo-1609630875171-b1321377ee65?w=400&q=80',
  plastik: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80',
  tekstil: 'https://images.unsplash.com/photo-1591637333184-19aa84b3e01f?w=400&q=80',
  aksesuar: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80',
  jant: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=400&q=80',
  koruma: 'https://images.unsplash.com/photo-1609630875171-b1321377ee65?w=400&q=80',
};

export const categories: Category[] = [
  {
    id: 'markalar',
    name: 'MARKALAR',
    icon: '🏷️',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80',
    count: 45,
    subcategories: ['Honda', 'Yamaha', 'Kawasaki', 'Suzuki', 'BMW', 'Ducati', 'KTM'],
  },
  {
    id: 'tank-pad',
    name: 'TANK PAD',
    icon: '🛡️',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80',
    count: 120,
    subcategories: [
      'Tank Pad',
      'Universal Tank Pad',
      'Mesnet Pad',
      'Tank Pad Set',
      'Depo Kapak Pad',
      'Yan Pad',
      'Ara Pad',
      'Far Pad',
      'Yan Ayak Pad',
      'Yan Grenaj Pad',
      'Dizlik Pad',
      'Kuyruk Pad',
      'Egsoz Pad'
    ],
  },
  {
    id: '3d-sticker',
    name: '3D STİCKER',
    icon: '⭐',
    image: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=400&q=80',
    count: 85,
    subcategories: [
      '3D Kan Grubu',
      '3D Sticker',
      '3D Koruma Takozu Etketi'
    ],
  },
  {
    id: 'sticker',
    name: 'STİCKER',
    icon: '🎨',
    image: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=400&q=80',
    count: 200,
    subcategories: [
      'Set Sticker',
      'A4 Sticker',
      'A5 Sticker',
      'Bisiklet Sticker',
      'CG Sticker',
      'Far Sticker',
      '10\'lu Sticker',
      'Mobylette Sticker'
    ],
  },
  {
    id: 'metal-urunler',
    name: 'METAL ÜRÜNLER',
    icon: '⚙️',
    image: 'https://images.unsplash.com/photo-1609630875171-b1321377ee65?w=400&q=80',
    count: 95,
    subcategories: [
      'Koruma Demirleri',
      'Radyatör Koruma',
      'Diğer Metal Ürünleri',
      'Basamak & Paspas',
      'Sehpa Yüzüğü',
      'Grenaj Vidası',
      'Çektirme Aparatları',
      'Çeki Demiri',
      'Çanta Demirleri',
      'Balata',
      'Sissy Bar'
    ],
  },
  {
    id: 'plastik-urunler',
    name: 'PLASTİK ÜRÜNLER',
    icon: '🔧',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80',
    count: 78,
    subcategories: [
      'Arka Çanta (Topcase)',
      'Diğer Plastik Ürünler',
      'Performans Baga',
      'KM Koruyucu',
      'Elcik',
      'Anahtarlık',
      'Plakalık',
      'Anahtar Kılıfı',
      'Vites Çorabı',
      'Lastik & Yanak Yazısı',
      'Temizlik & Bakım Ürünleri',
      'Gogo Grip'
    ],
  },
  {
    id: 'jant-seridi',
    name: 'JANT ŞERİDİ',
    icon: '⭕',
    image: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=400&q=80',
    count: 60,
    subcategories: [
      'Lüks Jant Şeridi',
      'Racing Jant Şeridi',
      'Rulet Jant Şeridi',
      'Reflektör & Baskı Jant Şeridi',
      'Geniş Jant Şeridi'
    ],
  },
  {
    id: 'koruma-takozu',
    name: 'KORUMA TAKOZU',
    icon: '🛡️',
    image: 'https://images.unsplash.com/photo-1609630875171-b1321377ee65?w=400&q=80',
    count: 55,
  },
  {
    id: 'tekstil',
    name: 'TEKSTİL',
    icon: '👕',
    image: 'https://images.unsplash.com/photo-1591637333184-19aa84b3e01f?w=400&q=80',
    count: 40,
    subcategories: [
      'Buff - Bandana',
      'Amortisör Kılıfı',
      'Koltuk Kılıfı',
      'Maske',
      'Hidrolik Çorabı',
      'Bisiklet Kadro Koruyucu',
      'Bacak Çantası',
      'Diğer Tekstil Ürünleri',
      'T-Shirt',
      'Halı'
    ],
  },
  {
    id: 'firsat-urunleri',
    name: 'FIRSAT ÜRÜNLERİ',
    icon: '🔥',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80',
    count: 30,
  },
];

export const products: Product[] = [
  // EN YENİ ÜRÜNLER
  {
    id: 1,
    name: 'HONDA PCX 2025-2026 UYUMLU TANK PAD SET 001',
    price: '608,79 TL',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663486584811/kg2Rdyum9YpJf6pm25HwxP/category-tank-pad-DUR2T258VARGtMNBJeH48X.webp',
    category: 'tank-pad',
    badge: 'yeni',
    shopierUrl: 'https://www.shopier.com',
    trendyolUrl: 'https://www.trendyol.com',
    description: 'Honda PCX 2025-2026 modelleriyle tam uyumlu, yüksek kaliteli 3D tank pad seti.',
  },
  {
    id: 2,
    name: 'KAWASAKI Z6XR 2025 UYUMLU TANK PAD SET 002',
    price: '608,79 TL',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663486584811/kg2Rdyum9YpJf6pm25HwxP/category-tank-pad-DUR2T258VARGtMNBJeH48X.webp',
    category: 'tank-pad',
    badge: 'yeni',
    shopierUrl: 'https://www.shopier.com',
    trendyolUrl: 'https://www.trendyol.com',
    description: 'Kawasaki Z6XR 2025 modeline özel tasarım tank pad seti.',
  },
  {
    id: 3,
    name: 'BMW S1000XR 2025-2026 UYUMLU TANK PAD SET 001',
    price: '779,25 TL',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663486584811/kg2Rdyum9YpJf6pm25HwxP/category-tank-pad-DUR2T258VARGtMNBJeH48X.webp',
    category: 'tank-pad',
    badge: 'yeni',
    shopierUrl: 'https://www.shopier.com',
    trendyolUrl: 'https://www.trendyol.com',
    description: 'BMW S1000XR için premium kalite tank pad seti.',
  },
  {
    id: 4,
    name: 'HONDA CBR 650R 2025-2026 UYUMLU TANK PAD SET',
    price: '608,79 TL',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663486584811/kg2Rdyum9YpJf6pm25HwxP/category-tank-pad-DUR2T258VARGtMNBJeH48X.webp',
    category: 'tank-pad',
    badge: 'yeni',
    shopierUrl: 'https://www.shopier.com',
    trendyolUrl: 'https://www.trendyol.com',
  },
  {
    id: 5,
    name: 'YAMAHA NMAX 2025 UYUMLU MOTOR KORUMA DEMİRİ',
    price: '2.598,75 TL',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663486584811/kg2Rdyum9YpJf6pm25HwxP/category-metal-Gba2XY72snUjbENggGRRwA.webp',
    category: 'metal-urunler',
    badge: 'yeni',
    shopierUrl: 'https://www.shopier.com',
    trendyolUrl: 'https://www.trendyol.com',
    description: 'Yamaha NMAX 2025 modeline özel motor koruma demiri.',
  },
  {
    id: 6,
    name: 'HONDA PCX 2025-2026 UYUMLU KOMPLE KAPORTA SETİ KARBON',
    price: '30.000,00 TL',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80',
    category: 'plastik-urunler',
    badge: 'yeni',
    shopierUrl: 'https://www.shopier.com',
    trendyolUrl: 'https://www.trendyol.com',
    description: 'Honda PCX 2025-2026 için karbon görünümlü tam kaporta seti.',
  },
  // POPÜLER ÜRÜNLER
  {
    id: 7,
    name: 'UNİVERSAL TANK PAD - SİYAH KARBON',
    price: '232,45 TL',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663486584811/kg2Rdyum9YpJf6pm25HwxP/category-tank-pad-DUR2T258VARGtMNBJeH48X.webp',
    category: 'tank-pad',
    badge: 'popüler',
    shopierUrl: 'https://www.shopier.com',
    trendyolUrl: 'https://www.trendyol.com',
    description: 'Tüm motosikletlere uyumlu karbon görünümlü tank pad.',
  },
  {
    id: 8,
    name: 'BUFF KAWASAKI - BANDANA',
    price: '84,13 TL',
    image: 'https://images.unsplash.com/photo-1591637333184-19aa84b3e01f?w=400&q=80',
    category: 'sticker',
    badge: 'popüler',
    shopierUrl: 'https://www.shopier.com',
    trendyolUrl: 'https://www.trendyol.com',
    description: 'Kawasaki logolu yüksek kaliteli buff bandana.',
  },
  {
    id: 9,
    name: 'CG STİCKER - HONDA SETİ',
    price: '66,42 TL',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663486584811/kg2Rdyum9YpJf6pm25HwxP/category-sticker-KKYU5VuKpiZTwFYNbfjHmu.webp',
    category: 'sticker',
    badge: 'popüler',
    shopierUrl: 'https://www.shopier.com',
    trendyolUrl: 'https://www.trendyol.com',
    description: 'Honda için özel tasarım CG sticker seti.',
  },
  {
    id: 10,
    name: 'HONDA PCX 2021-2024 KORUMA TAKOZU SETİ',
    price: '962,50 TL',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663486584811/kg2Rdyum9YpJf6pm25HwxP/category-metal-Gba2XY72snUjbENggGRRwA.webp',
    category: 'koruma-takozu',
    badge: 'popüler',
    shopierUrl: 'https://www.shopier.com',
    trendyolUrl: 'https://www.trendyol.com',
    description: 'Honda PCX 2021-2024 için tam koruma takozu seti.',
  },
  {
    id: 11,
    name: 'CF MOTO 250 NK KORUMA DEMİRİ',
    price: '2.598,75 TL',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663486584811/kg2Rdyum9YpJf6pm25HwxP/category-metal-Gba2XY72snUjbENggGRRwA.webp',
    category: 'metal-urunler',
    badge: 'popüler',
    shopierUrl: 'https://www.shopier.com',
    trendyolUrl: 'https://www.trendyol.com',
    description: 'CF Moto 250 NK için sağlam motor koruma demiri.',
  },
  {
    id: 12,
    name: 'UNİVERSAL JANT ŞERİDİ - NEON YEŞİL',
    price: '365,27 TL',
    image: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=400&q=80',
    category: 'jant-seridi',
    badge: 'popüler',
    shopierUrl: 'https://www.shopier.com',
    trendyolUrl: 'https://www.trendyol.com',
    description: 'Her motosiklete uyumlu neon yeşil reflektif jant şeridi.',
  },
  // FIRSAT ÜRÜNLERİ
  {
    id: 13,
    name: 'HONDA PCX 2021-2024 KONFOR KOLTUK KILIFI',
    price: '700,00 TL',
    oldPrice: '962,50 TL',
    image: 'https://images.unsplash.com/photo-1591637333184-19aa84b3e01f?w=400&q=80',
    category: 'tekstil',
    badge: 'fırsat',
    shopierUrl: 'https://www.shopier.com',
    trendyolUrl: 'https://www.trendyol.com',
    description: 'Honda PCX için hava destekli konfor koltuk kılıfı.',
  },
  {
    id: 14,
    name: 'UNİVERSAL EL RÜZGAR KORUMA - FÜME',
    price: '385,00 TL',
    oldPrice: '525,00 TL',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80',
    category: 'plastik-urunler',
    badge: 'fırsat',
    shopierUrl: 'https://www.shopier.com',
    trendyolUrl: 'https://www.trendyol.com',
    description: 'Evrensel uyumlu füme renk el rüzgar koruma.',
  },
  {
    id: 15,
    name: 'BAJAJ PULSAR NS200 FAR KORUMA DEMİRİ',
    price: '1.058,75 TL',
    oldPrice: '1.382,50 TL',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663486584811/kg2Rdyum9YpJf6pm25HwxP/category-metal-Gba2XY72snUjbENggGRRwA.webp',
    category: 'metal-urunler',
    badge: 'indirim',
    shopierUrl: 'https://www.shopier.com',
    trendyolUrl: 'https://www.trendyol.com',
    description: 'Bajaj Pulsar NS200 için sağlam far koruma demiri.',
  },
  {
    id: 16,
    name: 'HONDA DİO 2021-2025 PERFORMANS SİLİNDİR KİT',
    price: '8.750,00 TL',
    oldPrice: '10.500,00 TL',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663486584811/kg2Rdyum9YpJf6pm25HwxP/category-metal-Gba2XY72snUjbENggGRRwA.webp',
    category: 'metal-urunler',
    badge: 'indirim',
    shopierUrl: 'https://www.shopier.com',
    trendyolUrl: 'https://www.trendyol.com',
    description: 'Honda Dio için 125cc dönüştürme performans silindir kit seti.',
  },
  // TANK PAD SET - HTML'den eklenenler
  {
    id: 17,
    name: 'Tank Pad Set 002',
    price: 'Fiyat Güncelleniyor',
    image: UNSPLASH.tankPad,
    category: 'tank-pad',
    shopierUrl: 'https://www.shopier.com',
    trendyolUrl: 'https://www.trendyol.com',
  },
  {
    id: 18,
    name: 'Tank Pad Set 003',
    price: 'Fiyat Güncelleniyor',
    image: UNSPLASH.tankPad,
    category: 'tank-pad',
    shopierUrl: 'https://www.shopier.com',
    trendyolUrl: 'https://www.trendyol.com',
  },
  {
    id: 19,
    name: 'Tank Pad Set 004',
    price: 'Fiyat Güncelleniyor',
    image: UNSPLASH.tankPad,
    category: 'tank-pad',
    shopierUrl: 'https://www.shopier.com',
    trendyolUrl: 'https://www.trendyol.com',
  },
  {
    id: 20,
    name: 'Tank Pad Set 005',
    price: 'Fiyat Güncelleniyor',
    image: UNSPLASH.tankPad,
    category: 'tank-pad',
    shopierUrl: 'https://www.shopier.com',
    trendyolUrl: 'https://www.trendyol.com',
  },
  {
    id: 21,
    name: 'Tank Pad Set 006',
    price: 'Fiyat Güncelleniyor',
    image: UNSPLASH.tankPad,
    category: 'tank-pad',
    shopierUrl: 'https://www.shopier.com',
    trendyolUrl: 'https://www.trendyol.com',
  },
  // KORUMA DEMİRLERİ
  {
    id: 22,
    name: 'Kuyruk Koruma Demiri',
    price: 'Fiyat Güncelleniyor',
    image: UNSPLASH.metal,
    category: 'metal-urunler',
    shopierUrl: 'https://www.shopier.com',
    trendyolUrl: 'https://www.trendyol.com',
  },
  {
    id: 23,
    name: 'Egzoz Koruma Demiri',
    price: 'Fiyat Güncelleniyor',
    image: UNSPLASH.metal,
    category: 'metal-urunler',
    shopierUrl: 'https://www.shopier.com',
    trendyolUrl: 'https://www.trendyol.com',
  },
  {
    id: 24,
    name: 'Far Koruma Demiri',
    price: 'Fiyat Güncelleniyor',
    image: UNSPLASH.metal,
    category: 'metal-urunler',
    shopierUrl: 'https://www.shopier.com',
    trendyolUrl: 'https://www.trendyol.com',
  },
  {
    id: 25,
    name: 'Radyatör Koruma',
    price: 'Fiyat Güncelleniyor',
    image: UNSPLASH.metal,
    category: 'metal-urunler',
    shopierUrl: 'https://www.shopier.com',
    trendyolUrl: 'https://www.trendyol.com',
  },
  {
    id: 26,
    name: 'Ayak Koruma Demiri',
    price: 'Fiyat Güncelleniyor',
    image: UNSPLASH.metal,
    category: 'metal-urunler',
    shopierUrl: 'https://www.shopier.com',
    trendyolUrl: 'https://www.trendyol.com',
  },
  // BASAMAK & PASPAS
  {
    id: 27,
    name: 'Basamak Paspas 001',
    price: 'Fiyat Güncelleniyor',
    image: UNSPLASH.metal,
    category: 'metal-urunler',
    shopierUrl: 'https://www.shopier.com',
    trendyolUrl: 'https://www.trendyol.com',
  },
  {
    id: 28,
    name: 'Basamak Paspas 002',
    price: 'Fiyat Güncelleniyor',
    image: UNSPLASH.metal,
    category: 'metal-urunler',
    shopierUrl: 'https://www.shopier.com',
    trendyolUrl: 'https://www.trendyol.com',
  },
  {
    id: 29,
    name: 'Basamak Paspas 003',
    price: 'Fiyat Güncelleniyor',
    image: UNSPLASH.metal,
    category: 'metal-urunler',
    shopierUrl: 'https://www.shopier.com',
    trendyolUrl: 'https://www.trendyol.com',
  },
  {
    id: 30,
    name: 'Basamak Paspas 004',
    price: 'Fiyat Güncelleniyor',
    image: UNSPLASH.metal,
    category: 'metal-urunler',
    shopierUrl: 'https://www.shopier.com',
    trendyolUrl: 'https://www.trendyol.com',
  },
  {
    id: 31,
    name: 'Basamak Paspas 005',
    price: 'Fiyat Güncelleniyor',
    image: UNSPLASH.metal,
    category: 'metal-urunler',
    shopierUrl: 'https://www.shopier.com',
    trendyolUrl: 'https://www.trendyol.com',
  },
  {
    id: 32,
    name: 'Basamak Paspas 006',
    price: 'Fiyat Güncelleniyor',
    image: UNSPLASH.metal,
    category: 'metal-urunler',
    shopierUrl: 'https://www.shopier.com',
    trendyolUrl: 'https://www.trendyol.com',
  },
  // BUFF - BANDANA
  {
    id: 33,
    name: 'Buff Yamaha',
    price: 'Fiyat Güncelleniyor',
    image: UNSPLASH.tekstil,
    category: 'tekstil',
    shopierUrl: 'https://www.shopier.com',
    trendyolUrl: 'https://www.trendyol.com',
  },
  {
    id: 34,
    name: 'Buff Honda',
    price: 'Fiyat Güncelleniyor',
    image: UNSPLASH.tekstil,
    category: 'tekstil',
    shopierUrl: 'https://www.shopier.com',
    trendyolUrl: 'https://www.trendyol.com',
  },
  {
    id: 35,
    name: 'Buff Racing',
    price: 'Fiyat Güncelleniyor',
    image: UNSPLASH.tekstil,
    category: 'tekstil',
    shopierUrl: 'https://www.shopier.com',
    trendyolUrl: 'https://www.trendyol.com',
  },
  {
    id: 36,
    name: 'Buff Suzuki',
    price: 'Fiyat Güncelleniyor',
    image: UNSPLASH.tekstil,
    category: 'tekstil',
    shopierUrl: 'https://www.shopier.com',
    trendyolUrl: 'https://www.trendyol.com',
  },
  {
    id: 37,
    name: 'Buff KTM',
    price: 'Fiyat Güncelleniyor',
    image: UNSPLASH.tekstil,
    category: 'tekstil',
    shopierUrl: 'https://www.shopier.com',
    trendyolUrl: 'https://www.trendyol.com',
  },
  {
    id: 38,
    name: 'Buff Kawasaki',
    price: 'Fiyat Güncelleniyor',
    image: UNSPLASH.tekstil,
    category: 'tekstil',
    shopierUrl: 'https://www.shopier.com',
    trendyolUrl: 'https://www.trendyol.com',
  },
  // SET STİCKER
  {
    id: 39,
    name: 'KAWASAKİ DAMLA STİCKER',
    price: '80,00 TL',
    image: '/kawasaki-damla-sticker.png',
    category: 'sticker',
    badge: 'yeni',
    shopierUrl: 'https://www.shopier.com/salvadormarket',
    description: 'Kawasaki motosikletler için özel tasarım damla sticker seti. Koruma takozu sticker.',
  },
];

export const getProductsByCategory = (categoryId: string) =>
  products.filter((p) => p.category === categoryId);

export const getNewProducts = () =>
  products.filter((p) => p.badge === 'yeni');

export const getPopularProducts = () =>
  products.filter((p) => p.badge === 'popüler');

export const getSaleProducts = () =>
  products.filter((p) => p.badge === 'fırsat' || p.badge === 'indirim');
