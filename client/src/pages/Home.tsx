/*
 * Ana Sayfa - ARAS MOTO AKSESUAR
 * Design: Hero banner, EN YENİ, POPÜLER, Kategori bazlı ürün bölümleri
 * Colors: Siyah zemin, Yeşil vurgular, Sarı fiyat/CTA
 */

import { Link } from 'wouter';
import { ChevronRight, Star, Zap, TrendingUp, Tag } from 'lucide-react';
import ProductCard from '@/components/ProductCard';
import { trpc } from '@/lib/trpc';

// Hero banner URL
const HERO_URL = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663486584811/kg2Rdyum9YpJf6pm25HwxP/hero-banner-bJarYDMTRBRq3zsimipxk2.webp';

// Kategori görselleri
const CAT_TANK_PAD = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663486584811/kg2Rdyum9YpJf6pm25HwxP/category-tank-pad-DUR2T258VARGtMNBJeH48X.webp';
const CAT_STICKER = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663486584811/kg2Rdyum9YpJf6pm25HwxP/category-sticker-KKYU5VuKpiZTwFYNbfjHmu.webp';
const CAT_METAL = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663486584811/kg2Rdyum9YpJf6pm25HwxP/category-metal-Gba2XY72snUjbENggGRRwA.webp';

// Section başlığı bileşeni
function SectionHeader({
  title,
  subtitle,
  href,
  icon,
}: {
  title: string;
  subtitle?: string;
  href: string;
  icon?: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between mb-5">
      <div className="flex items-center gap-3">
        {icon && (
          <div
            className="flex items-center justify-center w-8 h-8 rounded"
            style={{ background: '#16a34a' }}
          >
            {icon}
          </div>
        )}
        <div>
          <h2
            className="section-title text-xl"
            style={{ color: 'white' }}
          >
            {title}
          </h2>
          {subtitle && (
            <p style={{ color: '#888', fontSize: '12px', fontFamily: 'Source Sans 3, sans-serif' }}>
              {subtitle}
            </p>
          )}
        </div>
      </div>
      <Link
        href={href}
        className="flex items-center gap-1 text-sm font-semibold transition-colors px-3 py-1.5 rounded"
        style={{
          color: '#22c55e',
          border: '1px solid #16a34a',
          fontFamily: 'Oswald, sans-serif',
          letterSpacing: '0.05em',
        }}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLAnchorElement).style.background = '#16a34a';
          (e.currentTarget as HTMLAnchorElement).style.color = 'white';
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLAnchorElement).style.background = 'transparent';
          (e.currentTarget as HTMLAnchorElement).style.color = '#22c55e';
        }}
      >
        TÜMÜNÜ GÖR <ChevronRight size={14} />
      </Link>
    </div>
  );
}

// Ürün grid bileşeni
function ProductGrid({ items }: { items: any[] }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
      {items.slice(0, 10).map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

export default function Home() {
  // Veritabanından ürünleri çek
  const { data: allProducts = [], isLoading } = trpc.products.list.useQuery();

  const newProducts = allProducts.filter((p: any) => p.badge === 'yeni');
  const popularProducts = allProducts.filter((p: any) => p.badge === 'popüler');
  const saleProducts = allProducts.filter((p: any) => p.badge === 'fırsat' || p.badge === 'indirim');
  const tankPadProducts = allProducts.filter((p: any) => p.category === 'tank-pad');
  const metalProducts = allProducts.filter((p: any) => p.category === 'metal-urunler');

  const featuredCategories = [
    { id: 'tank-pad', name: 'TANK PAD', image: CAT_TANK_PAD, count: 120 },
    { id: 'sticker', name: 'STİCKER', image: CAT_STICKER, count: 200 },
    { id: 'metal-urunler', name: 'METAL ÜRÜNLER', image: CAT_METAL, count: 95 },
    { id: '3d-sticker', name: '3D STİCKER', image: CAT_STICKER, count: 85 },
    { id: 'plastik-urunler', name: 'PLASTİK ÜRÜNLER', image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80', count: 78 },
    { id: 'jant-seridi', name: 'JANT ŞERİDİ', image: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=400&q=80', count: 60 },
    { id: 'koruma-takozu', name: 'KORUMA TAKOZU', image: CAT_METAL, count: 55 },
    { id: 'tekstil', name: 'TEKSTİL', image: 'https://images.unsplash.com/photo-1591637333184-19aa84b3e01f?w=400&q=80', count: 40 },
  ];

  return (
    <div style={{ background: '#111111', minHeight: '100vh' }}>
      {/* Hero Banner */}
      <section className="relative overflow-hidden" style={{ minHeight: '380px' }}>
        <img
          src={HERO_URL}
          alt="ARAS MOTO AKSESUAR"
          className="w-full h-full object-cover absolute inset-0"
          style={{ minHeight: '380px' }}
        />
        {/* Gradient overlay */}
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(90deg, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.5) 50%, rgba(0,0,0,0.2) 100%)',
          }}
        />
        {/* Hero içeriği */}
        <div
          className="relative container mx-auto px-4 flex flex-col justify-center"
          style={{ maxWidth: '1400px', minHeight: '380px', paddingTop: '60px', paddingBottom: '60px' }}
        >
          <div className="max-w-xl">
            <div
              className="inline-flex items-center gap-2 px-3 py-1 rounded mb-4 text-xs font-bold"
              style={{
                background: '#16a34a',
                color: 'white',
                fontFamily: 'Oswald, sans-serif',
                letterSpacing: '0.1em',
              }}
            >
              <Zap size={12} />
              PREMIUM KALİTE AKSESUAR
            </div>
            <h1
              style={{
                fontFamily: 'Oswald, sans-serif',
                fontWeight: 700,
                fontSize: 'clamp(28px, 5vw, 52px)',
                color: 'white',
                lineHeight: 1.1,
                letterSpacing: '0.02em',
                marginBottom: '16px',
              }}
            >
              ARAS
              <br />
              <span style={{ color: '#facc15' }}>MOTO AKSESUAR</span>
            </h1>
            <p
              style={{
                color: '#ccc',
                fontFamily: 'Source Sans 3, sans-serif',
                fontSize: '15px',
                lineHeight: 1.7,
                marginBottom: '24px',
                maxWidth: '400px',
              }}
            >
              Motosikletiniz için en kaliteli tank pad, sticker, metal ve plastik aksesuarlar.
              Shopier ve Trendyol üzerinden güvenle satın alın.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/urunler"
                className="flex items-center gap-2 px-6 py-3 font-bold text-sm transition-all"
                style={{
                  background: '#facc15',
                  color: '#111',
                  fontFamily: 'Oswald, sans-serif',
                  letterSpacing: '0.08em',
                  borderRadius: '3px',
                  textDecoration: 'none',
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.background = '#eab308';
                  (e.currentTarget as HTMLAnchorElement).style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.background = '#facc15';
                  (e.currentTarget as HTMLAnchorElement).style.transform = 'translateY(0)';
                }}
              >
                <Tag size={16} />
                TÜM ÜRÜNLERİ GÖR
              </Link>
              <Link
                href="/kategori/firsat-urunleri"
                className="flex items-center gap-2 px-6 py-3 font-bold text-sm transition-all"
                style={{
                  background: 'transparent',
                  color: 'white',
                  border: '2px solid #16a34a',
                  fontFamily: 'Oswald, sans-serif',
                  letterSpacing: '0.08em',
                  borderRadius: '3px',
                  textDecoration: 'none',
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.background = '#16a34a';
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.background = 'transparent';
                }}
              >
                FIRSAT ÜRÜNLERİ
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Ana içerik */}
      <div className="container mx-auto px-4 py-8" style={{ maxWidth: '1400px' }}>

        {/* EN YENİ ÜRÜNLER */}
        {!isLoading && newProducts.length > 0 && (
          <section className="mb-10">
            <SectionHeader
              title="EN YENİ ÜRÜNLER"
              subtitle="Son eklenen ürünler"
              href="/urunler?filtre=yeni"
              icon={<Star size={16} color="white" />}
            />
            <ProductGrid items={newProducts} />
          </section>
        )}

        {/* Divider */}
        <div style={{ height: '1px', background: 'linear-gradient(90deg, transparent, #16a34a, transparent)', margin: '8px 0 32px' }} />

        {/* POPÜLER ÜRÜNLER */}
        {!isLoading && popularProducts.length > 0 && (
          <section className="mb-10">
            <SectionHeader
              title="POPÜLER ÜRÜNLER"
              subtitle="En çok tercih edilenler"
              href="/urunler?filtre=populer"
              icon={<TrendingUp size={16} color="white" />}
            />
            <ProductGrid items={popularProducts} />
          </section>
        )}

        {/* Divider */}
        <div style={{ height: '1px', background: 'linear-gradient(90deg, transparent, #16a34a, transparent)', margin: '8px 0 32px' }} />

        {/* ÖNE ÇIKAN KATEGORİLER - Büyük Görselli */}
        <section className="mb-10">
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-2 mb-3">
              <Star size={16} style={{ color: '#16a34a' }} />
              <Star size={16} style={{ color: '#16a34a' }} />
              <Star size={16} style={{ color: '#16a34a' }} />
              <Star size={16} style={{ color: '#16a34a' }} />
              <Star size={16} style={{ color: '#16a34a' }} />
            </div>
            <h2
              style={{
                fontFamily: 'Oswald, sans-serif',
                fontSize: '28px',
                fontWeight: 700,
                color: 'white',
                letterSpacing: '0.05em',
              }}
            >
              ÖNE ÇIKAN KATEGORİLER
            </h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4">
            {[
              { id: 'tank-pad', name: 'TANK PAD', image: CAT_TANK_PAD },
              { id: 'sticker', name: 'GOGO ÖZEL ÜRÜNLER', image: CAT_STICKER },
              { id: 'tekstil', name: 'TEKSTİL', image: 'https://images.unsplash.com/photo-1591637333184-19aa84b3e01f?w=400&q=80' },
              { id: 'sticker', name: 'SET STİCKER', image: CAT_STICKER },
              { id: 'jant-seridi', name: 'JANT ŞERİDİ', image: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=400&q=80' },
              { id: 'koruma-takozu', name: 'KORUMA TAKOZU', image: CAT_METAL },
              { id: 'tekstil', name: 'BUFF-BANDANA', image: 'https://images.unsplash.com/photo-1591637333184-19aa84b3e01f?w=400&q=80' },
            ].map((cat) => (
              <Link
                key={cat.id + cat.name}
                href={`/kategori/${cat.id}`}
                className="group flex flex-col items-center gap-3 p-4 rounded transition-all"
                style={{
                  background: '#1a1a1a',
                  border: '1px solid #222',
                  textDecoration: 'none',
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.borderColor = '#16a34a';
                  (e.currentTarget as HTMLAnchorElement).style.background = '#1f1f1f';
                  (e.currentTarget as HTMLAnchorElement).style.transform = 'translateY(-4px)';
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.borderColor = '#222';
                  (e.currentTarget as HTMLAnchorElement).style.background = '#1a1a1a';
                  (e.currentTarget as HTMLAnchorElement).style.transform = 'translateY(0)';
                }}
              >
                <div
                  className="w-full aspect-square overflow-hidden rounded-full flex items-center justify-center"
                  style={{
                    background: '#0a0a0a',
                    border: '2px solid #16a34a',
                  }}
                >
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                </div>
                <div
                  className="text-center"
                  style={{
                    fontFamily: 'Oswald, sans-serif',
                    fontWeight: 600,
                    fontSize: '12px',
                    color: 'white',
                    letterSpacing: '0.05em',
                    lineHeight: 1.3,
                  }}
                >
                  {cat.name}
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Divider */}
        <div style={{ height: '1px', background: 'linear-gradient(90deg, transparent, #16a34a, transparent)', margin: '8px 0 32px' }} />

        {/* TANK PAD */}
        {!isLoading && tankPadProducts.length > 0 && (
          <section className="mb-10">
            <SectionHeader
              title="TANK PAD"
              subtitle="Motosikletinizi koruyun ve kişiselleştirin"
              href="/kategori/tank-pad"
            />
            <ProductGrid items={tankPadProducts} />
          </section>
        )}

        {/* Divider */}
        <div style={{ height: '1px', background: 'linear-gradient(90deg, transparent, #16a34a, transparent)', margin: '8px 0 32px' }} />

        {/* METAL ÜRÜNLER */}
        {!isLoading && metalProducts.length > 0 && (
          <section className="mb-10">
            <SectionHeader
              title="METAL ÜRÜNLER"
              subtitle="Koruma demirleri, egzoz ve far korumaları"
              href="/kategori/metal-urunler"
            />
            <ProductGrid items={metalProducts} />
          </section>
        )}

        {/* Divider */}
        <div style={{ height: '1px', background: 'linear-gradient(90deg, transparent, #16a34a, transparent)', margin: '8px 0 32px' }} />

        {/* FIRSAT ÜRÜNLERİ */}
        {!isLoading && saleProducts.length > 0 && (
          <section className="mb-10">
            <SectionHeader
              title="FIRSAT ÜRÜNLERİ"
              subtitle="Sınırlı süre indirimli ürünler"
              href="/kategori/firsat-urunleri"
              icon={<Tag size={16} color="white" />}
            />
            <ProductGrid items={saleProducts} />
          </section>
        )}

        {/* Divider */}
        <div style={{ height: '1px', background: 'linear-gradient(90deg, transparent, #16a34a, transparent)', margin: '8px 0 32px' }} />

        {/* ÖNE ÇIKAN MARKALAR */}
        <section className="mb-10">
          <div className="text-center mb-6">
            <h2
              style={{
                fontFamily: 'Oswald, sans-serif',
                fontSize: '24px',
                fontWeight: 700,
                color: 'white',
                letterSpacing: '0.05em',
              }}
            >
              ÖNE ÇIKAN MARKALAR
            </h2>
          </div>
          <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-8 lg:grid-cols-10 gap-4">
            {[
              { name: 'BMW', logo: '/logos/Bmw.png' },
              { name: 'HONDA', logo: '/logos/honda.png' },
              { name: 'YAMAHA', logo: '/logos/Yamaha.png' },
              { name: 'BAJAJ', logo: '/logos/Bajaj (1).png' },
              { name: 'KAWASAKİ', logo: '/logos/kawasaki.png' },
              { name: 'KTM', logo: '/logos/KTM (1).png' },
              { name: 'SUZUKİ', logo: '/logos/suzuki (1).png' },
              { name: 'MONDİAL', logo: '/logos/mondial.png' },
              { name: 'VOGE', logo: '/logos/VOGE (1).png' },
              { name: 'CF MOTO', logo: '/logos/cfmoto.png' },
              { name: 'RKS', logo: '/logos/rkslogo.png' },
              { name: 'KUBA', logo: '/logos/kuba.png' },
              { name: 'ARORA', logo: '/logos/ARORA (1).png' },
              { name: 'KANUNİ', logo: '/logos/Kanuni (1).png' },
              { name: 'TVS', logo: '/logos/TVS.png' },
              { name: 'VESPA', logo: '/logos/Vespa (1).png' },
              { name: 'BENELLİ', logo: '/logos/Benelli.png' },
              { name: 'HERO', logo: '/logos/Hero-logo (1).png' },
              { name: 'HYOSUNG', logo: '/logos/Hyosung.png' },
              { name: 'MUSATTI', logo: '/logos/MUSATTI.png' },
            ].map((brand) => (
              <div
                key={brand.name}
                className="group flex flex-col items-center gap-2 cursor-pointer"
              >
                <div 
                  className="w-full aspect-square flex items-center justify-center transition-transform duration-300"
                  style={{
                    transform: 'scale(1)',
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLDivElement).style.transform = 'scale(1.15)';
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLDivElement).style.transform = 'scale(1)';
                  }}
                >
                  <img
                    src={brand.logo}
                    alt={brand.name}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div
                  style={{
                    fontFamily: 'Oswald, sans-serif',
                    fontWeight: 600,
                    fontSize: '10px',
                    color: '#ccc',
                    letterSpacing: '0.05em',
                    textAlign: 'center',
                  }}
                >
                  {brand.name}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Divider */}
        <div style={{ height: '1px', background: 'linear-gradient(90deg, transparent, #16a34a, transparent)', margin: '8px 0 32px' }} />

        {/* CTA Banner */}
        <section className="mb-8">
          <div
            className="relative overflow-hidden rounded p-8 flex flex-col md:flex-row items-center justify-between gap-6"
            style={{
              background: 'linear-gradient(135deg, #14532d 0%, #16a34a 50%, #15803d 100%)',
              border: '1px solid #22c55e',
            }}
          >
            <div>
              <h3
                style={{
                  fontFamily: 'Oswald, sans-serif',
                  fontWeight: 700,
                  fontSize: '24px',
                  color: 'white',
                  letterSpacing: '0.05em',
                  marginBottom: '8px',
                }}
              >
                SHOPIER & TRENDYOL'DAN SATIN ALIN
              </h3>
              <p style={{ color: 'rgba(255,255,255,0.85)', fontFamily: 'Source Sans 3, sans-serif', fontSize: '14px' }}>
                Güvenli alışveriş için Shopier ve Trendyol mağazalarımızı ziyaret edin.
              </p>
            </div>
            <div className="flex gap-3 flex-shrink-0">
              <a
                href="https://www.shopier.com/salvadormarket"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-3 font-bold text-sm transition-all"
                style={{
                  background: '#facc15',
                  color: '#111',
                  fontFamily: 'Oswald, sans-serif',
                  letterSpacing: '0.08em',
                  borderRadius: '3px',
                  textDecoration: 'none',
                }}
                onMouseEnter={(e) => (e.currentTarget as HTMLAnchorElement).style.background = '#eab308'}
                onMouseLeave={(e) => (e.currentTarget as HTMLAnchorElement).style.background = '#facc15'}
              >
                SHOPİER
              </a>
              <a
                href="https://www.trendyol.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-3 font-bold text-sm transition-all"
                style={{
                  background: 'rgba(255,255,255,0.15)',
                  color: 'white',
                  border: '2px solid rgba(255,255,255,0.5)',
                  fontFamily: 'Oswald, sans-serif',
                  letterSpacing: '0.08em',
                  borderRadius: '3px',
                  textDecoration: 'none',
                }}
                onMouseEnter={(e) => (e.currentTarget as HTMLAnchorElement).style.background = 'rgba(255,255,255,0.25)'}
                onMouseLeave={(e) => (e.currentTarget as HTMLAnchorElement).style.background = 'rgba(255,255,255,0.15)'}
              >
                TRENDYOL
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
