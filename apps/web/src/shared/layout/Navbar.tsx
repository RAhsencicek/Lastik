import React from 'react';
import {
  Phone,
  MessageCircle,
  ShoppingBag,
  Wrench,
  Search,
  ShieldCheck,
  CalendarCheck,
  Camera,
  Clock,
  Car,
  Package,
  FileSpreadsheet
} from 'lucide-react';
import { CartItem } from '../types';

interface NavbarProps {
  cartItems: CartItem[];
  onOpenCart: () => void;
  onOpenHotelLookup: () => void;
  onOpenPhotoConsult: () => void;
  onOpenAppointment: () => void;
  onOpenOrderTracking: () => void;
  onOpenServiceHistory: () => void;
  onOpenWarranty: () => void;
  onNavigateSection: (sectionId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  cartItems,
  onOpenCart,
  onOpenHotelLookup,
  onOpenPhotoConsult,
  onOpenAppointment,
  onOpenOrderTracking,
  onOpenServiceHistory,
  onOpenWarranty,
  onNavigateSection
}) => {
  const totalItemsCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-250 shadow-sm text-slate-900">
      {/* Top Bar - Clean Corporate Style (Petlas inspired) */}
      <div className="bg-slate-900 text-slate-200 text-xs py-2 px-4 border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5 text-red-400 font-bold">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
              <span>Yetkili Satış & Montaj Noktası</span>
            </div>
            <span className="text-slate-600 hidden md:inline">|</span>
            <div className="hidden md:flex items-center gap-1.5 text-slate-400">
              <Clock className="w-3.5 h-3.5 text-slate-400" />
              <span>Çalışma Saatleri: Pzt - Cmt: 08:30 - 19:30</span>
            </div>
          </div>

          <div className="flex items-center gap-4 text-xs font-semibold">
            <a
              href="https://wa.me/905420000000?text=Merhaba,%20lastik%20ve%20montaj%20hakkinda%20bilgi%20almak%20istiyorum."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300 transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>WhatsApp Danışma: 0542 000 00 00</span>
            </a>

            <span className="text-slate-700 hidden sm:inline">|</span>

            <a
              href="tel:08503000000"
              className="hidden sm:flex items-center gap-1.5 text-slate-200 hover:text-white transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-red-500" />
              <span>0850 300 00 00</span>
            </a>

            <span className="text-slate-700 hidden sm:inline">|</span>

            <a
              href="http://localhost:5174"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex items-center gap-1.5 text-amber-400 hover:text-amber-300 font-bold transition-colors"
              title="Atölye ve Servis Operasyon Paneli"
            >
              <Car className="w-3.5 h-3.5" />
              <span>Servis Paneli (Backoffice)</span>
            </a>
          </div>

        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-4">
          
          {/* Logo - Bold Petlas Style Red & Black */}
          <div
            className="flex items-center gap-3 cursor-pointer select-none"
            onClick={() => onNavigateSection('hero-section')}
          >
            <div className="w-11 h-11 rounded-xl bg-red-600 flex items-center justify-center shadow-md shadow-red-600/20 text-white font-black text-2xl tracking-tighter">
              LP
            </div>
            <div>
              <div className="flex items-center gap-1">
                <span className="text-2xl font-black tracking-tight text-slate-900">LASTİK</span>
                <span className="text-2xl font-black tracking-tight text-red-600">POINT</span>
              </div>
              <p className="text-[10px] text-slate-500 font-bold tracking-widest uppercase -mt-1">
                Akıllı Lastik Seçici & Servis
              </p>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 text-sm font-bold text-slate-700">
            <button
              onClick={() => onNavigateSection('catalog-section')}
              className="px-3.5 py-2 hover:text-red-600 hover:bg-slate-50 rounded-lg transition-colors flex items-center gap-1.5"
            >
              <Search className="w-4 h-4 text-red-600" />
              <span>Lastik Kataloğu</span>
            </button>

            <button
              onClick={() => onNavigateSection('services-section')}
              className="px-3.5 py-2 hover:text-red-600 hover:bg-slate-50 rounded-lg transition-colors flex items-center gap-1.5"
            >
              <Wrench className="w-4 h-4 text-slate-500" />
              <span>Servis & Montaj</span>
            </button>

            <button
              onClick={onOpenAppointment}
              className="px-3.5 py-2 hover:text-red-600 hover:bg-slate-50 rounded-lg transition-colors flex items-center gap-1.5"
            >
              <CalendarCheck className="w-4 h-4 text-slate-500" />
              <span>Randevu Al</span>
            </button>

            <button
              onClick={onOpenOrderTracking}
              className="px-3.5 py-2 hover:text-red-600 hover:bg-slate-50 rounded-lg transition-colors flex items-center gap-1.5"
            >
              <Package className="w-4 h-4 text-slate-500" />
              <span>Sipariş & Randevu Takip</span>
            </button>

            <button
              onClick={onOpenServiceHistory}
              className="px-3 py-2 hover:text-blue-600 hover:bg-slate-50 rounded-lg transition-colors flex items-center gap-1.5 text-slate-700"
              title="Plaka Bazlı Araç Servis Geçmişi (CRM)"
            >
              <FileSpreadsheet className="w-4 h-4 text-blue-600" />
              <span>Servis Karnesi</span>
            </button>

            <button
              onClick={onOpenWarranty}
              className="px-3 py-2 hover:text-amber-600 hover:bg-slate-50 rounded-lg transition-colors flex items-center gap-1.5 text-slate-700"
              title="Petlas 2 Yıl Garanti & Arıza Masası"
            >
              <ShieldCheck className="w-4 h-4 text-amber-600" />
              <span>Garanti & Arıza</span>
            </button>
          </nav>

          {/* Action Tools */}
          <div className="flex items-center gap-2.5">
            {/* Fotoğrafla Danış Butonu */}
            <button
              onClick={onOpenPhotoConsult}
              className="hidden sm:flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-800 hover:bg-emerald-100 transition-all shadow-sm"
            >
              <Camera className="w-4 h-4 text-emerald-600" />
              <span>Ebadımı Bilmiyorum / Fotoğrafla Sor</span>
            </button>

            {/* Cart Button */}
            <button
              onClick={onOpenCart}
              className="relative p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-800 transition-all flex items-center gap-2 group"
              aria-label="Sepetim"
            >
              <ShoppingBag className="w-5 h-5 text-slate-700 group-hover:text-red-600 transition-colors" />
              <span className="hidden sm:inline text-xs font-bold">Sepetim</span>
              {totalItemsCount > 0 && (
                <span className="bg-red-600 text-white text-xs font-black w-5 h-5 rounded-full flex items-center justify-center shadow-sm">
                  {totalItemsCount}
                </span>
              )}
            </button>
          </div>

        </div>
      </div>
    </header>
  );
};
