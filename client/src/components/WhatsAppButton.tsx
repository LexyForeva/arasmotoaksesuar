/*
 * WhatsApp sabit butonu - sağ alt köşede
 */

import { MessageCircle } from 'lucide-react';

export default function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/905001234567?text=Merhaba, ürünleriniz hakkında bilgi almak istiyorum."
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 px-4 py-3 rounded-full shadow-lg transition-all"
      style={{
        background: '#25d366',
        color: 'white',
        boxShadow: '0 4px 20px rgba(37, 211, 102, 0.4)',
        fontFamily: 'Oswald, sans-serif',
        fontWeight: 600,
        letterSpacing: '0.05em',
        fontSize: '14px',
        textDecoration: 'none',
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLAnchorElement).style.background = '#1da851';
        (e.currentTarget as HTMLAnchorElement).style.transform = 'scale(1.05)';
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLAnchorElement).style.background = '#25d366';
        (e.currentTarget as HTMLAnchorElement).style.transform = 'scale(1)';
      }}
    >
      <MessageCircle size={20} />
      <span className="hidden sm:inline">WhatsApp Destek</span>
    </a>
  );
}
