/*
 * ProductCard - ARAS MOTO AKSESUAR
 * Design: Koyu kart, yeşil hover border, sarı "Satın Al" buton
 * Satın Al -> Shopier veya Trendyol'a yönlendirir (sepet/üyelik YOK)
 */

import { ExternalLink, ShoppingBag, Tag } from 'lucide-react';
import { Link } from 'wouter';
import type { Product } from '@/lib/data';

interface ProductCardProps {
  product: Product;
  compact?: boolean;
}

const badgeStyles: Record<string, { bg: string; color: string; label: string }> = {
  yeni: { bg: '#16a34a', color: 'white', label: 'YENİ' },
  popüler: { bg: '#2563eb', color: 'white', label: 'POPÜLER' },
  indirim: { bg: '#dc2626', color: 'white', label: 'İNDİRİM' },
  fırsat: { bg: '#d97706', color: 'white', label: 'FIRSAT' },
};

export default function ProductCard({ product, compact = false }: ProductCardProps) {
  const badge = product.badge ? badgeStyles[product.badge] : null;

  const handleBuyClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    // Shopier'e yönlendir (öncelikli), yoksa Trendyol
    const url = product.shopierUrl || product.trendyolUrl;
    if (url) {
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div
      className="product-card card-glow group flex flex-col"
      style={{ borderRadius: '4px', height: '100%' }}
    >
      {/* Ürün görseli */}
      <Link href={`/urun/${product.id}`} className="block relative overflow-hidden" style={{ aspectRatio: '1/1' }}>
        <img
          src={product.image}
          alt={product.name}
          className="product-img w-full h-full object-cover"
          loading="lazy"
        />
        {/* Badge */}
        {badge && (
          <div
            className="absolute top-2 left-2 px-2 py-0.5 text-xs font-bold"
            style={{
              background: badge.bg,
              color: badge.color,
              fontFamily: 'Oswald, sans-serif',
              letterSpacing: '0.08em',
              borderRadius: '2px',
            }}
          >
            {badge.label}
          </div>
        )}
        {/* İndirim rozeti */}
        {product.oldPrice && (
          <div
            className="absolute top-2 right-2 px-2 py-0.5 text-xs font-bold"
            style={{
              background: '#dc2626',
              color: 'white',
              fontFamily: 'Oswald, sans-serif',
              borderRadius: '2px',
            }}
          >
            {Math.round((1 - parseFloat(product.price.replace(/\./g, '').replace(',', '.')) /
              parseFloat(product.oldPrice.replace(/\./g, '').replace(',', '.'))) * 100)}% İNDİRİM
          </div>
        )}
        {/* Hover overlay */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center"
          style={{ background: 'rgba(0,0,0,0.4)' }}
        >
          <span
            className="px-3 py-1.5 text-xs font-semibold"
            style={{
              background: 'rgba(22,163,74,0.9)',
              color: 'white',
              fontFamily: 'Oswald, sans-serif',
              letterSpacing: '0.05em',
              borderRadius: '2px',
            }}
          >
            DETAY GÖR
          </span>
        </div>
      </Link>

      {/* Ürün bilgileri */}
      <div className="flex flex-col flex-1 p-3 gap-2">
        <Link href={`/urun/${product.id}`}>
          <h3
            className="text-sm leading-tight line-clamp-2 hover:text-green-400 transition-colors"
            style={{
              color: '#e5e5e5',
              fontFamily: 'Source Sans 3, sans-serif',
              fontWeight: 500,
              minHeight: compact ? 'auto' : '2.5rem',
            }}
          >
            {product.name}
          </h3>
        </Link>

        <div className="mt-auto">
          {/* Fiyat */}
          <div className="flex items-baseline gap-2 mb-2">
            <span
              style={{
                color: '#facc15',
                fontFamily: 'Oswald, sans-serif',
                fontWeight: 700,
                fontSize: '16px',
              }}
            >
              {product.price}
            </span>
            {product.oldPrice && (
              <span
                style={{
                  color: '#666',
                  fontFamily: 'Source Sans 3, sans-serif',
                  fontSize: '12px',
                  textDecoration: 'line-through',
                }}
              >
                {product.oldPrice}
              </span>
            )}
          </div>

          {/* Satın Al butonları */}
          <div className="flex gap-1.5">
            {product.shopierUrl && (
              <button
                onClick={handleBuyClick}
                className="flex-1 flex items-center justify-center gap-1.5 py-2 text-xs font-bold transition-all"
                style={{
                  background: '#facc15',
                  color: '#111',
                  fontFamily: 'Oswald, sans-serif',
                  letterSpacing: '0.05em',
                  borderRadius: '3px',
                  border: 'none',
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.background = '#eab308';
                  (e.currentTarget as HTMLButtonElement).style.transform = 'translateY(-1px)';
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.background = '#facc15';
                  (e.currentTarget as HTMLButtonElement).style.transform = 'translateY(0)';
                }}
              >
                <ShoppingBag size={13} />
                SATIN AL
              </button>
            )}
            {product.trendyolUrl && (
              <button
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  window.open(product.trendyolUrl, '_blank', 'noopener,noreferrer');
                }}
                className="flex items-center justify-center p-2 transition-all"
                style={{
                  background: '#1a1a1a',
                  border: '1px solid #333',
                  color: '#f97316',
                  borderRadius: '3px',
                }}
                title="Trendyol'da Gör"
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.borderColor = '#f97316';
                  (e.currentTarget as HTMLButtonElement).style.background = '#1f1f1f';
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.borderColor = '#333';
                  (e.currentTarget as HTMLButtonElement).style.background = '#1a1a1a';
                }}
              >
                <Tag size={13} />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
