import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router';
import {
  Car,
  Truck,
  Sun,
  Snowflake,
  CloudSun,
  Filter,
  ArrowLeft,
  ArrowRight,
  SlidersHorizontal,
  Check,
  Zap,
  Sparkles,
  X,
  AlertCircle,
  RotateCcw,
  Camera,
  Search
} from 'lucide-react';
import { TireProduct, VehicleCategory, SeasonType } from '../../shared/types';
import { FilterSidebar, FilterState } from './FilterSidebar';

interface PetlasCatalogPageProps {
  products: TireProduct[];
  onSelectProduct: (product: TireProduct) => void;
  onGoHome: () => void;
  filters: FilterState;
  onFilterChange: (filters: FilterState) => void;
  onResetFilters: () => void;
  availableBrands: string[];
  heroSearchActive?: {
    width?: number;
    ratio?: number;
    rim?: number;
    carName?: string;
  } | null;
  onClearHeroSearch?: () => void;
}

export const PetlasCatalogPage: React.FC<PetlasCatalogPageProps> = ({
  products,
  onSelectProduct,
  onGoHome,
  filters,
  onFilterChange,
  onResetFilters,
  availableBrands,
  heroSearchActive,
  onClearHeroSearch
}) => {
  const [searchParams, setSearchParams] = useSearchParams();

  // URL Query Params'dan ebat okuma (Deep Link desteği)
  const queryWidth = searchParams.get('width') ? Number(searchParams.get('width')) : undefined;
  const queryRatio = searchParams.get('ratio') ? Number(searchParams.get('ratio')) : undefined;
  const queryRim = searchParams.get('rim') ? Number(searchParams.get('rim')) : undefined;
  const queryCar = searchParams.get('car') || undefined;

  // Efektif arama (Prop veya URL query)
  const activeSearch = useMemo(() => {
    if (heroSearchActive) return heroSearchActive;
    if (queryWidth || queryRatio || queryRim || queryCar) {
      return {
        width: queryWidth,
        ratio: queryRatio,
        rim: queryRim,
        carName: queryCar
      };
    }
    return null;
  }, [heroSearchActive, queryWidth, queryRatio, queryRim, queryCar]);

  const handleClearActiveSearch = () => {
    if (onClearHeroSearch) onClearHeroSearch();
    setSearchParams({});
  };
  // Top Petlas Main Segment Tabs (as seen in petlas.com.tr screenshot)
  const [activeMainSegment, setActiveMainSegment] = useState<string>('OTO-SUV-HAFİF TİCARİ');
  
  // Sub-category Filter (TÜMÜ, OTOMOBİL, SUV, HAFİF TİCARİ)
  const [activeSubCategory, setActiveSubCategory] = useState<'all' | 'passenger' | 'suv' | 'light_truck'>('all');

  // Season quick filter
  const [activeSeason, setActiveSeason] = useState<SeasonType | 'all'>('all');

  // Drawer / Toggle for advanced filters (ebat, marka, DOT, fiyat)
  const [showAdvancedFilters, setShowAdvancedFilters] = useState<boolean>(false);

  // Active filters count
  const activeFiltersCount = useMemo(() => {
    let count = 0;
    if (filters.brands.length > 0) count += filters.brands.length;
    if (filters.dotYears.length > 0) count += filters.dotYears.length;
    if (filters.isEVReady) count += 1;
    if (filters.isRunFlat) count += 1;
    if (filters.isXL) count += 1;
    if (filters.maxPrice < 9500) count += 1;
    return count;
  }, [filters]);

  // Filter products based on active search, subcategory, season, and advanced sidebar filters
  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      // 1. Akıllı Ebat Arama Filtresi (Hero Search / URL Parametreleri)
      if (activeSearch?.width && p.width !== activeSearch.width) return false;
      if (activeSearch?.ratio && p.ratio !== activeSearch.ratio) return false;
      if (activeSearch?.rim && p.rimDiameter !== activeSearch.rim) return false;

      // 2. Alt Kategori (Binek, SUV, Hafif Ticari)
      if (activeSubCategory !== 'all') {
        if (activeSubCategory === 'passenger' && p.category !== 'passenger') return false;
        if (activeSubCategory === 'suv' && p.category !== 'suv') return false;
        if (activeSubCategory === 'light_truck' && p.category !== 'light_truck') return false;
      }

      // 3. Hızlı Mevsim Filtresi
      if (activeSeason !== 'all' && p.season !== activeSeason) return false;

      // 4. Gelişmiş Kenar Çubuğu Filtreleri
      if (filters.brands.length > 0 && !filters.brands.includes(p.brand)) return false;
      if (filters.isEVReady && !p.isEVReady) return false;
      if (filters.isRunFlat && !p.isRunFlat) return false;
      if (filters.isXL && !p.isXL) return false;

      if (filters.dotYears.length > 0) {
        const hasMatchingDot = p.variants.some((v) => filters.dotYears.includes(v.dotYear));
        if (!hasMatchingDot) return false;
      }

      const minPrice = Math.min(...p.variants.map((v) => v.price));
      if (minPrice > filters.maxPrice) return false;

      return true;
    });
  }, [products, activeSearch, activeSubCategory, activeSeason, filters]);

  const mainSegments = [
    'OTO-SUV-HAFİF TİCARİ',
    'KAMYON-OTOBÜS',
    'ZİRAİ',
    'İŞ MAKİNESİ',
    'FORKLİFT',
    'ASKERİ',
    'UÇAK'
  ];

  return (
    <div className="bg-white min-h-screen text-slate-900 pb-20 animate-in fade-in">
      
      {/* 1. Petlas Signature Top Category Bar (Screenshot exact matching) */}
      <div className="border-b border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between overflow-x-auto py-2.5 gap-6 text-[11px] sm:text-xs font-black tracking-wider uppercase whitespace-nowrap scrollbar-none">
            {mainSegments.map((seg) => {
              const isActive = activeMainSegment === seg;
              return (
                <button
                  key={seg}
                  type="button"
                  onClick={() => setActiveMainSegment(seg)}
                  className={`transition-colors py-1 ${
                    isActive
                      ? 'text-slate-950 font-black'
                      : 'text-slate-500 hover:text-slate-900 font-bold'
                  }`}
                >
                  {seg}
                </button>
              );
            })}
          </div>
        </div>

        {/* Petlas Signature Red Dividing Line */}
        <div className="w-full h-1 bg-red-600" />
      </div>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        
        {/* Breadcrumb & Navigation */}
        <div className="flex items-center justify-between text-xs text-slate-500 mb-6">
          <div className="flex items-center gap-1.5 font-medium">
            <button onClick={onGoHome} className="hover:text-red-600 transition-colors font-bold">
              Anasayfa
            </button>
            <span>&gt;</span>
            <span className="text-slate-900 font-black">
              {activeMainSegment} Lastikleri ({filteredProducts.length} Model)
            </span>
          </div>

          <button
            onClick={onGoHome}
            className="flex items-center gap-1.5 text-xs font-bold text-red-600 hover:text-red-700 bg-red-50 hover:bg-red-100 px-3 py-1.5 rounded-xl border border-red-200 transition-all"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Anasayfaya Dön</span>
          </button>
        </div>

        {/* Aktif Ebat / Araç Filtre Rozet Çubuğu */}
        {activeSearch && (
          <div className="mb-6 bg-red-50 border-2 border-red-200 rounded-2xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-xs">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-red-600 text-white flex items-center justify-center font-black text-sm shrink-0 shadow-xs">
                <Search className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-[11px] font-black text-red-600 uppercase tracking-wider">
                    Aktif Arama Filtresi
                  </span>
                  {activeSearch.carName && (
                    <span className="bg-white border border-red-200 text-slate-800 text-[11px] font-bold px-2 py-0.5 rounded-full shadow-2xs">
                      🚗 {activeSearch.carName}
                    </span>
                  )}
                </div>
                <p className="text-sm font-black text-slate-900 mt-0.5">
                  {activeSearch.width && activeSearch.ratio && activeSearch.rim ? (
                    <span>{activeSearch.width}/{activeSearch.ratio} R{activeSearch.rim} Ebadındaki Lastikler</span>
                  ) : (
                    <span>Aracınıza Uygun Lastik Ebatları</span>
                  )}
                  <span className="text-slate-500 font-medium text-xs ml-2">({filteredProducts.length} model listeleniyor)</span>
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleClearActiveSearch}
              className="px-3.5 py-1.5 bg-white hover:bg-red-100 text-red-700 border border-red-300 rounded-xl text-xs font-black flex items-center gap-1.5 transition-colors shadow-2xs cursor-pointer"
            >
              <X className="w-4 h-4" />
              <span>Ebat Filtresini Kaldır (Tüm Kataloğu Göster)</span>
            </button>
          </div>
        )}

        {/* 2. Sub-Category Vehicle Selector (Screenshot exact matching: TÜMÜ / OTOMOBİL / SUV / HAFİF TİCARİ) */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          
          {/* Vehicle Silhouette Filter Bar */}
          <div className="flex items-center gap-1.5 flex-wrap">
            {/* TÜMÜ (Red Active Block) */}
            <button
              type="button"
              onClick={() => setActiveSubCategory('all')}
              className={`px-5 py-2.5 text-xs font-black uppercase tracking-wider transition-all shadow-xs ${
                activeSubCategory === 'all'
                  ? 'bg-red-600 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              TÜMÜ
            </button>

            {/* OTOMOBİL */}
            <button
              type="button"
              onClick={() => setActiveSubCategory('passenger')}
              className={`px-4 py-2.5 text-xs font-black uppercase tracking-wider transition-all flex items-center gap-2 border ${
                activeSubCategory === 'passenger'
                  ? 'bg-red-600 text-white border-red-600 shadow-xs'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400'
              }`}
            >
              <Car className="w-4 h-4" />
              <span>OTOMOBİL</span>
            </button>

            {/* SUV */}
            <button
              type="button"
              onClick={() => setActiveSubCategory('suv')}
              className={`px-4 py-2.5 text-xs font-black uppercase tracking-wider transition-all flex items-center gap-2 border ${
                activeSubCategory === 'suv'
                  ? 'bg-red-600 text-white border-red-600 shadow-xs'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400'
              }`}
            >
              <Car className="w-4 h-4" />
              <span>SUV</span>
            </button>

            {/* HAFİF TİCARİ */}
            <button
              type="button"
              onClick={() => setActiveSubCategory('light_truck')}
              className={`px-4 py-2.5 text-xs font-black uppercase tracking-wider transition-all flex items-center gap-2 border ${
                activeSubCategory === 'light_truck'
                  ? 'bg-red-600 text-white border-red-600 shadow-xs'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400'
              }`}
            >
              <Truck className="w-4 h-4" />
              <span>HAFİF TİCARİ</span>
            </button>
          </div>

          {/* Quick Season & Filter Toggle */}
          <div className="flex items-center gap-2 w-full sm:w-auto justify-between sm:justify-end">
            {/* Season buttons */}
            <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl text-xs font-bold text-slate-600">
              <button
                type="button"
                onClick={() => setActiveSeason('all')}
                className={`px-2.5 py-1 rounded-lg transition-all ${
                  activeSeason === 'all' ? 'bg-white text-slate-900 font-black shadow-xs' : 'hover:text-slate-900'
                }`}
              >
                Tümü
              </button>
              <button
                type="button"
                onClick={() => setActiveSeason('summer')}
                className={`px-2.5 py-1 rounded-lg flex items-center gap-1 transition-all ${
                  activeSeason === 'summer' ? 'bg-white text-amber-600 font-black shadow-xs' : 'hover:text-slate-900'
                }`}
              >
                <Sun className="w-3.5 h-3.5" />
                <span>Yaz</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveSeason('winter')}
                className={`px-2.5 py-1 rounded-lg flex items-center gap-1 transition-all ${
                  activeSeason === 'winter' ? 'bg-white text-blue-600 font-black shadow-xs' : 'hover:text-slate-900'
                }`}
              >
                <Snowflake className="w-3.5 h-3.5" />
                <span>Kış</span>
              </button>
            </div>

            {/* Toggle Advanced Filter Drawer */}
            <button
              type="button"
              onClick={() => setShowAdvancedFilters(true)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold border flex items-center gap-1.5 transition-all shadow-xs cursor-pointer ${
                activeFiltersCount > 0
                  ? 'bg-red-600 text-white border-red-600 shadow-red-600/20'
                  : 'bg-white text-slate-700 border-slate-300 hover:border-red-600 hover:text-red-600'
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Filtreler</span>
              {activeFiltersCount > 0 && (
                <span className="w-4 h-4 rounded-full bg-white text-red-600 text-[10px] font-black flex items-center justify-center">
                  {activeFiltersCount}
                </span>
              )}
            </button>
          </div>

        </div>

        {/* Slide-over Filter Drawer (Off-Canvas - Does NOT push products down) */}
        {showAdvancedFilters && (
          <div className="fixed inset-0 z-50 overflow-hidden animate-in fade-in duration-200">
            {/* Dark Backdrop */}
            <div
              className="absolute inset-0 bg-slate-950/50 backdrop-blur-xs transition-opacity"
              onClick={() => setShowAdvancedFilters(false)}
            />

            <div className="fixed inset-y-0 right-0 max-w-full flex pl-6 sm:pl-10">
              <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col h-full animate-in slide-in-from-right duration-300">
                
                {/* Drawer Header */}
                <div className="p-5 border-b border-slate-200 flex items-center justify-between bg-slate-50">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-red-50 text-red-600 flex items-center justify-center border border-red-200">
                      <SlidersHorizontal className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="text-sm font-black text-slate-900">
                        Detaylı Filtreler
                      </h3>
                      <p className="text-[11px] text-slate-500 font-semibold">
                        {filteredProducts.length} model listeleniyor
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    {activeFiltersCount > 0 && (
                      <button
                        type="button"
                        onClick={onResetFilters}
                        className="text-xs text-slate-500 hover:text-red-600 font-bold px-2 py-1 rounded-lg hover:bg-white transition-colors cursor-pointer"
                      >
                        Sıfırla
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => setShowAdvancedFilters(false)}
                      className="w-8 h-8 rounded-xl bg-white border border-slate-200 hover:bg-red-50 hover:text-red-600 flex items-center justify-center transition-colors text-slate-500 cursor-pointer"
                      aria-label="Kapat"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Drawer Body - Scrollable Filter Controls */}
                <div className="flex-1 overflow-y-auto p-5 scrollbar-thin">
                  <FilterSidebar
                    filters={filters}
                    onFilterChange={onFilterChange}
                    onResetFilters={onResetFilters}
                    availableBrands={availableBrands}
                    totalResultsCount={filteredProducts.length}
                    hideHeader={true}
                    className="w-full space-y-6"
                  />
                </div>

                {/* Drawer Sticky Footer Action */}
                <div className="p-4 border-t border-slate-200 bg-white shadow-lg flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setShowAdvancedFilters(false)}
                    className="flex-1 py-3 px-4 rounded-xl bg-red-600 hover:bg-red-700 text-white font-black text-sm flex items-center justify-center gap-2 transition-all shadow-md shadow-red-600/25 active:scale-98 cursor-pointer"
                  >
                    <span>Filtreleri Uygula ({filteredProducts.length} Lastik)</span>
                  </button>
                </div>

              </div>
            </div>
          </div>
        )}

        {/* 3. Petlas Signature Product Grid (Screenshot exact matching: 4 Columns with Red Border dividers) */}
        {filteredProducts.length > 0 ? (
          <div className="border-t-2 border-b-2 border-red-600 bg-white">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-red-200 lg:divide-red-500">
              {filteredProducts.map((tire, idx) => {
                const isNew = tire.variants.some((v) => v.dotYear === 2026);
                const lowestPrice = Math.min(...tire.variants.map((v) => v.price));

                return (
                  <div
                    key={tire.id}
                    onClick={() => onSelectProduct(tire)}
                    className="group relative p-6 flex flex-col justify-between items-center text-center cursor-pointer hover:bg-slate-50/80 transition-all duration-300 select-none"
                  >
                    {/* Top Badge: "YENİ" (Screenshot matching: red rectangular badge at top-left) */}
                    <div className="w-full flex items-center justify-between h-6 mb-2">
                      {isNew ? (
                        <span className="bg-red-600 text-white text-[10px] font-black uppercase px-2 py-0.5 tracking-wider">
                          YENİ
                        </span>
                      ) : <span />}

                      {tire.isDomestic && (
                        <span className="text-[10px] text-red-600 font-black uppercase tracking-wider">
                          🇹🇷 YERLİ
                        </span>
                      )}
                    </div>

                    {/* Centered Isolated Studio Tire Image on Rim (Screenshot matching) */}
                    <div className="h-64 w-full flex items-center justify-center p-2 mb-4 overflow-hidden">
                      <img
                        src={tire.imageUrl}
                        alt={`${tire.brand} ${tire.patternName}`}
                        className="max-h-full max-w-full object-contain filter drop-shadow-md group-hover:scale-108 transition-transform duration-300"
                      />
                    </div>

                    {/* Model Pattern Name in Bold Uppercase (Screenshot matching: PRIME COMFORT, PRESTIGE SPORT) */}
                    <div className="w-full space-y-1 mb-3">
                      <h3 className="text-sm font-black text-slate-900 uppercase tracking-tight group-hover:text-red-600 transition-colors line-clamp-1">
                        {tire.patternName}
                      </h3>
                      <p className="text-xs text-slate-500 font-mono font-bold">
                        {tire.width}/{tire.ratio} R{tire.rimDiameter}
                      </p>
                    </div>

                    {/* Bottom Icons Row (Screenshot matching: Vehicle Icon + Season Icon + M+S) */}
                    <div className="w-full flex items-center justify-center gap-4 text-slate-500 text-xs py-2 border-t border-slate-100">
                      {/* Vehicle silhouette */}
                      {tire.category === 'suv' ? (
                        <div className="flex items-center gap-1" title="SUV & 4x4">
                          <Car className="w-4 h-4 text-slate-600" />
                        </div>
                      ) : (
                        <div className="flex items-center gap-1" title="Binek Otomobil">
                          <Car className="w-4 h-4 text-slate-600" />
                        </div>
                      )}

                      {/* Season Icon */}
                      {tire.season === 'winter' && (
                        <div className="flex items-center gap-1 text-blue-600" title="Kış Lastiği">
                          <Snowflake className="w-4 h-4" />
                        </div>
                      )}
                      {tire.season === 'summer' && (
                        <div className="flex items-center gap-1 text-amber-500" title="Yaz Lastiği">
                          <Sun className="w-4 h-4" />
                        </div>
                      )}
                      {tire.season === 'all_season' && (
                        <div className="flex items-center gap-1 text-emerald-600" title="4 Mevsim">
                          <CloudSun className="w-4 h-4" />
                        </div>
                      )}

                      {/* M+S / 3PMSF Badge if winter/all season */}
                      {tire.has3PMSF && (
                        <span className="bg-slate-900 text-white font-mono text-[9px] font-bold px-1 py-0.2 rounded">
                          M+S
                        </span>
                      )}
                    </div>

                    {/* Price & Click Indicator on Hover */}
                    <div className="mt-2 text-center w-full">
                      <span className="text-xs font-black text-red-600 font-mono">
                        {lowestPrice.toLocaleString('tr-TR')} TL'den başlayan
                      </span>
                      <div className="mt-1 opacity-0 group-hover:opacity-100 transition-opacity text-[11px] font-bold text-slate-800 underline flex items-center justify-center gap-1">
                        <span>Detayları ve Siparişi Gör</span>
                        <ArrowRight className="w-3 h-3 text-red-600" />
                      </div>
                    </div>

                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          /* Empty state if no products match */
          <div className="py-12 bg-slate-50 border border-slate-200 rounded-3xl p-8 my-8 text-center space-y-6">
            <div className="w-16 h-16 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center mx-auto border border-amber-200">
              <AlertCircle className="w-8 h-8" />
            </div>

            <div className="max-w-md mx-auto">
              <h3 className="text-lg font-black text-slate-900">
                Seçilen Kriterlere Uygun Lastik Bulunamadı
              </h3>
              <p className="text-xs text-slate-500 mt-1 font-medium">
                Aradığınız ebat veya mevsim filtresinde stok kalmamış olabilir. Filtreleri sıfırlayabilir veya uzman ustalarımızdan alternatif teklif alabilirsiniz.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setActiveSubCategory('all');
                  setActiveSeason('all');
                  onResetFilters();
                }}
                className="px-6 py-3 bg-red-600 hover:bg-red-700 text-white font-black text-xs uppercase tracking-wider rounded-xl flex items-center gap-2 shadow-md shadow-red-600/20 transition-all active:scale-98"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Filtreleri Sıfırla</span>
              </button>

              <a
                href="https://wa.me/905420000000?text=Merhaba%2C%20arad%C4%B1%C4%9F%C4%B1m%20lastik%20ebad%C4%B1n%C4%B1%20bulamad%C4%B1m.%20Yard%C4%B1mc%C4%B1%20olabilir%20misiniz%3F"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs uppercase tracking-wider rounded-xl flex items-center gap-2 shadow-md shadow-emerald-600/20 transition-all active:scale-98"
              >
                <Camera className="w-4 h-4" />
                <span>Fotoğrafla Ustaya Sor</span>
              </a>
            </div>

            {/* Alternatif Öneriler */}
            <div className="pt-8 border-t border-slate-200">
              <span className="text-xs font-black text-slate-700 uppercase tracking-wider block mb-4">
                Sık Tercih Edilen Alternatif Lastik Modelleri
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {products.slice(0, 4).map((altTire) => (
                  <div
                    key={altTire.id}
                    onClick={() => onSelectProduct(altTire)}
                    className="p-4 bg-white border border-slate-200 rounded-2xl hover:border-red-500 transition-all cursor-pointer text-left flex items-center gap-3 shadow-xs"
                  >
                    <img
                      src={altTire.imageUrl}
                      alt={altTire.patternName}
                      className="w-14 h-14 object-contain shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-black text-slate-900 truncate">
                        {altTire.patternName}
                      </p>
                      <p className="text-[11px] text-slate-500 font-mono">
                        {altTire.width}/{altTire.ratio} R{altTire.rimDiameter}
                      </p>
                      <span className="text-xs font-black text-red-600 font-mono mt-0.5 block">
                        {Math.min(...altTire.variants.map((v) => v.price)).toLocaleString('tr-TR')} ₺
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
