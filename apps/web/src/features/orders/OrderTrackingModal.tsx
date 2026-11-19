import React, { useState } from 'react';
import {
  X,
  Search,
  Package,
  Calendar,
  Clock,
  Car,
  CreditCard,
  Wallet,
  Building2,
  CheckCircle2,
  AlertCircle,
  Truck,
  ShieldCheck,
  Edit3,
  Check,
  MessageCircle,
  ArrowRight,
  Printer,
  CalendarPlus,
  Share2,
  Coffee,
  Sparkles,
  FileText,
  Navigation
} from 'lucide-react';
import { OrderRecord } from '../../shared/types';
import { formatOrderNumber, formatPlate } from '../../shared/utils/formatters';
import { lookupOrder } from '../../services/apiService';
import { DynamicQrCode } from '../../shared/components/DynamicQrCode';

interface OrderTrackingModalProps {
  isOpen: boolean;
  onClose: () => void;
  orders: OrderRecord[];
  onReviseOrder: (orderNumber: string, revisedData: Partial<OrderRecord>) => void;
}

export const OrderTrackingModal: React.FC<OrderTrackingModalProps> = ({
  isOpen,
  onClose,
  orders,
  onReviseOrder
}) => {
  const [searchInput, setSearchInput] = useState<string>('');
  const [searchedOrder, setSearchedOrder] = useState<OrderRecord | null>(null);
  const [hasSearched, setHasSearched] = useState<boolean>(false);
  const [isRevising, setIsRevising] = useState<boolean>(false);

  // Revision Form State
  const [revisedDate, setRevisedDate] = useState<string>('');
  const [revisedTimeSlot, setRevisedTimeSlot] = useState<string>('');
  const [revisedDeliveryType, setRevisedDeliveryType] = useState<'workshop' | 'shipping'>('workshop');
  const [revisedLift, setRevisedLift] = useState<string>('');
  const [revisionSuccess, setRevisionSuccess] = useState<boolean>(false);

  // Akıllı Hafıza: Son verilen sipariş veya plaka
  const recentOrder = typeof window !== 'undefined' ? localStorage.getItem('lp_recent_order') : null;
  const recentPlate = typeof window !== 'undefined' ? localStorage.getItem('lp_plate_number') : null;

  if (!isOpen) return null;

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    const query = searchInput.trim().toUpperCase();
    const found = await lookupOrder(query, orders);
    setSearchedOrder(found);
    setHasSearched(true);
    setIsRevising(false);
    setRevisionSuccess(false);

    if (found) {
      setRevisedDate(found.appointmentDate || '2026-11-06');
      setRevisedTimeSlot(found.timeSlot || '11:00 - 11:45');
      setRevisedDeliveryType(found.deliveryType);
      setRevisedLift(found.bayLift || 'Lift 1 (Hızlı Montaj Peronu)');
    }
  };

  const handleQuickLookup = async (sampleNumber: string) => {
    setSearchInput(sampleNumber);
    const found = await lookupOrder(sampleNumber, orders);
    setSearchedOrder(found);
    setHasSearched(true);
    setIsRevising(false);
    setRevisionSuccess(false);
    if (found) {
      setRevisedDate(found.appointmentDate || '2026-11-06');
      setRevisedTimeSlot(found.timeSlot || '11:00 - 11:45');
      setRevisedDeliveryType(found.deliveryType);
      setRevisedLift(found.bayLift || 'Lift 1 (Hızlı Montaj Peronu)');
    }
  };

  const handleSaveRevision = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchedOrder) return;

    onReviseOrder(searchedOrder.orderNumber, {
      deliveryType: revisedDeliveryType,
      appointmentDate: revisedDeliveryType === 'workshop' ? revisedDate : undefined,
      timeSlot: revisedDeliveryType === 'workshop' ? revisedTimeSlot : undefined,
      bayLift: revisedDeliveryType === 'workshop' ? revisedLift : undefined,
      revisedAt: new Date().toLocaleDateString('tr-TR', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' })
    });

    setSearchedOrder((prev) =>
      prev
        ? {
            ...prev,
            deliveryType: revisedDeliveryType,
            appointmentDate: revisedDeliveryType === 'workshop' ? revisedDate : undefined,
            timeSlot: revisedDeliveryType === 'workshop' ? revisedTimeSlot : undefined,
            bayLift: revisedDeliveryType === 'workshop' ? revisedLift : undefined,
            revisedAt: new Date().toLocaleDateString('tr-TR', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' })
          }
        : null
    );

    setIsRevising(false);
    setRevisionSuccess(true);
  };

  const getStatusBadge = (status: OrderRecord['orderStatus']) => {
    switch (status) {
      case 'received':
        return <span className="bg-blue-100 text-blue-800 border border-blue-200 px-3 py-1 rounded-full text-xs font-bold">Sipariş Alındı / Hazırlanıyor</span>;
      case 'preparing':
        return <span className="bg-amber-100 text-amber-800 border border-amber-200 px-3 py-1 rounded-full text-xs font-bold">Depodan Çıkarılıyor</span>;
      case 'ready_for_service':
        return <span className="bg-purple-100 text-purple-800 border border-purple-200 px-3 py-1 rounded-full text-xs font-bold">Peronda Montaja Hazır</span>;
      case 'completed':
        return <span className="bg-emerald-100 text-emerald-800 border border-emerald-200 px-3 py-1 rounded-full text-xs font-bold">Tamamlandı & Teslim Edildi</span>;
      default:
        return <span className="bg-slate-100 text-slate-800 px-3 py-1 rounded-full text-xs font-bold">İşlemde</span>;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in">
      <div className="relative w-full max-w-2xl bg-white border border-slate-200 rounded-3xl shadow-2xl overflow-hidden max-h-[92vh] flex flex-col text-slate-900">
        
        {/* Header */}
        <div className="p-6 pb-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-red-100 text-red-600 flex items-center justify-center border border-red-200">
              <Package className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-lg font-black text-slate-900">Sipariş & Randevu Takibi</h2>
              <p className="text-xs text-slate-500 font-medium">Fiş No veya Araç Plakası ile Durumunuzu İnceleyin ve Revize Edin</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-white hover:bg-slate-100 text-slate-500 hover:text-slate-900 border border-slate-200 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          
          {/* Search Bar */}
          <form onSubmit={handleSearch} className="space-y-2">
            <label className="block text-xs font-black text-slate-800 uppercase tracking-wider">
              Rezervasyon / Fiş No veya Araç Plakası
            </label>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                <input
                  type="text"
                  required
                  placeholder="Örn: LP-2026-9812 veya 34 LP 2026"
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl pl-10 pr-4 py-2.5 text-xs sm:text-sm font-bold text-slate-900 focus:bg-white focus:border-red-600 uppercase shadow-xs"
                />
              </div>
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-black text-xs sm:text-sm shadow-md shadow-red-600/20 transition-all active:scale-98"
              >
                Sorgula
              </button>
            </div>

            {/* Quick Sample Links & Akıllı Hafıza */}
            {!hasSearched && (
              <div className="flex items-center gap-2 pt-2 text-[11px] text-slate-500 flex-wrap">
                {recentOrder && (
                  <button
                    type="button"
                    onClick={() => handleQuickLookup(recentOrder)}
                    className="px-2.5 py-1 bg-red-50 text-red-700 border border-red-200 rounded-lg font-bold flex items-center gap-1 hover:bg-red-100 transition-colors shadow-2xs cursor-pointer"
                  >
                    <span>⚡ Son Siparişiniz: {recentOrder}</span>
                  </button>
                )}
                {recentPlate && recentPlate !== '34 LP 2026' && (
                  <button
                    type="button"
                    onClick={() => handleQuickLookup(recentPlate)}
                    className="px-2.5 py-1 bg-slate-100 text-slate-800 border border-slate-200 rounded-lg font-bold flex items-center gap-1 hover:bg-slate-200 transition-colors shadow-2xs cursor-pointer"
                  >
                    <span>🚗 Plakanız: {recentPlate}</span>
                  </button>
                )}
                <span>Örnek kayıt:</span>
                <button
                  type="button"
                  onClick={() => handleQuickLookup('LP-2026-9812')}
                  className="underline font-bold text-red-600 hover:text-red-700 cursor-pointer"
                >
                  LP-2026-9812 (Mehmet Akın - 34 LP 2026)
                </button>
              </div>
            )}
          </form>

          {/* Success Alert after Revision */}
          {revisionSuccess && (
            <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center gap-3 text-emerald-800 text-xs font-semibold">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              <div>
                <p className="font-bold">Randevu ve Teslimat Bilgileriniz Başarıyla Güncellendi!</p>
                <p className="text-[11px] text-emerald-700">Atölye peron takvimimize yeni saat dilimi işlendi.</p>
              </div>
            </div>
          )}

          {/* Results Display */}
          {hasSearched && searchedOrder && (
            <div className="space-y-5 animate-in fade-in">
              
              {/* Order Header Box */}
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm font-black text-slate-900 font-mono">
                      {searchedOrder.orderNumber}
                    </span>
                    {getStatusBadge(searchedOrder.orderStatus)}
                  </div>
                  <p className="text-xs text-slate-500 font-medium">
                    Kayıt Tarihi: {searchedOrder.createdAt}
                    {searchedOrder.revisedAt && (
                      <span className="text-amber-700 font-bold block sm:inline sm:ml-2">
                        (Son Güncelleme: {searchedOrder.revisedAt})
                      </span>
                    )}
                  </p>
                </div>

                <div className="text-left sm:text-right">
                  <span className="text-[10px] text-slate-500 font-bold uppercase block">Genel Toplam</span>
                  <span className="text-lg font-black text-red-600 font-mono">
                    {searchedOrder.totalAmount.toLocaleString('tr-TR')} ₺
                  </span>
                </div>
              </div>

              {/* Vehicle & Customer Info */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="bg-white border border-slate-200 rounded-2xl p-3.5 space-y-1">
                  <span className="text-[10px] font-black uppercase text-slate-400 block">Araç ve Plaka</span>
                  <div className="flex items-center gap-2">
                    <Car className="w-4 h-4 text-red-600 shrink-0" />
                    <div>
                      <p className="text-xs font-black text-slate-900 font-mono">{searchedOrder.plateNumber}</p>
                      <p className="text-[11px] text-slate-600 font-medium">{searchedOrder.carModel}</p>
                    </div>
                  </div>
                </div>

                <div className="bg-white border border-slate-200 rounded-2xl p-3.5 space-y-1">
                  <span className="text-[10px] font-black uppercase text-slate-400 block">Ödeme Durumu</span>
                  <div className="flex items-center gap-2">
                    {searchedOrder.paymentMethod === 'workshop_pay' ? (
                      <Wallet className="w-4 h-4 text-emerald-600 shrink-0" />
                    ) : (
                      <CreditCard className="w-4 h-4 text-blue-600 shrink-0" />
                    )}
                    <div>
                      <p className="text-xs font-black text-slate-900">
                        {searchedOrder.paymentMethod === 'workshop_pay'
                          ? 'Dükkânda / Montajda Ödeme'
                          : searchedOrder.paymentMethod === 'cc'
                          ? `Kredi Kartı (${searchedOrder.installment} Taksit)`
                          : 'Havale / EFT'}
                      </p>
                      <p className="text-[11px] text-slate-600 font-medium">
                        Durum: {searchedOrder.paymentStatus === 'paid' ? 'Tahsil Edildi' : 'Atölyede Tahsil Edilecek'}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Fatura Bilgisi */}
                <div className="bg-white border border-slate-200 rounded-2xl p-3.5 space-y-1">
                  <span className="text-[10px] font-black uppercase text-slate-400 block">Fatura Bilgisi</span>
                  <div className="flex items-center gap-2">
                    <FileText className="w-4 h-4 text-slate-600 shrink-0" />
                    <div>
                      <p className="text-xs font-black text-slate-900">
                        {searchedOrder.invoiceType === 'corporate'
                          ? `Kurumsal: ${searchedOrder.companyName || 'Şirket'}`
                          : 'Bireysel (Şahıs Faturası)'}
                      </p>
                      {searchedOrder.invoiceType === 'corporate' && searchedOrder.taxNumber && (
                        <p className="text-[11px] text-slate-600 font-mono">
                          VKN: {searchedOrder.taxNumber} {searchedOrder.taxOffice ? `(${searchedOrder.taxOffice})` : ''}
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Servis Bekleme Tercihi */}
                <div className="bg-white border border-slate-200 rounded-2xl p-3.5 space-y-1">
                  <span className="text-[10px] font-black uppercase text-slate-400 block">Servis Tercihi</span>
                  <div className="flex items-center gap-2">
                    <Coffee className="w-4 h-4 text-blue-600 shrink-0" />
                    <div>
                      <p className="text-xs font-black text-slate-900">
                        {searchedOrder.waitingPreference === 'drop_and_leave'
                          ? 'Aracı Bırakıp Teslim Alacak'
                          : 'Bekleme Salonunda Bekleyecek (Hızlı Montaj)'}
                      </p>
                      <p className="text-[11px] text-slate-600 font-medium">
                        {searchedOrder.deliveryType === 'workshop' ? 'Atölye randevulu işlem' : 'Kargo ile gönderim'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Ek Hizmetler veya Şikayet Notu varsa */}
              {(searchedOrder.additionalServices?.newValves || searchedOrder.additionalServices?.nitrogenFill || searchedOrder.customerComplaintNotes) && (
                <div className="bg-slate-50 border border-slate-200 rounded-2xl p-3.5 space-y-2 text-xs">
                  {(searchedOrder.additionalServices?.newValves || searchedOrder.additionalServices?.nitrogenFill) && (
                    <div className="flex items-center gap-2 text-emerald-800 font-semibold">
                      <Sparkles className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>
                        Seçilen Ek Hizmetler: {[
                          searchedOrder.additionalServices?.newValves && '4x Yeni Sibop Takımı',
                          searchedOrder.additionalServices?.nitrogenFill && '4x Nitrojen Gazı Dolumu'
                        ].filter(Boolean).join(' + ')}
                      </span>
                    </div>
                  )}
                  {searchedOrder.customerComplaintNotes && (
                    <div className="pt-1.5 border-t border-slate-200 text-slate-700">
                      <span className="text-[10px] font-bold text-slate-400 uppercase block">Ustaya İletilen Şikayet / Not:</span>
                      <p className="italic text-slate-800 mt-0.5">"{searchedOrder.customerComplaintNotes}"</p>
                    </div>
                  )}
                </div>
              )}

              {/* Items in Order */}
              <div className="space-y-2">
                <span className="text-xs font-black text-slate-800 uppercase tracking-wider block">
                  Siparişteki Lastikler ({searchedOrder.items.length})
                </span>
                {searchedOrder.items.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-3 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-between text-xs"
                  >
                    <div>
                      <p className="font-black text-slate-900">
                        {item.brand} {item.patternName}
                      </p>
                      <p className="text-slate-600 font-mono text-[11px] mt-0.5">
                        {item.size ? `${item.size} • ` : ''}
                        {item.dotYear ? <strong className="text-red-600 font-bold">DOT {item.dotYear} • </strong> : null}
                        {item.quantity} Adet
                        {item.withAssembly && <span className="text-emerald-700 font-semibold ml-2">(+ Montaj & Balans Dahil)</span>}
                      </p>
                    </div>
                    <span className="font-mono font-bold text-slate-900">
                      {(item.unitPrice * item.quantity + (item.withAssembly ? (item.assemblyPricePerTire || 150) * item.quantity : 0)).toLocaleString('tr-TR')} ₺
                    </span>
                  </div>
                ))}
              </div>

              {/* Delivery & Appointment Info */}
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {searchedOrder.deliveryType === 'workshop' ? (
                      <ShieldCheck className="w-5 h-5 text-red-600" />
                    ) : (
                      <Truck className="w-5 h-5 text-blue-600" />
                    )}
                    <div>
                      <h4 className="text-xs font-black text-slate-900">
                        {searchedOrder.deliveryType === 'workshop' ? 'Atölyede Randevulu Montaj' : 'Adrese Kargo Teslimatı'}
                      </h4>
                      {searchedOrder.deliveryType === 'workshop' && (
                        <p className="text-[11px] text-slate-600 font-medium mt-0.5">
                          Tarih: <strong>{searchedOrder.appointmentDate}</strong> | Saat: <strong>{searchedOrder.timeSlot}</strong> | Peron: <strong>{searchedOrder.bayLift}</strong>
                        </p>
                      )}
                    </div>
                  </div>

                  {!isRevising && (
                    <button
                      type="button"
                      onClick={() => setIsRevising(true)}
                      className="px-3.5 py-1.5 rounded-xl bg-white hover:bg-slate-100 border border-slate-300 text-slate-800 text-xs font-bold flex items-center gap-1.5 shadow-xs transition-all"
                    >
                      <Edit3 className="w-3.5 h-3.5 text-red-600" />
                      <span>Bilgileri Revize Et</span>
                    </button>
                  )}
                </div>

                {/* Peron Ekspres Giriş QR Kodu (Brifing Bölüm 3) */}
                {searchedOrder.deliveryType === 'workshop' && !isRevising && (
                  <div className="pt-3 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 bg-white p-3.5 rounded-xl border border-slate-200">
                    <div>
                      <span className="text-xs font-black text-slate-900 block">
                        Peron Ekspres Giriş QR Kodu
                      </span>
                      <p className="text-[11px] text-slate-500 font-medium mt-0.5 max-w-sm">
                        Atölyeye vardığınızda resepsiyonda sıra beklemeden bu kodu doğrudan peron şefine okutabilirsiniz.
                      </p>
                      <a
                        href="https://www.google.com/maps/dir/?api=1&destination=40.9855,29.1120&destination_place_id=LastikPoint+Yetkili+Servis+Merkezi"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2.5 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-800 border border-blue-200 text-xs font-bold transition-colors shadow-2xs"
                      >
                        <Navigation className="w-3.5 h-3.5 text-blue-600" />
                        <span>Servise Canlı Yol Tarifi Al (Haritalar)</span>
                      </a>
                    </div>
                    <DynamicQrCode
                      value={`LP-ORD:${searchedOrder.orderNumber}:${searchedOrder.plateNumber.replace(/\s+/g, '')}`}
                      subTitle="Peron Şefine Okutun"
                      size={110}
                    />
                  </div>
                )}

                {/* Revision Form Mode */}
                {isRevising && (
                  <form onSubmit={handleSaveRevision} className="pt-3 border-t border-slate-200 space-y-3 animate-in fade-in">
                    <span className="text-xs font-black text-red-600 block">
                      Teslimat / Randevu Bilgilerini Güncelleyin:
                    </span>

                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setRevisedDeliveryType('workshop')}
                        className={`p-2.5 rounded-xl border text-xs font-bold transition-all ${
                          revisedDeliveryType === 'workshop'
                            ? 'border-red-600 bg-red-50 text-red-700'
                            : 'border-slate-300 bg-white text-slate-700'
                        }`}
                      >
                        Serviste Montaj
                      </button>
                      <button
                        type="button"
                        onClick={() => setRevisedDeliveryType('shipping')}
                        className={`p-2.5 rounded-xl border text-xs font-bold transition-all ${
                          revisedDeliveryType === 'shipping'
                            ? 'border-red-600 bg-red-50 text-red-700'
                            : 'border-slate-300 bg-white text-slate-700'
                        }`}
                      >
                        Adrese Kargo
                      </button>
                    </div>

                    {revisedDeliveryType === 'workshop' && (
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                        <div>
                          <label className="block text-[10px] text-slate-600 font-bold mb-1">Yeni Gün</label>
                          <input
                            type="date"
                            required
                            value={revisedDate}
                            onChange={(e) => setRevisedDate(e.target.value)}
                            className="w-full bg-white border border-slate-300 rounded-lg px-2.5 py-1.5 text-xs font-medium"
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] text-slate-600 font-bold mb-1">Saat Dilimi</label>
                          <select
                            value={revisedTimeSlot}
                            onChange={(e) => setRevisedTimeSlot(e.target.value)}
                            className="w-full bg-white border border-slate-300 rounded-lg px-2 py-1.5 text-xs font-bold"
                          >
                            {['09:00 - 09:45', '10:00 - 10:45', '11:00 - 11:45', '13:00 - 13:45', '14:30 - 15:15', '16:00 - 16:45'].map((slot) => (
                              <option key={slot} value={slot}>{slot}</option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label className="block text-[10px] text-slate-600 font-bold mb-1">Peron / Lift</label>
                          <select
                            value={revisedLift}
                            onChange={(e) => setRevisedLift(e.target.value)}
                            className="w-full bg-white border border-slate-300 rounded-lg px-2 py-1.5 text-xs font-bold"
                          >
                            <option value="Lift 1 (Hızlı Montaj Peronu)">Lift 1 (Hızlı Montaj)</option>
                            <option value="Lift 2 (Rot & Balans Peronu)">Lift 2 (Rot & Balans)</option>
                            <option value="Lift 3 (SUV & Ticari Peronu)">Lift 3 (SUV & Ağır Yük)</option>
                          </select>
                        </div>
                      </div>
                    )}

                    <div className="flex gap-2 justify-end pt-2">
                      <button
                        type="button"
                        onClick={() => setIsRevising(false)}
                        className="px-3.5 py-1.5 rounded-lg border border-slate-300 text-xs font-bold text-slate-600 hover:bg-slate-100"
                      >
                        Vazgeç
                      </button>
                      <button
                        type="submit"
                        className="px-4 py-1.5 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-black shadow-sm"
                      >
                        Değişiklikleri Kaydet
                      </button>
                    </div>
                  </form>
                )}
              </div>

              {/* Direct WhatsApp Callout for Support */}
              <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-3.5 flex items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-2 text-emerald-800">
                  <MessageCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Siparişinizle ilgili anında usta desteği veya fatura bilgisi için WhatsApp hattımız aktiftir.</span>
                </div>
                <a
                  href={`https://wa.me/905420000000?text=${encodeURIComponent(`Merhaba, ${searchedOrder.orderNumber} nolu siparişim hakkında danışmak istiyorum.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold whitespace-nowrap"
                >
                  Ustayla Yazış
                </a>
              </div>

            </div>
          )}

          {/* Not Found */}
          {hasSearched && !searchedOrder && (
            <div className="text-center py-8 bg-slate-50 border border-slate-200 rounded-2xl p-6">
              <AlertCircle className="w-10 h-10 text-amber-500 mx-auto mb-2" />
              <h3 className="text-sm font-bold text-slate-900">Kayıt Bulunamadı</h3>
              <p className="text-xs text-slate-500 mt-1 font-medium">
                Girdiğiniz sipariş veya plaka bilgisine ait aktif bir rezervasyon bulunamadı. Lütfen numarayı kontrol edip tekrar deneyiniz.
              </p>
            </div>
          )}

        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 text-right">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-800 text-xs font-bold transition-colors"
          >
            Kapat
          </button>
        </div>

      </div>
    </div>
  );
};
