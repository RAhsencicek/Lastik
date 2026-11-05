import React, { useState } from 'react';
import {
  Car,
  Calendar,
  Warehouse,
  Send,
  Package,
  Search,
  Plus,
  CheckCircle,
  Clock,
  AlertCircle,
  Gauge,
  Phone,
  FileText,
  User,
  Wrench,
  Check,
  ChevronRight,
  TrendingUp,
  MessageSquare
} from 'lucide-react';
import {
  Appointment,
  TireHotelRecord,
  ServiceLog,
  AutomationCampaign,
  TireProduct
} from '../../shared/types';

interface AdminDashboardProps {
  appointments: Appointment[];
  hotelRecords: TireHotelRecord[];
  serviceLogs: ServiceLog[];
  campaigns: AutomationCampaign[];
  products: TireProduct[];
  onUpdateAppointmentStatus: (id: string, newStatus: Appointment['status']) => void;
  onAddHotelRecord: (record: Omit<TireHotelRecord, 'id' | 'qrCode'>) => void;
  onAddServiceLog: (log: Omit<ServiceLog, 'id'>) => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  appointments,
  hotelRecords,
  serviceLogs,
  campaigns,
  products,
  onUpdateAppointmentStatus,
  onAddHotelRecord,
  onAddServiceLog
}) => {
  const [activeTab, setActiveTab] = useState<'crm' | 'lifts' | 'hotel' | 'marketing' | 'stock'>('crm');

  // CRM Search State
  const [searchPlate, setSearchPlate] = useState<string>('34 ABC 789');
  
  // New Hotel Record Form Modal State
  const [showAddHotelModal, setShowAddHotelModal] = useState<boolean>(false);
  const [newHotelPlate, setNewHotelPlate] = useState<string>('');
  const [newHotelCustomer, setNewHotelCustomer] = useState<string>('');
  const [newHotelPhone, setNewHotelPhone] = useState<string>('');
  const [newHotelCar, setNewHotelCar] = useState<string>('');
  const [newHotelTire, setNewHotelTire] = useState<string>('Continental PremiumContact 7 205/55 R16');
  const [newHotelShelf, setNewHotelShelf] = useState<string>('RAF-D1-04');
  const [newHotelSeason, setNewHotelSeason] = useState<'summer' | 'winter'>('summer');
  const [newHotelRims, setNewHotelRims] = useState<boolean>(true);
  const [depthFL, setDepthFL] = useState<number>(6.5);
  const [depthFR, setDepthFR] = useState<number>(6.4);
  const [depthRL, setDepthRL] = useState<number>(7.0);
  const [depthRR, setDepthRR] = useState<number>(7.0);

  // New Service Log Form State
  const [showAddLogModal, setShowAddLogModal] = useState<boolean>(false);
  const [logOperations, setLogOperations] = useState<string>('4 Teker Balans & Rot Ayarı');
  const [logMileage, setLogMileage] = useState<number>(68500);
  const [logTechnician, setLogTechnician] = useState<string>('Mehmet Usta');
  const [logAmount, setLogAmount] = useState<number>(800);
  const [logNotes, setLogNotes] = useState<string>('Direksiyon açısı kalibre edildi.');

  // Marketing Simulation State
  const [simulationSent, setSimulationSent] = useState<string | null>(null);

  // Filtered CRM Data
  const currentLogs = serviceLogs.filter(
    (l) => l.plateNumber.replace(/\s+/g, '').toUpperCase() === searchPlate.replace(/\s+/g, '').toUpperCase()
  );
  const currentHotel = hotelRecords.find(
    (h) => h.plateNumber.replace(/\s+/g, '').toUpperCase() === searchPlate.replace(/\s+/g, '').toUpperCase()
  );

  const handleCreateHotelRecord = (e: React.FormEvent) => {
    e.preventDefault();
    onAddHotelRecord({
      plateNumber: newHotelPlate.toUpperCase(),
      customerName: newHotelCustomer,
      customerPhone: newHotelPhone,
      vehicleBrandModel: newHotelCar,
      storageLocation: newHotelShelf,
      seasonType: newHotelSeason,
      tireBrandModel: newHotelTire,
      tireSize: '205/55 R16',
      dotYear: 2025,
      hasRims: newHotelRims,
      treadDepthMm: {
        frontLeft: Number(depthFL),
        frontRight: Number(depthFR),
        rearLeft: Number(depthRL),
        rearRight: Number(depthRR)
      },
      intakeDate: '04.11.2026',
      estimatedReturnDate: '15.04.2027',
      status: 'stored',
      conditionNotes: 'Diş derinliği ölçüldü, balans ve jant kontrolü yapıldı.'
    });
    setShowAddHotelModal(false);
  };

  const handleCreateServiceLog = (e: React.FormEvent) => {
    e.preventDefault();
    onAddServiceLog({
      date: '04.11.2026',
      plateNumber: searchPlate.toUpperCase(),
      operationsPerformed: logOperations.split(',').map((s) => s.trim()),
      mileage: Number(logMileage),
      technician: logTechnician,
      totalAmount: Number(logAmount),
      notes: logNotes
    });
    setShowAddLogModal(false);
  };

  const triggerCampaignSimulation = (campId: string) => {
    setSimulationSent(campId);
    setTimeout(() => {
      setSimulationSent(null);
    }, 4000);
  };

  return (
    <div className="bg-slate-950 min-h-screen text-slate-100 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Backoffice Header */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-xl">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/20 text-amber-400 flex items-center justify-center border border-amber-500/30">
              <Car className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-black text-white">Operasyonel CRM & Servis Yönetim Paneli</h1>
                <span className="bg-amber-500 text-slate-950 font-black text-[10px] px-2 py-0.5 rounded-full uppercase">
                  Backoffice v1.0
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Plaka Odaklı Servis Kartları, 3 Peron Randevu Takvimi, Lastik Oteli & Sezonluk Otomasyon Motoru
              </p>
            </div>
          </div>

          {/* Quick Metrics & Storefront Link */}
          <div className="flex items-center gap-3 w-full md:w-auto">
            <a
              href="http://localhost:5173"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-red-600/20 hover:bg-red-600/30 text-red-400 border border-red-500/30 px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5"
              title="Müşteri Vitrini"
            >
              <span>Müşteri Vitrini ↗</span>
            </a>
            <div className="bg-slate-950 px-3 py-2 rounded-xl border border-slate-800 text-center flex-1 md:flex-none">
              <span className="text-[10px] text-slate-400 block font-semibold">Otel Doluluk</span>
              <span className="text-sm font-black text-emerald-400">184 / 240 (%76)</span>
            </div>
            <div className="bg-slate-950 px-3 py-2 rounded-xl border border-slate-800 text-center flex-1 md:flex-none">
              <span className="text-[10px] text-slate-400 block font-semibold">Bugünkü Randevu</span>
              <span className="text-sm font-black text-amber-400">{appointments.length} Araç</span>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 bg-slate-900/90 p-2 rounded-2xl border border-slate-800">
          <button
            onClick={() => setActiveTab('crm')}
            className={`py-2.5 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 ${
              activeTab === 'crm'
                ? 'bg-amber-500 text-slate-950 shadow-md'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Car className="w-4 h-4" />
            <span>Plaka Servis Kartı</span>
          </button>

          <button
            onClick={() => setActiveTab('lifts')}
            className={`py-2.5 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 ${
              activeTab === 'lifts'
                ? 'bg-amber-500 text-slate-950 shadow-md'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Calendar className="w-4 h-4" />
            <span>Peron / Lift Takvimi</span>
          </button>

          <button
            onClick={() => setActiveTab('hotel')}
            className={`py-2.5 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 ${
              activeTab === 'hotel'
                ? 'bg-amber-500 text-slate-950 shadow-md'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Warehouse className="w-4 h-4" />
            <span>Lastik Oteli Depo</span>
          </button>

          <button
            onClick={() => setActiveTab('marketing')}
            className={`py-2.5 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 ${
              activeTab === 'marketing'
                ? 'bg-amber-500 text-slate-950 shadow-md'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Send className="w-4 h-4" />
            <span>Sezonluk Bildirimler</span>
          </button>

          <button
            onClick={() => setActiveTab('stock')}
            className={`py-2.5 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 col-span-2 sm:col-span-1 ${
              activeTab === 'stock'
                ? 'bg-amber-500 text-slate-950 shadow-md'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Package className="w-4 h-4" />
            <span>DOT & Fiyat Yönetimi</span>
          </button>
        </div>

        {/* TAB 1: PLAKA ODAKLI DİJİTAL SERVİS KARTI (PRD 4.1) */}
        {activeTab === 'crm' && (
          <div className="space-y-6">
            
            {/* Search Plate Box */}
            <div className="bg-slate-900 p-5 rounded-3xl border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3 w-full sm:w-auto">
                <Search className="w-5 h-5 text-amber-500 shrink-0" />
                <div className="relative w-full sm:w-72">
                  <input
                    type="text"
                    value={searchPlate}
                    onChange={(e) => setSearchPlate(e.target.value.toUpperCase())}
                    placeholder="Plaka No Girin (34 ABC 789)"
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-sm font-mono font-bold text-amber-400 tracking-wider uppercase focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              {/* Sample Quick Plates */}
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <span>Örnek Plakalar:</span>
                {['34 ABC 789', '06 ANK 202', '35 IZM 450'].map((p) => (
                  <button
                    key={p}
                    onClick={() => setSearchPlate(p)}
                    className="px-2 py-1 bg-slate-950 hover:bg-slate-800 text-slate-300 font-mono rounded border border-slate-800 text-[11px]"
                  >
                    {p}
                  </button>
                ))}
              </div>

              <button
                onClick={() => setShowAddLogModal(true)}
                className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs flex items-center justify-center gap-1.5 transition-all"
              >
                <Plus className="w-4 h-4" />
                <span>Yeni Servis Fişi / İşlem Ekle</span>
              </button>
            </div>

            {/* Vehicle Details Card */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              {/* Profile Card */}
              <div className="bg-slate-900 p-6 rounded-3xl border border-slate-800 space-y-4">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <div className="bg-blue-700 text-white font-mono font-black text-lg px-3 py-1 rounded tracking-wider">
                    {searchPlate}
                  </div>
                  <span className="text-xs bg-emerald-500/20 text-emerald-300 px-2.5 py-0.5 rounded-full font-bold">
                    Kayıtlı Araç
                  </span>
                </div>

                <div className="space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Müşteri:</span>
                    <span className="text-white font-bold">{currentHotel?.customerName || 'Ahmet Yılmaz'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Telefon:</span>
                    <span className="text-white font-mono">{currentHotel?.customerPhone || '0532 555 45 67'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Araç Modeli:</span>
                    <span className="text-white font-bold">{currentHotel?.vehicleBrandModel || 'Volkswagen Passat B8'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Son Kayıtlı Km:</span>
                    <span className="text-amber-400 font-mono font-bold">64.200 km</span>
                  </div>
                </div>

                {/* Hotel Status Pill if stored */}
                {currentHotel && (
                  <div className="p-3 bg-slate-950 rounded-2xl border border-emerald-500/30 text-xs">
                    <div className="flex items-center justify-between text-emerald-400 font-bold mb-1">
                      <span>Lastik Oteli: Aktif Emanet</span>
                      <Warehouse className="w-4 h-4" />
                    </div>
                    <p className="text-slate-300 font-mono text-[11px]">
                      Raf: <strong>{currentHotel.storageLocation}</strong>
                    </p>
                    <p className="text-[11px] text-slate-400">
                      {currentHotel.tireBrandModel} ({currentHotel.tireSize})
                    </p>
                  </div>
                )}
              </div>

              {/* Service Logs History (PRD 4.1) */}
              <div className="md:col-span-2 bg-slate-900 p-6 rounded-3xl border border-slate-800 space-y-4">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <div className="flex items-center gap-2">
                    <Wrench className="w-5 h-5 text-amber-500" />
                    <h3 className="text-base font-bold text-white">Geçmiş Servis & İşçilik Dökümü</h3>
                  </div>
                  <span className="text-xs text-slate-400">{currentLogs.length} Kayıt Bulundu</span>
                </div>

                {currentLogs.length === 0 ? (
                  <p className="text-xs text-slate-500 py-6 text-center">Bu plakaya ait geçmiş servis kaydı bulunmamaktadır.</p>
                ) : (
                  <div className="space-y-3">
                    {currentLogs.map((log) => (
                      <div key={log.id} className="bg-slate-950 p-4 rounded-2xl border border-slate-800 text-xs space-y-2">
                        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 pb-2">
                          <div className="flex items-center gap-2">
                            <span className="font-mono font-bold text-amber-400">{log.date}</span>
                            <span className="text-slate-400">•</span>
                            <span className="text-slate-300 font-semibold">{log.mileage.toLocaleString('tr-TR')} km</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-slate-400">Teknisyen: <strong>{log.technician}</strong></span>
                            <span className="text-emerald-400 font-mono font-bold">{log.totalAmount.toLocaleString('tr-TR')} ₺</span>
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {log.operationsPerformed.map((op, idx) => (
                            <span key={idx} className="bg-slate-900 text-slate-200 border border-slate-700 px-2 py-0.5 rounded text-[11px]">
                              {op}
                            </span>
                          ))}
                        </div>

                        {log.notes && (
                          <p className="text-[11px] text-slate-400 bg-slate-900/50 p-2 rounded-lg italic">
                            "{log.notes}"
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>

            </div>
          </div>
        )}

        {/* TAB 2: PERON & LİFT RANDEVU TAKVİMİ (PRD 3.3 & FAZ 2) */}
        {activeTab === 'lifts' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-white">Atölye Lift & Peron Kapasite Planlaması</h2>
                <p className="text-xs text-slate-400">3 Farklı lift peronunda anlık durumlar ve sıra planı</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
                <span className="text-xs text-slate-300 font-bold">Canlı Atölye Akışı</span>
              </div>
            </div>

            {/* 3 Lifts Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { name: 'Lift 1 (Hızlı Montaj)', type: 'Binek Araç & Sezonluk Değişim', tech: 'Mehmet Usta' },
                { name: 'Lift 2 (Rot & Balans)', type: '3D Kamera Lazerli Ayar', tech: 'Ali Usta' },
                { name: 'Lift 3 (SUV & Binek)', type: 'Ağır Yük & Jant Düzeltme', tech: 'Burak Usta' }
              ].map((lift) => {
                const liftAppts = appointments.filter((a) => a.bayLift.includes(lift.name.split(' ')[0]));
                return (
                  <div key={lift.name} className="bg-slate-900 p-5 rounded-3xl border border-slate-800 space-y-4">
                    <div className="border-b border-slate-800 pb-3">
                      <div className="flex items-center justify-between">
                        <h3 className="font-extrabold text-white text-base">{lift.name}</h3>
                        <span className="text-[10px] bg-slate-800 text-amber-400 font-bold px-2 py-0.5 rounded">
                          {liftAppts.length} Araç
                        </span>
                      </div>
                      <p className="text-xs text-slate-400">{lift.type}</p>
                      <span className="text-[11px] text-slate-500 block mt-1">Usta: {lift.tech}</span>
                    </div>

                    <div className="space-y-3">
                      {liftAppts.length === 0 ? (
                        <p className="text-xs text-slate-500 py-6 text-center">Bu peron için boş slot mevcut.</p>
                      ) : (
                        liftAppts.map((app) => (
                          <div key={app.id} className="bg-slate-950 p-3.5 rounded-2xl border border-slate-800 space-y-2">
                            <div className="flex items-center justify-between">
                              <span className="bg-blue-700 text-white font-mono font-bold text-xs px-2 py-0.5 rounded">
                                {app.plateNumber}
                              </span>
                              <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                                app.status === 'in_progress' ? 'bg-amber-500/20 text-amber-300' :
                                app.status === 'completed' ? 'bg-emerald-500/20 text-emerald-300' :
                                'bg-blue-500/20 text-blue-300'
                              }`}>
                                {app.status === 'in_progress' ? 'Lifte Alındı' :
                                 app.status === 'completed' ? 'Tamamlandı' : 'Bekliyor'}
                              </span>
                            </div>

                            <p className="text-xs font-bold text-slate-200">{app.serviceType}</p>
                            <div className="flex items-center justify-between text-[11px] text-slate-400 font-mono">
                              <span>Saat: {app.timeSlot}</span>
                              <span className="text-amber-400 font-bold">{app.totalAmount} ₺</span>
                            </div>

                            {/* Status changer buttons */}
                            <div className="grid grid-cols-2 gap-1.5 pt-1 border-t border-slate-800/80">
                              <button
                                onClick={() => onUpdateAppointmentStatus(app.id, 'in_progress')}
                                className="py-1 bg-slate-900 hover:bg-slate-800 text-slate-300 text-[10px] font-bold rounded"
                              >
                                Lifte Al
                              </button>
                              <button
                                onClick={() => onUpdateAppointmentStatus(app.id, 'completed')}
                                className="py-1 bg-emerald-950 hover:bg-emerald-900 text-emerald-300 text-[10px] font-bold rounded"
                              >
                                Tamamla
                              </button>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 3: LASTİK OTELİ EMANET YÖNETİMİ (PRD 4.2) */}
        {activeTab === 'hotel' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-lg font-bold text-white">Lastik Oteli (Emanet Depo) Modülü</h2>
                <p className="text-xs text-slate-400">Sigortalı sezonluk saklama, raf takibi ve 4 teker diş derinliği ölçümleri</p>
              </div>

              <button
                onClick={() => setShowAddHotelModal(true)}
                className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-bold text-xs flex items-center gap-2"
              >
                <Plus className="w-4 h-4" />
                <span>Yeni Lastik Oteli Fişi Kes</span>
              </button>
            </div>

            {/* Hotel Inventory Table */}
            <div className="bg-slate-900 rounded-3xl border border-slate-800 overflow-hidden shadow-xl">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-950 text-slate-400 border-b border-slate-800 uppercase font-semibold">
                    <tr>
                      <th className="py-3.5 px-4">Plaka & Müşteri</th>
                      <th className="py-3.5 px-4">Raf / Göz No</th>
                      <th className="py-3.5 px-4">Lastik & Ebat</th>
                      <th className="py-3.5 px-4">Diş Derinlikleri (mm)</th>
                      <th className="py-3.5 px-4">Jant Durumu</th>
                      <th className="py-3.5 px-4">Giriş Tarihi</th>
                      <th className="py-3.5 px-4 text-right">İşlemler</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800 text-slate-200">
                    {hotelRecords.map((rec) => (
                      <tr key={rec.id} className="hover:bg-slate-850/50 transition-colors">
                        <td className="py-3.5 px-4">
                          <div className="font-mono font-bold text-white bg-slate-950 px-2 py-0.5 rounded border border-slate-800 inline-block">
                            {rec.plateNumber}
                          </div>
                          <span className="block text-[11px] text-slate-400 mt-0.5">{rec.customerName}</span>
                        </td>
                        <td className="py-3.5 px-4 font-mono font-bold text-amber-400">
                          {rec.storageLocation}
                        </td>
                        <td className="py-3.5 px-4">
                          <span className="font-semibold block">{rec.tireBrandModel}</span>
                          <span className="text-[11px] text-slate-400 font-mono">{rec.tireSize} (DOT {rec.dotYear})</span>
                        </td>
                        <td className="py-3.5 px-4 font-mono text-[11px]">
                          <div className="grid grid-cols-2 gap-1 w-36">
                            <span className="bg-slate-950 p-1 rounded">ÖS: {rec.treadDepthMm.frontLeft}mm</span>
                            <span className="bg-slate-950 p-1 rounded">ÖS: {rec.treadDepthMm.frontRight}mm</span>
                            <span className="bg-slate-950 p-1 rounded">AS: {rec.treadDepthMm.rearLeft}mm</span>
                            <span className="bg-slate-950 p-1 rounded">AS: {rec.treadDepthMm.rearRight}mm</span>
                          </div>
                        </td>
                        <td className="py-3.5 px-4">
                          {rec.hasRims ? (
                            <span className="bg-emerald-500/15 text-emerald-400 px-2 py-0.5 rounded font-bold">Jantlı</span>
                          ) : (
                            <span className="bg-slate-800 text-slate-400 px-2 py-0.5 rounded">Jantsız</span>
                          )}
                        </td>
                        <td className="py-3.5 px-4 text-slate-400 font-mono">
                          {rec.intakeDate}
                        </td>
                        <td className="py-3.5 px-4 text-right">
                          <button
                            onClick={() => alert(`${rec.plateNumber} için teslim fişi ve barkod yazdırıldı!`)}
                            className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 text-[11px] font-bold"
                          >
                            Barkod / Fiş
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: SEZONLUK HATIRLATICILAR & OTOMASYON MOTORU (PRD 4.4) */}
        {activeTab === 'marketing' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-lg font-bold text-white">Sezonluk Bildirimler ve CRM Otomasyon Motoru</h2>
              <p className="text-xs text-slate-400">
                Otelde lastiği bulunan veya mevsimi yaklaşan araç sahiplerine otomatik WhatsApp / SMS tetikleyicisi
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {campaigns.map((camp) => (
                <div key={camp.id} className="bg-slate-900 p-6 rounded-3xl border border-slate-800 flex flex-col justify-between space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="bg-amber-500/20 text-amber-300 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">
                        {camp.triggerSeason === 'winter' ? 'Kış Kampanyası' :
                         camp.triggerSeason === 'spring_summer' ? 'Yaz Kampanyası' : 'Rotasyon Kontrolü'}
                      </span>
                      <span className="text-xs font-mono text-emerald-400 font-bold">
                        {camp.targetCount} Hedef Araç
                      </span>
                    </div>

                    <h3 className="font-extrabold text-white text-base mb-2">{camp.title}</h3>
                    
                    {/* Template Preview */}
                    <div className="bg-slate-950 p-3.5 rounded-2xl border border-slate-800 text-xs text-slate-300 font-mono leading-relaxed">
                      "{camp.messageTemplate}"
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-800">
                    <div className="flex items-center justify-between text-[11px] text-slate-500 mb-3">
                      <span>Son Çalışma: {camp.lastRunDate}</span>
                      <span className="text-emerald-400 font-bold">Aktif Webhook</span>
                    </div>

                    <button
                      onClick={() => triggerCampaignSimulation(camp.id)}
                      className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-emerald-600 hover:text-slate-950 text-slate-200 text-xs font-bold transition-all flex items-center justify-center gap-1.5"
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                      <span>{simulationSent === camp.id ? '✓ WhatsApp Mesajları Simüle Edildi!' : 'WhatsApp / SMS Gönderimini Simüle Et'}</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: DOT & STOK YÖNETİMİ (PRD 3.2 & 5) */}
        {activeTab === 'stock' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-lg font-bold text-white">Ürün & DOT Varyant Fiyat / Stok Listesi</h2>
              <p className="text-xs text-slate-400">
                Aynı model için farklı üretim yıllarının (DOT 2026 vs DOT 2024) stok ve fiyatlandırma yönetimi
              </p>
            </div>

            <div className="bg-slate-900 rounded-3xl border border-slate-800 overflow-hidden shadow-xl">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-950 text-slate-400 border-b border-slate-800 uppercase font-semibold">
                  <tr>
                    <th className="py-3.5 px-4">Ürün Deseni & Marka</th>
                    <th className="py-3.5 px-4">Ebat</th>
                    <th className="py-3.5 px-4">DOT Yılı</th>
                    <th className="py-3.5 px-4">Stok Miktarı</th>
                    <th className="py-3.5 px-4">Satış Fiyatı</th>
                    <th className="py-3.5 px-4 text-right">Durum</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800 text-slate-200">
                  {products.flatMap((prod) =>
                    prod.variants.map((v) => (
                      <tr key={v.id} className="hover:bg-slate-850/50">
                        <td className="py-3 px-4 font-bold text-white">
                          <span className="text-amber-500 mr-1.5 font-bold">{prod.brand}</span>
                          {prod.patternName}
                        </td>
                        <td className="py-3 px-4 font-mono">
                          {prod.width}/{prod.ratio} R{prod.rimDiameter}
                        </td>
                        <td className="py-3 px-4 font-mono font-bold text-amber-400">
                          DOT {v.dotYear}
                        </td>
                        <td className="py-3 px-4 font-mono font-bold">
                          {v.stock} Adet
                        </td>
                        <td className="py-3 px-4 font-mono font-bold text-emerald-400 text-sm">
                          {v.price.toLocaleString('tr-TR')} ₺
                        </td>
                        <td className="py-3 px-4 text-right">
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                            v.stock > 10 ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'
                          }`}>
                            {v.stock > 10 ? 'Yeterli Stok' : 'Kritik Stok'}
                          </span>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* MODAL: YENİ LASTİK OTELİ GİRİŞİ (PRD 4.2) */}
        {showAddHotelModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in">
            <div className="relative w-full max-w-lg bg-slate-900 border border-slate-700 rounded-3xl p-6 shadow-2xl max-h-[90vh] overflow-y-auto">
              <h3 className="text-base font-black text-white mb-4">Yeni Lastik Oteli Emanet Girişi</h3>
              
              <form onSubmit={handleCreateHotelRecord} className="space-y-4 text-xs">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-slate-400 mb-1">Araç Plakası</label>
                    <input
                      type="text"
                      required
                      placeholder="34 XYZ 99"
                      value={newHotelPlate}
                      onChange={(e) => setNewHotelPlate(e.target.value.toUpperCase())}
                      className="w-full bg-slate-950 border border-slate-700 rounded-xl p-2.5 font-mono font-bold text-white uppercase"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-400 mb-1">Müşteri Ad Soyad</label>
                    <input
                      type="text"
                      required
                      placeholder="Ad Soyad"
                      value={newHotelCustomer}
                      onChange={(e) => setNewHotelCustomer(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-700 rounded-xl p-2.5 text-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-slate-400 mb-1">Müşteri Telefon</label>
                    <input
                      type="tel"
                      required
                      placeholder="05xx xxx xx xx"
                      value={newHotelPhone}
                      onChange={(e) => setNewHotelPhone(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-700 rounded-xl p-2.5 text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-400 mb-1">Atanan Raf Kodu</label>
                    <input
                      type="text"
                      required
                      value={newHotelShelf}
                      onChange={(e) => setNewHotelShelf(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-700 rounded-xl p-2.5 font-mono text-amber-400 font-bold"
                    />
                  </div>
                </div>

                {/* 4 Tires Tread Depths mm */}
                <div className="bg-slate-950 p-3 rounded-2xl border border-slate-800 space-y-2">
                  <span className="font-bold text-amber-400 block">4 Lastik Diş Derinliği (mm):</span>
                  <div className="grid grid-cols-4 gap-2">
                    <div>
                      <span className="text-[10px] text-slate-400 block mb-0.5">Sol Ön</span>
                      <input
                        type="number"
                        step="0.1"
                        value={depthFL}
                        onChange={(e) => setDepthFL(Number(e.target.value))}
                        className="w-full bg-slate-900 border border-slate-700 rounded p-1 text-center font-mono text-white font-bold"
                      />
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 block mb-0.5">Sağ Ön</span>
                      <input
                        type="number"
                        step="0.1"
                        value={depthFR}
                        onChange={(e) => setDepthFR(Number(e.target.value))}
                        className="w-full bg-slate-900 border border-slate-700 rounded p-1 text-center font-mono text-white font-bold"
                      />
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 block mb-0.5">Sol Arka</span>
                      <input
                        type="number"
                        step="0.1"
                        value={depthRL}
                        onChange={(e) => setDepthRL(Number(e.target.value))}
                        className="w-full bg-slate-900 border border-slate-700 rounded p-1 text-center font-mono text-white font-bold"
                      />
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 block mb-0.5">Sağ Arka</span>
                      <input
                        type="number"
                        step="0.1"
                        value={depthRR}
                        onChange={(e) => setDepthRR(Number(e.target.value))}
                        className="w-full bg-slate-900 border border-slate-700 rounded p-1 text-center font-mono text-white font-bold"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowAddHotelModal(false)}
                    className="px-4 py-2 bg-slate-800 text-slate-300 rounded-xl"
                  >
                    Vazgeç
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-emerald-500 text-slate-950 font-bold rounded-xl"
                  >
                    Kaydı Oluştur & Fiş Bas
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* MODAL: YENİ SERVİS İŞLEMİ / FİŞİ */}
        {showAddLogModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in">
            <div className="relative w-full max-w-md bg-slate-900 border border-slate-700 rounded-3xl p-6 shadow-2xl">
              <h3 className="text-base font-black text-white mb-4">
                {searchPlate} İçin Yeni Servis İşlemi Ekle
              </h3>

              <form onSubmit={handleCreateServiceLog} className="space-y-3 text-xs">
                <div>
                  <label className="block text-slate-400 mb-1">Yapılan İşlemler (Virgülle ayırın)</label>
                  <input
                    type="text"
                    required
                    value={logOperations}
                    onChange={(e) => setLogOperations(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl p-2.5 text-white"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-slate-400 mb-1">Araç Km</label>
                    <input
                      type="number"
                      required
                      value={logMileage}
                      onChange={(e) => setLogMileage(Number(e.target.value))}
                      className="w-full bg-slate-950 border border-slate-700 rounded-xl p-2.5 text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-400 mb-1">Toplam Tutar (₺)</label>
                    <input
                      type="number"
                      required
                      value={logAmount}
                      onChange={(e) => setLogAmount(Number(e.target.value))}
                      className="w-full bg-slate-950 border border-slate-700 rounded-xl p-2.5 text-white font-mono text-amber-400 font-bold"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-slate-400 mb-1">İşlemi Yapan Usta</label>
                  <input
                    type="text"
                    required
                    value={logTechnician}
                    onChange={(e) => setLogTechnician(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl p-2.5 text-white"
                  />
                </div>

                <div>
                  <label className="block text-slate-400 mb-1">Usta Notu</label>
                  <textarea
                    rows={2}
                    value={logNotes}
                    onChange={(e) => setLogNotes(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl p-2.5 text-white"
                  />
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowAddLogModal(false)}
                    className="px-4 py-2 bg-slate-800 text-slate-300 rounded-xl"
                  >
                    İptal
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-amber-500 text-slate-950 font-bold rounded-xl"
                  >
                    Servis Kaydını Kaydet
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
