/*
 * Kategori Sayfası - ARAS MOTO AKSESUAR
 */

import { useParams } from 'wouter';
import { ChevronRight } from 'lucide-react';
import { Link } from 'wouter';
import ProductCard from '@/components/ProductCard';
import { products, categories } from '@/lib/data';

export default function CategoryPage() {
  const params = useParams<{ id: string }>();
  const categoryId = params.id;

  const category = categories.find((c) => c.id === categoryId);
  const categoryProducts = products.filter((p) => p.category === categoryId);
  const allProducts = categoryId === 'firsat-urunleri'
    ? products.filter((p) => p.badge === 'fırsat' || p.badge === 'indirim')
    : categoryProducts;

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
            <span style={{ color: '#22c55e' }}>{category?.name || categoryId.toUpperCase()}</span>
          </div>
        </div>
      </div>

      {/* Kategori başlığı */}
      <div style={{ background: '#0f0f0f', borderBottom: '2px solid #16a34a' }}>
        <div className="container mx-auto px-4 py-6" style={{ maxWidth: '1400px' }}>
          <h1
            style={{
              fontFamily: 'Oswald, sans-serif',
              fontWeight: 700,
              fontSize: '28px',
              color: 'white',
              letterSpacing: '0.05em',
            }}
          >
            {category?.name || categoryId.toUpperCase().replace(/-/g, ' ')}
          </h1>
          <p style={{ color: '#888', fontSize: '13px', fontFamily: 'Source Sans 3, sans-serif', marginTop: '4px' }}>
            {allProducts.length} ürün listeleniyor
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6" style={{ maxWidth: '1400px' }}>
        {allProducts.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
            {allProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20">
            <h3
              style={{
                fontFamily: 'Oswald, sans-serif',
                color: '#666',
                fontSize: '20px',
                marginBottom: '8px',
              }}
            >
              BU KATEGORİDE ÜRÜN BULUNMUYOR
            </h3>
            <p style={{ color: '#444', fontFamily: 'Source Sans 3, sans-serif', fontSize: '14px', marginBottom: '20px' }}>
              Diğer kategorilere göz atabilirsiniz.
            </p>
            <Link
              href="/urunler"
              className="px-6 py-3 font-bold text-sm"
              style={{
                background: '#16a34a',
                color: 'white',
                fontFamily: 'Oswald, sans-serif',
                letterSpacing: '0.08em',
                borderRadius: '3px',
                textDecoration: 'none',
              }}
            >
              TÜM ÜRÜNLERİ GÖR
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
