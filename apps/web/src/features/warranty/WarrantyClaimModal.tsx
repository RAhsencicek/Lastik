import React, { useState, useEffect } from 'react';
import {
  X,
  Search,
  ShieldCheck,
  AlertTriangle,
  Upload,
  CheckCircle2,
  Clock,
  Car,
  FileText,
  MessageCircle,
  HelpCircle,
  Camera,
  ArrowRight
} from 'lucide-react';
import { WarrantyClaim, WarrantyIssueType } from '../../shared/types';
import { formatPlate, formatPhone } from '../../shared/utils/formatters';
import { lookupWarranty, submitWarrantyClaim } from '../../services/apiService';

interface WarrantyClaimModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialPlate?: string;
}

export const WarrantyClaimModal: React.FC<WarrantyClaimModalProps> = ({
  isOpen,
  onClose,
  initialPlate = ''
}) => {
  const [activeTab, setActiveTab] = useState<'query' | 'claim'>('query');

  // Query Tab State
  const [queryInput, setQueryInput] = useState<string>(initialPlate || '34 LP 2026');
  const [isQuerying, setIsQuerying] = useState<boolean>(false);
  const [warrantyData, setWarrantyData] = useState<{
    order?: any;
    warrantyYears: number;
    startDate: string;
    endDate: string;
    daysRemaining: number;
    isValid: boolean;
    tireBrand: string;
    tirePattern: string;
  } | null>(null);
  const [queryHasRun, setQueryHasRun] = useState<boolean>(false);

  // Claim Tab Form State
  const [claimPlate, setClaimPlate] = useState<string>('34 LP 2026');
  const [claimOrderNumber, setClaimOrderNumber] = useState<string>('LP-2026-9812');
  const [customerName, setCustomerName] = useState<string>('Mehmet Akın');
  const [customerPhone, setCustomerPhone] = useState<string>('0532 999 88 77');
  const [tirePattern, setTirePattern] = useState<string>('Petlas SnowMaster W651 (205/55 R16)');
  const [issueType, setIssueType] = useState<WarrantyIssueType>('sidewall_bubble');
  const [issueDescription, setIssueDescription] = useState<string>('');
  const [photoUploaded, setPhotoUploaded] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [createdClaimId, setCreatedClaimId] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      const savedPlate = localStorage.getItem('lp_plate_number') || '34 LP 2026';
      const target = initialPlate || savedPlate;
      setQueryInput(target);
      setClaimPlate(target);
      handleRunQuery(target);
    }
  }, [isOpen]);

  const handleRunQuery = async (targetToQuery?: string) => {
    const val = (targetToQuery || queryInput).trim();
    if (!val) return;

    setIsQuerying(true);
    setQueryHasRun(true);
    try {
      const res = await lookupWarranty(val);
      setWarrantyData(res);
      if (res?.order) {
        setClaimPlate(res.order.plateNumber);
        setClaimOrderNumber(res.order.orderNumber);
        setCustomerName(res.order.customerName);
        setCustomerPhone(res.order.customerPhone);
        setTirePattern(`${res.tireBrand} ${res.tirePattern}`);
      }
    } catch {
      setWarrantyData(null);
    } finally {
      setIsQuerying(false);
    }
  };

  const handleSubmitClaim = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const generatedClaimId = `LP-GAR-${Math.floor(1000 + Math.random() * 9000)}`;

    const newClaim: WarrantyClaim = {
      id: generatedClaimId,
      createdAt: new Date().toLocaleDateString('tr-TR', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }),
      plateNumber: claimPlate.toUpperCase(),
      orderNumber: claimOrderNumber,
      customerName,
      customerPhone,
      tireBrand: 'Petlas',
      tirePattern,
      issueType,
      description: issueDescription,
      status: 'pending_review',
      technicianNotes: 'Garanti inceleme talebi alındı. Eksper usta tarafından ön değerlendirme yapılacak.'
    };

    await submitWarrantyClaim(newClaim);
    setIsSubmitting(false);
    setCreatedClaimId(generatedClaimId);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in">
      <div className="relative w-full max-w-2xl bg-white border border-slate-200 rounded-3xl shadow-2xl overflow-hidden max-h-[92vh] flex flex-col text-slate-900">
        
        {/* Header */}
        <div className="p-6 pb-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center border border-amber-200">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-lg font-black text-slate-900">Garanti Sorgulama & Arıza Talebi</h2>
              <p className="text-xs text-slate-500 font-medium">Petlas 2 Yıl Distribütör Garantisi & Fabrikasyon Kusur İnceleme Masası</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-white hover:bg-slate-100 text-slate-500 hover:text-slate-900 border border-slate-200 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-slate-200 bg-white px-6 pt-2">
          <button
            type="button"
            onClick={() => setActiveTab('query')}
            className={`pb-3 px-3 text-xs font-bold border-b-2 transition-all cursor-pointer ${
              activeTab === 'query'
                ? 'border-red-600 text-red-600 font-black'
                : 'border-transparent text-slate-500 hover:text-slate-900'
            }`}
          >
            1. Garanti Durumunu Sorgula
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('claim')}
            className={`pb-3 px-3 text-xs font-bold border-b-2 transition-all cursor-pointer ${
              activeTab === 'claim'
                ? 'border-red-600 text-red-600 font-black'
                : 'border-transparent text-slate-500 hover:text-slate-900'
            }`}
          >
            2. Arıza / Garanti İnceleme Talebi Aç
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-5 flex-1">
          
          {/* TAB 1: WARRANTY QUERY */}
          {activeTab === 'query' && (
            <div className="space-y-5">
              
              {/* Search Form */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleRunQuery();
                }}
                className="flex flex-col sm:flex-row gap-2"
              >
                <div className="relative flex-1">
                  <Car className="w-5 h-5 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Plaka veya Fiş No (Örn: 34 LP 2026)"
                    value={queryInput}
                    onChange={(e) => setQueryInput(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-2xl pl-11 pr-4 py-3 text-xs font-mono font-black uppercase text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-red-600 focus:bg-white shadow-xs"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isQuerying}
                  className="px-6 py-3 rounded-2xl bg-red-600 hover:bg-red-700 text-white text-xs font-black flex items-center justify-center gap-2 shadow-md shadow-red-600/20 transition-all cursor-pointer"
                >
                  <Search className="w-4 h-4" />
                  <span>{isQuerying ? 'Sorgulanıyor...' : 'Garantiyi Sorgula'}</span>
                </button>
              </form>

              {/* Query Result Card */}
              {queryHasRun && (
                <>
                  {warrantyData ? (
                    <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-4 animate-in fade-in">
                      <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                        <div className="flex items-center gap-2">
                          <span className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse" />
                          <span className="text-xs font-black text-emerald-800 uppercase tracking-wide">
                            Garantiniz Aktif ve Geçerli
                          </span>
                        </div>
                        <span className="text-xs font-mono font-bold text-slate-500">
                          {warrantyData.order?.orderNumber}
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="bg-white p-3.5 rounded-xl border border-slate-200">
                          <span className="text-[10px] text-slate-400 font-bold uppercase block">Kayıtlı Lastik Modeli</span>
                          <p className="text-xs font-black text-slate-900 mt-0.5">
                            {warrantyData.tireBrand} {warrantyData.tirePattern}
                          </p>
                          <p className="text-[11px] text-slate-600 font-mono mt-0.5">
                            Araç: {warrantyData.order?.plateNumber}
                          </p>
                        </div>

                        <div className="bg-white p-3.5 rounded-xl border border-slate-200">
                          <span className="text-[10px] text-slate-400 font-bold uppercase block">Kalan Garanti Süresi</span>
                          <p className="text-sm font-black text-emerald-600 mt-0.5">
                            {warrantyData.daysRemaining} Gün Kaldı
                          </p>
                          <p className="text-[11px] text-slate-500 font-medium mt-0.5">
                            {warrantyData.startDate} — {warrantyData.endDate} ({warrantyData.warrantyYears} Yıl)
                          </p>
                        </div>
                      </div>

                      {/* Info Notice */}
                      <div className="bg-blue-50 border border-blue-200 p-3.5 rounded-xl flex items-start gap-2.5 text-xs text-blue-900">
                        <HelpCircle className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                        <div>
                          <span className="font-bold block">Garanti Kapsamı Hakkında:</span>
                          Petlas lastikleriniz üretim ve hammadde kaynaklı taban ayrılması, tel kırma veya balans tutmama kusurlarına karşı 2 yıl garantilidir. Kaldırım çarpması, kesik ve çivi batmaları kullanıcı hasarı kapsamındadır.
                        </div>
                      </div>

                      <div className="flex justify-end pt-2">
                        <button
                          type="button"
                          onClick={() => setActiveTab('claim')}
                          className="px-4 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-sm transition-all cursor-pointer"
                        >
                          <span>Kusur Bildirimi & İnceleme Talebi Aç</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center py-8 bg-slate-50 rounded-2xl border border-slate-200 p-6">
                      <AlertTriangle className="w-10 h-10 text-amber-500 mx-auto mb-2" />
                      <h4 className="text-sm font-bold text-slate-800">Garanti Kaydı Bulunamadı</h4>
                      <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
                        Girdiğiniz plaka veya fiş numarasına ait aktif bir garanti sözleşmesi bulunamadı. Lütfen bilgilerinizi kontrol ediniz.
                      </p>
                    </div>
                  )}
                </>
              )}

            </div>
          )}

          {/* TAB 2: CLAIM FORM */}
          {activeTab === 'claim' && (
            <>
              {createdClaimId ? (
                <div className="text-center py-8 space-y-4 animate-in fade-in">
                  <div className="w-16 h-16 rounded-3xl bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto border border-emerald-200">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>

                  <div>
                    <h3 className="text-lg font-black text-slate-900">Garanti İnceleme Talebiniz Alındı!</h3>
                    <p className="text-xs text-slate-500 mt-1">
                      Talebiniz teknik eksper masamıza iletilmiş olup en geç 24 saat içinde SMS ile bilgi verilecektir.
                    </p>
                  </div>

                  <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 max-w-sm mx-auto font-mono text-xs text-left space-y-1.5">
                    <div className="flex justify-between border-b border-slate-200 pb-1.5">
                      <span className="text-slate-500">Talep Takip No:</span>
                      <span className="text-red-600 font-black text-sm">{createdClaimId}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Plaka:</span>
                      <span className="text-slate-900 font-bold">{claimPlate}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Kusur Türü:</span>
                      <span className="text-slate-900 font-bold">{issueType}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Durum:</span>
                      <span className="text-amber-700 font-bold">Ön İncelemede</span>
                    </div>
                  </div>

                  <div className="flex justify-center gap-2 pt-2">
                    <a
                      href={`https://wa.me/?text=${encodeURIComponent(`LastikPoint Garanti Talebim: ${createdClaimId} | Plaka: ${claimPlate} | Şikayet: ${issueType}`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-sm transition-all"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>WhatsApp Eksperine İlet</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => {
                        setCreatedClaimId(null);
                        onClose();
                      }}
                      className="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 transition-all"
                    >
                      Kapat
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmitClaim} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] text-slate-600 font-bold mb-1">Araç Plakası</label>
                      <input
                        type="text"
                        required
                        value={claimPlate}
                        onChange={(e) => setClaimPlate(formatPlate(e.target.value))}
                        className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs font-mono font-black uppercase text-red-600"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] text-slate-600 font-bold mb-1">Rezervasyon / Fiş No</label>
                      <input
                        type="text"
                        value={claimOrderNumber}
                        onChange={(e) => setClaimOrderNumber(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs font-mono font-bold"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] text-slate-600 font-bold mb-1">Müşteri Ad Soyad</label>
                      <input
                        type="text"
                        required
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs font-medium"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] text-slate-600 font-bold mb-1">Telefon Numarası</label>
                      <input
                        type="tel"
                        required
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(formatPhone(e.target.value))}
                        className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs font-medium"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] text-slate-600 font-bold mb-1">Kusur / Arıza Şikayet Türü</label>
                    <select
                      value={issueType}
                      onChange={(e) => setIssueType(e.target.value as WarrantyIssueType)}
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs font-bold text-slate-900"
                    >
                      <option value="sidewall_bubble">Yanakta Balon / Kabarma (Karkas deformasyonu)</option>
                      <option value="tread_separation">Taban Ayrılması / Diş Çatlağı</option>
                      <option value="excessive_vibration">Yüksek Hızda Aşırı Titreme / Balans Tutmama</option>
                      <option value="air_leakage">Hava Kaçağı / Sibop Bölgesi Kaçağı</option>
                      <option value="other">Diğer Fabrikasyon Şikayetler</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] text-slate-600 font-bold mb-1">Kusur Detayı ve Oluşum Durumu</label>
                    <textarea
                      rows={3}
                      required
                      value={issueDescription}
                      onChange={(e) => setIssueDescription(e.target.value)}
                      placeholder="Sorun ne zaman başladı, hangi hızlarda hissediliyor, lastiğin hangi tekerinde oluştu? Detaylı açıklayınız..."
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs font-medium placeholder:text-slate-400"
                    />
                  </div>

                  {/* Fotoğraf Yükleme Simülasyonu */}
                  <div>
                    <label className="block text-[11px] text-slate-600 font-bold mb-1">Kusurlu Lastik Fotoğrafı</label>
                    <div
                      onClick={() => setPhotoUploaded(!photoUploaded)}
                      className={`border-2 border-dashed rounded-2xl p-4 text-center cursor-pointer transition-all ${
                        photoUploaded ? 'border-emerald-500 bg-emerald-50/50' : 'border-slate-300 bg-slate-50 hover:bg-slate-100'
                      }`}
                    >
                      {photoUploaded ? (
                        <div className="flex items-center justify-center gap-2 text-emerald-700 text-xs font-bold">
                          <CheckCircle2 className="w-4 h-4" />
                          <span>Fotoğraf Eklendi (kusur_detay.jpg) — Değiştirmek için tıklayın</span>
                        </div>
                      ) : (
                        <div className="flex flex-col items-center gap-1.5 text-slate-500">
                          <Camera className="w-6 h-6 text-slate-400" />
                          <span className="text-xs font-bold text-slate-700">Fotoğraf Yüklemek İçin Tıklayın veya Sürükleyin</span>
                          <span className="text-[10px] text-slate-400">Yanak, taban veya DOT numarasını içeren net fotoğraf</span>
                        </div>
                      )}
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-black text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-red-600/20 transition-all cursor-pointer"
                  >
                    <span>{isSubmitting ? 'Talebiniz Kaydediliyor...' : 'Garanti İnceleme Talebini Gönder'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              )}
            </>
          )}

        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
          <span>Yetkili Petlas Fabrika Teknik Servisi Güvencesiyle</span>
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

