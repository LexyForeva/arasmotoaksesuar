/*
 * Footer - ARAS MOTO AKSESUAR
 * Design: Koyu zemin, yeşil vurgular, iletişim bilgileri
 */

import { Link } from 'wouter';
import { Phone, Mail, MessageCircle, MapPin, ChevronRight } from 'lucide-react';
import { categories } from '@/lib/data';

export default function Footer() {
  const mainCategories = categories.slice(0, 8);

  return (
    <footer style={{ background: '#0a0a0a', borderTop: '3px solid #16a34a' }}>
      {/* Ana footer içeriği */}
      <div className="container mx-auto px-4 py-10" style={{ maxWidth: '1400px' }}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Marka bilgisi */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div
                className="flex items-center justify-center rounded px-2 py-1"
                style={{
                  background: 'linear-gradient(135deg, #16a34a 0%, #22c55e 100%)',
                  fontFamily: 'Oswald, sans-serif',
                }}
              >
                <span style={{ color: '#facc15', fontSize: '18px', fontWeight: 700 }}>A</span>
                <span style={{ color: 'white', fontSize: '18px', fontWeight: 700 }}>R</span>
              </div>
              <div>
                <div style={{ fontFamily: 'Oswald, sans-serif', fontWeight: 700, color: 'white', fontSize: '15px' }}>
                  ARAS MOTO
                </div>
                <div style={{ fontFamily: 'Oswald, sans-serif', color: '#22c55e', fontSize: '10px', letterSpacing: '0.1em' }}>
                  AKSESUAR
                </div>
              </div>
            </div>
            <p style={{ color: '#888', fontSize: '13px', lineHeight: 1.7, fontFamily: 'Source Sans 3, sans-serif' }}>
              Motosiklet aksesuar ve yedek parça sektöründe kaliteli ürünler sunuyoruz.
              Tank pad, sticker, metal ve plastik ürünler ile motosikletinizi kişiselleştirin.
            </p>
            <div className="flex gap-3 mt-4">
              <a
                href="https://wa.me/905001234567"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-9 h-9 rounded transition-colors"
                style={{ background: '#16a34a', color: 'white' }}
              >
                <MessageCircle size={16} />
              </a>
              <a
                href="tel:+905001234567"
                className="flex items-center justify-center w-9 h-9 rounded transition-colors"
                style={{ background: '#1a1a1a', border: '1px solid #333', color: '#aaa' }}
              >
                <Phone size={16} />
              </a>
              <a
                href="mailto:info@arasreklam.com"
                className="flex items-center justify-center w-9 h-9 rounded transition-colors"
                style={{ background: '#1a1a1a', border: '1px solid #333', color: '#aaa' }}
              >
                <Mail size={16} />
              </a>
            </div>
          </div>

          {/* Kategoriler */}
          <div>
            <h4
              style={{
                fontFamily: 'Oswald, sans-serif',
                fontWeight: 600,
                color: 'white',
                fontSize: '14px',
                letterSpacing: '0.08em',
                marginBottom: '16px',
                paddingBottom: '8px',
                borderBottom: '1px solid #222',
              }}
            >
              KATEGORİLER
            </h4>
            <ul className="space-y-2">
              {mainCategories.map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={`/kategori/${cat.id}`}
                    className="flex items-center gap-1.5 text-sm transition-colors"
                    style={{ color: '#888', fontFamily: 'Source Sans 3, sans-serif' }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = '#22c55e')}
                    onMouseLeave={(e) => (e.currentTarget.style.color = '#888')}
                  >
                    <ChevronRight size={12} style={{ color: '#16a34a' }} />
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Hızlı linkler */}
          <div>
            <h4
              style={{
                fontFamily: 'Oswald, sans-serif',
                fontWeight: 600,
                color: 'white',
                fontSize: '14px',
                letterSpacing: '0.08em',
                marginBottom: '16px',
                paddingBottom: '8px',
                borderBottom: '1px solid #222',
              }}
            >
              HIZLI LİNKLER
            </h4>
            <ul className="space-y-2">
              {[
                { label: 'Ana Sayfa', href: '/' },
                { label: 'Tüm Ürünler', href: '/urunler' },
                { label: 'Yeni Ürünler', href: '/urunler?filtre=yeni' },
                { label: 'Popüler Ürünler', href: '/urunler?filtre=populer' },
                { label: 'Fırsat Ürünleri', href: '/kategori/firsat-urunleri' },
                { label: 'İletişim', href: '/iletisim' },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="flex items-center gap-1.5 text-sm transition-colors"
                    style={{ color: '#888', fontFamily: 'Source Sans 3, sans-serif' }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = '#22c55e')}
                    onMouseLeave={(e) => (e.currentTarget.style.color = '#888')}
                  >
                    <ChevronRight size={12} style={{ color: '#16a34a' }} />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* İletişim */}
          <div>
            <h4
              style={{
                fontFamily: 'Oswald, sans-serif',
                fontWeight: 600,
                color: 'white',
                fontSize: '14px',
                letterSpacing: '0.08em',
                marginBottom: '16px',
                paddingBottom: '8px',
                borderBottom: '1px solid #222',
              }}
            >
              İLETİŞİM
            </h4>
            <div className="space-y-3">
              <a
                href="https://wa.me/905001234567"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 group"
              >
                <MessageCircle size={16} style={{ color: '#22c55e', marginTop: '2px', flexShrink: 0 }} />
                <div>
                  <div style={{ color: '#888', fontSize: '11px', fontFamily: 'Source Sans 3, sans-serif' }}>WhatsApp</div>
                  <div style={{ color: '#ccc', fontSize: '13px', fontFamily: 'Source Sans 3, sans-serif' }}>+90 500 123 45 67</div>
                </div>
              </a>
              <a
                href="tel:+905001234567"
                className="flex items-start gap-3"
              >
                <Phone size={16} style={{ color: '#22c55e', marginTop: '2px', flexShrink: 0 }} />
                <div>
                  <div style={{ color: '#888', fontSize: '11px', fontFamily: 'Source Sans 3, sans-serif' }}>Telefon</div>
                  <div style={{ color: '#ccc', fontSize: '13px', fontFamily: 'Source Sans 3, sans-serif' }}>0500 123 45 67</div>
                </div>
              </a>
              <a
                href="mailto:info@arasreklam.com"
                className="flex items-start gap-3"
              >
                <Mail size={16} style={{ color: '#22c55e', marginTop: '2px', flexShrink: 0 }} />
                <div>
                  <div style={{ color: '#888', fontSize: '11px', fontFamily: 'Source Sans 3, sans-serif' }}>E-posta</div>
                  <div style={{ color: '#ccc', fontSize: '13px', fontFamily: 'Source Sans 3, sans-serif' }}>info@arasreklam.com</div>
                </div>
              </a>
              <div className="flex items-start gap-3">
                <MapPin size={16} style={{ color: '#22c55e', marginTop: '2px', flexShrink: 0 }} />
                <div>
                  <div style={{ color: '#888', fontSize: '11px', fontFamily: 'Source Sans 3, sans-serif' }}>Adres</div>
                  <div style={{ color: '#ccc', fontSize: '13px', fontFamily: 'Source Sans 3, sans-serif' }}>Türkiye</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Alt bilgi */}
      <div style={{ borderTop: '1px solid #1a1a1a', background: '#050505' }}>
        <div className="container mx-auto px-4 py-4" style={{ maxWidth: '1400px' }}>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2">
            <p style={{ color: '#555', fontSize: '12px', fontFamily: 'Source Sans 3, sans-serif' }}>
              © 2024 ARAS MOTO AKSESUAR. Tüm hakları saklıdır.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="https://www.shopier.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs transition-colors"
                style={{ color: '#555' }}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#22c55e')}
                onMouseLeave={(e) => (e.currentTarget.style.color = '#555')}
              >
                Shopier Mağazamız
              </a>
              <a
                href="https://www.trendyol.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs transition-colors"
                style={{ color: '#555' }}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#f97316')}
                onMouseLeave={(e) => (e.currentTarget.style.color = '#555')}
              >
                Trendyol Mağazamız
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
