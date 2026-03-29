/*
 * Ürünler Sayfası - ARAS MOTO AKSESUAR
 * Tüm ürünleri listeler, filtreleme ve arama desteği
 */

import { useState, useMemo } from 'react';
import { useSearch } from 'wouter';
import { Filter, Search, SlidersHorizontal } from 'lucide-react';
import ProductCard from '@/components/ProductCard';
import { products, categories } from '@/lib/data';

export default function Products() {
  const search = useSearch();
  const params = new URLSearchParams(search);
  const initialFilter = params.get('filtre') || 'tumu';
  const initialQuery = params.get('q') || '';

  const [activeFilter, setActiveFilter] = useState(initialFilter);
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [activeCategory, setActiveCategory] = useState('tumu');

  const filters = [
    { id: 'tumu', label: 'TÜMÜ' },
    { id: 'yeni', label: 'YENİ' },
    { id: 'populer', label: 'POPÜLER' },
    { id: 'firsat', label: 'FIRSAT' },
    { id: 'indirim', label: 'İNDİRİM' },
  ];

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (activeFilter !== 'tumu') {
      result = result.filter((p) => p.badge === activeFilter || (activeFilter === 'firsat' && p.badge === 'fırsat'));
    }

    if (activeCategory !== 'tumu') {
      result = result.filter((p) => p.category === activeCategory);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter((p) => p.name.toLowerCase().includes(q));
    }

    return result;
  }, [activeFilter, activeCategory, searchQuery]);

  return (
    <div style={{ background: '#111111', minHeight: '100vh' }}>
      {/* Sayfa başlığı */}
      <div style={{ background: '#0a0a0a', borderBottom: '2px solid #16a34a' }}>
        <div className="container mx-auto px-4 py-5" style={{ maxWidth: '1400px' }}>
          <h1
            style={{
              fontFamily: 'Oswald, sans-serif',
              fontWeight: 700,
              fontSize: '28px',
              color: 'white',
              letterSpacing: '0.05em',
            }}
          >
            TÜM ÜRÜNLER
          </h1>
          <p style={{ color: '#888', fontSize: '13px', fontFamily: 'Source Sans 3, sans-serif', marginTop: '4px' }}>
            {filteredProducts.length} ürün listeleniyor
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6" style={{ maxWidth: '1400px' }}>
        {/* Filtre ve arama barı */}
        <div
          className="flex flex-col sm:flex-row gap-3 mb-6 p-4 rounded"
          style={{ background: '#1a1a1a', border: '1px solid #222' }}
        >
          {/* Arama */}
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: '#666' }} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Ürün ara..."
              className="w-full pl-9 pr-4 py-2 text-sm outline-none"
              style={{
                background: '#111',
                border: '1px solid #333',
                borderRadius: '3px',
                color: 'white',
                fontFamily: 'Source Sans 3, sans-serif',
              }}
            />
          </div>

          {/* Filtreler */}
          <div className="flex items-center gap-2 flex-wrap">
            <SlidersHorizontal size={16} style={{ color: '#666' }} />
            {filters.map((f) => (
              <button
                key={f.id}
                onClick={() => setActiveFilter(f.id)}
                className="px-3 py-1.5 text-xs font-bold transition-all"
                style={{
                  fontFamily: 'Oswald, sans-serif',
                  letterSpacing: '0.05em',
                  borderRadius: '3px',
                  background: activeFilter === f.id ? '#16a34a' : '#111',
                  color: activeFilter === f.id ? 'white' : '#888',
                  border: `1px solid ${activeFilter === f.id ? '#16a34a' : '#333'}`,
                }}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Kategori filtreleri */}
        <div className="flex gap-2 mb-6 flex-wrap">
          <button
            onClick={() => setActiveCategory('tumu')}
            className="px-3 py-1.5 text-xs font-bold transition-all"
            style={{
              fontFamily: 'Oswald, sans-serif',
              letterSpacing: '0.05em',
              borderRadius: '3px',
              background: activeCategory === 'tumu' ? '#facc15' : '#1a1a1a',
              color: activeCategory === 'tumu' ? '#111' : '#888',
              border: `1px solid ${activeCategory === 'tumu' ? '#facc15' : '#333'}`,
            }}
          >
            TÜM KATEGORİLER
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className="px-3 py-1.5 text-xs font-bold transition-all"
              style={{
                fontFamily: 'Oswald, sans-serif',
                letterSpacing: '0.05em',
                borderRadius: '3px',
                background: activeCategory === cat.id ? '#facc15' : '#1a1a1a',
                color: activeCategory === cat.id ? '#111' : '#888',
                border: `1px solid ${activeCategory === cat.id ? '#facc15' : '#333'}`,
              }}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Ürün grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20">
            <Filter size={48} style={{ color: '#333', marginBottom: '16px' }} />
            <h3
              style={{
                fontFamily: 'Oswald, sans-serif',
                color: '#666',
                fontSize: '20px',
                marginBottom: '8px',
              }}
            >
              ÜRÜN BULUNAMADI
            </h3>
            <p style={{ color: '#444', fontFamily: 'Source Sans 3, sans-serif', fontSize: '14px' }}>
              Farklı filtreler veya arama terimleri deneyin.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
