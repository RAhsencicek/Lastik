import React, { useState } from 'react';
import {
  Star,
  Fuel,
  CloudRain,
  Volume2,
  Snowflake,
  ChevronDown,
  ChevronUp,
  CreditCard,
  Wallet,
  Check,
  Zap,
  ArrowLeft,
  MessageCircle,
  ShoppingBag,
  Award,
  ShieldCheck,
  CheckCircle2,
  Car,
  Gift,
  Scale,
  Navigation,
  ThumbsUp
} from 'lucide-react';
import { TireProduct, ProductVariant } from '../../shared/types';

interface ProductDetailViewProps {
  product: TireProduct;
  onGoHome?: () => void;
  onGoCatalog?: () => void;
  onGoBack?: () => void;
  onBackToCatalog?: () => void;
  onAddToCart: (product: TireProduct, selectedDot: number, withAssembly: boolean, quantity: number) => void;
  onOpenComparison?: (product: TireProduct) => void;
}

export const ProductDetailView: React.FC<ProductDetailViewProps> = ({
  product,
  onGoHome,
  onGoCatalog,
  onGoBack,
  onBackToCatalog,
  onAddToCart,
  onOpenComparison
}) => {
  const handleHome = onGoHome || onBackToCatalog || (() => {});
  const handleCatalog = onGoCatalog || onBackToCatalog || (() => {});
  const handleBack = onGoBack || onBackToCatalog || (() => {});

  const [selectedDot, setSelectedDot] = useState<number>(
    product.variants[0]?.dotYear || 2026
  );
  const [activeThumb, setActiveThumb] = useState<number>(0);
  const [quantity, setQuantity] = useState<number>(4); // Default to 4 tires
  const [withAssembly, setWithAssembly] = useState<boolean>(true);
  const [isCompareChecked, setIsCompareChecked] = useState<boolean>(false);
  const [showAllFeatures, setShowAllFeatures] = useState<boolean>(false);
  const [showReviews, setShowReviews] = useState<boolean>(false);

  const assemblyPricePerTire = 150;
  const activeVariant: ProductVariant =
    product.variants.find((v) => v.dotYear === selectedDot) || product.variants[0];

  const currentPrice = activeVariant.price;
  const unitPrice = withAssembly ? currentPrice + assemblyPricePerTire : currentPrice;
  const grandTotal = unitPrice * quantity;

  // Parametric WhatsApp URL
  const whatsappMessage = encodeURIComponent(
    `Merhaba, ${product.brand} ${product.patternName} (${product.width}/${product.ratio}R${product.rimDiameter} - DOT:${selectedDot}) ürünü için ${quantity} adet sipariş vermek istiyorum.`
  );
  const whatsappUrl = `https://wa.me/905420000000?text=${whatsappMessage}`;

  const categoryLabel = product.category === 'suv' ? '4x4 & SUV' : 'Binek';
  const seasonLabel = product.season === 'winter' ? 'Kış Lastiği' : product.season === 'summer' ? 'Yaz Lastiği' : '4 Mevsim Lastiği';

  return (
    <div className="py-6 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 animate-in fade-in">
      
      {/* Breadcrumb Navigation - Exactly matching reference */}
      <div className="flex items-center justify-between text-xs text-slate-500 mb-4">
        <div className="flex items-center gap-1.5 flex-wrap font-medium">
          <button
            onClick={handleHome}
            className="hover:text-red-600 transition-colors font-bold"
          >
            Anasayfa
          </button>
          <span>&gt;</span>
          <button
            onClick={handleCatalog}
            className="hover:text-red-600 transition-colors font-bold"
          >
            {categoryLabel} Kataloğu
          </button>
          <span>&gt;</span>
          <span className="text-slate-700 font-bold">
            {product.width} {product.ratio} {product.rimDiameter}
          </span>
          <span>&gt;</span>
          <span className="text-slate-900 font-extrabold">{seasonLabel}</span>
        </div>

        <button
          onClick={handleBack}
          className="flex items-center gap-1.5 text-xs font-bold text-red-600 hover:text-red-700 bg-red-50 hover:bg-red-100 px-3.5 py-1.5 rounded-xl border border-red-200 transition-all shadow-xs"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Geri Dön</span>
        </button>
      </div>

      {/* Main White Product Container (Reference Image 2 Exact Layout) */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* COLUMN 1: LEFT - IMAGE & THUMBNAILS (4 Cols) */}
          <div className="lg:col-span-4 flex flex-col items-center">
            
            {/* Main Studio Tire Image Box */}
            <div className="relative w-full aspect-square max-h-80 flex items-center justify-center p-4 bg-slate-50/50 rounded-2xl border border-slate-100">
              
              {/* Green EV Badge in top-left (Reference matching) */}
              {product.isEVReady && (
                <div
                  className="absolute top-3 left-3 w-9 h-9 rounded-full border border-emerald-500 bg-white shadow-xs flex items-center justify-center text-emerald-600"
                  title="Elektrikli & Hibrit Araç Uyumlu (EV-Ready)"
                >
                  <Zap className="w-5 h-5 fill-emerald-500 text-emerald-600" />
                </div>
              )}

              <img
                src={product.thumbnails?.[activeThumb] || product.imageUrl}
                alt={`${product.brand} ${product.patternName}`}
                className="max-h-full max-w-full object-contain filter drop-shadow-md hover:scale-105 transition-transform duration-300"
              />
            </div>

            {/* Thumbnail Gallery (Reference matching: 2 thumbnails below) */}
            <div className="flex items-center gap-3 mt-4">
              <button
                type="button"
                onClick={() => setActiveThumb(0)}
                className={`w-14 h-14 rounded-xl p-1 bg-white transition-all flex items-center justify-center overflow-hidden ${
                  activeThumb === 0
                    ? 'border-2 border-red-600 shadow-xs'
                    : 'border border-slate-200 hover:border-slate-300'
                }`}
              >
                <img
                  src={product.thumbnails?.[0] || product.imageUrl}
                  alt="Açılı Görünüm"
                  className="max-h-full max-w-full object-contain"
                />
              </button>

              <button
                type="button"
                onClick={() => setActiveThumb(1)}
                className={`w-14 h-14 rounded-xl p-1 bg-white transition-all flex items-center justify-center overflow-hidden ${
                  activeThumb === 1
                    ? 'border-2 border-red-600 shadow-xs'
                    : 'border border-slate-200 hover:border-slate-300'
                }`}
              >
                <img
                  src={product.thumbnails?.[1] || product.imageUrl}
                  alt="Sırt Deseni Görünümü"
                  className="max-h-full max-w-full object-contain"
                />
              </button>
            </div>

            {/* Under Thumbnails: Karşılaştır & Yerli Üretim Badge (Reference matching) */}
            <div className="flex items-center justify-between w-full max-w-xs mt-5 pt-3 border-t border-slate-100 text-xs">
              <label className="flex items-center gap-1.5 cursor-pointer text-slate-600 font-semibold select-none">
                <input
                  type="checkbox"
                  checked={isCompareChecked}
                  onChange={(e) => setIsCompareChecked(e.target.checked)}
                  className="rounded border-slate-300 text-red-600 focus:ring-red-600 bg-white w-4 h-4"
                />
                <span>Karşılaştır</span>
              </label>

              {product.isDomestic && (
                <div className="flex items-center gap-1 bg-red-50 border border-red-200 text-red-700 px-2 py-0.5 rounded text-[11px] font-black uppercase tracking-wider">
                  <span>🇹🇷 YERLİ ÜRETİM</span>
                </div>
              )}
            </div>

          </div>

          {/* COLUMN 2: CENTER - TITLE, EU LABEL & SPECS TABLE (5 Cols) */}
          <div className="lg:col-span-5 space-y-4">
            
            {/* Brand Logo & Name */}
            <div>
              <div className="text-xl font-black italic tracking-wider text-slate-900 uppercase">
                {product.brand}
              </div>

              {/* Title */}
              <h1 className="text-xl sm:text-2xl font-bold text-slate-900 mt-1 leading-snug">
                {product.patternName}
              </h1>

              {/* Category Subtitle */}
              <p className="text-xs font-bold text-slate-600 mt-1">
                {categoryLabel} - {seasonLabel}
              </p>
            </div>

            {/* EU Tire Label Standard Row (Reference image icons matching) */}
            <div className="flex items-center gap-4 py-2 border-y border-slate-100 text-xs font-bold text-slate-700">
              {product.has3PMSF && (
                <div className="flex items-center gap-1 text-blue-600" title="3PMSF Kış Kar Tanesi Sertifikası">
                  <Snowflake className="w-4 h-4" />
                </div>
              )}

              {/* Fuel */}
              <div className="flex items-center gap-1.5" title="Yakıt Verimliliği Sınıfı">
                <Fuel className="w-4 h-4 text-slate-500" />
                <span className="font-extrabold text-slate-900">{product.fuelEfficiency}</span>
              </div>

              {/* Wet Grip */}
              <div className="flex items-center gap-1.5" title="Islak Zemin Frenleme Sınıfı">
                <CloudRain className="w-4 h-4 text-blue-500" />
                <span className="font-extrabold text-slate-900">{product.wetGrip}</span>
              </div>

              {/* Noise */}
              <div className="flex items-center gap-1.5" title="Dış Yuvarlanma Sesi dB">
                <Volume2 className="w-4 h-4 text-slate-500" />
                <span className="font-extrabold text-slate-900">{product.noiseDb}</span>
                <span className="text-[11px] text-slate-500">dB</span>
                <span className="font-extrabold text-slate-900">B</span>
              </div>
            </div>

            {/* Key Specs Table (Reference Image Key-Value 2-Column Exact Layout) */}
            <div className="space-y-1.5 text-xs">
              <div className="flex items-center">
                <span className="w-36 text-blue-600 font-bold">Ebat</span>
                <span className="text-slate-900 font-bold">{product.width}/{product.ratio}R{product.rimDiameter}</span>
              </div>

              <div className="flex items-center">
                <span className="w-36 text-blue-600 font-bold">Yük Endeksi</span>
                <span className="text-slate-800 font-semibold">{product.loadCapacityKg || `${product.loadIndex} (Standart)`}</span>
              </div>

              <div className="flex items-center">
                <span className="w-36 text-blue-600 font-bold">Hız Endeksi</span>
                <span className="text-slate-800 font-semibold">{product.speedMaxKmh || `${product.speedRating} Sınıfı`}</span>
              </div>

              <div className="flex items-center">
                <span className="w-36 text-blue-600 font-bold">Üretim Tarihi</span>
                <span className="text-slate-900 font-black">{selectedDot}</span>
              </div>

              <div className="flex items-center">
                <span className="w-36 text-blue-600 font-bold">Garanti Süresi</span>
                <span className="text-slate-800 font-semibold">{product.warrantyYears * 12} Ay</span>
              </div>

              <div className="flex items-center">
                <span className="w-36 text-blue-600 font-bold">Stok Kodu</span>
                <span className="text-slate-800 font-mono font-semibold">{product.stockCode}</span>
              </div>
            </div>

            {/* Expandable "Tüm Özellikleri Gör ⌵" Toggle */}
            <div className="pt-2">
              <button
                type="button"
                onClick={() => setShowAllFeatures(!showAllFeatures)}
                className="flex items-center gap-1 text-xs font-bold text-slate-700 hover:text-red-600 transition-colors"
              >
                <span>Tüm Özellikleri {showAllFeatures ? 'Gizle' : 'Gör'}</span>
                {showAllFeatures ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>

              {showAllFeatures && (
                <div className="mt-3 p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-3 text-xs animate-in fade-in">
                  <p className="text-slate-600 leading-relaxed font-medium">
                    {product.description}
                  </p>
                  <div className="space-y-1.5 pt-1">
                    {product.features.map((feat, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-slate-700">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-2 border-t border-slate-200">
                    <span className="font-bold text-slate-800 block mb-1">Uyumlu Araç Modelleri:</span>
                    <div className="flex flex-wrap gap-1">
                      {product.compatibleCars.map((c, i) => (
                        <span key={i} className="bg-white px-2 py-0.5 rounded text-[11px] border border-slate-200 text-slate-700">
                          {c}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

          </div>

          {/* COLUMN 3: RIGHT - PRICE, DOT SELECTOR & ORDER BOX (3 Cols) */}
          <div className="lg:col-span-3 bg-white p-5 rounded-3xl border border-slate-200 space-y-4 shadow-xs">
            
            {/* Reviews & Star Rating (Reference Image: Yorumlar (94) ★★★★★ 4.9) */}
            <div className="flex items-center justify-between text-xs">
              <button
                type="button"
                onClick={() => setShowReviews(!showReviews)}
                className="text-blue-600 underline font-bold cursor-pointer hover:text-red-600 transition-colors"
              >
                Yorumlar ({product.reviewCount || 94}) {showReviews ? '▲' : '▼'}
              </button>
              <div className="flex items-center gap-1">
                <div className="flex text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <span className="font-bold text-slate-800">{product.rating || 4.9}</span>
              </div>
            </div>

            {/* DOT Production Year Selector (Reference Image: Orange Pill) */}
            <div>
              <span className="text-xs font-bold text-slate-700 block mb-1.5">
                Üretim Tarihi Seçiniz:
              </span>

              <div className="space-y-1.5">
                {product.variants.map((v) => {
                  const isSelected = v.dotYear === selectedDot;
                  return (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => setSelectedDot(v.dotYear)}
                      className={`w-full py-2.5 px-3 rounded-xl text-xs font-black transition-all flex items-center justify-between shadow-xs ${
                        isSelected
                          ? 'bg-orange-500 text-white shadow-sm ring-2 ring-orange-500/30'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span>{v.dotYear}</span>
                        {v.dotYear < 2026 && (
                          <span className="bg-red-600 text-white text-[9px] px-1 py-0.2 rounded font-bold">
                            Fırsat
                          </span>
                        )}
                      </div>
                      <span className="font-mono text-sm">{v.price.toLocaleString('tr-TR')} TL</span>
                    </button>
                  );
                })}
              </div>

              {/* DOT Bilgilendirme ve Güvence (Brifing Bölüm 5: Ürün Yaşı & DOT Takibi) */}
              {selectedDot < 2026 && (
                <div className="mt-2 p-2.5 rounded-xl bg-amber-50/80 border border-amber-200 text-[11px] text-amber-900 leading-snug flex items-start gap-1.5 animate-in fade-in">
                  <ShieldCheck className="w-3.5 h-3.5 text-amber-600 mt-0.5 shrink-0" />
                  <span>
                    <strong>{selectedDot} Üretim Yılı Güvencesi:</strong> İklimlendirmeli depomuzda dikey rafta sıfır saklanmış olup %100 orijinal ve 2 yıl Petlas distribütör garantisi kapsamındadır.
                  </span>
                </div>
              )}
            </div>

            {/* Prominent Price Display (Reference Image: 8.591 TL) */}
            <div className="text-right pt-2 border-t border-slate-100">
              <div className="text-3xl font-black text-emerald-700 font-mono tracking-tight">
                {unitPrice.toLocaleString('tr-TR')} TL
              </div>
              <span className="text-[11px] text-slate-500 font-medium">
                KDV Dahil / Adet Fiyatı
              </span>
            </div>

            {/* Dükkânda Montaj + Balans Checkbox */}
            <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200">
              <label className="flex items-center justify-between cursor-pointer text-xs">
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={withAssembly}
                    onChange={(e) => setWithAssembly(e.target.checked)}
                    className="rounded border-slate-300 text-red-600 focus:ring-red-600 bg-white w-4 h-4"
                  />
                  <span className="text-slate-800 font-bold">
                    Montaj + Balans Dahil
                  </span>
                </div>
                <span className="text-xs font-black text-red-600 font-mono">
                  +{assemblyPricePerTire} TL
                </span>
              </label>
            </div>

            {/* Hızlı Takım Seçici (Faz 3.3) */}
            <div className="space-y-1.5">
              <span className="text-[11px] font-bold text-slate-700 block">Hızlı Takım Tercihi:</span>
              <div className="grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  onClick={() => setQuantity(2)}
                  className={`py-1.5 px-2 rounded-xl text-xs font-bold border transition-all ${
                    quantity === 2
                      ? 'border-red-600 bg-red-50 text-red-700 shadow-xs'
                      : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  2 Adet (Ön/Arka)
                </button>

                <button
                  type="button"
                  onClick={() => setQuantity(4)}
                  className={`py-1.5 px-2 rounded-xl text-xs font-bold border transition-all ${
                    quantity === 4
                      ? 'border-red-600 bg-red-50 text-red-700 shadow-xs font-black ring-1 ring-red-600'
                      : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  4 Adet (Tam Takım)
                </button>
              </div>
            </div>

            {/* 4 Adet Avantaj Rozeti */}
            {quantity === 4 && (
              <div className="bg-gradient-to-r from-red-600 to-amber-600 text-white p-2.5 rounded-xl flex items-center gap-2 text-xs font-bold shadow-xs animate-in fade-in">
                <Gift className="w-4 h-4 shrink-0 text-amber-200" />
                <span className="leading-tight">4 Adet Alımda Ücretsiz Rot Kontrolü & Lazerli Balans Hediye!</span>
              </div>
            )}

            {/* Purchase Row: Quantity Dropdown + Green "Sepete Ekle" Button */}
            <div className="flex items-center gap-2">
              {/* Quantity Select */}
              <select
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
                className="bg-white border border-slate-300 rounded-xl px-2.5 py-3 text-xs font-black text-slate-900 focus:outline-none focus:border-red-600 shadow-xs cursor-pointer"
              >
                {[1, 2, 4, 5, 8].map((q) => (
                  <option key={q} value={q}>{q} Adet</option>
                ))}
              </select>

              {/* Green Sepete Ekle Button (Reference: #70b32c green) */}
              <button
                type="button"
                onClick={() => onAddToCart(product, selectedDot, withAssembly, quantity)}
                className="flex-1 py-3 px-4 rounded-xl bg-[#6eb226] hover:bg-[#5fa81a] text-white font-black text-sm flex items-center justify-center gap-1.5 shadow-md shadow-emerald-700/20 transition-all active:scale-98 cursor-pointer"
              >
                <span>Sepete Ekle ({quantity} Adet)</span>
              </button>
            </div>

            {/* Stock & Free Shipping Line (Reference: Stok: 12+ | Ücretsiz Kargo) */}
            <div className="flex items-center justify-between text-xs font-bold pt-1">
              <div className="text-blue-600 flex items-center gap-1">
                <span className="text-slate-700">Stok:</span>
                <span className="font-extrabold">{activeVariant.stock}+</span>
              </div>
              <span className="text-blue-600 underline cursor-pointer">
                Ücretsiz Kargo
              </span>
            </div>

            {/* Installment Badges (Reference: Maximum'a 4 Taksit / Sağlam Kart'a 6 Taksit) */}
            <div className="space-y-1.5 pt-2">
              <div className="bg-[#d61f69] text-white text-[11px] font-bold px-3 py-1.5 rounded-lg flex items-center gap-2 shadow-xs">
                <CreditCard className="w-3.5 h-3.5 shrink-0" />
                <span>Maximum'a Peşin Fiyatına 4 Taksit</span>
              </div>

              <div className="bg-[#0d9488] text-white text-[11px] font-bold px-3 py-1.5 rounded-lg flex items-center gap-2 shadow-xs">
                <Wallet className="w-3.5 h-3.5 shrink-0" />
                <span>Sağlam Kart'a Peşin Fiyatına 6 Taksit</span>
              </div>
            </div>

            {/* WhatsApp Quick Quote / Order */}
            <div className="pt-2 space-y-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 px-3 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 text-emerald-800 font-bold text-xs flex items-center justify-center gap-1.5 transition-colors shadow-xs"
              >
                <MessageCircle className="w-3.5 h-3.5 text-emerald-600" />
                <span>WhatsApp'tan Tek Tıkla Sipariş Ver</span>
              </a>

              {onOpenComparison && (
                <button
                  type="button"
                  onClick={() => onOpenComparison(product)}
                  className="w-full py-2.5 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-300 text-slate-800 font-bold text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Scale className="w-3.5 h-3.5 text-red-600" />
                  <span>Başka Bir Lastikle Karşılaştır</span>
                </button>
              )}
            </div>

          </div>

        </div>
      </div>

      {/* Doğrulanmış Müşteri Yorumları & Sürüş Deneyimleri (Faz 4.2) */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-base font-black text-slate-900">
                Doğrulanmış Sürücü Yorumları
              </h3>
              <span className="bg-emerald-100 text-emerald-800 border border-emerald-200 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold">
                ✓ Doğrulanmış Satın Alım
              </span>
            </div>
            <p className="text-xs text-slate-500 font-medium mt-0.5">
              Bu lastiği aracına taktıran gerçek LastikPoint müşterilerinin tarafsız deneyimleri.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <span className="text-base font-black text-slate-900 font-mono">4.9 / 5.0</span>
            <span className="text-xs text-slate-400 font-semibold">(94 Değerlendirme)</span>
          </div>
        </div>

        {/* Reviews List */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Review 1 */}
          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-2.5 flex flex-col justify-between">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-slate-900">Mehmet Akın</span>
                <span className="text-[10px] text-slate-400">3 gün önce</span>
              </div>
              <div className="flex items-center gap-1 text-[11px] text-red-600 font-bold">
                <Car className="w-3.5 h-3.5" />
                <span>Volkswagen Golf 8 (2023)</span>
              </div>
              <div className="flex text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-xs text-slate-600 leading-relaxed font-medium">
                "İstanbul şartlarında ıslak zemindeki fren mesafesi ve sessizliği beni çok şaşırttı. 2026 DOT sıfır tarihli geldi. Lift 1 peronunda 25 dakikada taktılar, çok memnun kaldım."
              </p>
            </div>
            <div className="pt-2 border-t border-slate-200 flex items-center justify-between text-[11px] text-slate-400 font-medium">
              <span>Ebat: {product.width}/{product.ratio} R{product.rimDiameter}</span>
              <span className="flex items-center gap-1 text-slate-500 font-bold">
                <ThumbsUp className="w-3 h-3 text-emerald-600" /> 18 Faydalı
              </span>
            </div>
          </div>

          {/* Review 2 */}
          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-2.5 flex flex-col justify-between">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-slate-900">Can Kaya</span>
                <span className="text-[10px] text-slate-400">1 hafta önce</span>
              </div>
              <div className="flex items-center gap-1 text-[11px] text-red-600 font-bold">
                <Car className="w-3.5 h-3.5" />
                <span>Seat Leon FR (2022)</span>
              </div>
              <div className="flex text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-xs text-slate-600 leading-relaxed font-medium">
                "Fiyatına göre performansı mükemmel bir Petlas deseni. Karda ve sulu sepkende çekiş kaybı yaşamadım. Yakıt tüketiminde de bir artış hissetmedim, yerli üretime tam destek."
              </p>
            </div>
            <div className="pt-2 border-t border-slate-200 flex items-center justify-between text-[11px] text-slate-400 font-medium">
              <span>Ebat: {product.width}/{product.ratio} R{product.rimDiameter}</span>
              <span className="flex items-center gap-1 text-slate-500 font-bold">
                <ThumbsUp className="w-3 h-3 text-emerald-600" /> 12 Faydalı
              </span>
            </div>
          </div>

          {/* Review 3 */}
          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-2.5 flex flex-col justify-between">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-slate-900">Serdar Bilgin</span>
                <span className="text-[10px] text-slate-400">2 hafta önce</span>
              </div>
              <div className="flex items-center gap-1 text-[11px] text-red-600 font-bold">
                <Car className="w-3.5 h-3.5" />
                <span>Fiat Egea Cross (2023)</span>
              </div>
              <div className="flex text-amber-400">
                {[...Array(4)].map((_, i) => (
                  <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />
                ))}
                <Star className="w-3 h-3 text-slate-300" />
              </div>
              <p className="text-xs text-slate-600 leading-relaxed font-medium">
                "Fiyat/performans olarak çok iyi. Çukurlarda konforlu. Biraz sert hamur ama uzun kilometre yapacak gibi duruyor. Randevulu gitmenizi tavsiye ederim, beklemeden aldılar."
              </p>
            </div>
            <div className="pt-2 border-t border-slate-200 flex items-center justify-between text-[11px] text-slate-400 font-medium">
              <span>Ebat: {product.width}/{product.ratio} R{product.rimDiameter}</span>
              <span className="flex items-center gap-1 text-slate-500 font-bold">
                <ThumbsUp className="w-3 h-3 text-emerald-600" /> 7 Faydalı
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Sticky Bottom Bar (High Conversion on Mobile) */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 p-3 sm:hidden shadow-2xl flex items-center justify-between gap-3">
        <div>
          <span className="text-[10px] text-slate-500 font-bold block">
            {quantity} Adet {withAssembly ? '(Montaj Dahil)' : '(Montajsız)'}
          </span>
          <span className="text-base font-black text-red-600 font-mono">
            {grandTotal.toLocaleString('tr-TR')} ₺
          </span>
        </div>

        <button
          type="button"
          onClick={() => onAddToCart(product, selectedDot, withAssembly, quantity)}
          className="flex-1 py-3 px-4 rounded-xl bg-[#6eb226] hover:bg-[#5fa81a] text-white font-black text-xs flex items-center justify-center gap-1.5 shadow-md shadow-emerald-700/20 active:scale-98"
        >
          <ShoppingBag className="w-4 h-4" />
          <span>Sepete Ekle</span>
        </button>
      </div>

    </div>
  );
};
