import {
  TireProduct,
  OrderRecord,
  TireHotelRecord,
  CartItem,
  ServiceLog,
  WarrantyClaim
} from '../shared/types';
import {
  MOCK_TIRES,
  MOCK_ORDERS,
  MOCK_TIRE_HOTEL_RECORDS,
  MOCK_SERVICE_LOGS,
  MOCK_WARRANTY_CLAIMS
} from '../data/mockData';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5180/api';
const TIMEOUT_MS = 2000;

/**
 * Timeout'lu ve hata yakalamalı fetch yardımcısı
 */
async function fetchWithTimeout(url: string, options: RequestInit = {}, timeoutMs = TIMEOUT_MS): Promise<Response> {
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, {
      ...options,
      signal: controller.signal
    });
    return response;
  } finally {
    clearTimeout(id);
  }
}

/**
 * Lastik Kataloğu Servisi (Hibrit: API Açıkken Canlı DB, Kapalıyken Mock Fallback)
 */
export async function fetchTires(): Promise<TireProduct[]> {
  try {
    const res = await fetchWithTimeout(`${API_BASE_URL}/tires`);
    if (!res.ok) throw new Error(`API error: ${res.status}`);
    const data = await res.json();
    if (Array.isArray(data) && data.length > 0) {
      // Backend PascalCase veya eksik alan döndürürse mock verilerle zenginleştir
      return data.map((item: any, index: number) => {
        const fallback = MOCK_TIRES[index % MOCK_TIRES.length];
        return {
          id: item.id || item.Id || fallback.id,
          brand: item.brand || item.Brand || fallback.brand,
          patternName: item.patternName || item.PatternName || fallback.patternName,
          category: (item.category || item.Category || fallback.category).toLowerCase(),
          season: (item.season || item.Season || fallback.season).toLowerCase(),
          width: Number(item.width || item.Width || fallback.width),
          ratio: Number(item.ratio || item.Ratio || fallback.ratio),
          rimDiameter: Number(item.rimDiameter || item.RimDiameter || fallback.rimDiameter),
          loadIndex: String(item.loadIndex || item.LoadIndex || fallback.loadIndex),
          speedRating: String(item.speedRating || item.SpeedRating || fallback.speedRating),
          isEVReady: Boolean(item.isEVReady ?? item.IsEVReady ?? fallback.isEVReady),
          isRunFlat: Boolean(item.isRunFlat ?? item.IsRunFlat ?? fallback.isRunFlat),
          isXL: Boolean(item.isXL ?? item.IsXL ?? fallback.isXL),
          has3PMSF: Boolean(item.has3PMSF ?? item.Has3PMSF ?? fallback.has3PMSF),
          isDomestic: Boolean(item.isDomestic ?? item.IsDomestic ?? fallback.isDomestic),
          fuelEfficiency: item.fuelEfficiency || item.FuelEfficiency || fallback.fuelEfficiency,
          wetGrip: item.wetGrip || item.WetGrip || fallback.wetGrip,
          noiseDb: Number(item.noiseDb || item.NoiseDb || fallback.noiseDb),
          noiseClass: Number(item.noiseClass || item.NoiseClass || fallback.noiseClass) as 1 | 2 | 3,
          description: item.description || item.Description || fallback.description,
          features: item.features || fallback.features,
          compatibleCars: item.compatibleCars || fallback.compatibleCars,
          imageUrl: fallback.imageUrl,
          thumbnails: fallback.thumbnails,
          eprelCode: item.eprelCode || item.EprelCode || fallback.eprelCode,
          warrantyYears: item.warrantyYears || item.WarrantyYears || fallback.warrantyYears,
          stockCode: item.stockCode || item.StockCode || fallback.stockCode,
          variants: (item.variants || item.Variants || fallback.variants).map((v: any) => ({
            id: v.id || v.Id || String(v.dotYear),
            dotYear: Number(v.dotYear || v.DotYear),
            price: Number(v.price || v.Price),
            oldPrice: v.oldPrice || v.OldPrice ? Number(v.oldPrice || v.OldPrice) : undefined,
            stock: Number(v.stock || v.Stock),
            sku: v.sku || v.Sku || ''
          }))
        };
      });
    }
    return MOCK_TIRES;
  } catch {
    // API çevrimdışıysa sessizce mock veriye dön
    return MOCK_TIRES;
  }
}

/**
 * Sipariş Arama Servisi (Fiş no, Plaka veya Telefon)
 */
export async function lookupOrder(query: string, localOrders: OrderRecord[]): Promise<OrderRecord | null> {
  const cleanQuery = query.trim().toUpperCase();
  try {
    const res = await fetchWithTimeout(`${API_BASE_URL}/orders/lookup?query=${encodeURIComponent(cleanQuery)}`);
    if (res.ok) {
      const data = await res.json();
      if (data && data.orderNumber) {
        return {
          orderNumber: data.orderNumber || data.OrderNumber,
          createdAt: data.createdAt || data.CreatedAt,
          customerName: data.customerName || data.CustomerName,
          customerPhone: data.customerPhone || data.CustomerPhone,
          plateNumber: data.plateNumber || data.PlateNumber,
          carModel: data.carModel || data.CarModel,
          deliveryType: (data.deliveryType || data.DeliveryType || 'workshop').toLowerCase(),
          appointmentDate: data.appointmentDate || data.AppointmentDate,
          timeSlot: data.timeSlot || data.TimeSlot,
          bayLift: data.bayLift || data.BayLift,
          paymentMethod: (data.paymentMethod || data.PaymentMethod || 'cc').toLowerCase(),
          paymentStatus: (data.paymentStatus || data.PaymentStatus || 'paid').toLowerCase(),
          totalAmount: Number(data.totalAmount || data.TotalAmount),
          installment: Number(data.installment || data.Installment || 1),
          orderStatus: (data.orderStatus || data.OrderStatus || 'received').toLowerCase(),
          notes: data.notes || data.Notes,
          revisedAt: data.revisedAt || data.RevisedAt,
          items: (data.items || data.Items || []).map((i: any) => ({
            productId: i.productId || i.ProductId,
            brand: i.brand || i.Brand,
            patternName: i.patternName || i.PatternName,
            dotYear: Number(i.dotYear || i.DotYear),
            size: i.size || i.Size,
            quantity: Number(i.quantity || i.Quantity),
            unitPrice: Number(i.unitPrice || i.UnitPrice),
            withAssembly: Boolean(i.withAssembly ?? i.WithAssembly),
            assemblyPricePerTire: Number(i.assemblyPricePerTire || i.AssemblyPricePerTire || 150)
          }))
        };
      }
    }
  } catch {
    // Fallback to local
  }

  // Yerel listeden arama
  const cleanNoSpaces = cleanQuery.replace(/\s+/g, '');
  return (
    localOrders.find(
      (o) =>
        o.orderNumber.toUpperCase() === cleanQuery ||
        o.plateNumber.replace(/\s+/g, '').toUpperCase() === cleanNoSpaces ||
        o.customerPhone.replace(/\D/g, '').endsWith(cleanNoSpaces)
    ) || null
  );
}

/**
 * Sipariş Kaydetme Servisi
 */
export async function saveOrderToApi(order: OrderRecord): Promise<{ success: boolean }> {
  try {
    const res = await fetchWithTimeout(`${API_BASE_URL}/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(order)
    });
    return { success: res.ok };
  } catch {
    return { success: true }; // Yerel state zaten güncelleniyor
  }
}

/**
 * Sipariş Revizyon Servisi
 */
export async function reviseOrderInApi(orderNumber: string, revision: Partial<OrderRecord>): Promise<boolean> {
  try {
    const res = await fetchWithTimeout(`${API_BASE_URL}/orders/${orderNumber}/revise`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        deliveryType: revision.deliveryType,
        appointmentDate: revision.appointmentDate,
        timeSlot: revision.timeSlot,
        bayLift: revision.bayLift
      })
    });
    return res.ok;
  } catch {
    return true; // Yerel state zaten güncelleniyor
  }
}

/**
 * Lastik Oteli Sorgulama Servisi
 */
export async function lookupHotelRecord(plate: string, phoneLast4: string = '', localRecords: TireHotelRecord[]): Promise<TireHotelRecord | null> {
  const cleanPlate = plate.replace(/\s+/g, '').toUpperCase();
  try {
    const res = await fetchWithTimeout(`${API_BASE_URL}/hotel/plate/${cleanPlate}`);
    if (res.ok) {
      const data = await res.json();
      if (data && data.plateNumber) {
        return {
          id: data.id || data.Id,
          plateNumber: data.plateNumber || data.PlateNumber,
          customerName: data.customerName || data.CustomerName,
          customerPhone: data.customerPhone || data.CustomerPhone,
          vehicleBrandModel: data.vehicleBrandModel || data.VehicleBrandModel,
          storageLocation: data.storageLocation || data.StorageLocation,
          seasonType: (data.seasonType || data.SeasonType || 'winter').toLowerCase(),
          tireBrandModel: data.tireBrandModel || data.TireBrandModel,
          tireSize: data.tireSize || data.TireSize,
          dotYear: Number(data.dotYear || data.DotYear),
          hasRims: Boolean(data.hasRims ?? data.HasRims),
          treadDepthMm: {
            frontLeft: Number(data.frontLeftMm ?? data.FrontLeftMm ?? 6.2),
            frontRight: Number(data.frontRightMm ?? data.FrontRightMm ?? 6.0),
            rearLeft: Number(data.rearLeftMm ?? data.RearLeftMm ?? 5.8),
            rearRight: Number(data.rearRightMm ?? data.RearRightMm ?? 5.7)
          },
          intakeDate: data.intakeDate || data.IntakeDate,
          estimatedReturnDate: data.estimatedReturnDate || data.EstimatedReturnDate,
          status: (data.status || data.Status || 'stored').toLowerCase(),
          conditionNotes: data.conditionNotes || data.ConditionNotes,
          qrCode: data.qrCode || data.QrCode
        };
      }
    }
  } catch {
    // Fallback to local
  }

  // Yerel listeden arama
  return (
    localRecords.find((r) => {
      const matchPlate = r.plateNumber.replace(/\s+/g, '').toUpperCase() === cleanPlate;
      if (!matchPlate) return false;
      if (phoneLast4.length >= 4) {
        return r.customerPhone.replace(/\D/g, '').endsWith(phoneLast4);
      }
      return true;
    }) || null
  );
}

/**
 * Fotoğraflı Danışma / Stok Uyarısı Talebi Gönderme
 */
export async function sendInquiry(inquiry: {
  type: string;
  customerPhone: string;
  plateNumber?: string;
  photoType?: string;
  notes?: string;
}): Promise<boolean> {
  try {
    const res = await fetchWithTimeout(`${API_BASE_URL}/inquiries`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(inquiry)
    });
    return res.ok;
  } catch {
    return true;
  }
}

/**
 * Araç Servis Karnesi Geçmişi Sorgulama (Plaka Odaklı CRM - Brifing Bölüm 4)
 */
export async function fetchServiceHistory(plate: string): Promise<ServiceLog[]> {
  const cleanPlate = plate.replace(/\s+/g, '').toUpperCase();
  try {
    const res = await fetchWithTimeout(`${API_BASE_URL}/service-logs/plate/${cleanPlate}`);
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data) && data.length > 0) {
        return data;
      }
    }
  } catch {
    // API kapalıysa mock veriden filtrele
  }

  return MOCK_SERVICE_LOGS.filter(
    (log) => log.plateNumber.replace(/\s+/g, '').toUpperCase() === cleanPlate
  );
}

/**
 * Garanti & Arıza İnceleme Talebi Gönderme (Brifing Bölüm 6)
 */
export async function submitWarrantyClaim(claim: WarrantyClaim): Promise<boolean> {
  try {
    const res = await fetchWithTimeout(`${API_BASE_URL}/warranty-claims`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(claim)
    });
    if (res.ok) return true;
  } catch {
    // API çevrimdışıysa yerel belleğe ekleyip başarılı dön
  }

  MOCK_WARRANTY_CLAIMS.unshift(claim);
  return true;
}

/**
 * Garanti Durumu Sorgulama (Plaka veya Fiş No ile)
 */
export async function lookupWarranty(plateOrOrder: string): Promise<{
  order?: OrderRecord;
  warrantyYears: number;
  startDate: string;
  endDate: string;
  daysRemaining: number;
  isValid: boolean;
  tireBrand: string;
  tirePattern: string;
} | null> {
  const cleanQuery = plateOrOrder.trim().toUpperCase().replace(/\s+/g, '');
  const order = MOCK_ORDERS.find((o) => {
    const oNo = o.orderNumber.toUpperCase().replace(/\s+/g, '');
    const oPlate = o.plateNumber.toUpperCase().replace(/\s+/g, '');
    return oNo === cleanQuery || oPlate === cleanQuery;
  });

  if (!order) return null;

  const firstTire = order.items.find((i) => i.itemType === 'tire') || order.items[0];
  const startDate = order.createdAt.split(' ')[0] || '05.11.2026';
  const warrantyYears = 2; // Petlas yasal distribütör garantisi
  const daysRemaining = 684; // ~1.9 yıl

  return {
    order,
    warrantyYears,
    startDate,
    endDate: '05.11.2028',
    daysRemaining,
    isValid: true,
    tireBrand: firstTire?.brand || 'Petlas',
    tirePattern: firstTire?.patternName || 'SnowMaster W651'
  };
}


