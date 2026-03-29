/*
 * İletişim Sayfası - ARAS MOTO AKSESUAR
 */

import { Phone, Mail, MessageCircle, MapPin, Clock } from 'lucide-react';

export default function Contact() {
  return (
    <div style={{ background: '#111111', minHeight: '100vh' }}>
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
            İLETİŞİM
          </h1>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8" style={{ maxWidth: '1400px' }}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* İletişim bilgileri */}
          <div>
            <h2
              style={{
                fontFamily: 'Oswald, sans-serif',
                fontWeight: 600,
                fontSize: '20px',
                color: 'white',
                letterSpacing: '0.05em',
                marginBottom: '24px',
              }}
            >
              BİZE ULAŞIN
            </h2>

            <div className="space-y-4">
              <a
                href="https://wa.me/905001234567"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded transition-all"
                style={{
                  background: '#1a1a1a',
                  border: '1px solid #222',
                  textDecoration: 'none',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.borderColor = '#16a34a')}
                onMouseLeave={(e) => (e.currentTarget.style.borderColor = '#222')}
              >
                <div
                  className="flex items-center justify-center w-12 h-12 rounded"
                  style={{ background: '#25d366', flexShrink: 0 }}
                >
                  <MessageCircle size={22} color="white" />
                </div>
                <div>
                  <div style={{ color: '#888', fontSize: '11px', fontFamily: 'Source Sans 3, sans-serif', marginBottom: '2px' }}>WhatsApp (Tercih Edilen)</div>
                  <div style={{ color: 'white', fontSize: '16px', fontFamily: 'Oswald, sans-serif', fontWeight: 600 }}>+90 500 123 45 67</div>
                  <div style={{ color: '#22c55e', fontSize: '12px', fontFamily: 'Source Sans 3, sans-serif' }}>Hızlı yanıt için WhatsApp kullanın</div>
                </div>
              </a>

              <a
                href="tel:+905001234567"
                className="flex items-center gap-4 p-4 rounded transition-all"
                style={{ background: '#1a1a1a', border: '1px solid #222', textDecoration: 'none' }}
                onMouseEnter={(e) => (e.currentTarget.style.borderColor = '#16a34a')}
                onMouseLeave={(e) => (e.currentTarget.style.borderColor = '#222')}
              >
                <div
                  className="flex items-center justify-center w-12 h-12 rounded"
                  style={{ background: '#16a34a', flexShrink: 0 }}
                >
                  <Phone size={22} color="white" />
                </div>
                <div>
                  <div style={{ color: '#888', fontSize: '11px', fontFamily: 'Source Sans 3, sans-serif', marginBottom: '2px' }}>Telefon</div>
                  <div style={{ color: 'white', fontSize: '16px', fontFamily: 'Oswald, sans-serif', fontWeight: 600 }}>0500 123 45 67</div>
                </div>
              </a>

              <a
                href="mailto:info@arasreklam.com"
                className="flex items-center gap-4 p-4 rounded transition-all"
                style={{ background: '#1a1a1a', border: '1px solid #222', textDecoration: 'none' }}
                onMouseEnter={(e) => (e.currentTarget.style.borderColor = '#16a34a')}
                onMouseLeave={(e) => (e.currentTarget.style.borderColor = '#222')}
              >
                <div
                  className="flex items-center justify-center w-12 h-12 rounded"
                  style={{ background: '#1d4ed8', flexShrink: 0 }}
                >
                  <Mail size={22} color="white" />
                </div>
                <div>
                  <div style={{ color: '#888', fontSize: '11px', fontFamily: 'Source Sans 3, sans-serif', marginBottom: '2px' }}>E-posta</div>
                  <div style={{ color: 'white', fontSize: '16px', fontFamily: 'Oswald, sans-serif', fontWeight: 600 }}>info@arasreklam.com</div>
                </div>
              </a>

              <div
                className="flex items-center gap-4 p-4 rounded"
                style={{ background: '#1a1a1a', border: '1px solid #222' }}
              >
                <div
                  className="flex items-center justify-center w-12 h-12 rounded"
                  style={{ background: '#374151', flexShrink: 0 }}
                >
                  <Clock size={22} color="white" />
                </div>
                <div>
                  <div style={{ color: '#888', fontSize: '11px', fontFamily: 'Source Sans 3, sans-serif', marginBottom: '2px' }}>Çalışma Saatleri</div>
                  <div style={{ color: 'white', fontSize: '14px', fontFamily: 'Source Sans 3, sans-serif' }}>Hafta içi: 09:00 - 18:00</div>
                  <div style={{ color: '#888', fontSize: '13px', fontFamily: 'Source Sans 3, sans-serif' }}>WhatsApp: 7/24</div>
                </div>
              </div>
            </div>
          </div>

          {/* Mağazalar */}
          <div>
            <h2
              style={{
                fontFamily: 'Oswald, sans-serif',
                fontWeight: 600,
                fontSize: '20px',
                color: 'white',
                letterSpacing: '0.05em',
                marginBottom: '24px',
              }}
            >
              ONLINE MAĞAZALARIMIZ
            </h2>

            <div className="space-y-4">
              <a
                href="https://www.shopier.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-5 rounded transition-all"
                style={{
                  background: 'linear-gradient(135deg, #1a1a1a 0%, #1f2937 100%)',
                  border: '1px solid #333',
                  textDecoration: 'none',
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.borderColor = '#facc15';
                  (e.currentTarget as HTMLAnchorElement).style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.borderColor = '#333';
                  (e.currentTarget as HTMLAnchorElement).style.transform = 'translateY(0)';
                }}
              >
                <div>
                  <div
                    style={{
                      fontFamily: 'Oswald, sans-serif',
                      fontWeight: 700,
                      fontSize: '20px',
                      color: '#facc15',
                      letterSpacing: '0.05em',
                    }}
                  >
                    SHOPİER MAĞAZAMIZ
                  </div>
                  <div style={{ color: '#888', fontSize: '13px', fontFamily: 'Source Sans 3, sans-serif', marginTop: '4px' }}>
                    Güvenli ödeme ile satın alın
                  </div>
                </div>
                <div
                  className="px-4 py-2 font-bold text-sm"
                  style={{
                    background: '#facc15',
                    color: '#111',
                    fontFamily: 'Oswald, sans-serif',
                    letterSpacing: '0.05em',
                    borderRadius: '3px',
                  }}
                >
                  ZİYARET ET
                </div>
              </a>

              <a
                href="https://www.trendyol.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-5 rounded transition-all"
                style={{
                  background: 'linear-gradient(135deg, #1a1a1a 0%, #1f1a15 100%)',
                  border: '1px solid #333',
                  textDecoration: 'none',
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.borderColor = '#f97316';
                  (e.currentTarget as HTMLAnchorElement).style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.borderColor = '#333';
                  (e.currentTarget as HTMLAnchorElement).style.transform = 'translateY(0)';
                }}
              >
                <div>
                  <div
                    style={{
                      fontFamily: 'Oswald, sans-serif',
                      fontWeight: 700,
                      fontSize: '20px',
                      color: '#f97316',
                      letterSpacing: '0.05em',
                    }}
                  >
                    TRENDYOL MAĞAZAMIZ
                  </div>
                  <div style={{ color: '#888', fontSize: '13px', fontFamily: 'Source Sans 3, sans-serif', marginTop: '4px' }}>
                    Trendyol güvencesiyle alışveriş yapın
                  </div>
                </div>
                <div
                  className="px-4 py-2 font-bold text-sm"
                  style={{
                    background: '#f97316',
                    color: 'white',
                    fontFamily: 'Oswald, sans-serif',
                    letterSpacing: '0.05em',
                    borderRadius: '3px',
                  }}
                >
                  ZİYARET ET
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
