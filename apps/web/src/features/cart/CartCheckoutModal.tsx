import React, { useState } from 'react';
import {
  X,
  Trash2,
  Plus,
  Minus,
  Calendar,
  Clock,
  Car,
  CreditCard,
  Building2,
  Wallet,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  ShoppingBag,
  Truck,
  Printer,
  CalendarPlus,
  Share2,
  Wrench,
  Coffee,
  KeyRound,
  Sparkles,
  FileText,
  MessageSquare,
  Warehouse,
  Recycle,
  Navigation
} from 'lucide-react';
import { CartItem, Appointment, OrderRecord, OrderItemRecord, WaitingPreference, InvoiceType } from '../../shared/types';
import { formatPlate, formatPhone, formatTaxNumber } from '../../shared/utils/formatters';
import { DynamicQrCode } from '../../shared/components/DynamicQrCode';

interface CartCheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (productId: string, selectedDot: number, delta: number) => void;
  onRemoveItem: (productId: string, selectedDot: number) => void;
  onToggleAssembly: (productId: string, selectedDot: number) => void;
  onClearCart: () => void;
  onCompleteOrder: (appointmentData?: Partial<Appointment>) => void;
  onSaveOrder?: (order: OrderRecord) => void;
  onOpenTracking?: (orderNumber: string) => void;
}

export const CartCheckoutModal: React.FC<CartCheckoutModalProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onToggleAssembly,
  onClearCart,
  onCompleteOrder,
  onSaveOrder,
  onOpenTracking
}) => {
  const [step, setStep] = useState<'cart' | 'checkout' | 'success'>('cart');
  const [createdOrderNumber, setCreatedOrderNumber] = useState<string>('LP-2026-9812');

  // Form State (Akıllı Hafıza: LocalStorage'dan son bilgileri hatırla)
  const [deliveryType, setDeliveryType] = useState<'workshop' | 'shipping'>('workshop');
  const [customerName, setCustomerName] = useState<string>(() => localStorage.getItem('lp_customer_name') || 'Mehmet Akın');
  const [customerPhone, setCustomerPhone] = useState<string>(() => localStorage.getItem('lp_customer_phone') || '0532 999 88 77');
  const [plateNumber, setPlateNumber] = useState<string>(() => localStorage.getItem('lp_plate_number') || '34 LP 2026');
  const [carModel, setCarModel] = useState<string>(() => localStorage.getItem('lp_car_model') || 'Volkswagen Golf 8 (2023)');
  const [appointmentDate, setAppointmentDate] = useState<string>('2026-11-05');
  const [timeSlot, setTimeSlot] = useState<string>('11:00 - 11:45');
  const [selectedLift, setSelectedLift] = useState<string>('Lift 1 (Hızlı Montaj Peronu)');
  const [paymentMethod, setPaymentMethod] = useState<'cc' | 'eft' | 'workshop_pay'>('cc');
  const [installment, setInstallment] = useState<number>(1);

  // Faz 1 & Faz 3 Ek Hizmetler (Cross-sell / Upsell)
  const [newValvesSelected, setNewValvesSelected] = useState<boolean>(false); // 4 Adet Yeni Sibop Takımı (+100 ₺)
  const [nitrogenFillSelected, setNitrogenFillSelected] = useState<boolean>(false); // 4 Tekerlek Nitrojen Gazı Dolumu (+200 ₺)
  const [hotelStorageSelected, setHotelStorageSelected] = useState<boolean>(false); // Çıkan Lastikler İçin Otel Saklama (+500 ₺)
  const [ecoDisposalSelected, setEcoDisposalSelected] = useState<boolean>(false); // Eski Lastiklerin Geri Dönüşümü (Ücretsiz)
  const [freeCheckupSelected, setFreeCheckupSelected] = useState<boolean>(true); // 12 Nokta Kontrolü (Akü + Fren - Ücretsiz)

  // 2. Fatura Tercihi (Bireysel vs Kurumsal)
  const [invoiceType, setInvoiceType] = useState<InvoiceType>(() => (localStorage.getItem('lp_invoice_type') as InvoiceType) || 'individual');
  const [companyName, setCompanyName] = useState<string>(() => localStorage.getItem('lp_company_name') || '');
  const [taxOffice, setTaxOffice] = useState<string>(() => localStorage.getItem('lp_tax_office') || '');
  const [taxNumber, setTaxNumber] = useState<string>(() => localStorage.getItem('lp_tax_number') || '');
  const [individualId, setIndividualId] = useState<string>(() => localStorage.getItem('lp_individual_id') || '');

  // 3. Bekleme Tercihi & Şikayet Notu
  const [waitingPreference, setWaitingPreference] = useState<WaitingPreference>('waiting_at_lounge');
  const [customerComplaintNotes, setCustomerComplaintNotes] = useState<string>('');

  // 4. İletişim İzinleri (KVKK) & Tercih Edilen Kanal (Brifing Bölüm 7)
  const [communicationConsent, setCommunicationConsent] = useState<boolean>(true);
  const [preferredChannel, setPreferredChannel] = useState<'whatsapp' | 'sms'>('whatsapp');

  if (!isOpen) return null;

  // Sabit Ek Hizmet Fiyatları
  const NEW_VALVES_PRICE = 100;
  const NITROGEN_FILL_PRICE = 200;
  const HOTEL_STORAGE_PRICE = 500;

  // Calculate totals (Lastikler + Servis Hizmetleri + Ek Hizmetler)
  const itemsTotal = cartItems.reduce((acc, item) => {
    if (item.service) {
      return acc + item.service.pricePerUnit * item.quantity;
    }
    if (item.product) {
      const variant = item.product.variants.find((v) => v.dotYear === item.selectedDot) || item.product.variants[0];
      return acc + (variant ? variant.price : 0) * item.quantity;
    }
    return acc;
  }, 0);

  const assemblyTotal = cartItems.reduce((acc, item) => {
    if (!item.withAssembly || !item.product) return acc;
    return acc + (item.assemblyPricePerTire || 150) * item.quantity;
  }, 0);

  const additionalServicesTotal =
    (newValvesSelected ? NEW_VALVES_PRICE : 0) +
    (nitrogenFillSelected ? NITROGEN_FILL_PRICE : 0) +
    (hotelStorageSelected ? HOTEL_STORAGE_PRICE : 0);

  const grandTotal = itemsTotal + assemblyTotal + additionalServicesTotal;

  const handleFinishOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const newOrderNumber = `LP-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    setCreatedOrderNumber(newOrderNumber);

    // Akıllı Hafıza: Müşteri bilgilerini tarayıcıda sakla
    try {
      localStorage.setItem('lp_customer_name', customerName);
      localStorage.setItem('lp_customer_phone', customerPhone);
      localStorage.setItem('lp_plate_number', plateNumber);
      localStorage.setItem('lp_car_model', carModel);
      localStorage.setItem('lp_recent_order', newOrderNumber);
      localStorage.setItem('lp_invoice_type', invoiceType);
      if (companyName) localStorage.setItem('lp_company_name', companyName);
      if (taxOffice) localStorage.setItem('lp_tax_office', taxOffice);
      if (taxNumber) localStorage.setItem('lp_tax_number', taxNumber);
      if (individualId) localStorage.setItem('lp_individual_id', individualId);
    } catch {}

    const orderItems: OrderItemRecord[] = cartItems.map((item) => {
      if (item.service) {
        return {
          productId: `service-${item.service.id}`,
          brand: 'Atölye Hizmeti',
          patternName: item.service.title,
          quantity: item.quantity,
          unitPrice: item.service.pricePerUnit,
          withAssembly: false,
          assemblyPricePerTire: 0,
          itemType: 'service'
        };
      }
      const variant = item.product?.variants.find((v) => v.dotYear === item.selectedDot) || item.product?.variants[0];
      return {
        productId: item.product?.id || 'unknown',
        brand: item.product?.brand || 'Petlas',
        patternName: item.product?.patternName || 'Lastik',
        dotYear: item.selectedDot || 2026,
        size: item.product ? `${item.product.width}/${item.product.ratio} R${item.product.rimDiameter}` : '',
        quantity: item.quantity,
        unitPrice: variant ? variant.price : 0,
        withAssembly: Boolean(item.withAssembly),
        assemblyPricePerTire: item.assemblyPricePerTire || 150,
        itemType: 'tire'
      };
    });

    const newOrderRecord: OrderRecord = {
      orderNumber: newOrderNumber,
      createdAt: new Date().toLocaleDateString('tr-TR', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }),
      customerName,
      customerPhone,
      plateNumber: plateNumber.toUpperCase(),
      carModel,
      deliveryType,
      appointmentDate: deliveryType === 'workshop' ? appointmentDate : undefined,
      timeSlot: deliveryType === 'workshop' ? timeSlot : undefined,
      bayLift: deliveryType === 'workshop' ? selectedLift : undefined,
      waitingPreference: deliveryType === 'workshop' ? waitingPreference : undefined,
      customerComplaintNotes: customerComplaintNotes.trim() ? customerComplaintNotes.trim() : undefined,
      invoiceType,
      companyName: invoiceType === 'corporate' ? companyName.trim() : undefined,
      taxOffice: invoiceType === 'corporate' ? taxOffice.trim() : undefined,
      taxNumber: invoiceType === 'corporate' ? taxNumber.trim() : undefined,
      individualIdNumber: invoiceType === 'individual' && individualId.trim() ? individualId.trim() : undefined,
      additionalServices: {
        newValves: newValvesSelected,
        nitrogenFill: nitrogenFillSelected,
        hotelStorage: hotelStorageSelected,
        ecoDisposal: ecoDisposalSelected,
        freeCheckup: freeCheckupSelected
      },
      communicationConsent,
      preferredChannel,
      items: orderItems,
      paymentMethod,
      paymentStatus: paymentMethod === 'workshop_pay' ? 'pending_at_workshop' : 'paid',
      totalAmount: grandTotal,
      installment,
      orderStatus: 'received',
      notes: deliveryType === 'workshop'
        ? `Atölyede montaj ve balans randevusu (${waitingPreference === 'waiting_at_lounge' ? 'Salonda Bekleyecek' : 'Aracı Bırakacak'})`
        : 'Adrese kargo siparişi'
    };

    if (onSaveOrder) {
      onSaveOrder(newOrderRecord);
    }

    if (deliveryType === 'workshop') {
      onCompleteOrder({
        plateNumber: plateNumber.toUpperCase(),
        customerName,
        customerPhone,
        serviceType: 'Yeni Lastik Montajı & Balans',
        appointmentDate,
        timeSlot,
        bayLift: selectedLift,
        waitingPreference,
        customerNotes: customerComplaintNotes,
        totalAmount: grandTotal,
        technicianName: 'Atölye Şefi'
      });
    } else {
      onCompleteOrder();
    }
    setStep('success');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in">
      <div className="relative w-full max-w-2xl bg-white border border-slate-200 rounded-3xl shadow-2xl overflow-hidden max-h-[92vh] flex flex-col text-slate-900">
        
        {/* Header */}
        <div className="p-6 pb-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-red-100 text-red-600 flex items-center justify-center">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-black text-slate-900">
                {step === 'cart' && 'Alışveriş Sepeti'}
                {step === 'checkout' && 'Teslimat, Randevu ve Ödeme'}
                {step === 'success' && 'Sipariş ve Randevu Onayı'}
              </h2>
              <p className="text-xs text-slate-500 font-medium">
                {step === 'cart' && `${cartItems.length} Kalem Ürün`}
                {step === 'checkout' && 'Randevulu Montaj veya Adrese Kargo Tercihi'}
                {step === 'success' && 'Randevunuz Atölye Sistemimize İşlendi'}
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

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          
          {/* STEP 1: CART ITEMS */}
          {step === 'cart' && (
            <>
              {cartItems.length === 0 ? (
                <div className="text-center py-12">
                  <ShoppingBag className="w-16 h-16 text-slate-300 mx-auto mb-3" />
                  <h3 className="text-base font-bold text-slate-700">Sepetiniz Boş</h3>
                  <p className="text-xs text-slate-500 mt-1 font-medium">Lastik kataloğundan ürün seçerek sepetinize ekleyebilirsiniz.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {cartItems.map((item) => {
                    const itemId = item.product?.id || item.service?.id || 'item';
                    const itemDot = item.selectedDot || 0;

                    // A: Hizmet Kalemi (Rot, Balans, Nitrojen vb.)
                    if (item.service) {
                      return (
                        <div
                          key={`service-${item.service.id}`}
                          className="bg-slate-50 p-4 rounded-2xl border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4"
                        >
                          <div className="flex items-center gap-3">
                            <div className="w-14 h-14 rounded-xl bg-red-100 text-red-600 flex items-center justify-center p-2 border border-red-200 shrink-0">
                              <Wrench className="w-6 h-6" />
                            </div>
                            <div>
                              <span className="text-[10px] font-extrabold text-red-600 uppercase tracking-wider block">
                                Atölye Servis Hizmeti
                              </span>
                              <h4 className="text-sm font-black text-slate-900">
                                {item.service.title}
                              </h4>
                              <div className="flex items-center gap-2 text-xs text-slate-600 mt-0.5 font-medium">
                                <span>Ortalama: {item.service.durationMinutes} dk</span>
                                <span>•</span>
                                <span>Birim: {item.service.unit}</span>
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end">
                            <div className="flex items-center gap-2 bg-white border border-slate-300 rounded-xl p-1 shadow-xs">
                              <button
                                onClick={() => onUpdateQuantity(itemId, itemDot, -1)}
                                className="p-1 hover:bg-slate-100 text-slate-700 rounded-lg cursor-pointer"
                              >
                                <Minus className="w-3.5 h-3.5" />
                              </button>
                              <span className="text-xs font-black text-slate-900 px-2 font-mono">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() => onUpdateQuantity(itemId, itemDot, 1)}
                                className="p-1 hover:bg-slate-100 text-slate-700 rounded-lg cursor-pointer"
                              >
                                <Plus className="w-3.5 h-3.5" />
                              </button>
                            </div>

                            <div className="text-right">
                              <span className="text-base font-black text-red-600 font-mono block">
                                {(item.service.pricePerUnit * item.quantity).toLocaleString('tr-TR')} ₺
                              </span>
                              <button
                                onClick={() => onRemoveItem(itemId, itemDot)}
                                className="text-[11px] text-red-600 hover:text-red-700 font-bold flex items-center gap-1 mt-0.5 ml-auto cursor-pointer"
                              >
                                <Trash2 className="w-3 h-3" />
                                <span>Kaldır</span>
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    }

                    // B: Lastik Kalemi
                    if (!item.product) return null;
                    const tire = item.product;
                    const dotYear = item.selectedDot || 2026;
                    const variant = tire.variants.find((v) => v.dotYear === dotYear) || tire.variants[0];
                    const itemUnitPrice = item.withAssembly ? (variant ? variant.price : 0) + (item.assemblyPricePerTire || 150) : (variant ? variant.price : 0);
                    return (
                      <div
                        key={`${tire.id}-${dotYear}`}
                        className="bg-slate-50 p-4 rounded-2xl border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4"
                      >
                        <div className="flex items-center gap-3">
                          <img
                            src={tire.imageUrl}
                            alt={tire.patternName}
                            className="w-14 h-14 object-contain rounded-xl bg-white p-1 border border-slate-200"
                          />
                          <div>
                            <span className="text-[10px] font-extrabold text-red-600 uppercase tracking-wider block">
                              {tire.brand}
                            </span>
                            <h4 className="text-sm font-black text-slate-900">
                              {tire.patternName}
                            </h4>
                            <div className="flex items-center gap-2 text-xs text-slate-600 font-mono mt-0.5 font-bold">
                              <span>{tire.width}/{tire.ratio} R{tire.rimDiameter}</span>
                              <span>•</span>
                              <span className="text-red-600 font-bold">DOT {dotYear}</span>
                            </div>

                            {/* Montaj Checkbox */}
                            <label className="flex items-center gap-1.5 mt-2 cursor-pointer text-xs font-semibold text-slate-700">
                              <input
                                type="checkbox"
                                checked={item.withAssembly}
                                onChange={() => onToggleAssembly(tire.id, dotYear)}
                                className="rounded border-slate-300 text-red-600 focus:ring-red-600 bg-white w-3.5 h-3.5"
                              />
                              <span>
                                Montaj + Balans (+{item.assemblyPricePerTire || 150} ₺/adet)
                              </span>
                            </label>
                          </div>
                        </div>

                        {/* Quantity & Price */}
                        <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end">
                          <div className="flex items-center gap-2 bg-white border border-slate-300 rounded-xl p-1 shadow-xs">
                            <button
                              onClick={() => onUpdateQuantity(tire.id, dotYear, -1)}
                              className="p-1 hover:bg-slate-100 text-slate-700 rounded-lg cursor-pointer"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="text-xs font-black text-slate-900 px-2 font-mono">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => onUpdateQuantity(tire.id, dotYear, 1)}
                              className="p-1 hover:bg-slate-100 text-slate-700 rounded-lg cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <div className="text-right">
                            <span className="text-base font-black text-red-600 font-mono block">
                              {(itemUnitPrice * item.quantity).toLocaleString('tr-TR')} ₺
                            </span>
                            <button
                              onClick={() => onRemoveItem(tire.id, dotYear)}
                              className="text-[11px] text-red-600 hover:text-red-700 font-bold flex items-center gap-1 mt-0.5 ml-auto cursor-pointer"
                            >
                              <Trash2 className="w-3 h-3" />
                              <span>Kaldır</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}

                  {/* Tamamlayıcı Ek Hizmetler (Cross-sell / Upsell - Brifing Bölüm 2) */}
                  <div className="bg-gradient-to-r from-red-50/70 to-slate-50 p-4 rounded-2xl border border-red-100 space-y-3">
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-red-600" />
                      <span className="text-xs font-black text-slate-900 uppercase tracking-wider">
                        Tamamlayıcı Güvenlik & Konfor Hizmetleri (Önerilen)
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {/* Sibop Takımı */}
                      <label className={`p-3 rounded-xl border transition-all cursor-pointer flex items-start gap-3 ${
                        newValvesSelected ? 'border-red-600 bg-white shadow-xs' : 'border-slate-200 bg-white/70 hover:bg-white'
                      }`}>
                        <input
                          type="checkbox"
                          checked={newValvesSelected}
                          onChange={(e) => setNewValvesSelected(e.target.checked)}
                          className="mt-0.5 rounded border-slate-300 text-red-600 focus:ring-red-600 w-4 h-4"
                        />
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-slate-900">4x Yeni Çelik/Kauçuk Sibop</span>
                            <span className="text-xs font-mono font-black text-red-600">+{NEW_VALVES_PRICE} ₺</span>
                          </div>
                          <span className="text-[11px] text-slate-500 font-medium block mt-0.5">
                            Hava kaçaklarını önler, lastik ömrünü ve sürüş güvenliğini korur.
                          </span>
                        </div>
                      </label>

                      {/* Nitrojen Dolumu */}
                      <label className={`p-3 rounded-xl border transition-all cursor-pointer flex items-start gap-3 ${
                        nitrogenFillSelected ? 'border-red-600 bg-white shadow-xs' : 'border-slate-200 bg-white/70 hover:bg-white'
                      }`}>
                        <input
                          type="checkbox"
                          checked={nitrogenFillSelected}
                          onChange={(e) => setNitrogenFillSelected(e.target.checked)}
                          className="mt-0.5 rounded border-slate-300 text-red-600 focus:ring-red-600 w-4 h-4"
                        />
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-slate-900">4x Nitrojen Gazı Dolumu</span>
                            <span className="text-xs font-mono font-black text-red-600">+{NITROGEN_FILL_PRICE} ₺</span>
                          </div>
                          <span className="text-[11px] text-slate-500 font-medium block mt-0.5">
                            Sıcaklıkta sabit basınç sağlar, %2-3 yakıt tasarrufu ve jant koruması.
                          </span>
                        </div>
                      </label>

                      {/* Çıkan Lastikler İçin Lastik Oteli (Faz 3.2) */}
                      <label className={`p-3 rounded-xl border transition-all cursor-pointer flex items-start gap-3 ${
                        hotelStorageSelected ? 'border-red-600 bg-white shadow-xs' : 'border-slate-200 bg-white/70 hover:bg-white'
                      }`}>
                        <input
                          type="checkbox"
                          checked={hotelStorageSelected}
                          onChange={(e) => setHotelStorageSelected(e.target.checked)}
                          className="mt-0.5 rounded border-slate-300 text-red-600 focus:ring-red-600 w-4 h-4"
                        />
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-1.5">
                              <Warehouse className="w-3.5 h-3.5 text-blue-600" />
                              <span className="text-xs font-bold text-slate-900">Çıkan Lastiklerime Lastik Oteli</span>
                            </div>
                            <span className="text-xs font-mono font-black text-red-600">+{HOTEL_STORAGE_PRICE} ₺</span>
                          </div>
                          <span className="text-[11px] text-slate-500 font-medium block mt-0.5">
                            Çıkan lastikleriniz yıkanır, barkodlanır ve 6 ay iklimlendirmeli depoda saklanır.
                          </span>
                        </div>
                      </label>

                      {/* Çevreye Duyarlı Geri Dönüşüm (Faz 3.2) */}
                      <label className={`p-3 rounded-xl border transition-all cursor-pointer flex items-start gap-3 ${
                        ecoDisposalSelected ? 'border-emerald-600 bg-white shadow-xs' : 'border-slate-200 bg-white/70 hover:bg-white'
                      }`}>
                        <input
                          type="checkbox"
                          checked={ecoDisposalSelected}
                          onChange={(e) => setEcoDisposalSelected(e.target.checked)}
                          className="mt-0.5 rounded border-slate-300 text-emerald-600 focus:ring-emerald-600 w-4 h-4"
                        />
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-1.5">
                              <Recycle className="w-3.5 h-3.5 text-emerald-600" />
                              <span className="text-xs font-bold text-slate-900">Eski Lastiklerin Bertarafı</span>
                            </div>
                            <span className="text-xs font-bold text-emerald-600">Ücretsiz (0 ₺)</span>
                          </div>
                          <span className="text-[11px] text-slate-500 font-medium block mt-0.5">
                            Ömrü bitmiş hurda lastikleriniz çevre kanununa uygun lisanslı tesiste geri dönüştürülür.
                          </span>
                        </div>
                      </label>

                      {/* 12 Nokta Güvenlik Kontrolü (Brifing Bölüm 4: Akü & Fren Balatası) */}
                      <label className={`p-3 rounded-xl border transition-all cursor-pointer flex items-start gap-3 sm:col-span-2 ${
                        freeCheckupSelected ? 'border-emerald-600 bg-emerald-50/40 shadow-xs' : 'border-slate-200 bg-white/70 hover:bg-white'
                      }`}>
                        <input
                          type="checkbox"
                          checked={freeCheckupSelected}
                          onChange={(e) => setFreeCheckupSelected(e.target.checked)}
                          className="mt-0.5 rounded border-slate-300 text-emerald-600 focus:ring-emerald-600 w-4 h-4"
                        />
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-1.5">
                              <ShieldCheck className="w-4 h-4 text-emerald-600" />
                              <span className="text-xs font-black text-slate-900">🎁 12 Nokta Güvenlik & Kış Kontrolü</span>
                            </div>
                            <span className="text-xs font-mono font-black text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">HEDİYE (0 ₺)</span>
                          </div>
                          <span className="text-[11px] text-slate-600 font-medium block mt-0.5">
                            Akü voltaj testi, fren balata kalınlık ölçümü, ön takım boşluk testi ve antifriz seviyesi peron ustamızca ücretsiz kontrol edilir.
                          </span>
                        </div>
                      </label>
                    </div>
                  </div>

                  {/* Summary Box */}
                  <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-2 text-xs font-semibold">
                    <div className="flex justify-between text-slate-600">
                      <span>Ürün / Hizmet Ara Toplamı:</span>
                      <span className="font-mono text-slate-900 font-bold">{itemsTotal.toLocaleString('tr-TR')} ₺</span>
                    </div>
                    {assemblyTotal > 0 && (
                      <div className="flex justify-between text-slate-600">
                        <span>Dükkânda Montaj & Balans İşçiliği:</span>
                        <span className="font-mono text-red-600 font-bold">{assemblyTotal.toLocaleString('tr-TR')} ₺</span>
                      </div>
                    )}
                    {additionalServicesTotal > 0 && (
                      <div className="flex justify-between text-slate-600">
                        <span>Seçilen Tamamlayıcı Ek Hizmetler (Sibop / Nitrojen):</span>
                        <span className="font-mono text-emerald-600 font-bold">+{additionalServicesTotal.toLocaleString('tr-TR')} ₺</span>
                      </div>
                    )}
                    <div className="flex justify-between text-base font-black text-slate-900 pt-2 border-t border-slate-200">
                      <span>Genel Toplam:</span>
                      <span className="font-mono text-red-600 text-xl font-black">{grandTotal.toLocaleString('tr-TR')} ₺</span>
                    </div>
                  </div>
                </div>
              )}
            </>
          )}

          {/* STEP 2: CHECKOUT & APPOINTMENT FLOW */}
          {step === 'checkout' && (
            <form onSubmit={handleFinishOrder} className="space-y-5">
              
              {/* Delivery Choice */}
              <div>
                <label className="block text-xs font-black text-slate-800 uppercase tracking-wider mb-2">
                  1. Teslimat & Montaj Tercihi
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setDeliveryType('workshop')}
                    className={`p-3.5 rounded-2xl border text-left transition-all ${
                      deliveryType === 'workshop'
                        ? 'border-red-600 bg-red-50 text-slate-900 shadow-xs'
                        : 'border-slate-200 bg-slate-50 text-slate-600'
                    }`}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <ShieldCheck className="w-4 h-4 text-red-600" />
                      <span className="text-xs font-bold text-slate-900">Serviste Randevulu Montaj</span>
                    </div>
                    <span className="text-[11px] text-slate-500 font-medium block">
                      3 peron ile beklemeden profesyonel montaj ve balans
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setDeliveryType('shipping')}
                    className={`p-3.5 rounded-2xl border text-left transition-all ${
                      deliveryType === 'shipping'
                        ? 'border-red-600 bg-red-50 text-slate-900 shadow-xs'
                        : 'border-slate-200 bg-slate-50 text-slate-600'
                    }`}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <Truck className="w-4 h-4 text-slate-600" />
                      <span className="text-xs font-bold text-slate-900">Adrese Kargo</span>
                    </div>
                    <span className="text-[11px] text-slate-500 font-medium block">
                      Sigortalı kargo ile doğrudan adresinize gönderim
                    </span>
                  </button>
                </div>
              </div>

              {/* Customer & Vehicle Info */}
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-4">
                <span className="text-xs font-black text-slate-900 uppercase tracking-wider block">
                  2. Müşteri, Araç & Fatura Bilgileri
                </span>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] text-slate-600 font-bold mb-1">Ad Soyad</label>
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-900 font-medium shadow-xs"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] text-slate-600 font-bold mb-1">Telefon Numarası</label>
                    <input
                      type="tel"
                      required
                      placeholder="05XX XXX XX XX"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(formatPhone(e.target.value))}
                      className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-900 font-medium shadow-xs"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] text-slate-600 font-bold mb-1">Araç Plakası</label>
                    <input
                      type="text"
                      required
                      placeholder="34 LP 2026"
                      value={plateNumber}
                      onChange={(e) => setPlateNumber(formatPlate(e.target.value))}
                      className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs font-mono font-black text-red-600 uppercase shadow-xs"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] text-slate-600 font-bold mb-1">Araç Marka / Model</label>
                    <input
                      type="text"
                      required
                      value={carModel}
                      onChange={(e) => setCarModel(e.target.value)}
                      className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-900 font-medium shadow-xs"
                    />
                  </div>
                </div>

                {/* Fatura Türü Seçimi (Brifing Bölüm 2) */}
                <div className="pt-2 border-t border-slate-200">
                  <label className="block text-[11px] text-slate-700 font-bold mb-2">
                    Fatura Türü
                  </label>
                  <div className="grid grid-cols-2 gap-2 mb-3">
                    <button
                      type="button"
                      onClick={() => setInvoiceType('individual')}
                      className={`py-2 px-3 rounded-xl text-xs font-bold border transition-all flex items-center justify-center gap-1.5 ${
                        invoiceType === 'individual'
                          ? 'border-red-600 bg-white text-red-600 shadow-xs'
                          : 'border-slate-200 bg-white/60 text-slate-600 hover:bg-white'
                      }`}
                    >
                      <FileText className="w-3.5 h-3.5" />
                      <span>Bireysel (Şahıs)</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setInvoiceType('corporate')}
                      className={`py-2 px-3 rounded-xl text-xs font-bold border transition-all flex items-center justify-center gap-1.5 ${
                        invoiceType === 'corporate'
                          ? 'border-red-600 bg-white text-red-600 shadow-xs'
                          : 'border-slate-200 bg-white/60 text-slate-600 hover:bg-white'
                      }`}
                    >
                      <Building2 className="w-3.5 h-3.5" />
                      <span>Kurumsal (Şirket)</span>
                    </button>
                  </div>

                  {invoiceType === 'corporate' ? (
                    <div className="bg-white p-3 rounded-xl border border-slate-200 space-y-2.5 animate-in fade-in">
                      <div>
                        <label className="block text-[10px] text-slate-600 font-bold mb-1">
                          Firma / Şirket Tam Ünvanı *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="Örn: ABC Lojistik Otomotiv San. Tic. Ltd. Şti."
                          value={companyName}
                          onChange={(e) => setCompanyName(e.target.value)}
                          className="w-full bg-slate-50 border border-slate-300 rounded-lg px-2.5 py-1.5 text-xs text-slate-900 font-medium"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        <div>
                          <label className="block text-[10px] text-slate-600 font-bold mb-1">
                            Vergi Dairesi *
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="Örn: Kadıköy V.D."
                            value={taxOffice}
                            onChange={(e) => setTaxOffice(e.target.value)}
                            className="w-full bg-slate-50 border border-slate-300 rounded-lg px-2.5 py-1.5 text-xs text-slate-900 font-medium"
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] text-slate-600 font-bold mb-1">
                            Vergi Kimlik Numarası (VKN - 10 Hane) *
                          </label>
                          <input
                            type="text"
                            required
                            maxLength={10}
                            placeholder="1234567890"
                            value={taxNumber}
                            onChange={(e) => setTaxNumber(formatTaxNumber(e.target.value, 10))}
                            className="w-full bg-slate-50 border border-slate-300 rounded-lg px-2.5 py-1.5 text-xs font-mono font-bold text-slate-900"
                          />
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div>
                      <label className="block text-[10px] text-slate-500 font-medium mb-1">
                        T.C. Kimlik No (Opsiyonel - Şahıs faturası için):
                      </label>
                      <input
                        type="text"
                        maxLength={11}
                        placeholder="11 Haneli TCKN (İsteğe bağlı)"
                        value={individualId}
                        onChange={(e) => setIndividualId(formatTaxNumber(e.target.value, 11))}
                        className="w-full max-w-xs bg-white border border-slate-300 rounded-lg px-2.5 py-1.5 text-xs font-mono text-slate-800"
                      />
                    </div>
                  )}
                </div>
              </div>

              {/* Appointment Booking (If workshop selected) */}
              {deliveryType === 'workshop' && (
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-4">
                  <span className="text-xs font-black text-red-600 uppercase tracking-wider block">
                    3. Montaj Tarihi, Peron & Servis Tercihi
                  </span>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-[11px] text-slate-600 font-bold mb-1">Randevu Günü</label>
                      <input
                        type="date"
                        value={appointmentDate}
                        onChange={(e) => setAppointmentDate(e.target.value)}
                        className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-900 font-medium shadow-xs"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] text-slate-600 font-bold mb-1">Saat Dilimi</label>
                      <select
                        value={timeSlot}
                        onChange={(e) => setTimeSlot(e.target.value)}
                        className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-900 font-bold shadow-xs"
                      >
                        {['09:00 - 09:45', '10:00 - 10:45', '11:00 - 11:45', '13:00 - 13:45', '14:30 - 15:15', '16:00 - 16:45'].map((slot) => (
                          <option key={slot} value={slot}>{slot}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-[11px] text-slate-600 font-bold mb-1">Peron / Lift Tercihi</label>
                      <select
                        value={selectedLift}
                        onChange={(e) => setSelectedLift(e.target.value)}
                        className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-900 font-bold shadow-xs"
                      >
                        <option value="Lift 1 (Hızlı Montaj Peronu)">Lift 1 (Hızlı Montaj)</option>
                        <option value="Lift 2 (Rot & Balans Peronu)">Lift 2 (Rot & Balans)</option>
                        <option value="Lift 3 (SUV & Ticari Peronu)">Lift 3 (SUV & Ağır Yük)</option>
                      </select>
                    </div>
                  </div>

                  {/* Servis Bekleme Tercihi (Brifing Bölüm 3: Peron Kapasite Planı) */}
                  <div className="pt-2 border-t border-slate-200">
                    <label className="block text-[11px] text-slate-700 font-bold mb-2">
                      Servis Bekleme Tercihiniz
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => setWaitingPreference('waiting_at_lounge')}
                        className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                          waitingPreference === 'waiting_at_lounge'
                            ? 'border-red-600 bg-white text-slate-900 shadow-xs ring-1 ring-red-600'
                            : 'border-slate-200 bg-white/70 text-slate-600 hover:bg-white'
                        }`}
                      >
                        <div className="flex items-center gap-2 mb-1">
                          <Coffee className="w-4 h-4 text-red-600" />
                          <span className="text-xs font-bold text-slate-900">Bekleme Salonunda Bekleyeceğim</span>
                        </div>
                        <span className="text-[10px] text-slate-500 font-medium block leading-relaxed">
                          Hızlı montaj peronuna öncelik verilir (30-45 dk). Sıcak çay/kahve ve Wi-Fi ikramımızdır.
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setWaitingPreference('drop_and_leave')}
                        className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                          waitingPreference === 'drop_and_leave'
                            ? 'border-red-600 bg-white text-slate-900 shadow-xs ring-1 ring-red-600'
                            : 'border-slate-200 bg-white/70 text-slate-600 hover:bg-white'
                        }`}
                      >
                        <div className="flex items-center gap-2 mb-1">
                          <KeyRound className="w-4 h-4 text-blue-600" />
                          <span className="text-xs font-bold text-slate-900">Aracı Bırakıp Gün İçinde Alacağım</span>
                        </div>
                        <span className="text-[10px] text-slate-500 font-medium block leading-relaxed">
                          Aracı sabah bırakabilirsiniz. Montaj tamamlandığında telefon/WhatsApp ile bilgilendirilirsiniz.
                        </span>
                      </button>
                    </div>
                  </div>

                  {/* Müşteri Sürüş Şikayeti & Usta Notu (Brifing Bölüm 3) */}
                  <div className="pt-2 border-t border-slate-200">
                    <label className="block text-[11px] text-slate-700 font-bold mb-1 flex items-center gap-1.5">
                      <MessageSquare className="w-3.5 h-3.5 text-slate-500" />
                      <span>Aracınızdaki Sürüş Şikayetleri / Ustaya Not (Opsiyonel)</span>
                    </label>
                    <textarea
                      rows={2}
                      value={customerComplaintNotes}
                      onChange={(e) => setCustomerComplaintNotes(e.target.value)}
                      placeholder="Örn: 100-120 km/s hızda direksiyonda hafif titreme var, sağa çekme oluyor, rot ayarına dikkat edilsin vb."
                      className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 font-medium shadow-xs focus:ring-1 focus:ring-red-600 focus:border-red-600"
                    />
                  </div>
                </div>
              )}

              {/* Payment Methods */}
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-3">
                <span className="text-xs font-black text-slate-900 uppercase tracking-wider block">
                  4. Ödeme Yöntemi
                </span>

                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('cc')}
                    className={`p-3 rounded-2xl border text-center transition-all ${
                      paymentMethod === 'cc'
                        ? 'border-red-600 bg-red-50 text-slate-900 shadow-xs'
                        : 'border-slate-200 bg-white text-slate-600'
                    }`}
                  >
                    <CreditCard className="w-4 h-4 mx-auto mb-1 text-red-600" />
                    <span className="text-xs font-black block">Kredi Kartı</span>
                    <span className="text-[10px] text-slate-500">Taksitli</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('eft')}
                    className={`p-3 rounded-2xl border text-center transition-all ${
                      paymentMethod === 'eft'
                        ? 'border-red-600 bg-red-50 text-slate-900 shadow-xs'
                        : 'border-slate-200 bg-white text-slate-600'
                    }`}
                  >
                    <Building2 className="w-4 h-4 mx-auto mb-1 text-blue-600" />
                    <span className="text-xs font-black block">Havale / EFT</span>
                    <span className="text-[10px] text-slate-500">%3 İndirimli</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('workshop_pay')}
                    className={`p-3 rounded-2xl border text-center transition-all ${
                      paymentMethod === 'workshop_pay'
                        ? 'border-red-600 bg-red-50 text-slate-900 shadow-xs'
                        : 'border-slate-200 bg-white text-slate-600'
                    }`}
                  >
                    <Wallet className="w-4 h-4 mx-auto mb-1 text-emerald-600" />
                    <span className="text-xs font-black block">Dükkânda Öde</span>
                    <span className="text-[10px] text-slate-500">Montaj Sırasında</span>
                  </button>
                </div>

                {paymentMethod === 'cc' && (
                  <div className="pt-2">
                    <span className="text-[11px] text-slate-600 font-bold block mb-1">Taksit Seçeneği:</span>
                    <div className="grid grid-cols-3 gap-2">
                      {[1, 3, 6].map((tax) => (
                        <button
                          key={tax}
                          type="button"
                          onClick={() => setInstallment(tax)}
                          className={`py-1.5 px-2 rounded-xl text-xs font-mono font-bold border ${
                            installment === tax
                              ? 'border-red-600 bg-red-50 text-red-700 font-black'
                              : 'border-slate-200 bg-white text-slate-600'
                          }`}
                        >
                          {tax === 1 ? 'Tek Çekim' : `${tax} Taksit`} ({Math.round(grandTotal / tax).toLocaleString('tr-TR')} ₺/ay)
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* 5. İletişim İzinleri (KVKK & Randevu Bildirimi - Brifing Bölüm 7) */}
              <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200 space-y-3">
                <label className="flex items-start gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={communicationConsent}
                    onChange={(e) => setCommunicationConsent(e.target.checked)}
                    className="mt-0.5 rounded border-slate-300 text-red-600 focus:ring-red-600 w-4 h-4"
                  />
                  <div className="text-[11px] text-slate-600 leading-relaxed">
                    <span className="font-bold text-slate-800">Randevu ve Servis İletişim İzni: </span>
                    Randevu saatimin hatırlatılması, servis aşama bildirimlerinin iletilmesi ve 6 ay sonraki mevsimlik lastik değişim zamanımın tarafıma WhatsApp / SMS yoluyla bildirilmesini onaylıyorum.
                  </div>
                </label>

                {communicationConsent && (
                  <div className="pt-2 border-t border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                    <span className="text-[11px] font-bold text-slate-700">Tercih Ettiğiniz Bildirim Kanalı:</span>
                    <div className="flex items-center gap-4">
                      <label className="flex items-center gap-1.5 cursor-pointer font-bold text-slate-800">
                        <input
                          type="radio"
                          name="channel"
                          value="whatsapp"
                          checked={preferredChannel === 'whatsapp'}
                          onChange={() => setPreferredChannel('whatsapp')}
                          className="text-red-600 focus:ring-red-600 w-3.5 h-3.5"
                        />
                        <span className="text-emerald-700">WhatsApp (Önerilen)</span>
                      </label>
                      <label className="flex items-center gap-1.5 cursor-pointer font-bold text-slate-800">
                        <input
                          type="radio"
                          name="channel"
                          value="sms"
                          checked={preferredChannel === 'sms'}
                          onChange={() => setPreferredChannel('sms')}
                          className="text-red-600 focus:ring-red-600 w-3.5 h-3.5"
                        />
                        <span>SMS</span>
                      </label>
                    </div>
                  </div>
                )}
              </div>

              {/* Submit Checkout */}
              <button
                type="submit"
                className="w-full py-4 rounded-xl bg-red-600 hover:bg-red-700 text-white font-black text-sm flex items-center justify-center gap-2 shadow-lg shadow-red-600/20 transition-all active:scale-98"
              >
                <span>Siparişi ve Randevuyu Onayla ({grandTotal.toLocaleString('tr-TR')} ₺)</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}

          {/* STEP 3: SUCCESS */}
          {step === 'success' && (
            <div className="text-center py-6 space-y-6">
              <div className="w-16 h-16 rounded-3xl bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto border border-emerald-200">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <div>
                <h3 className="text-xl font-black text-slate-900">Siparişiniz & Randevunuz Onaylandı!</h3>
                <p className="text-xs text-slate-500 mt-1 font-medium">
                  Atölye randevu planına işlendi ve teyit fişiniz oluşturuldu.
                </p>
              </div>

              {/* Peron Ekspres Giriş QR Kodu (Brifing Bölüm 3) */}
              {deliveryType === 'workshop' && (
                <div className="flex flex-col items-center justify-center">
                  <DynamicQrCode
                    value={`LP-ORD:${createdOrderNumber}:${plateNumber.replace(/\s+/g, '')}`}
                    subTitle="Atölyeye vardığınızda peron şefine gösteriniz"
                    size={130}
                  />
                </div>
              )}

              {/* Digital Slip */}
              <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 max-w-md mx-auto text-left font-mono text-xs space-y-2">
                <div className="flex justify-between border-b border-slate-200 pb-2">
                  <span className="text-slate-500">Rezervasyon Fiş No:</span>
                  <span className="text-red-600 font-black text-sm">{createdOrderNumber}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Müşteri / Plaka:</span>
                  <span className="text-slate-900 font-bold">{customerName} ({plateNumber.toUpperCase()})</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Fatura Türü:</span>
                  <span className="text-slate-900 font-bold">
                    {invoiceType === 'corporate' ? `Kurumsal (${companyName || 'Şirket'})` : 'Bireysel (Şahıs)'}
                  </span>
                </div>
                {invoiceType === 'corporate' && taxNumber && (
                  <div className="flex justify-between text-[11px] text-slate-600">
                    <span className="text-slate-500">VKN & V.D.:</span>
                    <span>{taxNumber} / {taxOffice || '-'}</span>
                  </div>
                )}
                {deliveryType === 'workshop' && (
                  <>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Randevu Tarihi:</span>
                      <span className="text-slate-900 font-bold">{appointmentDate} / {timeSlot}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Atanan Peron:</span>
                      <span className="text-slate-900 font-bold">{selectedLift}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Servis Bekleme:</span>
                      <span className="text-blue-700 font-bold">
                        {waitingPreference === 'waiting_at_lounge' ? '☕ Salonda Bekleyecek' : '🔑 Aracı Bırakacak'}
                      </span>
                    </div>
                  </>
                )}
                {(newValvesSelected || nitrogenFillSelected || hotelStorageSelected || ecoDisposalSelected || freeCheckupSelected) && (
                  <div className="flex justify-between text-emerald-700 font-bold pt-1 border-t border-slate-200">
                    <span className="text-slate-500">Ekstra Hizmetler:</span>
                    <span className="text-right">
                      {[
                        newValvesSelected && 'Sibop Takımı',
                        nitrogenFillSelected && 'Nitrojen',
                        hotelStorageSelected && 'Lastik Oteli (6 Ay)',
                        ecoDisposalSelected && 'Geri Dönüşüm',
                        freeCheckupSelected && '12 Nokta Kontrol'
                      ].filter(Boolean).join(' + ')}
                    </span>
                  </div>
                )}
                <div className="flex justify-between text-[11px] text-slate-600">
                  <span className="text-slate-500">Bildirim Kanalı:</span>
                  <span className="font-bold text-slate-800">{preferredChannel === 'whatsapp' ? 'WhatsApp' : 'SMS'}</span>
                </div>
                {customerComplaintNotes && (
                  <div className="pt-1.5 border-t border-slate-200 text-[11px] text-slate-700">
                    <span className="text-slate-500 block text-[10px]">Ustaya Not / Şikayet:</span>
                    <span className="italic">"{customerComplaintNotes}"</span>
                  </div>
                )}
                <div className="flex justify-between pt-1 border-t border-slate-200">
                  <span className="text-slate-500">Ödeme Tutarı:</span>
                  <span className="text-red-600 font-black">{grandTotal.toLocaleString('tr-TR')} ₺</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Ödeme Durumu:</span>
                  <span className="text-emerald-700 font-bold">
                    {paymentMethod === 'workshop_pay' ? 'Dükkânda Ödenecek' : 'Ödeme Alındı'}
                  </span>
                </div>
              </div>

              {/* Quick Actions: Print, Calendar, WhatsApp */}
              <div className="flex items-center justify-center gap-2 flex-wrap">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="px-3 py-1.5 rounded-xl bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 text-xs font-bold flex items-center gap-1.5 transition-colors shadow-xs cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5 text-slate-500" />
                  <span>Fişi Yazdır / PDF</span>
                </button>

                {deliveryType === 'workshop' && (
                  <a
                    href={`https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(`LastikPoint Montaj Randevusu (${createdOrderNumber})`)}&dates=${appointmentDate.replace(/-/g, '')}T090000Z/${appointmentDate.replace(/-/g, '')}T100000Z&details=${encodeURIComponent(`Araç: ${plateNumber}, Peron: ${selectedLift}, Fiş No: ${createdOrderNumber}, Tercih: ${waitingPreference === 'waiting_at_lounge' ? 'Salonda Bekleme' : 'Aracı Bırakma'}, Toplam: ${grandTotal} TL`)}&location=${encodeURIComponent('LastikPoint Yetkili Servis Merkezi')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 rounded-xl bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 text-xs font-bold flex items-center gap-1.5 transition-colors shadow-xs"
                  >
                    <CalendarPlus className="w-3.5 h-3.5 text-blue-600" />
                    <span>Google Takvime Ekle</span>
                  </a>
                )}

                <a
                  href={`https://wa.me/?text=${encodeURIComponent(`LastikPoint Rezervasyon Fişim: ${createdOrderNumber} | Plaka: ${plateNumber} | Tarih: ${appointmentDate} ${timeSlot} | Peron: ${selectedLift} | Tercih: ${waitingPreference === 'waiting_at_lounge' ? 'Salonda Bekleme' : 'Aracı Bırakma'} | Fatura: ${invoiceType === 'corporate' ? companyName : 'Bireysel'} | Tutar: ${grandTotal} TL`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-300 text-xs font-bold flex items-center gap-1.5 transition-colors shadow-xs"
                >
                  <Share2 className="w-3.5 h-3.5 text-emerald-600" />
                  <span>WhatsApp ile Paylaş</span>
                </a>

                {deliveryType === 'workshop' && (
                  <a
                    href="https://www.google.com/maps/dir/?api=1&destination=40.9855,29.1120&destination_place_id=LastikPoint+Yetkili+Servis+Merkezi"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-800 border border-blue-200 text-xs font-bold flex items-center gap-1.5 transition-colors shadow-xs cursor-pointer"
                    title="Google Haritalar ile Yol Tarifi Al"
                  >
                    <Navigation className="w-3.5 h-3.5 text-blue-600" />
                    <span>Yol Tarifi Al (Navigasyon)</span>
                  </a>
                )}
              </div>

              <div className="flex flex-col sm:flex-row justify-center gap-2.5">
                {onOpenTracking && (
                  <button
                    type="button"
                    onClick={() => {
                      onClearCart();
                      onClose();
                      onOpenTracking(createdOrderNumber);
                    }}
                    className="px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold transition-all shadow-md shadow-red-600/20"
                  >
                    Siparişi & Randevuyu Takip Et
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => {
                    onClearCart();
                    onClose();
                  }}
                  className="px-6 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-all shadow-xs"
                >
                  Tamam / Alışverişe Devam Et
                </button>
              </div>
            </div>
          )}

        </div>

        {/* Footer for Cart Step */}
        {step === 'cart' && cartItems.length > 0 && (
          <div className="p-5 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
            <div>
              <span className="text-[11px] text-slate-500 font-semibold block">Toplam Tutar</span>
              <span className="text-2xl font-black text-red-600 font-mono">
                {grandTotal.toLocaleString('tr-TR')} ₺
              </span>
            </div>

            <button
              onClick={() => setStep('checkout')}
              className="px-6 py-3 rounded-xl bg-red-600 hover:bg-red-700 text-white font-black text-xs sm:text-sm flex items-center gap-2 shadow-md shadow-red-600/20 transition-all active:scale-98"
            >
              <span>Randevu & Ödeme Adımına Geç</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
