import React, { useState } from 'react';
import {
  X,
  Fuel,
  CloudRain,
  Volume2,
  Zap,
  Shield,
  Layers,
  Snowflake,
  CheckCircle2,
  MessageCircle,
  ShoppingBag,
  Award,
  Car
} from 'lucide-react';
import { TireProduct, ProductVariant } from '../../shared/types';

interface ProductDetailModalProps {
  product: TireProduct | null;
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (product: TireProduct, selectedDot: number, withAssembly: boolean) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  isOpen,
  onClose,
  onAddToCart
}) => {
  if (!isOpen || !product) return null;

  const [selectedDot, setSelectedDot] = useState<number>(
    product.variants[0]?.dotYear || 2026
  );
  const [withAssembly, setWithAssembly] = useState<boolean>(true);
  const [activeTab, setActiveTab] = useState<'overview' | 'label' | 'cars'>('overview');

  const activeVariant: ProductVariant =
    product.variants.find((v) => v.dotYear === selectedDot) || product.variants[0];

  const assemblyPricePerTire = 150;
  const currentPrice = activeVariant.price;
  const unitPrice = withAssembly ? currentPrice + assemblyPricePerTire : currentPrice;

  const whatsappMessage = encodeURIComponent(
    `Merhaba, ${product.width}/${product.ratio}R${product.rimDiameter} ${product.brand} ${product.patternName} (DOT:${selectedDot}) ${withAssembly ? 'Montaj Dahil' : 'Sadece Lastik'} ürününü inceledim, stok ve randevu durumu hakkında bilgi alabilir miyim?`
  );
  const whatsappUrl = `https://wa.me/905420000000?text=${whatsappMessage}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in">
      <div className="relative w-full max-w-3xl bg-white border border-slate-200 rounded-3xl shadow-2xl overflow-hidden max-h-[92vh] flex flex-col text-slate-900">
        
        {/* Header */}
        <div className="p-6 pb-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-red-600 font-black text-xs uppercase tracking-wider">
                {product.brand}
              </span>
              <span className="text-slate-300 text-xs">•</span>
              <span className="text-slate-600 text-xs font-mono font-bold bg-white px-2 py-0.5 rounded border border-slate-200">
                {product.loadIndex}{product.speedRating}
              </span>
              {product.oemApproval && (
                <span className="bg-purple-50 text-purple-700 border border-purple-200 text-[10px] font-bold px-2 py-0.5 rounded-full">
                  {product.oemApproval} Onaylı
                </span>
              )}
            </div>
            <h2 className="text-xl font-black text-slate-900">{product.patternName}</h2>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-white hover:bg-slate-100 text-slate-500 hover:text-slate-900 border border-slate-200 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          
          {/* Top Section: Image + Specs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
            {/* Image */}
            <div className="bg-slate-50 rounded-2xl p-6 flex items-center justify-center h-64 border border-slate-200">
              <img
                src={product.imageUrl}
                alt={product.patternName}
                className="max-h-full object-contain filter drop-shadow-md hover:scale-105 transition-transform"
              />
            </div>

            {/* Quick Specs & Size */}
            <div className="space-y-4">
              <div>
                <span className="text-xs text-slate-500 font-bold block mb-0.5">Ebat:</span>
                <div className="text-3xl font-black font-mono text-slate-900 tracking-tight">
                  {product.width}/{product.ratio} R{product.rimDiameter}
                </div>
              </div>

              {/* Badges */}
              <div className="flex flex-wrap gap-1.5">
                {product.season === 'winter' && (
                  <span className="inline-flex items-center gap-1 bg-blue-50 text-blue-700 text-xs font-bold px-2.5 py-1 rounded-lg border border-blue-200">
                    <Snowflake className="w-3.5 h-3.5 text-blue-600" /> 3PMSF Kar Tanesi
                  </span>
                )}
                {product.isEVReady && (
                  <span className="inline-flex items-center gap-1 bg-teal-50 text-teal-700 text-xs font-bold px-2.5 py-1 rounded-lg border border-teal-200">
                    <Zap className="w-3.5 h-3.5 text-teal-600" /> EV-Ready (Elektrikli)
                  </span>
                )}
                {product.isXL && (
                  <span className="inline-flex items-center gap-1 bg-indigo-50 text-indigo-700 text-xs font-bold px-2.5 py-1 rounded-lg border border-indigo-200">
                    <Layers className="w-3.5 h-3.5 text-indigo-600" /> XL Takviyeli
                  </span>
                )}
                {product.isRunFlat && (
                  <span className="inline-flex items-center gap-1 bg-rose-50 text-rose-700 text-xs font-bold px-2.5 py-1 rounded-lg border border-rose-200">
                    <Shield className="w-3.5 h-3.5 text-rose-600" /> RFT Patlasa da Gider
                  </span>
                )}
              </div>

              {/* DOT Seçimi */}
              <div>
                <label className="block text-xs font-black text-slate-800 uppercase tracking-wider mb-1.5">
                  Üretim Yılı (DOT) & Stok Durumu:
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {product.variants.map((v) => {
                    const isSelected = v.dotYear === selectedDot;
                    return (
                      <button
                        key={v.id}
                        type="button"
                        onClick={() => setSelectedDot(v.dotYear)}
                        className={`p-2.5 rounded-xl text-left border transition-all ${
                          isSelected
                            ? 'border-red-600 bg-red-50 text-slate-900 shadow-xs'
                            : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                        }`}
                      >
                        <div className="flex items-center justify-between text-xs font-bold">
                          <span>DOT {v.dotYear}</span>
                          <span className="text-[10px] text-emerald-700 font-extrabold">{v.stock} Stokta</span>
                        </div>
                        <div className="text-sm font-black text-red-600 mt-1 font-mono">
                          {v.price.toLocaleString('tr-TR')} ₺
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Montaj Seçeneği */}
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <label className="flex items-center justify-between cursor-pointer">
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={withAssembly}
                      onChange={(e) => setWithAssembly(e.target.checked)}
                      className="rounded border-slate-300 text-red-600 focus:ring-red-600 bg-white w-4 h-4"
                    />
                    <span className="text-xs font-bold text-slate-800">
                      Dükkânda Randevulu Montaj + Balans
                    </span>
                  </div>
                  <span className="text-xs font-black text-red-600 font-mono">
                    +{assemblyPricePerTire} ₺ / Adet
                  </span>
                </label>
              </div>

            </div>
          </div>

          {/* Sub Navigation Tabs */}
          <div className="border-b border-slate-200 flex gap-4 text-xs font-extrabold">
            <button
              onClick={() => setActiveTab('overview')}
              className={`pb-2.5 transition-colors border-b-2 ${
                activeTab === 'overview'
                  ? 'border-red-600 text-red-600'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              Teknolojik Özellikler
            </button>
            <button
              onClick={() => setActiveTab('label')}
              className={`pb-2.5 transition-colors border-b-2 ${
                activeTab === 'label'
                  ? 'border-red-600 text-red-600'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              Resmi AB Etiketi (EPREL)
            </button>
            <button
              onClick={() => setActiveTab('cars')}
              className={`pb-2.5 transition-colors border-b-2 ${
                activeTab === 'cars'
                  ? 'border-red-600 text-red-600'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              Uyumlu Araç Modelleri
            </button>
          </div>

          {/* TAB 1: OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="space-y-4">
              <p className="text-sm text-slate-600 leading-relaxed font-medium">
                {product.description}
              </p>
              <div className="space-y-2">
                {product.features.map((feat, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-700 font-medium">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 2: EU TIRE LABEL & EPREL */}
          {activeTab === 'label' && (
            <div className="space-y-4">
              <div className="grid grid-cols-3 gap-3">
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-center">
                  <Fuel className="w-6 h-6 text-slate-500 mx-auto mb-2" />
                  <span className="text-xs text-slate-500 font-semibold block">Yakıt Verimliliği</span>
                  <span className="text-2xl font-black text-slate-900 mt-1 block">
                    {product.fuelEfficiency} Sınıfı
                  </span>
                  <p className="text-[10px] text-slate-500 mt-1">Düşük sürtünme & tasarruf</p>
                </div>

                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-center">
                  <CloudRain className="w-6 h-6 text-blue-600 mx-auto mb-2" />
                  <span className="text-xs text-slate-500 font-semibold block">Islak Yol Tutuşu</span>
                  <span className="text-2xl font-black text-slate-900 mt-1 block">
                    {product.wetGrip} Sınıfı
                  </span>
                  <p className="text-[10px] text-slate-500 mt-1">Maksimum fren mesafesi güvenliği</p>
                </div>

                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-center">
                  <Volume2 className="w-6 h-6 text-slate-500 mx-auto mb-2" />
                  <span className="text-xs text-slate-500 font-semibold block">Dış Yuvarlanma Sesi</span>
                  <span className="text-2xl font-black text-slate-900 mt-1 block">
                    {product.noiseDb} dB
                  </span>
                  <p className="text-[10px] text-slate-500 mt-1">Sessiz konfor standardı</p>
                </div>
              </div>

              <div className="flex items-center justify-between bg-slate-50 p-3 rounded-xl border border-slate-200 text-xs">
                <div className="flex items-center gap-2">
                  <Award className="w-4 h-4 text-red-600" />
                  <span>Avrupa Birliği Veritabanı Kayıt Kodu: <strong className="font-mono text-slate-900">{product.eprelCode}</strong></span>
                </div>
                <span className="text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                  Onaylı Standart
                </span>
              </div>
            </div>
          )}

          {/* TAB 3: COMPATIBLE CARS */}
          {activeTab === 'cars' && (
            <div className="space-y-3">
              <p className="text-xs text-slate-500 font-medium">
                Bu lastik ebadı aşağıdaki popüler araç modelleri ve orijinal fabrika donanımlarıyla tam uyumludur:
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {product.compatibleCars.map((car, idx) => (
                  <div key={idx} className="bg-slate-50 p-2.5 rounded-xl border border-slate-200 flex items-center gap-2 text-xs font-bold text-slate-800">
                    <Car className="w-4 h-4 text-red-600 shrink-0" />
                    <span>{car}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

        {/* Footer */}
        <div className="p-5 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <span className="text-xs text-slate-500 font-medium block">
              Adet Fiyatı ({withAssembly ? 'Montaj Dahil' : 'Yalnızca Lastik'}):
            </span>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-black text-red-600 font-mono">
                {unitPrice.toLocaleString('tr-TR')} ₺
              </span>
              <span className="text-xs text-slate-500 font-semibold">
                (4 Adet: <strong className="text-slate-900">{(unitPrice * 4).toLocaleString('tr-TR')} ₺</strong>)
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-3 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 text-emerald-800 font-bold text-xs flex items-center gap-1.5 transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-emerald-600" />
              <span>WhatsApp Teklif</span>
            </a>

            <button
              type="button"
              onClick={() => {
                onAddToCart(product, selectedDot, withAssembly);
                onClose();
              }}
              className="flex-1 sm:flex-none px-6 py-3 rounded-xl bg-red-600 hover:bg-red-700 text-white font-black text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md shadow-red-600/20 transition-all active:scale-98"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Sepete Ekle & Randevu Al</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
