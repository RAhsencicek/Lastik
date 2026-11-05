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
  Truck
} from 'lucide-react';
import { CartItem, Appointment, OrderRecord, OrderItemRecord } from '../../shared/types';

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

  // Form State
  const [deliveryType, setDeliveryType] = useState<'workshop' | 'shipping'>('workshop');
  const [customerName, setCustomerName] = useState<string>('Mehmet Akın');
  const [customerPhone, setCustomerPhone] = useState<string>('0532 999 88 77');
  const [plateNumber, setPlateNumber] = useState<string>('34 LP 2026');
  const [carModel, setCarModel] = useState<string>('Volkswagen Golf 8 (2023)');
  const [appointmentDate, setAppointmentDate] = useState<string>('2026-11-05');
  const [timeSlot, setTimeSlot] = useState<string>('11:00 - 11:45');
  const [selectedLift, setSelectedLift] = useState<string>('Lift 1 (Hızlı Montaj Peronu)');
  const [paymentMethod, setPaymentMethod] = useState<'cc' | 'eft' | 'workshop_pay'>('cc');
  const [installment, setInstallment] = useState<number>(1);

  if (!isOpen) return null;

  // Calculate totals
  const tiresTotal = cartItems.reduce((acc, item) => {
    const variant = item.product.variants.find((v) => v.dotYear === item.selectedDot) || item.product.variants[0];
    return acc + variant.price * item.quantity;
  }, 0);

  const assemblyTotal = cartItems.reduce((acc, item) => {
    if (!item.withAssembly) return acc;
    return acc + item.assemblyPricePerTire * item.quantity;
  }, 0);

  const grandTotal = tiresTotal + assemblyTotal;

  const handleFinishOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const newOrderNumber = `LP-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    setCreatedOrderNumber(newOrderNumber);

    const orderItems: OrderItemRecord[] = cartItems.map((item) => {
      const variant = item.product.variants.find((v) => v.dotYear === item.selectedDot) || item.product.variants[0];
      return {
        productId: item.product.id,
        brand: item.product.brand,
        patternName: item.product.patternName,
        dotYear: item.selectedDot,
        size: `${item.product.width}/${item.product.ratio} R${item.product.rimDiameter}`,
        quantity: item.quantity,
        unitPrice: variant.price,
        withAssembly: item.withAssembly,
        assemblyPricePerTire: item.assemblyPricePerTire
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
      items: orderItems,
      paymentMethod,
      paymentStatus: paymentMethod === 'workshop_pay' ? 'pending_at_workshop' : 'paid',
      totalAmount: grandTotal,
      installment,
      orderStatus: 'received',
      notes: deliveryType === 'workshop' ? 'Atölyede montaj ve balans randevusu' : 'Adrese kargo siparişi'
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
                    const variant = item.product.variants.find((v) => v.dotYear === item.selectedDot) || item.product.variants[0];
                    const itemUnitPrice = item.withAssembly ? variant.price + item.assemblyPricePerTire : variant.price;
                    return (
                      <div
                        key={`${item.product.id}-${item.selectedDot}`}
                        className="bg-slate-50 p-4 rounded-2xl border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4"
                      >
                        <div className="flex items-center gap-3">
                          <img
                            src={item.product.imageUrl}
                            alt={item.product.patternName}
                            className="w-14 h-14 object-contain rounded-xl bg-white p-1 border border-slate-200"
                          />
                          <div>
                            <span className="text-[10px] font-extrabold text-red-600 uppercase tracking-wider block">
                              {item.product.brand}
                            </span>
                            <h4 className="text-sm font-black text-slate-900">
                              {item.product.patternName}
                            </h4>
                            <div className="flex items-center gap-2 text-xs text-slate-600 font-mono mt-0.5 font-bold">
                              <span>{item.product.width}/{item.product.ratio} R{item.product.rimDiameter}</span>
                              <span>•</span>
                              <span className="text-red-600 font-bold">DOT {item.selectedDot}</span>
                            </div>

                            {/* Montaj Checkbox */}
                            <label className="flex items-center gap-1.5 mt-2 cursor-pointer text-xs font-semibold text-slate-700">
                              <input
                                type="checkbox"
                                checked={item.withAssembly}
                                onChange={() => onToggleAssembly(item.product.id, item.selectedDot)}
                                className="rounded border-slate-300 text-red-600 focus:ring-red-600 bg-white w-3.5 h-3.5"
                              />
                              <span>
                                Montaj + Balans (+{item.assemblyPricePerTire} ₺/adet)
                              </span>
                            </label>
                          </div>
                        </div>

                        {/* Quantity & Price */}
                        <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end">
                          <div className="flex items-center gap-2 bg-white border border-slate-300 rounded-xl p-1 shadow-xs">
                            <button
                              onClick={() => onUpdateQuantity(item.product.id, item.selectedDot, -1)}
                              className="p-1 hover:bg-slate-100 text-slate-700 rounded-lg"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="text-xs font-black text-slate-900 px-2 font-mono">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => onUpdateQuantity(item.product.id, item.selectedDot, 1)}
                              className="p-1 hover:bg-slate-100 text-slate-700 rounded-lg"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <div className="text-right">
                            <span className="text-base font-black text-red-600 font-mono block">
                              {(itemUnitPrice * item.quantity).toLocaleString('tr-TR')} ₺
                            </span>
                            <button
                              onClick={() => onRemoveItem(item.product.id, item.selectedDot)}
                              className="text-[11px] text-red-600 hover:text-red-700 font-bold flex items-center gap-1 mt-0.5 ml-auto"
                            >
                              <Trash2 className="w-3 h-3" />
                              <span>Kaldır</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}

                  {/* Summary Box */}
                  <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-2 text-xs font-semibold">
                    <div className="flex justify-between text-slate-600">
                      <span>Lastik Ara Toplamı:</span>
                      <span className="font-mono text-slate-900 font-bold">{tiresTotal.toLocaleString('tr-TR')} ₺</span>
                    </div>
                    {assemblyTotal > 0 && (
                      <div className="flex justify-between text-slate-600">
                        <span>Dükkânda Montaj & Balans İşçiliği:</span>
                        <span className="font-mono text-red-600 font-bold">{assemblyTotal.toLocaleString('tr-TR')} ₺</span>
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
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-3">
                <span className="text-xs font-black text-slate-900 uppercase tracking-wider block">
                  2. Müşteri & Araç Bilgileri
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
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-900 font-medium shadow-xs"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] text-slate-600 font-bold mb-1">Araç Plakası</label>
                    <input
                      type="text"
                      required
                      value={plateNumber}
                      onChange={(e) => setPlateNumber(e.target.value.toUpperCase())}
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
              </div>

              {/* Appointment Booking (If workshop selected) */}
              {deliveryType === 'workshop' && (
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-3">
                  <span className="text-xs font-black text-red-600 uppercase tracking-wider block">
                    3. Montaj Tarihi & Lift / Peron Seçimi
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

              {/* Digital Slip */}
              <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 max-w-md mx-auto text-left font-mono text-xs space-y-2">
                <div className="flex justify-between border-b border-slate-200 pb-2">
                  <span className="text-slate-500">Rezervasyon Fiş No:</span>
                  <span className="text-red-600 font-black text-sm">{createdOrderNumber}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Araç Plakası:</span>
                  <span className="text-slate-900 font-bold">{plateNumber.toUpperCase()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Randevu Tarihi:</span>
                  <span className="text-slate-900 font-bold">{appointmentDate} / {timeSlot}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Atanan Peron:</span>
                  <span className="text-slate-900 font-bold">{selectedLift}</span>
                </div>
                <div className="flex justify-between">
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
