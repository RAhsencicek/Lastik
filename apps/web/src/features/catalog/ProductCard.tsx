import React from 'react';
import {
  Zap,
  Layers,
  Snowflake,
  MessageCircle,
  Info,
  Star,
  ArrowRight
} from 'lucide-react';
import { TireProduct } from '../../shared/types';

interface ProductCardProps {
  product: TireProduct;
  onAddToCart?: (product: TireProduct, selectedDot: number, withAssembly: boolean, quantity?: number) => void;
  onOpenDetails: (product: TireProduct) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onOpenDetails
}) => {
  const primaryVariant = product.variants[0] || {
    id: 'default',
    dotYear: 2026,
    price: 2500,
    stock: 20,
    isDiscounted: false
  };

  const currentPrice = primaryVariant.price;

  const whatsappMessage = encodeURIComponent(
    `Merhaba, ${product.width}/${product.ratio}R${product.rimDiameter} ${product.brand} ${product.patternName} lastiği hakkında detaylı bilgi ve teklif almak istiyorum.`
  );
  const whatsappUrl = `https://wa.me/905420000000?text=${whatsappMessage}`;

  return (
    <div
      onClick={() => onOpenDetails(product)}
      className="group bg-white rounded-2xl border border-slate-200 hover:border-red-500 transition-all duration-300 flex flex-col justify-between overflow-hidden shadow-xs hover:shadow-xl cursor-pointer"
    >
      {/* Top Badges & Studio Tire Image */}
      <div className="relative p-5 pb-2 bg-gradient-to-b from-slate-50 to-white">
        
        {/* Floating Badges */}
        <div className="flex flex-wrap items-center gap-1.5 mb-2 min-h-[24px]">
          {product.isDomestic && (
            <span className="inline-flex items-center gap-1 bg-red-50 text-red-700 border border-red-200 text-[10px] font-black px-2 py-0.5 rounded-full uppercase tracking-wider">
              🇹🇷 Yerli Üretim
            </span>
          )}

          {product.season === 'winter' && (
            <span className="inline-flex items-center gap-1 bg-blue-50 text-blue-700 border border-blue-200 text-[10px] font-bold px-2 py-0.5 rounded-full">
              <Snowflake className="w-3 h-3 text-blue-600" />
              Kışlık (3PMSF)
            </span>
          )}
          {product.season === 'summer' && (
            <span className="inline-flex items-center gap-1 bg-amber-50 text-amber-800 border border-amber-200 text-[10px] font-bold px-2 py-0.5 rounded-full">
              ☀️ Yazlık
            </span>
          )}
          {product.season === 'all_season' && (
            <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-800 border border-emerald-200 text-[10px] font-bold px-2 py-0.5 rounded-full">
              ⛅ 4 Mevsim
            </span>
          )}

          {product.isEVReady && (
            <span className="inline-flex items-center gap-1 bg-teal-50 text-teal-800 border border-teal-200 text-[10px] font-bold px-2 py-0.5 rounded-full">
              <Zap className="w-3 h-3 text-teal-600" />
              EV-Ready
            </span>
          )}

          {product.isXL && (
            <span className="inline-flex items-center gap-1 bg-indigo-50 text-indigo-800 border border-indigo-200 text-[10px] font-bold px-2 py-0.5 rounded-full">
              <Layers className="w-3 h-3 text-indigo-600" />
              XL
            </span>
          )}
        </div>

        {/* Studio Tire Image */}
        <div className="relative h-48 flex items-center justify-center overflow-hidden rounded-2xl bg-white p-2 border border-slate-100 group-hover:border-slate-200 transition-colors">
          <img
            src={product.imageUrl}
            alt={`${product.brand} ${product.patternName}`}
            className="h-full object-contain filter drop-shadow-md group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute bottom-2 right-2 bg-white/95 text-slate-700 p-1.5 rounded-lg border border-slate-200 text-xs flex items-center gap-1 shadow-xs group-hover:text-red-600 font-bold">
            <Info className="w-3.5 h-3.5 text-red-600" />
            <span>İncele</span>
          </div>
        </div>
      </div>

      {/* Info Section */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        
        <div>
          {/* Brand & Star Rating */}
          <div className="flex items-center justify-between text-xs font-bold text-slate-500 mb-1">
            <span className="uppercase tracking-wider text-red-600 font-black">{product.brand}</span>
            <div className="flex items-center gap-1">
              <div className="flex text-amber-400">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              </div>
              <span className="text-slate-700 font-bold">{product.rating || 4.9}</span>
            </div>
          </div>

          <h3 className="text-base font-extrabold text-slate-900 group-hover:text-red-600 line-clamp-1 mb-1 transition-colors">
            {product.patternName}
          </h3>

          {/* Size */}
          <div className="text-xl font-black text-slate-900 tracking-tight font-mono mb-4">
            {product.width}/{product.ratio} R{product.rimDiameter}
          </div>
        </div>

        {/* Pricing & Click Action */}
        <div>
          <div className="flex items-baseline justify-between pt-3 border-t border-slate-100 mb-3">
            <div>
              <span className="text-[11px] text-slate-500 font-semibold block">Adet Fiyatı</span>
              <div className="text-2xl font-black text-emerald-700 font-mono tracking-tight">
                {currentPrice.toLocaleString('tr-TR')} TL
              </div>
            </div>

            <div className="text-right">
              <span className="text-[11px] text-slate-500 font-semibold">4 Adet Takım:</span>
              <span className="text-sm font-extrabold text-slate-900 block font-mono">
                {(currentPrice * 4).toLocaleString('tr-TR')} TL
              </span>
            </div>
          </div>

          {/* Action Buttons: WhatsApp Teklif Al & İncele */}
          <div className="grid grid-cols-2 gap-2" onClick={(e) => e.stopPropagation()}>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-2.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 text-emerald-800 font-bold text-xs flex items-center justify-center gap-1.5 transition-colors shadow-xs"
            >
              <MessageCircle className="w-3.5 h-3.5 text-emerald-600" />
              <span>Teklif Al</span>
            </a>

            <button
              type="button"
              onClick={() => onOpenDetails(product)}
              className="px-3 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-black text-xs flex items-center justify-center gap-1.5 transition-all shadow-md shadow-red-600/20 active:scale-98"
            >
              <span>İncele</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
