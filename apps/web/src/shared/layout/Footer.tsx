import React from 'react';
import {
  Phone,
  MessageCircle,
  MapPin,
  Clock,
  ShieldCheck,
  Award,
  CreditCard,
  Truck
} from 'lucide-react';

interface FooterProps {
  onOpenHotelLookup: () => void;
  onOpenPhotoConsult: () => void;
  onOpenOrderTracking?: () => void;
  onOpenServiceHistory?: () => void;
  onOpenWarranty?: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenHotelLookup,
  onOpenPhotoConsult,
  onOpenOrderTracking,
  onOpenServiceHistory,
  onOpenWarranty
}) => {
  return (
    <footer className="bg-slate-900 border-t border-slate-800 text-slate-400 text-xs">
      {/* Trust Badges Bar */}
      <div className="border-b border-slate-200 bg-white py-6 text-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div className="flex items-center justify-center gap-2">
              <ShieldCheck className="w-6 h-6 text-emerald-600 shrink-0" />
              <div className="text-left">
                <span className="font-black text-slate-900 block text-xs">%100 Orijinal Ürün</span>
                <span className="text-[10px] text-slate-500 font-semibold">Distribütör Garantisi & Yeni DOT</span>
              </div>
            </div>

            <div className="flex items-center justify-center gap-2">
              <Award className="w-6 h-6 text-red-600 shrink-0" />
              <div className="text-left">
                <span className="font-black text-slate-900 block text-xs">Yetkili Montaj Noktası</span>
                <span className="text-[10px] text-slate-500 font-semibold">Lazerli 3D Rot & Balans</span>
              </div>
            </div>

            <div className="flex items-center justify-center gap-2">
              <CreditCard className="w-6 h-6 text-blue-600 shrink-0" />
              <div className="text-left">
                <span className="font-black text-slate-900 block text-xs">Vade Farksız Taksit</span>
                <span className="text-[10px] text-slate-500 font-semibold">Tüm Kredi Kartlarına Peşin Fiyatına</span>
              </div>
            </div>

            <div className="flex items-center justify-center gap-2">
              <Truck className="w-6 h-6 text-slate-700 shrink-0" />
              <div className="text-left">
                <span className="font-black text-slate-900 block text-xs">Hızlı & Güvenli Teslimat</span>
                <span className="text-[10px] text-slate-500 font-semibold">Aynı Gün Montaj veya Kargo</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Brand & Summary */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-red-600 flex items-center justify-center font-black text-white text-xl">
                LP
              </div>
              <span className="text-lg font-black text-white">LASTİKPOINT</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed font-medium">
              Aracınıza uygun lastiği teknik AB etiketleri, DOT üretim yılı garantisi ve plaka entegreli lastik oteli güvencesiyle sunan yeni nesil platform.
            </p>
            <div className="flex items-center gap-2 text-xs font-mono text-red-400 font-bold">
              <Clock className="w-4 h-4 shrink-0" />
              <span>Pzt - Cmt: 08:30 - 19:30</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Hızlı Erişim</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#catalog-section" className="hover:text-white transition-colors">
                  Lastik Arama Motoru
                </a>
              </li>
              <li>
                <button onClick={onOpenPhotoConsult} className="hover:text-white transition-colors">
                  Ebadımı Bilmiyorum / Fotoğrafla Sor
                </button>
              </li>
              {onOpenOrderTracking && (
                <li>
                  <button onClick={onOpenOrderTracking} className="hover:text-red-400 font-bold transition-colors text-red-500">
                    Sipariş & Randevu Takip / Revize
                  </button>
                </li>
              )}
              {onOpenServiceHistory && (
                <li>
                  <button onClick={onOpenServiceHistory} className="hover:text-blue-400 font-bold transition-colors text-slate-300">
                    Araç Servis Karnesi (CRM Geçmişi)
                  </button>
                </li>
              )}
              {onOpenWarranty && (
                <li>
                  <button onClick={onOpenWarranty} className="hover:text-amber-400 font-bold transition-colors text-slate-300">
                    Garanti Sorgula & Arıza Masası
                  </button>
                </li>
              )}
              <li>
                <a href="#services-section" className="hover:text-white transition-colors">
                  3D Bilgisayarlı Rot Ayarı
                </a>
              </li>
              <li>
                <a href="#services-section" className="hover:text-white transition-colors">
                  Mobil Montaj & Vale Hizmeti
                </a>
              </li>
            </ul>
          </div>

          {/* Brands */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Markalar</h4>
            <div className="flex flex-wrap gap-1.5 text-[11px]">
              {['Petlas', 'Lassa', 'Continental', 'Michelin', 'Goodyear', 'Pirelli', 'Bridgestone', 'Hankook'].map((b) => (
                <span key={b} className="bg-slate-800 px-2.5 py-1 rounded-lg border border-slate-700 text-slate-300 font-semibold">
                  {b}
                </span>
              ))}
            </div>
          </div>

          {/* Contact & Support */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Müşteri Destek & Servis</h4>
            <div className="space-y-2.5 text-xs">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                <span>Oto Sanayi Sitesi, 24. Blok No: 12, İstanbul</span>
              </div>
              <div className="flex items-center gap-2 text-white font-bold">
                <Phone className="w-4 h-4 text-red-500 shrink-0" />
                <span>0850 300 00 00</span>
              </div>
              <div className="flex items-center gap-2 text-emerald-400 font-bold">
                <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                <a
                  href="https://wa.me/905420000000"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  WhatsApp Usta Hattı: 0542 000 00 00
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-slate-500">
          <p>© 2026 LastikPoint. Tüm hakları saklıdır. Petlas ve yetkili distribütör bayisidir.</p>
          <div className="flex gap-4">
            <span className="hover:underline cursor-pointer">Gizlilik Politikası</span>
            <span className="hover:underline cursor-pointer">KVKK Aydınlatma Metni</span>
            <span className="hover:underline cursor-pointer">Mesafeli Satış Sözleşmesi</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
