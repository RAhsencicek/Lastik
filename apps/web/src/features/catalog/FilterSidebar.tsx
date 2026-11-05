import React from 'react';
import {
  Filter,
  RotateCcw,
  Sun,
  CloudSnow,
  CloudSun,
  Zap,
  Shield,
  Layers,
  Fuel,
  CloudRain
} from 'lucide-react';
import { SeasonType, VehicleCategory } from '../../shared/types';

export interface FilterState {
  category: VehicleCategory | 'all';
  season: SeasonType | 'all';
  brands: string[];
  dotYears: number[];
  isEVReady: boolean;
  isRunFlat: boolean;
  isXL: boolean;
  minFuelRating: string;
  minWetGripRating: string;
  maxPrice: number;
  inStockOnly: boolean;
}

interface FilterSidebarProps {
  filters: FilterState;
  onFilterChange: (filters: FilterState) => void;
  onResetFilters: () => void;
  availableBrands: string[];
  totalResultsCount: number;
  hideHeader?: boolean;
  className?: string;
}

export const FilterSidebar: React.FC<FilterSidebarProps> = ({
  filters,
  onFilterChange,
  onResetFilters,
  availableBrands,
  totalResultsCount,
  hideHeader = false,
  className
}) => {
  const handleBrandToggle = (brand: string) => {
    const nextBrands = filters.brands.includes(brand)
      ? filters.brands.filter((b) => b !== brand)
      : [...filters.brands, brand];
    onFilterChange({ ...filters, brands: nextBrands });
  };

  const handleDotToggle = (dot: number) => {
    const nextDots = filters.dotYears.includes(dot)
      ? filters.dotYears.filter((d) => d !== dot)
      : [...filters.dotYears, dot];
    onFilterChange({ ...filters, dotYears: nextDots });
  };

  return (
    <aside className={className || "w-full bg-white border border-slate-200 rounded-2xl p-5 space-y-6 shadow-xs"}>
      
      {/* Header */}
      {!hideHeader && (
        <div className="flex items-center justify-between pb-4 border-b border-slate-200">
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-red-600" />
            <h2 className="text-xs font-black text-slate-900 uppercase tracking-wider">Filtreler</h2>
            <span className="bg-red-50 text-red-700 text-xs px-2 py-0.5 rounded-full font-black border border-red-200">
              {totalResultsCount}
            </span>
          </div>
          <button
            onClick={onResetFilters}
            className="text-xs text-slate-500 hover:text-red-600 flex items-center gap-1 transition-colors font-bold"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Sıfırla</span>
          </button>
        </div>
      )}

      {/* 1. Araç Tipi */}
      <div>
        <h3 className="text-xs font-black text-slate-900 uppercase tracking-wider mb-2.5">
          Araç Tipi
        </h3>
        <div className="grid grid-cols-3 gap-1.5 text-xs">
          {[
            { id: 'all', label: 'Tümü' },
            { id: 'passenger', label: 'Binek' },
            { id: 'suv', label: 'SUV / 4x4' }
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => onFilterChange({ ...filters, category: cat.id as VehicleCategory | 'all' })}
              className={`py-2 px-2 rounded-xl font-bold border transition-all text-center ${
                filters.category === cat.id
                  ? 'border-red-600 bg-red-50 text-red-700 shadow-xs'
                  : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* 2. Mevsim */}
      <div>
        <h3 className="text-xs font-black text-slate-900 uppercase tracking-wider mb-2.5">
          Mevsim
        </h3>
        <div className="space-y-1.5">
          {[
            { id: 'all', label: 'Tüm Mevsimler', icon: null },
            { id: 'summer', label: 'Yaz Lastikleri', icon: <Sun className="w-3.5 h-3.5 text-amber-500" /> },
            { id: 'winter', label: 'Kış Lastikleri (3PMSF)', icon: <CloudSnow className="w-3.5 h-3.5 text-blue-600" /> },
            { id: 'all_season', label: '4 Mevsim (All Season)', icon: <CloudSun className="w-3.5 h-3.5 text-emerald-600" /> }
          ].map((m) => (
            <button
              key={m.id}
              onClick={() => onFilterChange({ ...filters, season: m.id as SeasonType | 'all' })}
              className={`w-full py-2 px-3 rounded-xl text-xs font-bold border flex items-center justify-between transition-all ${
                filters.season === m.id
                  ? 'border-red-600 bg-red-50 text-red-700 shadow-xs'
                  : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
              }`}
            >
              <div className="flex items-center gap-2">
                {m.icon}
                <span>{m.label}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* 3. DOT (Üretim Yılı) Filtresi - PRD 3.1 & 3.2 */}
      <div>
        <div className="flex items-center justify-between mb-2.5">
          <h3 className="text-xs font-black text-slate-900 uppercase tracking-wider">
            Üretim Yılı (DOT)
          </h3>
          <span className="text-[10px] text-red-600 font-bold">Fırsat Ürünleri</span>
        </div>
        <div className="grid grid-cols-3 gap-1.5 text-xs">
          {[2026, 2025, 2024].map((dot) => {
            const isChecked = filters.dotYears.includes(dot);
            return (
              <button
                key={dot}
                onClick={() => handleDotToggle(dot)}
                className={`py-2 px-2 rounded-xl font-bold border transition-all text-center ${
                  isChecked
                    ? 'border-red-600 bg-red-50 text-red-700 shadow-xs'
                    : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
                }`}
              >
                <span>{dot}</span>
                {dot === 2024 && (
                  <span className="block text-[9px] text-red-600 font-bold">İndirim</span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* 4. Markalar */}
      <div>
        <h3 className="text-xs font-black text-slate-900 uppercase tracking-wider mb-2.5">
          Lastik Markaları
        </h3>
        <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
          {availableBrands.map((brand) => {
            const isChecked = filters.brands.includes(brand);
            return (
              <label
                key={brand}
                className="flex items-center justify-between px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 hover:border-slate-300 text-xs cursor-pointer select-none"
              >
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => handleBrandToggle(brand)}
                    className="rounded border-slate-300 text-red-600 focus:ring-red-600 bg-white"
                  />
                  <span className={isChecked ? 'text-slate-900 font-extrabold' : 'text-slate-700 font-medium'}>
                    {brand}
                  </span>
                </div>
              </label>
            );
          })}
        </div>
      </div>

      {/* 5. Özel Teknolojiler */}
      <div>
        <h3 className="text-xs font-black text-slate-900 uppercase tracking-wider mb-2.5">
          Özel Teknolojiler
        </h3>
        <div className="space-y-2">
          {/* EV Ready */}
          <label className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 border border-slate-200 hover:border-slate-300 cursor-pointer">
            <div className="flex items-center gap-2 text-xs">
              <Zap className="w-4 h-4 text-teal-600" />
              <div>
                <span className="text-slate-900 font-bold block">EV-Ready</span>
                <span className="text-[10px] text-slate-500">Elektrikli Araç Uyumlu</span>
              </div>
            </div>
            <input
              type="checkbox"
              checked={filters.isEVReady}
              onChange={(e) => onFilterChange({ ...filters, isEVReady: e.target.checked })}
              className="rounded border-slate-300 text-red-600 focus:ring-red-600 bg-white"
            />
          </label>

          {/* Run-Flat */}
          <label className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 border border-slate-200 hover:border-slate-300 cursor-pointer">
            <div className="flex items-center gap-2 text-xs">
              <Shield className="w-4 h-4 text-rose-600" />
              <div>
                <span className="text-slate-900 font-bold block">Run-Flat (RFT)</span>
                <span className="text-[10px] text-slate-500">Patlasa da Giden</span>
              </div>
            </div>
            <input
              type="checkbox"
              checked={filters.isRunFlat}
              onChange={(e) => onFilterChange({ ...filters, isRunFlat: e.target.checked })}
              className="rounded border-slate-300 text-red-600 focus:ring-red-600 bg-white"
            />
          </label>

          {/* XL (Takviyeli) */}
          <label className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 border border-slate-200 hover:border-slate-300 cursor-pointer">
            <div className="flex items-center gap-2 text-xs">
              <Layers className="w-4 h-4 text-indigo-600" />
              <div>
                <span className="text-slate-900 font-bold block">XL (Takviyeli)</span>
                <span className="text-[10px] text-slate-500">Yüksek Yük Kapasitesi</span>
              </div>
            </div>
            <input
              type="checkbox"
              checked={filters.isXL}
              onChange={(e) => onFilterChange({ ...filters, isXL: e.target.checked })}
              className="rounded border-slate-300 text-red-600 focus:ring-red-600 bg-white"
            />
          </label>
        </div>
      </div>

      {/* 6. AB Etiketi Performansı */}
      <div>
        <h3 className="text-xs font-black text-slate-900 uppercase tracking-wider mb-2.5">
          AB Etiketi Performansı
        </h3>
        <div className="grid grid-cols-2 gap-2 text-xs">
          <div>
            <label className="text-[11px] text-slate-600 font-bold flex items-center gap-1 mb-1">
              <Fuel className="w-3 h-3 text-slate-500" />
              <span>Yakıt Sınıfı</span>
            </label>
            <select
              value={filters.minFuelRating}
              onChange={(e) => onFilterChange({ ...filters, minFuelRating: e.target.value })}
              className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2 text-slate-900 font-bold focus:border-red-600"
            >
              <option value="all">Farketmez</option>
              <option value="A">Yalnızca A</option>
              <option value="B">En Az B</option>
            </select>
          </div>

          <div>
            <label className="text-[11px] text-slate-600 font-bold flex items-center gap-1 mb-1">
              <CloudRain className="w-3 h-3 text-blue-600" />
              <span>Islak Zemin</span>
            </label>
            <select
              value={filters.minWetGripRating}
              onChange={(e) => onFilterChange({ ...filters, minWetGripRating: e.target.value })}
              className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2 text-slate-900 font-bold focus:border-red-600"
            >
              <option value="all">Farketmez</option>
              <option value="A">Yalnızca A</option>
              <option value="B">En Az B</option>
            </select>
          </div>
        </div>
      </div>

      {/* 7. Maksimum Fiyat Slider */}
      <div>
        <div className="flex items-center justify-between text-xs mb-2">
          <span className="font-black text-slate-900 uppercase tracking-wider">Maksimum Fiyat</span>
          <span className="text-red-600 font-black">{filters.maxPrice.toLocaleString('tr-TR')} ₺</span>
        </div>
        <input
          type="range"
          min={1500}
          max={7000}
          step={250}
          value={filters.maxPrice}
          onChange={(e) => onFilterChange({ ...filters, maxPrice: Number(e.target.value) })}
          className="w-full accent-red-600 bg-slate-200 h-2 rounded-lg cursor-pointer"
        />
        <div className="flex justify-between text-[10px] text-slate-500 font-semibold mt-1">
          <span>1.500 ₺</span>
          <span>7.000 ₺</span>
        </div>
      </div>

      {/* 8. Yalnızca Stoktakiler */}
      <div className="pt-2 border-t border-slate-200">
        <label className="flex items-center justify-between cursor-pointer">
          <span className="text-xs font-black text-slate-900">Yalnızca Stoktakiler</span>
          <input
            type="checkbox"
            checked={filters.inStockOnly}
            onChange={(e) => onFilterChange({ ...filters, inStockOnly: e.target.checked })}
            className="rounded border-slate-300 text-red-600 focus:ring-red-600 bg-white w-4 h-4"
          />
        </label>
      </div>

    </aside>
  );
};
