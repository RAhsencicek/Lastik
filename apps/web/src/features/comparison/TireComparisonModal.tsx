import React from 'react';
import {
  X,
  ArrowRight,
  Check,
  Fuel,
  CloudRain,
  Volume2,
  Snowflake,
  Zap,
  ShieldCheck,
  Star,
  Scale
} from 'lucide-react';
import { TireProduct } from '../../shared/types';

interface TireComparisonModalProps {
  isOpen: boolean;
  onClose: () => void;
  tireA: TireProduct | null;
  tireB: TireProduct | null;
  onSelectTire: (product: TireProduct) => void;
}

export const TireComparisonModal: React.FC<TireComparisonModalProps> = ({
  isOpen,
  onClose,
  tireA,
  tireB,
  onSelectTire
}) => {
  if (!isOpen || !tireA) return null;

  // İkinci lastik seçilmemişse katalogdaki ilk farklı lastiği yedek al
  const compareTire = tireB && tireB.id !== tireA.id ? tireB : null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in">
      <div className="relative w-full max-w-4xl bg-white border border-slate-200 rounded-3xl shadow-2xl overflow-hidden max-h-[92vh] flex flex-col text-slate-900">
        
        {/* Header */}
        <div className="p-6 pb-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-red-100 text-red-600 flex items-center justify-center border border-red-200">
              <Scale className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-lg font-black text-slate-900">Lastik Karşılaştırma Tablosu</h2>
              <p className="text-xs text-slate-500 font-medium">AB Etiketi, Yol Tutuşu, Yuvarlanma Sesi ve Fiyat Kıyaslaması</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-white hover:bg-slate-100 text-slate-500 hover:text-slate-900 border border-slate-200 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body / Comparison Grid */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {compareTire ? (
            <div className="grid grid-cols-2 gap-4 sm:gap-6">
              
              {/* LASTİK A */}
              <div className="bg-slate-50 p-4 sm:p-5 rounded-3xl border border-slate-200 space-y-4 flex flex-col justify-between">
                <div>
                  <div className="aspect-square max-h-48 mx-auto p-3 bg-white rounded-2xl border border-slate-200 flex items-center justify-center">
                    <img
                      src={tireA.imageUrl}
                      alt={tireA.patternName}
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>

                  <div className="mt-4 text-center">
                    <span className="text-[10px] font-extrabold text-red-600 uppercase tracking-wider block">
                      {tireA.brand}
                    </span>
                    <h3 className="text-sm font-black text-slate-900 mt-0.5">
                      {tireA.patternName}
                    </h3>
                    <p className="text-xs font-mono font-bold text-slate-600 mt-1">
                      {tireA.width}/{tireA.ratio} R{tireA.rimDiameter}
                    </p>
                  </div>

                  {/* Price */}
                  <div className="mt-3 text-center p-2.5 bg-white rounded-xl border border-slate-200">
                    <span className="text-[10px] text-slate-400 font-bold block uppercase">En Yeni 2026 DOT Fiyatı</span>
                    <span className="text-lg font-black text-red-600 font-mono">
                      {tireA.variants[0]?.price.toLocaleString('tr-TR')} ₺
                    </span>
                  </div>

                  {/* AB Lastik Etiketi */}
                  <div className="mt-4 space-y-2 text-xs">
                    <span className="text-[10px] font-black uppercase text-slate-400 block">AB Performans Değerleri</span>
                    
                    <div className="flex items-center justify-between p-2 bg-white rounded-lg border border-slate-200">
                      <div className="flex items-center gap-1.5 text-slate-700">
                        <Fuel className="w-4 h-4 text-emerald-600" />
                        <span className="font-semibold">Yakıt Tasarrufu:</span>
                      </div>
                      <span className="font-mono font-black text-emerald-700 text-sm">{tireA.fuelEfficiency} Sınıfı</span>
                    </div>

                    <div className="flex items-center justify-between p-2 bg-white rounded-lg border border-slate-200">
                      <div className="flex items-center gap-1.5 text-slate-700">
                        <CloudRain className="w-4 h-4 text-blue-600" />
                        <span className="font-semibold">Islak Fren Mesafesi:</span>
                      </div>
                      <span className="font-mono font-black text-blue-700 text-sm">{tireA.wetGrip} Sınıfı</span>
                    </div>

                    <div className="flex items-center justify-between p-2 bg-white rounded-lg border border-slate-200">
                      <div className="flex items-center gap-1.5 text-slate-700">
                        <Volume2 className="w-4 h-4 text-slate-500" />
                        <span className="font-semibold">Dış Yuvarlanma Sesi:</span>
                      </div>
                      <span className="font-mono font-bold text-slate-900">{tireA.noiseDb} dB</span>
                    </div>
                  </div>

                  {/* Highlights */}
                  <div className="mt-4 space-y-1.5 text-[11px]">
                    <div className="flex items-center gap-1.5 text-slate-700">
                      {tireA.has3PMSF ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <X className="w-3.5 h-3.5 text-slate-300" />}
                      <span>3PMSF Kış Sertifikası (Kar Tanesi)</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-slate-700">
                      {tireA.isEVReady ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <X className="w-3.5 h-3.5 text-slate-300" />}
                      <span>Elektrikli & Hibrit Araç Desteği (EV)</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-slate-700">
                      {tireA.isXL ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <X className="w-3.5 h-3.5 text-slate-300" />}
                      <span>XL Güçlendirilmiş Yanak</span>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onSelectTire(tireA);
                  }}
                  className="w-full py-3 rounded-xl bg-red-600 hover:bg-red-700 text-white font-black text-xs flex items-center justify-center gap-1.5 shadow-md shadow-red-600/20 transition-all cursor-pointer"
                >
                  <span>Bu Modeli İncele / Seç</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* LASTİK B */}
              <div className="bg-slate-50 p-4 sm:p-5 rounded-3xl border border-slate-200 space-y-4 flex flex-col justify-between">
                <div>
                  <div className="aspect-square max-h-48 mx-auto p-3 bg-white rounded-2xl border border-slate-200 flex items-center justify-center">
                    <img
                      src={compareTire.imageUrl}
                      alt={compareTire.patternName}
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>

                  <div className="mt-4 text-center">
                    <span className="text-[10px] font-extrabold text-red-600 uppercase tracking-wider block">
                      {compareTire.brand}
                    </span>
                    <h3 className="text-sm font-black text-slate-900 mt-0.5">
                      {compareTire.patternName}
                    </h3>
                    <p className="text-xs font-mono font-bold text-slate-600 mt-1">
                      {compareTire.width}/{compareTire.ratio} R{compareTire.rimDiameter}
                    </p>
                  </div>

                  {/* Price */}
                  <div className="mt-3 text-center p-2.5 bg-white rounded-xl border border-slate-200">
                    <span className="text-[10px] text-slate-400 font-bold block uppercase">En Yeni 2026 DOT Fiyatı</span>
                    <span className="text-lg font-black text-red-600 font-mono">
                      {compareTire.variants[0]?.price.toLocaleString('tr-TR')} ₺
                    </span>
                  </div>

                  {/* AB Lastik Etiketi */}
                  <div className="mt-4 space-y-2 text-xs">
                    <span className="text-[10px] font-black uppercase text-slate-400 block">AB Performans Değerleri</span>
                    
                    <div className="flex items-center justify-between p-2 bg-white rounded-lg border border-slate-200">
                      <div className="flex items-center gap-1.5 text-slate-700">
                        <Fuel className="w-4 h-4 text-emerald-600" />
                        <span className="font-semibold">Yakıt Tasarrufu:</span>
                      </div>
                      <span className="font-mono font-black text-emerald-700 text-sm">{compareTire.fuelEfficiency} Sınıfı</span>
                    </div>

                    <div className="flex items-center justify-between p-2 bg-white rounded-lg border border-slate-200">
                      <div className="flex items-center gap-1.5 text-slate-700">
                        <CloudRain className="w-4 h-4 text-blue-600" />
                        <span className="font-semibold">Islak Fren Mesafesi:</span>
                      </div>
                      <span className="font-mono font-black text-blue-700 text-sm">{compareTire.wetGrip} Sınıfı</span>
                    </div>

                    <div className="flex items-center justify-between p-2 bg-white rounded-lg border border-slate-200">
                      <div className="flex items-center gap-1.5 text-slate-700">
                        <Volume2 className="w-4 h-4 text-slate-500" />
                        <span className="font-semibold">Dış Yuvarlanma Sesi:</span>
                      </div>
                      <span className="font-mono font-bold text-slate-900">{compareTire.noiseDb} dB</span>
                    </div>
                  </div>

                  {/* Highlights */}
                  <div className="mt-4 space-y-1.5 text-[11px]">
                    <div className="flex items-center gap-1.5 text-slate-700">
                      {compareTire.has3PMSF ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <X className="w-3.5 h-3.5 text-slate-300" />}
                      <span>3PMSF Kış Sertifikası (Kar Tanesi)</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-slate-700">
                      {compareTire.isEVReady ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <X className="w-3.5 h-3.5 text-slate-300" />}
                      <span>Elektrikli & Hibrit Araç Desteği (EV)</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-slate-700">
                      {compareTire.isXL ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <X className="w-3.5 h-3.5 text-slate-300" />}
                      <span>XL Güçlendirilmiş Yanak</span>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onSelectTire(compareTire);
                  }}
                  className="w-full py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-black text-xs flex items-center justify-center gap-1.5 shadow-md transition-all cursor-pointer"
                >
                  <span>Bu Modeli İncele / Seç</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-xs text-slate-500 font-medium">Kıyaslamak için katalogdan ikinci bir lastik seçiniz.</p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
          <span>Avrupa Birliği Resmi Lastik Etiketleme (EPREL) Standartlarına Göre Listelenmiştir.</span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold transition-colors cursor-pointer"
          >
            Kapat
          </button>
        </div>

      </div>
    </div>
  );
};

