import React, { useState } from 'react';
import {
  Search,
  Car,
  Disc,
  ShieldCheck,
  Camera,
  ArrowRight,
  Sun,
  CloudSnow,
  Sparkles,
  Award,
  CheckCircle2
} from 'lucide-react';
import { SeasonType } from '../../shared/types';
import { VEHICLE_MAKES_DATA } from '../../data/mockData';

interface HeroSearchWidgetProps {
  onSearchBySize: (width: number, ratio: number, rim: number, season?: SeasonType | 'all') => void;
  onSearchByCar: (make: string, model: string, size: string) => void;
  onSearchHotelByPlate?: (plate: string, last4Phone: string) => void;
  onOpenPhotoConsult: () => void;
}

export const HeroSearchWidget: React.FC<HeroSearchWidgetProps> = ({
  onSearchBySize,
  onSearchByCar,
  onOpenPhotoConsult
}) => {
  const [activeTab, setActiveTab] = useState<'size' | 'car'>('size');

  // Tab 1: Size State
  const [width, setWidth] = useState<number>(205);
  const [ratio, setRatio] = useState<number>(55);
  const [rim, setRim] = useState<number>(16);
  const [season, setSeason] = useState<SeasonType | 'all'>('all');

  // Tab 2: Vehicle State
  const [selectedMake, setSelectedMake] = useState<string>('Volkswagen');
  const [selectedModel, setSelectedModel] = useState<string>('Golf 7/8');
  const [selectedYear, setSelectedYear] = useState<string>('2022');
  const [selectedCarSize, setSelectedCarSize] = useState<string>('205/55 R16');

  const handleMakeChange = (make: string) => {
    setSelectedMake(make);
    const models = VEHICLE_MAKES_DATA[make]?.models || [];
    const sizes = VEHICLE_MAKES_DATA[make]?.commonSizes || [];
    if (models.length > 0) setSelectedModel(models[0]);
    if (sizes.length > 0) setSelectedCarSize(sizes[0]);
  };

  const handleModelChange = (model: string) => {
    setSelectedModel(model);
    const sizes = VEHICLE_MAKES_DATA[selectedMake]?.commonSizes || [];
    if (sizes.length > 0) setSelectedCarSize(sizes[0]);
  };

  const handleSizeSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchBySize(width, ratio, rim, season);
  };

  const handleCarSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchByCar(selectedMake, selectedModel, selectedCarSize);
  };

  return (
    <section id="hero-section" className="relative bg-gradient-to-b from-slate-100 via-white to-slate-100/60 pt-8 pb-14 border-b border-slate-200">
      
      {/* Decorative Brand Accents */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-red-600/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-slate-400/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Search Engine Header */}
        <div className="text-center max-w-2xl mx-auto mb-6">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-50 border border-red-200 text-red-700 text-xs font-bold mb-2 shadow-xs">
            <Search className="w-3.5 h-3.5 text-red-600" />
            <span>Akıllı Lastik & Servis Bulucu</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Aracınız İçin Doğru Lastiği <span className="text-red-600">Tek Tıkla Bulun</span>
          </h2>
          
          <p className="text-xs sm:text-sm text-slate-500 font-medium mt-1">
            Ebadınızı seçin veya aracınızı modelleyerek en uygun lastikleri hemen listeleyin.
          </p>
        </div>

        {/* 2-Tab Search Box (Petlas Style Bright Clean White Card) */}
        <div className="max-w-4xl mx-auto bg-white border border-slate-200 rounded-3xl shadow-xl p-5 sm:p-7">
          
          {/* Tab Navigation */}
          <div className="grid grid-cols-2 gap-2 p-1.5 bg-slate-100 rounded-2xl mb-6">
            <button
              onClick={() => setActiveTab('size')}
              className={`flex items-center justify-center gap-2 py-3 px-3 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                activeTab === 'size'
                  ? 'bg-red-600 text-white shadow-md'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
              }`}
            >
              <Disc className="w-4 h-4" />
              <span>Ebatla Arama</span>
            </button>

            <button
              onClick={() => setActiveTab('car')}
              className={`flex items-center justify-center gap-2 py-3 px-3 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                activeTab === 'car'
                  ? 'bg-red-600 text-white shadow-md'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
              }`}
            >
              <Car className="w-4 h-4" />
              <span>Araca Göre</span>
            </button>
          </div>

          {/* TAB 1: EBATLA ARAMA */}
          {activeTab === 'size' && (
            <form onSubmit={handleSizeSearchSubmit} className="space-y-4">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {/* Taban Genişliği */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Taban Genişliği
                  </label>
                  <select
                    value={width}
                    onChange={(e) => setWidth(Number(e.target.value))}
                    className="w-full bg-white border border-slate-300 rounded-xl px-3.5 py-3 text-sm text-slate-900 font-bold focus:outline-none focus:border-red-600 shadow-xs"
                  >
                    {[175, 185, 195, 205, 215, 225, 235, 245, 255, 265, 275].map((w) => (
                      <option key={w} value={w}>{w} mm</option>
                    ))}
                  </select>
                </div>

                {/* Kesit Oranı (Yanak) */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Kesit Oranı (Yanak)
                  </label>
                  <select
                    value={ratio}
                    onChange={(e) => setRatio(Number(e.target.value))}
                    className="w-full bg-white border border-slate-300 rounded-xl px-3.5 py-3 text-sm text-slate-900 font-bold focus:outline-none focus:border-red-600 shadow-xs"
                  >
                    {[40, 45, 50, 55, 60, 65, 70, 75].map((r) => (
                      <option key={r} value={r}>/{r}</option>
                    ))}
                  </select>
                </div>

                {/* Jant Çapı */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Jant Çapı (R)
                  </label>
                  <select
                    value={rim}
                    onChange={(e) => setRim(Number(e.target.value))}
                    className="w-full bg-white border border-slate-300 rounded-xl px-3.5 py-3 text-sm text-slate-900 font-bold focus:outline-none focus:border-red-600 shadow-xs"
                  >
                    {[14, 15, 16, 17, 18, 19, 20, 21].map((diameter) => (
                      <option key={diameter} value={diameter}>R{diameter} inç</option>
                    ))}
                  </select>
                </div>

                {/* Mevsim */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Mevsim
                  </label>
                  <select
                    value={season}
                    onChange={(e) => setSeason(e.target.value as SeasonType | 'all')}
                    className="w-full bg-white border border-slate-300 rounded-xl px-3.5 py-3 text-sm text-slate-900 font-bold focus:outline-none focus:border-red-600 shadow-xs"
                  >
                    <option value="all">Tüm Mevsimler</option>
                    <option value="summer">☀️ Yazlık Lastikler</option>
                    <option value="winter">❄️ Kışlık (3PMSF)</option>
                    <option value="all_season">⛅ 4 Mevsim (All Season)</option>
                  </select>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3">
                <div className="flex items-center gap-1.5 text-xs text-slate-600 w-full sm:w-auto">
                  <span className="font-semibold">Hızlı Filtre:</span>
                  <button
                    type="button"
                    onClick={() => setSeason('all')}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold border transition-all ${season === 'all' ? 'border-red-600 bg-red-50 text-red-700' : 'border-slate-300 text-slate-600 hover:bg-slate-50'}`}
                  >
                    Tümü
                  </button>
                  <button
                    type="button"
                    onClick={() => setSeason('winter')}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold border flex items-center gap-1 transition-all ${season === 'winter' ? 'border-blue-600 bg-blue-50 text-blue-700' : 'border-slate-300 text-slate-600 hover:bg-slate-50'}`}
                  >
                    <CloudSnow className="w-3.5 h-3.5 text-blue-600" /> Kışlık (3PMSF)
                  </button>
                  <button
                    type="button"
                    onClick={() => setSeason('summer')}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold border flex items-center gap-1 transition-all ${season === 'summer' ? 'border-amber-600 bg-amber-50 text-amber-700' : 'border-slate-300 text-slate-600 hover:bg-slate-50'}`}
                  >
                    <Sun className="w-3.5 h-3.5 text-amber-600" /> Yazlık
                  </button>
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-black text-sm flex items-center justify-center gap-2 transition-all shadow-md shadow-red-600/20 active:scale-98"
                >
                  <Search className="w-4 h-4" />
                  <span>Lastikleri Listele ({width}/{ratio} R{rim})</span>
                </button>
              </div>

              {/* Staggered Setup Tip (Brifing Bölüm 2: Ön/Arka Lastik Ölçüleri) */}
              <div className="pt-2 text-[11px] text-slate-500 font-medium flex items-center gap-1.5">
                <span className="font-bold text-slate-700">💡 Çift Ebat Bilgisi:</span>
                <span>Aracınızın ön ve arka lastik ölçüleri farklıysa sepetinize 2 adet ön, 2 adet arka lastik ekleyerek tek randevuda montaj yaptırabilirsiniz.</span>
              </div>
            </form>
          )}

          {/* TAB 2: ARACA GÖRE ARAMA */}
          {activeTab === 'car' && (
            <form onSubmit={handleCarSearchSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                {/* Marka */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Araç Markası
                  </label>
                  <select
                    value={selectedMake}
                    onChange={(e) => handleMakeChange(e.target.value)}
                    className="w-full bg-white border border-slate-300 rounded-xl px-3.5 py-3 text-sm text-slate-900 font-bold focus:outline-none focus:border-red-600 shadow-xs"
                  >
                    {Object.keys(VEHICLE_MAKES_DATA).map((make) => (
                      <option key={make} value={make}>{make}</option>
                    ))}
                  </select>
                </div>

                {/* Model */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Model
                  </label>
                  <select
                    value={selectedModel}
                    onChange={(e) => handleModelChange(e.target.value)}
                    className="w-full bg-white border border-slate-300 rounded-xl px-3.5 py-3 text-sm text-slate-900 font-bold focus:outline-none focus:border-red-600 shadow-xs"
                  >
                    {(VEHICLE_MAKES_DATA[selectedMake]?.models || []).map((m) => (
                      <option key={m} value={m}>{m}</option>
                    ))}
                  </select>
                </div>

                {/* Üretim Yılı */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Model Yılı
                  </label>
                  <select
                    value={selectedYear}
                    onChange={(e) => setSelectedYear(e.target.value)}
                    className="w-full bg-white border border-slate-300 rounded-xl px-3.5 py-3 text-sm text-slate-900 font-bold focus:outline-none focus:border-red-600 shadow-xs"
                  >
                    {['2026', '2025', '2024', '2023', '2022', '2021', '2020', '2019', '2018', '2017'].map((y) => (
                      <option key={y} value={y}>{y}</option>
                    ))}
                  </select>
                </div>

                {/* Önerilen Orijinal Ebat */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Fabrika Orijinal Ebadı
                  </label>
                  <select
                    value={selectedCarSize}
                    onChange={(e) => setSelectedCarSize(e.target.value)}
                    className="w-full bg-white border border-red-300 rounded-xl px-3.5 py-3 text-sm text-red-600 font-black focus:outline-none focus:border-red-600 shadow-xs"
                  >
                    {(VEHICLE_MAKES_DATA[selectedMake]?.commonSizes || []).map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3">
                <div className="text-xs text-slate-600 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>
                    Seçilen: <strong>{selectedMake} {selectedModel} ({selectedYear})</strong> — Orijinal Ebat: <strong className="text-red-600">{selectedCarSize}</strong>
                  </span>
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-black text-sm flex items-center justify-center gap-2 transition-all shadow-md shadow-red-600/20"
                >
                  <Search className="w-4 h-4" />
                  <span>Aracıma Uygun Lastikleri Getir</span>
                </button>
              </div>
            </form>
          )}

          {/* Ebadımı Bilmiyorum / Fotoğrafla Sor Bottom Banner */}
          <div className="mt-5 pt-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 bg-slate-50 p-3 rounded-2xl">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                <Camera className="w-4 h-4" />
              </div>
              <div className="text-left">
                <p className="text-xs font-bold text-slate-900">Ebadınızı tam bilmiyor musunuz?</p>
                <p className="text-[11px] text-slate-500">Ruhsatın veya lastik yanağının fotoğrafını atın, usta ekibimiz 5 dakikada en uygun teklifi çıkarsın.</p>
              </div>
            </div>

            <button
              onClick={onOpenPhotoConsult}
              className="text-xs font-black text-emerald-700 hover:text-emerald-800 flex items-center gap-1 hover:underline whitespace-nowrap cursor-pointer"
            >
              <span>Fotoğrafla Teklif İste</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>

        {/* Feature Badges Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto mt-8 text-center">
          <div className="p-3.5 rounded-2xl bg-white border border-slate-200 shadow-xs">
            <span className="text-red-600 font-black text-lg block">5.000+</span>
            <span className="text-xs text-slate-600 font-semibold">Hemen Teslim Stok</span>
          </div>
          <div className="p-3.5 rounded-2xl bg-white border border-slate-200 shadow-xs">
            <span className="text-slate-900 font-black text-lg block">%100 Garantili</span>
            <span className="text-xs text-slate-600 font-semibold">DOT Üretim Yılı Ayrımı</span>
          </div>
          <div className="p-3.5 rounded-2xl bg-white border border-slate-200 shadow-xs">
            <span className="text-red-600 font-black text-lg block">Randevulu Montaj</span>
            <span className="text-xs text-slate-600 font-semibold">Sıra Beklemeden 3 Peron</span>
          </div>
          <div className="p-3.5 rounded-2xl bg-white border border-slate-200 shadow-xs">
            <span className="text-emerald-700 font-black text-lg block">Peşin Fiyatına</span>
            <span className="text-xs text-slate-600 font-semibold">Taksit & Yetkili Montaj</span>
          </div>
        </div>

      </div>
    </section>
  );
};
