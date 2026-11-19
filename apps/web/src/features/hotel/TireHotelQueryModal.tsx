import React, { useState, useEffect } from 'react';
import {
  X,
  ShieldCheck,
  Calendar,
  Warehouse,
  AlertTriangle,
  ArrowRight,
  Gauge,
  Phone,
  FileText,
  Search,
  RotateCcw,
  Sparkles,
  Car
} from 'lucide-react';
import { TireHotelRecord, TireProduct } from '../../shared/types';
import { formatPlate } from '../../shared/utils/formatters';
import { lookupHotelRecord } from '../../services/apiService';

interface TireHotelQueryModalProps {
  isOpen: boolean;
  onClose: () => void;
  hotelRecords: TireHotelRecord[];
  initialPlate?: string;
  onBookAppointment: (plateNumber: string) => void;
  availableProducts?: TireProduct[];
  onSelectNewTire?: (product: TireProduct, dotYear: number, quantity: number) => void;
}

export const TireHotelQueryModal: React.FC<TireHotelQueryModalProps> = ({
  isOpen,
  onClose,
  hotelRecords,
  initialPlate = '',
  onBookAppointment,
  availableProducts = [],
  onSelectNewTire
}) => {
  // Input fields for customer
  const [plateInput, setPlateInput] = useState<string>(initialPlate || '');
  const [phoneInput, setPhoneInput] = useState<string>('');
  
  // Active state: 'search' (form where user enters data) or 'result' (showing the report)
  const [step, setStep] = useState<'search' | 'result'>('search');
  const [foundRecord, setFoundRecord] = useState<TireHotelRecord | null>(null);
  const [hasSearched, setHasSearched] = useState<boolean>(false);

  // Ebat eşleştirme: Örn "205/55 R16"
  const sizeParts = foundRecord?.tireSize.match(/(\d+)\/(\d+)\s*R(\d+)/);
  const matchedWidth = sizeParts ? Number(sizeParts[1]) : 205;
  const matchedRatio = sizeParts ? Number(sizeParts[2]) : 55;
  const matchedRim = sizeParts ? Number(sizeParts[3]) : 16;

  const recommendedTire = availableProducts.find(
    (p) => p.width === matchedWidth && p.ratio === matchedRatio && p.rimDiameter === matchedRim
  ) || availableProducts[0];

  const isCriticalTread = Boolean(
    foundRecord && (
      foundRecord.treadDepthMm.frontLeft < 4.0 ||
      foundRecord.treadDepthMm.frontRight < 4.0 ||
      foundRecord.treadDepthMm.rearLeft < 4.0 ||
      foundRecord.treadDepthMm.rearRight < 4.0 ||
      foundRecord.conditionNotes.toLowerCase().includes('değişim')
    )
  );
  useEffect(() => {
    const savedPlate = typeof window !== 'undefined' ? localStorage.getItem('lp_plate_number') : '';
    const targetPlate = initialPlate || savedPlate || '';
    if (targetPlate) {
      setPlateInput(targetPlate);
      // Auto find if provided from hero or saved plate
      const clean = targetPlate.replace(/\s+/g, '').toUpperCase();
      const rec = hotelRecords.find((r) => r.plateNumber.replace(/\s+/g, '').toUpperCase() === clean);
      if (rec) {
        setFoundRecord(rec);
        setStep('result');
      } else {
        setStep('search');
      }
    } else {
      setStep('search');
    }
  }, [initialPlate, isOpen, hotelRecords]);

  if (!isOpen) return null;

  const handleSearchSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanPhone = phoneInput.replace(/\D/g, '');
    const record = await lookupHotelRecord(plateInput, cleanPhone, hotelRecords);

    setFoundRecord(record || null);
    setHasSearched(true);
    setStep('result');
  };

  const handleQuickSelectPlate = async (samplePlate: string) => {
    setPlateInput(samplePlate);
    setPhoneInput('4567');
    const record = await lookupHotelRecord(samplePlate, '4567', hotelRecords);
    setFoundRecord(record || null);
    setHasSearched(true);
    setStep('result');
  };

  const renderTreadBar = (val: number, label: string) => {
    const percentage = Math.min(100, Math.max(10, (val / 8.5) * 100));
    let colorClass = 'bg-emerald-500';
    let statusText = 'İyi Kondisyon';
    let textColor = 'text-emerald-700';

    if (val < 4.0) {
      colorClass = 'bg-red-500';
      statusText = 'Kritik / Değişim Önerilir';
      textColor = 'text-red-600';
    } else if (val < 5.5) {
      colorClass = 'bg-amber-500';
      statusText = 'Orta Seviye';
      textColor = 'text-amber-700';
    }

    return (
      <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200">
        <div className="flex items-center justify-between text-xs mb-1.5 font-bold">
          <span className="text-slate-700">{label}</span>
          <span className={`font-mono text-sm ${textColor}`}>
            {val.toFixed(1)} mm
          </span>
        </div>
        
        {/* Progress Bar */}
        <div className="w-full bg-slate-200 h-2.5 rounded-full overflow-hidden relative">
          {/* Minimum Legal line at 1.6mm */}
          <div
            className="absolute top-0 bottom-0 w-0.5 bg-red-600 z-10"
            style={{ left: `${(1.6 / 8.5) * 100}%` }}
            title="Yasal Asgari Sınır (1.6 mm)"
          />
          {/* Winter safe line at 4.0mm */}
          <div
            className="absolute top-0 bottom-0 w-0.5 bg-amber-500 z-10"
            style={{ left: `${(4.0 / 8.5) * 100}%` }}
            title="Tavsiye Edilen Kış Sınırı (4.0 mm)"
          />
          <div
            className={`h-full ${colorClass} transition-all duration-500`}
            style={{ width: `${percentage}%` }}
          />
        </div>

        <div className="flex items-center justify-between text-[10px] text-slate-500 font-medium mt-1.5">
          <span>{statusText}</span>
          <span>Fabrika Sıfır: 8.5 mm</span>
        </div>
      </div>
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in">
      <div className="relative w-full max-w-2xl bg-white border border-slate-200 rounded-3xl shadow-2xl overflow-hidden max-h-[92vh] flex flex-col text-slate-900">
        
        {/* Header */}
        <div className="p-6 pb-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center border border-emerald-200">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-black text-slate-900">
                  {step === 'search' ? 'Lastik Oteli Sorgulama' : 'Lastik Oteli Emanet Kartı'}
                </h2>
                {step === 'result' && foundRecord && (
                  <span className="bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs px-2 py-0.5 rounded-full font-bold">
                    Aktif Saklama
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-500 font-medium">
                {step === 'search'
                  ? 'Plakanız ve telefon numaranızla oteldeki emanet lastiklerinizi sorgulayın'
                  : 'İklimlendirmeli Depo & Sigortalı Saklama Takip Raporu'}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-white hover:bg-slate-100 text-slate-500 hover:text-slate-900 border border-slate-200 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* STEP 1: SORGULAMA FORMU (Kullanıcının kendi plakasını girdiği ekran) */}
        {step === 'search' && (
          <div className="p-6 overflow-y-auto space-y-6">
            <div className="text-center max-w-md mx-auto">
              <h3 className="text-base font-black text-slate-900">
                Emanetteki Lastiklerinizi ve Diş Derinliğinizi Öğrenin
              </h3>
              <p className="text-xs text-slate-500 mt-1 font-medium">
                Aracınızın plakasını ve güvenlik amacıyla telefon numaranızın son 4 hanesini girerek anında sorgulama yapabilirsiniz.
              </p>
            </div>

            {/* Input Form */}
            <form onSubmit={handleSearchSubmit} className="space-y-4 max-w-md mx-auto">
              {/* Araç Plakası Input */}
              <div>
                <label className="block text-xs font-black text-slate-800 uppercase tracking-wider mb-1.5">
                  Araç Plakası
                </label>
                <div className="relative">
                  <div className="absolute left-3 top-1/2 -translate-y-1/2 bg-blue-700 text-white font-black text-[10px] px-2 py-1 rounded tracking-wider">
                    TR
                  </div>
                  <input
                    type="text"
                    required
                    value={plateInput}
                    onChange={(e) => setPlateInput(formatPlate(e.target.value))}
                    placeholder="34 ABC 789"
                    className="w-full bg-white border-2 border-slate-300 rounded-2xl pl-16 pr-4 py-3 text-base text-slate-900 font-mono font-black tracking-widest uppercase focus:outline-none focus:border-red-600 shadow-xs"
                  />
                </div>
                <span className="text-[11px] text-slate-500 mt-1 block">Örnek: 34 ABC 789, 06 ANK 202 vb.</span>
              </div>

              {/* Telefon Son 4 Hane Input */}
              <div>
                <label className="block text-xs font-black text-slate-800 uppercase tracking-wider mb-1.5">
                  Telefon Numaranızın Son 4 Hanesi (Güvenlik Doğrulaması)
                </label>
                <input
                  type="password"
                  maxLength={4}
                  value={phoneInput}
                  onChange={(e) => setPhoneInput(e.target.value)}
                  placeholder="••••"
                  className="w-full bg-white border-2 border-slate-300 rounded-2xl px-4 py-3 text-base text-slate-900 font-mono font-black tracking-widest text-center focus:outline-none focus:border-red-600 shadow-xs"
                />
                <span className="text-[10px] text-slate-400 mt-1 block text-center">İsteğe bağlı veya test için boş bırakılabilir</span>
              </div>

              {/* Quick Sample Plates (Kullanıcının tek tıkla test edebilmesi için) */}
              <div className="bg-slate-50 p-3 rounded-2xl border border-slate-200">
                <span className="text-[11px] text-slate-600 font-bold block mb-1.5">
                  Hızlı Test İçin Sistemde Kayıtlı Örnek Plakalar:
                </span>
                <div className="flex flex-wrap gap-2">
                  {['34 ABC 789', '06 ANK 202', '35 IZM 450'].map((sample) => (
                    <button
                      key={sample}
                      type="button"
                      onClick={() => handleQuickSelectPlate(sample)}
                      className="px-2.5 py-1 bg-white hover:bg-red-50 text-slate-800 hover:text-red-700 font-mono font-bold text-xs rounded-lg border border-slate-200 transition-colors shadow-2xs"
                    >
                      {sample}
                    </button>
                  ))}
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full py-4 rounded-2xl bg-red-600 hover:bg-red-700 text-white font-black text-sm flex items-center justify-center gap-2 shadow-lg shadow-red-600/25 transition-all active:scale-98"
              >
                <Search className="w-4 h-4" />
                <span>Oteldeki Lastiklerimi ve Diş Derinliğimi Sorgula</span>
              </button>
            </form>
          </div>
        )}

        {/* STEP 2: RAPOR VE EMANET KARTI EKRANI */}
        {step === 'result' && (
          <>
            <div className="p-6 overflow-y-auto space-y-5 flex-1">
              
              {/* Top Action to Search Another Plate */}
              <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                <button
                  type="button"
                  onClick={() => setStep('search')}
                  className="flex items-center gap-1.5 text-xs font-bold text-red-600 hover:text-red-700 hover:underline"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Farklı Plaka ile Yeniden Sorgula</span>
                </button>

                <span className="text-xs text-slate-500 font-mono">
                  Sorgulanan Plaka: <strong className="text-slate-900">{plateInput.toUpperCase()}</strong>
                </span>
              </div>

              {foundRecord ? (
                <>
                  {/* Summary Cards */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {/* Plate & Car */}
                    <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200">
                      <span className="text-[11px] text-slate-500 font-bold block mb-1">Araç & Plaka</span>
                      <div className="inline-block bg-blue-700 text-white font-mono font-black text-sm px-2.5 py-1 rounded tracking-wider mb-1">
                        {foundRecord.plateNumber}
                      </div>
                      <p className="text-xs font-bold text-slate-800">{foundRecord.vehicleBrandModel}</p>
                    </div>

                    {/* Storage Shelf Location */}
                    <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200">
                      <span className="text-[11px] text-slate-500 font-bold block mb-1">Depo & Raf Kodu</span>
                      <div className="flex items-center gap-1.5 text-red-600 font-mono font-black text-base">
                        <Warehouse className="w-4 h-4 text-red-600" />
                        <span>{foundRecord.storageLocation}</span>
                      </div>
                      <p className="text-xs text-slate-500 font-medium">İklim Kontrollü Depo</p>
                    </div>

                    {/* Season & Rim Status */}
                    <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200">
                      <span className="text-[11px] text-slate-500 font-bold block mb-1">Emanet Türü</span>
                      <p className="text-sm font-black text-slate-900">
                        {foundRecord.seasonType === 'winter' ? '❄️ Kışlık Lastikler' : '☀️ Yazlık Lastikler'}
                      </p>
                      <p className="text-xs text-slate-600 font-semibold mt-0.5">
                        {foundRecord.hasRims ? '✓ Jantlı Saklama' : '✕ Jantsız Saklama'}
                      </p>
                    </div>
                  </div>

                  {/* Tire Specification */}
                  <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <span className="text-[11px] text-slate-500 font-bold block">Depodaki Lastik Takımı:</span>
                        <h3 className="text-base font-black text-slate-900">
                          {foundRecord.tireBrandModel}
                        </h3>
                      </div>
                      <div className="text-right">
                        <span className="text-xs font-mono font-bold bg-white text-slate-900 px-2.5 py-1 rounded-lg border border-slate-200">
                          {foundRecord.tireSize}
                        </span>
                        <span className="text-xs font-bold text-slate-500 block mt-1">
                          DOT Yılı: <strong className="text-slate-900">{foundRecord.dotYear}</strong>
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* 4 Tires Tread Depth Gauge (Diş Derinliği mm) */}
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <Gauge className="w-4 h-4 text-emerald-600" />
                        <h4 className="text-xs font-black text-slate-900 uppercase tracking-wider">
                          4 Teker Bireysel Diş Derinliği Ölçüm Raporu
                        </h4>
                      </div>
                      <span className="text-[11px] text-slate-500 font-semibold">Dijital Kumpas Ölçümü</span>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      {renderTreadBar(foundRecord.treadDepthMm.frontLeft, 'Sol Ön Lastik')}
                      {renderTreadBar(foundRecord.treadDepthMm.frontRight, 'Sağ Ön Lastik')}
                      {renderTreadBar(foundRecord.treadDepthMm.rearLeft, 'Sol Arka Lastik')}
                      {renderTreadBar(foundRecord.treadDepthMm.rearRight, 'Sağ Arka Lastik')}
                    </div>
                  </div>

                  {/* Condition Notes */}
                  <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 flex items-start gap-3">
                    <FileText className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                    <div className="text-xs">
                      <span className="font-bold text-slate-900 block mb-0.5">Usta Ekspertiz Notu:</span>
                      <p className="text-slate-600 leading-relaxed font-medium">{foundRecord.conditionNotes}</p>
                    </div>
                  </div>

                  {/* Akıllı Lastik Önerisi & Tek Tıkla Satış (Faz 3.1) */}
                  {isCriticalTread && recommendedTire && (
                    <div className="bg-gradient-to-br from-red-50 via-amber-50/40 to-white p-4 sm:p-5 rounded-2xl border-2 border-red-200 space-y-3 shadow-xs animate-in fade-in">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-red-600 animate-pulse" />
                        <span className="text-xs font-black text-red-700 uppercase tracking-wider">
                          ⚠️ Kritik Aşınma Uyarısı — Tavsiye Edilen Yeni Lastik
                        </span>
                      </div>

                      <p className="text-xs text-slate-700 font-medium leading-relaxed">
                        Emanetteki lastiklerinizin diş derinliği güvenli sürüş sınırının altına inmiştir. Araca takılmadan önce <strong>{foundRecord.tireSize}</strong> ebadında yeni lastik takımı takılması tavsiye edilir.
                      </p>

                      {/* Mini Product Card */}
                      <div className="bg-white p-3.5 rounded-xl border border-red-100 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-xs">
                        <div className="flex items-center gap-3">
                          <img
                            src={recommendedTire.imageUrl}
                            alt={recommendedTire.patternName}
                            className="w-14 h-14 object-contain rounded-xl bg-slate-50 p-1 border border-slate-200 shrink-0"
                          />
                          <div>
                            <span className="text-[10px] font-extrabold text-red-600 uppercase tracking-wider block">
                              {recommendedTire.brand} (Tam Ebat Uyumlu)
                            </span>
                            <h5 className="text-xs font-black text-slate-900">
                              {recommendedTire.patternName}
                            </h5>
                            <span className="text-[11px] text-slate-500 font-mono font-bold">
                              DOT {recommendedTire.variants[0]?.dotYear || 2026} • {foundRecord.tireSize}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
                          <div className="text-right">
                            <span className="text-[10px] font-bold text-slate-400 block">4 Adet Takım</span>
                            <span className="text-base font-black text-red-600 font-mono">
                              {((recommendedTire.variants[0]?.price || 2350) * 4).toLocaleString('tr-TR')} ₺
                            </span>
                          </div>

                          {onSelectNewTire && (
                            <button
                              type="button"
                              onClick={() => {
                                onClose();
                                onSelectNewTire(recommendedTire, recommendedTire.variants[0]?.dotYear || 2026, 4);
                              }}
                              className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black flex items-center gap-1.5 shadow-md shadow-emerald-700/20 transition-all active:scale-98 cursor-pointer"
                            >
                              <span>4 Adet Sepete Ekle</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Intake & Return Dates */}
                  <div className="flex items-center justify-between text-xs text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-200 font-medium">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-slate-400" />
                      <span>Depoya Giriş: <strong className="text-slate-900">{foundRecord.intakeDate}</strong></span>
                    </div>
                    <div>
                      <span>Tavsiye Değişim: <strong className="text-red-600">{foundRecord.estimatedReturnDate}</strong></span>
                    </div>
                  </div>
                </>
              ) : (
                /* Not Found Screen */
                <div className="text-center py-8">
                  <div className="w-16 h-16 rounded-3xl bg-red-50 text-red-600 flex items-center justify-center mx-auto mb-4 border border-red-200">
                    <AlertTriangle className="w-8 h-8" />
                  </div>
                  <h3 className="text-lg font-black text-slate-900 mb-2">
                    "{plateInput}" Plakası ile Kayıt Bulunamadı
                  </h3>
                  <p className="text-xs text-slate-500 max-w-md mx-auto mb-6 font-medium">
                    Girdiğiniz plaka otel veritabanımızda henüz kayıtlı olmayabilir. Plakayı doğru girdiğinizden emin olun veya yeni sezonluk emanet kaydı oluşturmak için servisimizle iletişime geçin.
                  </p>
                  
                  <div className="flex items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => setStep('search')}
                      className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold"
                    >
                      Plakayı Tekrar Yaz
                    </button>
                    <a
                      href="tel:08503000000"
                      className="px-4 py-2.5 rounded-xl bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 text-xs font-bold flex items-center gap-1.5"
                    >
                      <Phone className="w-3.5 h-3.5 text-red-600" />
                      <span>0850 300 00 00</span>
                    </a>
                  </div>
                </div>
              )}
            </div>

            {/* Footer - Montaj vs Bagaja Teslim (Brifing Bölüm 6: 15.10 Tam Teslim) */}
            {foundRecord && (
              <div className="p-5 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3">
                <span className="text-xs text-slate-500 font-medium">
                  Emanet No: <strong className="font-mono text-slate-900">{foundRecord.id}</strong>
                </span>

                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onBookAppointment(foundRecord.plateNumber);
                    }}
                    className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 font-bold text-xs flex items-center justify-center gap-1.5 transition-all"
                  >
                    <span>Montajsız Bagajda Teslim Al</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onBookAppointment(foundRecord.plateNumber);
                    }}
                    className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-black text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md shadow-red-600/20 transition-all active:scale-98"
                  >
                    <span>Montaj Randevusu Al</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </>
        )}

      </div>
    </div>
  );
};
