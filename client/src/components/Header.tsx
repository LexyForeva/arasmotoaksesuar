/*
 * Header - ARAS MOTO AKSESUAR
 * Design: Üst bilgi barı + Logo/Arama + Yeşil nav barı + dropdown menüler
 * Colors: Siyah (#111) üst, Yeşil (#16a34a) nav, Sarı (#facc15) vurgular
 */

import { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'wouter';
import { Search, Phone, Mail, MessageCircle, ChevronDown, Menu, X } from 'lucide-react';
import { categories } from '@/lib/data';

// Marka verileri
const brands = [
  { 
    id: 'bmw', 
    name: 'BMW', 
    logo: '/logos/Bmw.png', 
    models: [
      'F 650 GS', 'F 700 GS', 'F 750 GS', 'F 800 GS', 'F 850 GS', 'F 900 R', 'F 900 XR',
      'G 310 GS', 'G 310 R', 'G 650 GS',
      'K 1200 GT', 'K 1200 LT', 'K 1200 R', 'K 1200 S', 'K 1300 GT', 'K 1300 R', 'K 1300 S', 'K 1600 B', 'K 1600 GT', 'K 1600 GTL',
      'R 1150 GS', 'R 1150 R', 'R 1150 RT', 'R 1200 C', 'R 1200 GS', 'R 1200 R', 'R 1200 RS', 'R 1200 RT', 'R 1250 GS', 'R 1250 R', 'R 1250 RS', 'R 1250 RT',
      'R 18', 'R 850 R', 'R 900 RT', 'R NINE T',
      'S 1000 R', 'S 1000 RR', 'S 1000 XR',
      'C 400 GT', 'C 400 X', 'C 600 Sport', 'C 650 GT', 'C 650 Sport', 'C Evolution',
      'UNIVERSAL'
    ]
  },
  { 
    id: 'honda', 
    name: 'HONDA', 
    logo: '/logos/honda.png', 
    models: [
      'CB 125 F', 'CB 125 R', 'CB 150 R', 'CB 190 R', 'CB 250 F', 'CB 300 F', 'CB 300 R', 'CB 500 F', 'CB 500 X', 'CB 600 F Hornet', 'CB 650 F', 'CB 650 R', 'CB 900 F Hornet', 'CB 1000 R', 'CB 1100', 'CB 1300',
      'CBF 125', 'CBF 150', 'CBF 190 R', 'CBF 250', 'CBF 500', 'CBF 600', 'CBF 1000',
      'CBR 125 R', 'CBR 150 R', 'CBR 250 R', 'CBR 300 R', 'CBR 500 R', 'CBR 600 F', 'CBR 600 RR', 'CBR 650 F', 'CBR 650 R', 'CBR 900 RR', 'CBR 1000 RR', 'CBR 1100 XX',
      'CRF 250 L', 'CRF 250 Rally', 'CRF 300 L', 'CRF 450 L', 'CRF 1000 L Africa Twin', 'CRF 1100 L Africa Twin',
      'CTX 700', 'CTX 1300',
      'Dio', 'Forza 125', 'Forza 300', 'Forza 350', 'Forza 750',
      'Goldwing', 'Grom', 'Integra 700', 'Integra 750',
      'MSX 125', 'NC 700 S', 'NC 700 X', 'NC 750 S', 'NC 750 X',
      'PCX 125', 'PCX 150', 'PCX 160',
      'Rebel 300', 'Rebel 500', 'Rebel 1100',
      'SH 125', 'SH 150', 'SH 300', 'SH 350',
      'Shadow 750', 'ST 1300', 'Transalp 700', 'VFR 800', 'VFR 1200', 'VT 750', 'VTX 1300', 'VTX 1800',
      'X-ADV 750',
      'UNIVERSAL'
    ]
  },
  { 
    id: 'yamaha', 
    name: 'YAMAHA', 
    logo: '/logos/Yamaha.png', 
    models: [
      'Aerox 155', 'BWS 125',
      'Crypton 110', 'Crypton 115',
      'Fazer 150', 'Fazer 250', 'Fazer 600', 'Fazer 1000', 'FJR 1300', 'FZ 150', 'FZ 16', 'FZ 25', 'FZ 6', 'FZ 07', 'FZ 09', 'FZ 1', 'FZ 8', 'FZ-S',
      'Majesty 125', 'Majesty 400', 'Maxam', 'MT-03', 'MT-07', 'MT-09', 'MT-10', 'MT-125', 'MT-15', 'MT-25',
      'NMAX 125', 'NMAX 155',
      'R1', 'R15', 'R25', 'R3', 'R6', 'R7',
      'Ray ZR', 'Royal Star',
      'SCR 950',
      'Super Tenere 1200',
      'T-Max 500', 'T-Max 530', 'T-Max 560',
      'Tracer 700', 'Tracer 900', 'Tracer 9 GT',
      'Tricity 125', 'Tricity 155', 'Tricity 300',
      'V-Max', 'V-Star 650', 'V-Star 950', 'V-Star 1100', 'V-Star 1300',
      'WR 250 R', 'WR 250 X',
      'X-Max 125', 'X-Max 250', 'X-Max 300', 'X-Max 400',
      'XJ6', 'XJR 1300', 'XT 660', 'XTZ 125', 'XTZ 150', 'XTZ 250', 'XTZ 660',
      'XV 950', 'XVS 650', 'XVS 950', 'XVS 1100', 'XVS 1300',
      'YBR 125', 'YS 250 Fazer',
      'YZF 600 R Thundercat', 'YZF-R1', 'YZF-R15', 'YZF-R25', 'YZF-R3', 'YZF-R6', 'YZF-R7',
      'UNIVERSAL'
    ]
  },
  { 
    id: 'bajaj', 
    name: 'BAJAJ', 
    logo: '/logos/Bajaj (1).png', 
    models: [
      'Avenger 150', 'Avenger 180', 'Avenger 200', 'Avenger 220', 'Avenger 400',
      'Boxer 150',
      'CT 100', 'CT 110',
      'Discover 100', 'Discover 125', 'Discover 150', 'Discover 180',
      'Dominar 200', 'Dominar 250', 'Dominar 400',
      'Platina 100', 'Platina 110',
      'Pulsar 125', 'Pulsar 135 LS', 'Pulsar 150', 'Pulsar 180', 'Pulsar 200', 'Pulsar 220', 'Pulsar 250', 'Pulsar AS 150', 'Pulsar AS 200', 'Pulsar NS 125', 'Pulsar NS 160', 'Pulsar NS 200', 'Pulsar RS 200',
      'V12', 'V15',
      'UNIVERSAL'
    ]
  },
  { 
    id: 'kawasaki', 
    name: 'KAWASAKİ', 
    logo: '/logos/kawasaki.png', 
    models: [
      'ER-5', 'ER-6f', 'ER-6n',
      'Eliminator 125', 'Eliminator 400',
      'KLE 500', 'KLR 650', 'KLX 110', 'KLX 125', 'KLX 140', 'KLX 150', 'KLX 230', 'KLX 250', 'KLX 300', 'KLX 450',
      'Ninja 125', 'Ninja 250', 'Ninja 300', 'Ninja 400', 'Ninja 500', 'Ninja 600', 'Ninja 650', 'Ninja 1000', 'Ninja H2', 'Ninja H2 SX', 'Ninja ZX-6R', 'Ninja ZX-10R', 'Ninja ZX-12R', 'Ninja ZX-14R',
      'Versys 300', 'Versys 650', 'Versys 1000',
      'Vulcan 500', 'Vulcan 650', 'Vulcan 900', 'Vulcan 1500', 'Vulcan 1600', 'Vulcan 1700', 'Vulcan 2000', 'Vulcan S',
      'W175', 'W230', 'W800',
      'Z125', 'Z250', 'Z300', 'Z400', 'Z500', 'Z650', 'Z750', 'Z800', 'Z900', 'Z1000', 'Z1000 SX', 'Z H2',
      'ZRX 1100', 'ZRX 1200',
      'ZX-6R', 'ZX-10R', 'ZX-12R', 'ZX-14R',
      'UNIVERSAL'
    ]
  },
  { 
    id: 'ktm', 
    name: 'KTM', 
    logo: '/logos/KTM (1).png', 
    models: [
      '125 Duke', '200 Duke', '250 Duke', '390 Duke', '690 Duke', '790 Duke', '890 Duke', '990 Duke', '1290 Super Duke',
      '125 RC', '200 RC', '250 RC', '390 RC', '690 RC', '790 RC', '890 RC',
      '125 Adventure', '250 Adventure', '390 Adventure', '790 Adventure', '890 Adventure', '1090 Adventure', '1190 Adventure', '1290 Super Adventure',
      '690 Enduro', '690 SMC', '790 SMC',
      'EXC 125', 'EXC 250', 'EXC 300', 'EXC 350', 'EXC 450', 'EXC 500',
      'SX 85', 'SX 125', 'SX 150', 'SX 250', 'SX 350', 'SX 450',
      'SX-F 250', 'SX-F 350', 'SX-F 450',
      'XC 150', 'XC 250', 'XC 300',
      'XC-F 250', 'XC-F 350', 'XC-F 450',
      'XC-W 150', 'XC-W 250', 'XC-W 300',
      'UNIVERSAL'
    ]
  },
  { 
    id: 'suzuki', 
    name: 'SUZUKİ', 
    logo: '/logos/suzuki (1).png', 
    models: [
      'Address 110',
      'Bandit 600', 'Bandit 650', 'Bandit 1200', 'Bandit 1250',
      'Boulevard C50', 'Boulevard C90', 'Boulevard M50', 'Boulevard M90', 'Boulevard M109R', 'Boulevard S40', 'Boulevard S50', 'Boulevard S83',
      'Burgman 125', 'Burgman 200', 'Burgman 400', 'Burgman 650',
      'DR 200', 'DR 350', 'DR 650', 'DR-Z 400',
      'EN 125',
      'GN 125', 'GN 250',
      'GS 500', 'GSF 600 Bandit', 'GSF 650 Bandit', 'GSF 1200 Bandit', 'GSF 1250 Bandit',
      'GSR 600', 'GSR 750',
      'GSX 1300 R Hayabusa', 'GSX 1400', 'GSX 250 R', 'GSX 600 F', 'GSX 750 F', 'GSX 8 S', 'GSX-R 125', 'GSX-R 150', 'GSX-R 600', 'GSX-R 750', 'GSX-R 1000', 'GSX-S 125', 'GSX-S 150', 'GSX-S 750', 'GSX-S 1000',
      'Gixxer 150', 'Gixxer 250', 'Gixxer SF 150', 'Gixxer SF 250',
      'Gladius 650',
      'Hayabusa',
      'Intruder 125', 'Intruder 150', 'Intruder 800', 'Intruder 1400', 'Intruder 1500', 'Intruder 1800',
      'Katana',
      'RM 85', 'RM 125', 'RM 250', 'RM-Z 250', 'RM-Z 450',
      'SV 650', 'SV 1000',
      'TU 250',
      'V-Strom 250', 'V-Strom 650', 'V-Strom 1000', 'V-Strom 1050',
      'VL 800 Volusia', 'VL 1500 Intruder', 'VZ 800 Marauder',
      'UNIVERSAL'
    ]
  },
  { 
    id: 'mondial', 
    name: 'MONDİAL', 
    logo: '/logos/mondial.png', 
    models: [
      'HPS 125', 'HPS 150', 'HPS 250',
      'HD 125', 'HD 150', 'HD 250', 'HD 254i',
      'Drift 150', 'Drift 250',
      'MX 125', 'MX 150',
      'QJ 150', 'QJ 250',
      'ZNT 125', 'ZNT 150',
      'UNIVERSAL'
    ]
  },
  { 
    id: 'voge', 
    name: 'VOGE', 
    logo: '/logos/VOGE (1).png', 
    models: [
      '125 AC', '125 R',
      '300 AC', '300 DS', '300 R', '300 Rally',
      '500 AC', '500 DS', '500 R', '500 Rally',
      '650 DS', '650 DSX',
      '900 DS', '900 DSX',
      'ER-10',
      'UNIVERSAL'
    ]
  },
  { 
    id: 'cfmoto', 
    name: 'CF MOTO', 
    logo: '/logos/cfmoto.png', 
    models: [
      '150 NK', '250 NK', '300 NK', '400 NK', '650 NK', '700 CL-X',
      '250 SR', '300 SR', '450 SR',
      '300 SS',
      '450 MT', '650 MT', '800 MT',
      '500 CL-X', '650 GT',
      '800 NK',
      'CForce 450', 'CForce 520', 'CForce 625', 'CForce 850', 'CForce 1000',
      'UForce 1000',
      'ZForce 950',
      'UNIVERSAL'
    ]
  },
  { 
    id: 'rks', 
    name: 'RKS', 
    logo: '/logos/rkslogo.png', 
    models: [
      'RK 125', 'RK 150', 'RK 200', 'RK 250',
      'RS 125', 'RS 150', 'RS 200',
      'RX 125', 'RX 150',
      'XF 125', 'XF 150',
      'UNIVERSAL'
    ]
  },
  { 
    id: 'kuba', 
    name: 'KUBA', 
    logo: '/logos/kuba.png', 
    models: [
      'Superlight 125', 'Superlight 150', 'Superlight 200',
      'Panther 125', 'Panther 150',
      'Racer 125', 'Racer 150',
      'Street 125', 'Street 150',
      'Xtreme 125', 'Xtreme 150',
      'UNIVERSAL'
    ]
  },
  { 
    id: 'arora', 
    name: 'ARORA', 
    logo: '/logos/ARORA (1).png', 
    models: [
      'AR 50', 'AR 100', 'AR 125', 'AR 150', 'AR 200', 'AR 250',
      'Cappucino 50', 'Cappucino 125', 'Cappucino 150',
      'UNIVERSAL'
    ]
  },
  { 
    id: 'kanuni', 
    name: 'KANUNİ', 
    logo: '/logos/Kanuni (1).png', 
    models: [
      'Kanuni 125', 'Kanuni 150', 'Kanuni 200', 'Kanuni 250',
      'Cheetah 125', 'Cheetah 150',
      'Falcon 125', 'Falcon 150',
      'UNIVERSAL'
    ]
  },
  { 
    id: 'tvs', 
    name: 'TVS', 
    logo: '/logos/TVS.png', 
    models: [
      'Apache RTR 160', 'Apache RTR 180', 'Apache RTR 200', 'Apache RTR 310',
      'Apache RR 310',
      'Jupiter 110', 'Jupiter 125',
      'Ntorq 125',
      'Radeon 110',
      'Raider 125',
      'Sport 100',
      'Star City 110',
      'XL 100',
      'UNIVERSAL'
    ]
  },
  { 
    id: 'vespa', 
    name: 'VESPA', 
    logo: '/logos/Vespa (1).png', 
    models: [
      'GTS 125', 'GTS 150', 'GTS 250', 'GTS 300', 'GTS Super 125', 'GTS Super 150', 'GTS Super 300',
      'GTV 250', 'GTV 300',
      'LX 50', 'LX 125', 'LX 150',
      'LXV 125', 'LXV 150',
      'Primavera 50', 'Primavera 125', 'Primavera 150',
      'PX 125', 'PX 150', 'PX 200',
      'S 50', 'S 125', 'S 150',
      'Sprint 50', 'Sprint 125', 'Sprint 150',
      'UNIVERSAL'
    ]
  },
  { 
    id: 'benelli', 
    name: 'BENELLİ', 
    logo: '/logos/Benelli.png', 
    models: [
      'BN 125', 'BN 150', 'BN 251', 'BN 302', 'BN 600', 'BN 600i', 'BN 600 GT',
      'Imperiale 400',
      'Leoncino 250', 'Leoncino 500', 'Leoncino 800',
      'Motobi 125', 'Motobi 200',
      'TNT 125', 'TNT 135', 'TNT 150', 'TNT 25', 'TNT 300', 'TNT 600', 'TNT 600i', 'TNT 899', 'TNT 1130',
      'TNT R 160',
      'Tornado 125', 'Tornado 252', 'Tornado 302',
      'TRK 251', 'TRK 502', 'TRK 502 X',
      'UNIVERSAL'
    ]
  },
  { 
    id: 'hero', 
    name: 'HERO', 
    logo: '/logos/Hero-logo (1).png', 
    models: [
      'Achiever 150',
      'Xtreme 160R', 'Xtreme 200R', 'Xtreme 200S',
      'Glamour 125',
      'HF 100', 'HF Deluxe',
      'Ignitor 125',
      'Karizma R', 'Karizma ZMR',
      'Maestro Edge 110', 'Maestro Edge 125',
      'Passion Pro', 'Passion X Pro',
      'Pleasure 100', 'Pleasure 110',
      'Splendor Plus', 'Splendor iSmart',
      'Super Splendor',
      'Xpulse 200', 'Xpulse 200T',
      'UNIVERSAL'
    ]
  },
  { 
    id: 'hyosung', 
    name: 'HYOSUNG', 
    logo: '/logos/Hyosung.png', 
    models: [
      'Aquila 125', 'Aquila 250', 'Aquila 650',
      'Comet 125', 'Comet 250', 'Comet 650',
      'GT 125', 'GT 125R', 'GT 250', 'GT 250R', 'GT 650', 'GT 650R',
      'GV 125', 'GV 250', 'GV 650',
      'ST7',
      'UNIVERSAL'
    ]
  },
  { 
    id: 'musatti', 
    name: 'MUSATTI', 
    logo: '/logos/MUSATTI.png', 
    models: [
      'Strada 125', 'Strada 150', 'Strada 200',
      'Trofeo 125', 'Trofeo 150',
      'UNIVERSAL'
    ]
  },
];

export default function Header() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [activeBrand, setActiveBrand] = useState<string>('bmw');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [, navigate] = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/urunler?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  const navCategories = categories.filter(c =>
    ['markalar','tank-pad','3d-sticker','sticker','metal-urunler','plastik-urunler','jant-seridi','koruma-takozu','tekstil','firsat-urunleri'].includes(c.id)
  );

  return (
    <header className="sticky top-0 z-50 w-full" style={{ background: '#111111' }}>
      {/* Üst bilgi barı */}
      <div style={{ background: '#0a0a0a', borderBottom: '1px solid #222' }}>
        <div className="container mx-auto px-4" style={{ maxWidth: '1400px' }}>
          <div className="flex items-center justify-between py-1.5 text-xs">
            <div className="flex items-center gap-4">
              <a
                href="https://wa.me/905453505841"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 transition-colors"
                style={{ color: '#22c55e' }}
              >
                <MessageCircle size={13} />
                <span>+90 545 350 58 41</span>
              </a>
              <a
                href="tel:+905453505841"
                className="flex items-center gap-1.5 transition-colors hover:text-white"
                style={{ color: '#aaa' }}
              >
                <Phone size={13} />
                <span>0545 350 58 41</span>
              </a>
              <a
                href="mailto:info@arasreklam.com"
                className="hidden sm:flex items-center gap-1.5 transition-colors hover:text-white"
                style={{ color: '#aaa' }}
              >
                <Mail size={13} />
                <span>info@arasreklam.com</span>
              </a>
            </div>
            <div className="flex items-center gap-3" style={{ color: '#aaa' }}>
            </div>
          </div>
        </div>
      </div>

      {/* Logo + Arama barı */}
      <div style={{ background: '#111111', borderBottom: '1px solid #1f1f1f' }}>
        <div className="container mx-auto px-4" style={{ maxWidth: '1400px' }}>
          <div className="flex items-center gap-4 py-3">
            {/* Logo */}
            <Link href="/" className="flex-shrink-0 flex items-center gap-2">
              <div
                className="flex items-center justify-center rounded font-bold text-sm px-2 py-1"
                style={{
                  background: 'linear-gradient(135deg, #16a34a 0%, #22c55e 100%)',
                  fontFamily: 'Oswald, sans-serif',
                  letterSpacing: '0.05em',
                  minWidth: '48px',
                }}
              >
                <span style={{ color: '#facc15', fontSize: '18px', lineHeight: 1 }}>A</span>
                <span style={{ color: 'white', fontSize: '18px', lineHeight: 1 }}>R</span>
              </div>
              <div className="hidden sm:block">
                <div
                  style={{
                    fontFamily: 'Oswald, sans-serif',
                    fontWeight: 700,
                    fontSize: '16px',
                    color: 'white',
                    lineHeight: 1.1,
                    letterSpacing: '0.05em',
                  }}
                >
                  ARAS MOTO
                </div>
                <div
                  style={{
                    fontFamily: 'Oswald, sans-serif',
                    fontWeight: 400,
                    fontSize: '11px',
                    color: '#22c55e',
                    letterSpacing: '0.1em',
                  }}
                >
                  AKSESUAR
                </div>
              </div>
            </Link>

            {/* Arama */}
            <form onSubmit={handleSearch} className="flex-1 max-w-2xl mx-auto">
              <div className="relative flex">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Ürün adı veya kategori arayın..."
                  className="w-full px-4 py-2.5 text-sm outline-none"
                  style={{
                    background: '#1a1a1a',
                    border: '1px solid #333',
                    borderRight: 'none',
                    borderRadius: '4px 0 0 4px',
                    color: 'white',
                    fontFamily: 'Source Sans 3, sans-serif',
                  }}
                />
                <button
                  type="submit"
                  className="px-4 flex items-center justify-center transition-colors"
                  style={{
                    background: '#16a34a',
                    border: '1px solid #16a34a',
                    borderRadius: '0 4px 4px 0',
                    color: 'white',
                  }}
                >
                  <Search size={18} />
                </button>
              </div>
            </form>

            {/* İletişim ikonları - desktop */}
            <div className="hidden lg:flex items-center gap-3">
              <a
                href="https://wa.me/905453505841"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-3 py-2 rounded text-sm font-medium transition-all"
                style={{
                  background: '#16a34a',
                  color: 'white',
                  fontFamily: 'Oswald, sans-serif',
                  letterSpacing: '0.05em',
                }}
              >
                <MessageCircle size={16} />
                <span>WhatsApp</span>
              </a>
            </div>

            {/* Mobil menü butonu */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded"
              style={{ color: 'white', background: '#1a1a1a' }}
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Yeşil navigasyon barı */}
      <div
        ref={dropdownRef}
        style={{ background: '#16a34a' }}
        className="hidden lg:block"
      >
        <div className="container mx-auto px-4" style={{ maxWidth: '1400px' }}>
          <nav className="flex items-center">
            {navCategories.map((cat) => (
              <div
                key={cat.id}
                className="relative"
                onMouseEnter={() => setActiveDropdown(cat.id)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <Link
                  href={cat.id === 'markalar' ? '#' : `/kategori/${cat.id}`}
                  className="flex items-center gap-1 px-3 py-3 text-sm font-semibold transition-colors whitespace-nowrap"
                  style={{
                    fontFamily: 'Oswald, sans-serif',
                    letterSpacing: '0.05em',
                    color: 'white',
                    background: activeDropdown === cat.id ? '#15803d' : 'transparent',
                  }}
                  onClick={(e) => cat.id === 'markalar' && e.preventDefault()}
                >
                  {cat.name}
                  {(cat.subcategories || cat.id === 'markalar') && <ChevronDown size={13} />}
                </Link>

                {/* MARKALAR MEGA MENU */}
                {cat.id === 'markalar' && activeDropdown === 'markalar' && (
                  <div
                    className="absolute top-full left-0 z-50 shadow-2xl"
                    style={{
                      background: '#111111',
                      border: '1px solid #333',
                      borderTop: '2px solid #16a34a',
                      width: '900px',
                      maxHeight: '500px',
                    }}
                  >
                    <div className="flex">
                      {/* Sol taraf - Markalar */}
                      <div
                        className="w-64 overflow-y-auto"
                        style={{
                          background: '#0a0a0a',
                          borderRight: '1px solid #222',
                          maxHeight: '500px',
                        }}
                      >
                        {brands.map((brand) => (
                          <div
                            key={brand.id}
                            className="flex items-center gap-3 px-4 py-3 cursor-pointer transition-colors border-b"
                            style={{
                              background: activeBrand === brand.id ? '#1a1a1a' : 'transparent',
                              borderColor: '#1a1a1a',
                              borderLeft: activeBrand === brand.id ? '3px solid #16a34a' : '3px solid transparent',
                            }}
                            onMouseEnter={() => setActiveBrand(brand.id)}
                          >
                            <div
                              className="w-12 h-12 flex items-center justify-center flex-shrink-0"
                            >
                              <img
                                src={brand.logo}
                                alt={brand.name}
                                className="w-full h-full object-contain"
                              />
                            </div>
                            <span
                              style={{
                                fontFamily: 'Oswald, sans-serif',
                                fontSize: '13px',
                                fontWeight: 600,
                                color: activeBrand === brand.id ? '#22c55e' : '#ccc',
                                letterSpacing: '0.05em',
                              }}
                            >
                              {brand.name}
                            </span>
                          </div>
                        ))}
                      </div>

                      {/* Sağ taraf - Modeller */}
                      <div className="flex-1 p-4 overflow-y-auto" style={{ maxHeight: '500px' }}>
                        <div
                          className="mb-3 pb-2"
                          style={{
                            borderBottom: '1px solid #222',
                            fontFamily: 'Oswald, sans-serif',
                            fontSize: '14px',
                            fontWeight: 600,
                            color: '#22c55e',
                            letterSpacing: '0.05em',
                          }}
                        >
                          {brands.find(b => b.id === activeBrand)?.name} MODELLERİ
                        </div>
                        <div className="grid grid-cols-3 gap-2">
                          {brands.find(b => b.id === activeBrand)?.models.map((model) => (
                            <Link
                              key={model}
                              href={`/urunler?marka=${activeBrand}&model=${encodeURIComponent(model)}`}
                              className="flex items-center gap-2 px-3 py-2 rounded transition-all"
                              style={{
                                background: '#1a1a1a',
                                border: '1px solid #222',
                                fontFamily: 'Source Sans 3, sans-serif',
                                fontSize: '12px',
                                color: '#ccc',
                              }}
                              onMouseEnter={(e) => {
                                (e.currentTarget as HTMLAnchorElement).style.borderColor = '#16a34a';
                                (e.currentTarget as HTMLAnchorElement).style.color = '#22c55e';
                              }}
                              onMouseLeave={(e) => {
                                (e.currentTarget as HTMLAnchorElement).style.borderColor = '#222';
                                (e.currentTarget as HTMLAnchorElement).style.color = '#ccc';
                              }}
                              onClick={() => setActiveDropdown(null)}
                            >
                              <div
                                className="w-2 h-2 rounded-full"
                                style={{ background: '#16a34a' }}
                              />
                              {model}
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Normal Dropdown */}
                {cat.subcategories && cat.id !== 'markalar' && activeDropdown === cat.id && (
                  <div
                    className="absolute top-full left-0 z-50 min-w-48 py-1 shadow-xl"
                    style={{
                      background: '#111111',
                      border: '1px solid #333',
                      borderTop: '2px solid #16a34a',
                    }}
                  >
                    {cat.subcategories.map((sub) => (
                      <Link
                        key={sub}
                        href={`/kategori/${cat.id}?alt=${encodeURIComponent(sub)}`}
                        className="block px-4 py-2 text-sm transition-colors"
                        style={{
                          color: '#ccc',
                          fontFamily: 'Source Sans 3, sans-serif',
                        }}
                        onMouseEnter={(e) => {
                          (e.target as HTMLElement).style.color = '#facc15';
                          (e.target as HTMLElement).style.background = '#1a1a1a';
                        }}
                        onMouseLeave={(e) => {
                          (e.target as HTMLElement).style.color = '#ccc';
                          (e.target as HTMLElement).style.background = 'transparent';
                        }}
                      >
                        {sub}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>
        </div>
      </div>

      {/* Mobil menü */}
      {mobileMenuOpen && (
        <div
          className="lg:hidden"
          style={{ background: '#111111', borderTop: '2px solid #16a34a' }}
        >
          <div className="container mx-auto px-4 py-3">
            {navCategories.map((cat) => (
              <Link
                key={cat.id}
                href={`/kategori/${cat.id}`}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between py-3 border-b text-sm font-semibold"
                style={{
                  borderColor: '#222',
                  color: 'white',
                  fontFamily: 'Oswald, sans-serif',
                  letterSpacing: '0.05em',
                }}
              >
                <span>{cat.name}</span>
                {cat.subcategories && <ChevronDown size={14} style={{ color: '#22c55e' }} />}
              </Link>
            ))}
            <div className="pt-3 flex flex-col gap-2">
              <a
                href="https://wa.me/905453505841"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2.5 rounded text-sm font-semibold"
                style={{ background: '#16a34a', color: 'white', fontFamily: 'Oswald, sans-serif' }}
              >
                <MessageCircle size={16} />
                WhatsApp ile İletişim
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
