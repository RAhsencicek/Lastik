import React, { useState } from 'react';
import {
  MOCK_APPOINTMENTS,
  MOCK_TIRE_HOTEL_RECORDS,
  MOCK_TIRES,
  MOCK_SERVICE_LOGS,
  MOCK_CAMPAIGNS
} from '../data/mockData';
import {
  Appointment,
  TireHotelRecord,
  ServiceLog,
  AutomationCampaign,
  TireProduct
} from '../shared/types';
import { AdminDashboard } from '../features/dashboard/AdminDashboard';

export default function App() {
  const [appointments, setAppointments] = useState<Appointment[]>(MOCK_APPOINTMENTS);
  const [hotelRecords, setHotelRecords] = useState<TireHotelRecord[]>(MOCK_TIRE_HOTEL_RECORDS);
  const [serviceLogs, setServiceLogs] = useState<ServiceLog[]>([
    {
      id: 'LOG-501',
      date: '04.11.2026',
      plateNumber: '34 ABC 789',
      operationsPerformed: ['4 Lastik Sökme & Takma', 'Balans Ayarı', 'Lastik Oteli Teslim'],
      tiresMounted: 'Petlas SnowMaster W651',
      dotYear: 2024,
      mileage: 68450,
      technician: 'Mehmet Usta',
      totalAmount: 600,
      notes: 'Oteldeki kışlık lastikler takıldı. Yazlıklar yıkanıp depoya alındı.'
    },
    ...MOCK_SERVICE_LOGS
  ]);
  const [campaigns, setCampaigns] = useState<AutomationCampaign[]>([
    {
      id: 'CAMP-1',
      title: 'Zorunlu Kış Lastiği Hatırlatması (1 Aralık)',
      triggerSeason: 'winter',
      targetCount: 142,
      messageTemplate: 'Sayın Müşterimiz, 1 Aralık zorunlu kış lastiği uygulaması başlıyor. Randevunuzu hemen alın: lastikpoint.com/randevu',
      lastRunDate: '01.11.2026',
      status: 'active'
    },
    {
      id: 'CAMP-2',
      title: 'Lastik Oteli Sezon Çıkış Çağrısı',
      triggerSeason: 'winter',
      targetCount: 88,
      messageTemplate: 'Sayın [Musteri], Lastik Otelimizde emanette bulunan kışlık lastikleriniz peronlarımızda montaja hazır. Randevu için arayınız.',
      lastRunDate: '03.11.2026',
      status: 'active'
    },
    ...MOCK_CAMPAIGNS
  ]);
  const [products] = useState<TireProduct[]>(MOCK_TIRES);

  const handleUpdateAppointmentStatus = (id: string, newStatus: Appointment['status']) => {
    setAppointments((prev) =>
      prev.map((apt) => (apt.id === id ? { ...apt, status: newStatus } : apt))
    );
  };

  const handleAddHotelRecord = (record: Omit<TireHotelRecord, 'id' | 'qrCode'>) => {
    const newId = `HOTEL-${Date.now().toString().slice(-4)}`;
    const fullRecord: TireHotelRecord = {
      ...record,
      id: newId,
      qrCode: `LP-${newId}-${record.plateNumber.replace(/\s+/g, '')}`
    };
    setHotelRecords((prev) => [fullRecord, ...prev]);
  };

  const handleAddServiceLog = (log: Omit<ServiceLog, 'id'>) => {
    const newLog: ServiceLog = {
      ...log,
      id: `LOG-${Date.now().toString().slice(-4)}`
    };
    setServiceLogs((prev) => [newLog, ...prev]);
  };

  return (
    <AdminDashboard
      appointments={appointments}
      hotelRecords={hotelRecords}
      serviceLogs={serviceLogs}
      campaigns={campaigns}
      products={products}
      onUpdateAppointmentStatus={handleUpdateAppointmentStatus}
      onAddHotelRecord={handleAddHotelRecord}
      onAddServiceLog={handleAddServiceLog}
    />
  );
}
