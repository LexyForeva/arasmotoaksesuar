/*
 * Ürün Detay Sayfası - ARAS MOTO AKSESUAR
 * Satın Al butonu Shopier/Trendyol'a yönlendirir
 */

import { useParams } from 'wouter';
import { Link } from 'wouter';
import { ChevronRight, ShoppingBag, Tag, MessageCircle, Share2, ArrowLeft } from 'lucide-react';
import { products, categories } from '@/lib/data';
import ProductCard from '@/components/ProductCard';

export default function ProductDetail() {
  const params = useParams<{ id: string }>();
  const productId = parseInt(params.id);
  const product = products.find((p) => p.id === productId);

  if (!product) {
    return (
      <div style={{ background: '#111111', minHeight: '100vh' }} className="flex items-center justify-center">
        <div className="text-center">
          <h2 style={{ fontFamily: 'Oswald, sans-serif', color: 'white', fontSize: '24px', marginBottom: '12px' }}>
            ÜRÜN BULUNAMADI
          </h2>
          <Link
            href="/urunler"
            className="px-6 py-3 font-bold text-sm"
            style={{ background: '#16a34a', color: 'white', fontFamily: 'Oswald, sans-serif', borderRadius: '3px', textDecoration: 'none' }}
          >
            TÜM ÜRÜNLERİ GÖR
          </Link>
        </div>
      </div>
    );
  }

  const category = categories.find((c) => c.id === product.category);
  const relatedProducts = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 5);

  const handleBuy = (url: string) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleWhatsApp = () => {
    const msg = `Merhaba! "${product.name}" ürünü hakkında bilgi almak istiyorum.`;
    window.open(`https://wa.me/905453505841?text=${encodeURIComponent(msg)}`, '_blank');
  };

  return (
    <div style={{ background: '#111111', minHeight: '100vh' }}>
      {/* Breadcrumb */}
      <div style={{ background: '#0a0a0a', borderBottom: '1px solid #1a1a1a' }}>
        <div className="container mx-auto px-4 py-3" style={{ maxWidth: '1400px' }}>
          <div className="flex items-center gap-2 text-xs" style={{ color: '#666', fontFamily: 'Source Sans 3, sans-serif' }}>
            <Link href="/" style={{ color: '#888' }}>Ana Sayfa</Link>
            <ChevronRight size={12} />
            <Link href="/urunler" style={{ color: '#888' }}>Ürünler</Link>
            <ChevronRight size={12} />
            {category && (
              <>
                <Link href={`/kategori/${category.id}`} style={{ color: '#888' }}>{category.name}</Link>
                <ChevronRight size={12} />
              </>
            )}
            <span style={{ color: '#22c55e' }} className="truncate max-w-48">{product.name}</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6" style={{ maxWidth: '1400px' }}>
        {/* Geri butonu */}
        <button
          onClick={() => window.history.back()}
          className="flex items-center gap-2 mb-6 text-sm transition-colors"
          style={{ color: '#888', fontFamily: 'Source Sans 3, sans-serif', background: 'none', border: 'none' }}
          onMouseEnter={(e) => (e.currentTarget.style.color = '#22c55e')}
          onMouseLeave={(e) => (e.currentTarget.style.color = '#888')}
        >
          <ArrowLeft size={16} />
          Geri Dön
        </button>

        {/* Ürün detay */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {/* Ürün görseli */}
          <div
            className="relative overflow-hidden rounded"
            style={{ background: '#1a1a1a', border: '1px solid #222', aspectRatio: '1/1' }}
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
            {product.badge && (
              <div
                className="absolute top-4 left-4 px-3 py-1 text-sm font-bold"
                style={{
                  background: product.badge === 'yeni' ? '#16a34a' : product.badge === 'popüler' ? '#2563eb' : '#dc2626',
                  color: 'white',
                  fontFamily: 'Oswald, sans-serif',
                  letterSpacing: '0.08em',
                  borderRadius: '2px',
                }}
              >
                {product.badge.toUpperCase()}
              </div>
            )}
          </div>

          {/* Ürün bilgileri */}
          <div className="flex flex-col">
            <h1
              style={{
                fontFamily: 'Oswald, sans-serif',
                fontWeight: 700,
                fontSize: '24px',
                color: 'white',
                letterSpacing: '0.02em',
                lineHeight: 1.3,
                marginBottom: '16px',
              }}
            >
              {product.name}
            </h1>

            {/* Fiyat */}
            <div className="flex items-baseline gap-3 mb-6">
              <span
                style={{
                  fontFamily: 'Oswald, sans-serif',
                  fontWeight: 700,
                  fontSize: '32px',
                  color: '#facc15',
                }}
              >
                {product.price}
              </span>
              {product.oldPrice && (
                <span
                  style={{
                    fontFamily: 'Source Sans 3, sans-serif',
                    fontSize: '18px',
                    color: '#555',
                    textDecoration: 'line-through',
                  }}
                >
                  {product.oldPrice}
                </span>
              )}
            </div>

            {/* Açıklama */}
            {product.description && (
              <p
                style={{
                  color: '#aaa',
                  fontFamily: 'Source Sans 3, sans-serif',
                  fontSize: '14px',
                  lineHeight: 1.8,
                  marginBottom: '24px',
                  padding: '16px',
                  background: '#1a1a1a',
                  borderRadius: '4px',
                  border: '1px solid #222',
                }}
              >
                {product.description}
              </p>
            )}

            {/* Satın Al butonları */}
            <div className="flex flex-col gap-3 mb-6">
              {product.shopierUrl && (
                <button
                  onClick={() => handleBuy(product.shopierUrl!)}
                  className="flex items-center justify-center gap-3 py-4 font-bold text-base transition-all"
                  style={{
                    background: '#facc15',
                    color: '#111',
                    fontFamily: 'Oswald, sans-serif',
                    letterSpacing: '0.08em',
                    borderRadius: '4px',
                    border: 'none',
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.background = '#eab308';
                    (e.currentTarget as HTMLButtonElement).style.transform = 'translateY(-2px)';
                    (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 6px 20px rgba(250,204,21,0.4)';
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.background = '#facc15';
                    (e.currentTarget as HTMLButtonElement).style.transform = 'translateY(0)';
                    (e.currentTarget as HTMLButtonElement).style.boxShadow = 'none';
                  }}
                >
                  <ShoppingBag size={20} />
                  SHOPİER'DEN SATIN AL
                </button>
              )}
              {product.trendyolUrl && (
                <button
                  onClick={() => handleBuy(product.trendyolUrl!)}
                  className="flex items-center justify-center gap-3 py-4 font-bold text-base transition-all"
                  style={{
                    background: '#f97316',
                    color: 'white',
                    fontFamily: 'Oswald, sans-serif',
                    letterSpacing: '0.08em',
                    borderRadius: '4px',
                    border: 'none',
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.background = '#ea6c0a';
                    (e.currentTarget as HTMLButtonElement).style.transform = 'translateY(-2px)';
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.background = '#f97316';
                    (e.currentTarget as HTMLButtonElement).style.transform = 'translateY(0)';
                  }}
                >
                  <Tag size={20} />
                  TRENDYOL'DAN SATIN AL
                </button>
              )}
              <button
                onClick={handleWhatsApp}
                className="flex items-center justify-center gap-3 py-3 font-bold text-sm transition-all"
                style={{
                  background: '#1a1a1a',
                  color: '#22c55e',
                  border: '1px solid #22c55e',
                  fontFamily: 'Oswald, sans-serif',
                  letterSpacing: '0.08em',
                  borderRadius: '4px',
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.background = '#16a34a';
                  (e.currentTarget as HTMLButtonElement).style.color = 'white';
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.background = '#1a1a1a';
                  (e.currentTarget as HTMLButtonElement).style.color = '#22c55e';
                }}
              >
                <MessageCircle size={18} />
                WHATSAPP İLE SORU SOR
              </button>
            </div>

            {/* Kategori */}
            {category && (
              <div className="flex items-center gap-2">
                <span style={{ color: '#666', fontSize: '12px', fontFamily: 'Source Sans 3, sans-serif' }}>Kategori:</span>
                <Link
                  href={`/kategori/${category.id}`}
                  className="text-xs font-bold px-2 py-1 rounded transition-colors"
                  style={{
                    background: '#1a1a1a',
                    color: '#22c55e',
                    border: '1px solid #16a34a',
                    fontFamily: 'Oswald, sans-serif',
                    letterSpacing: '0.05em',
                    textDecoration: 'none',
                  }}
                >
                  {category.name}
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* İlgili ürünler */}
        {relatedProducts.length > 0 && (
          <section>
            <h2
              className="section-title text-xl mb-5"
              style={{ color: 'white' }}
            >
              İLGİLİ ÜRÜNLER
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
